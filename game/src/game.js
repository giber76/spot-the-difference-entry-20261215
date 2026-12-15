// game.js — Twin Lanterns core: scene state, timer, scoring, hints,
// found-rings, mistake marks, keyboard crosshair and the render loop.
// The two pictures are pre-rendered once per scene; each frame only
// composites them and draws the animated markers on top.

import { SCENES, TOTAL_DIFFERENCES } from './scenes.js';
import { SCENE_W, SCENE_H, circle, star } from './painter.js';
import * as sound from './audio.js';

export const DIFFICULTIES = {
  relaxed: { label: 'Relaxed', timeScale: 1.6, hints: 5, mistakeSeconds: 3 },
  standard: { label: 'Standard', timeScale: 1.0, hints: 3, mistakeSeconds: 5 },
  expert: { label: 'Expert', timeScale: 0.65, hints: 1, mistakeSeconds: 8 },
};

const PRAISE = [
  'Sharp eyes!', 'There it is!', 'Well spotted!', 'The lanterns approve.',
  'Keen as a harbour cat!', 'One secret fewer.', 'Beautifully found!',
];

export class TwinLanternsGame {
  constructor(els) {
    this.els = els;
    this.ctxLeft = els.canvasLeft.getContext('2d');
    this.ctxRight = els.canvasRight.getContext('2d');
    this.difficulty = 'standard';
    this.screen = 'title';
    this.sceneIndex = 0;
    this.score = 0;
    this.totalFound = 0;
    this.clearedScenes = new Set();
    this.frozen = false; // screenshot / demo mode: no countdown
    this.resetSceneState();
    this.prerender();
    this.lastTick = performance.now();
    this.frame = this.frame.bind(this);
    requestAnimationFrame(this.frame);
    this.syncHud();
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get remaining() { return this.scene.differences.length - this.found.size; }
  get config() { return DIFFICULTIES[this.difficulty]; }

  resetSceneState() {
    this.found = new Set();
    this.streak = 0;
    this.bestStreak = 0;
    this.mistakes = 0;
    this.hintsLeft = this.config.hints;
    this.hintsUsed = 0;
    this.timeLeft = Math.round(this.scene.time * this.config.timeScale);
    this.timeTotal = this.timeLeft;
    this.hintTarget = null;
    this.hintUntil = 0;
    this.wrongMarks = []; // {x, y, panel, until}
    this.floaters = []; // {x, y, text, born}
    this.sparkles = []; // {x, y, born, hue}
    this.ringBorn = new Map(); // diff id -> timestamp found
    this.cursor = { panel: 1, x: SCENE_W / 2, y: SCENE_H / 2, visible: false };
    this.lastWholeSecond = Math.ceil(this.timeLeft);
  }

  /** Paint the two pictures once: left untouched, right with changes. */
  prerender() {
    const changed = new Set(this.scene.differences.map((d) => d.id));
    this.pictureLeft = document.createElement('canvas');
    this.pictureRight = document.createElement('canvas');
    for (const [canvas, set] of [[this.pictureLeft, new Set()], [this.pictureRight, changed]]) {
      canvas.width = SCENE_W;
      canvas.height = SCENE_H;
      this.scene.paint(canvas.getContext('2d'), set);
    }
  }

  startScene(index, options = {}) {
    this.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    this.resetSceneState();
    if (options.score !== undefined) this.score = options.score;
    if (options.timeLeft !== undefined) this.timeLeft = options.timeLeft;
    if (options.hintsLeft !== undefined) this.hintsLeft = options.hintsLeft;
    if (options.streak !== undefined) this.streak = options.streak;
    this.prerender();
    this.screen = 'playing';
    for (const id of options.foundIds || []) {
      if (this.scene.differences.some((d) => d.id === id)) {
        this.found.add(id);
        this.ringBorn.set(id, performance.now() - 60000); // settled ring
      }
    }
    this.setMessage(options.message ||
      `Find ${this.scene.differences.length} differences in ${this.scene.name}.`);
    this.syncHud();
  }

  startRun(fromScene = 0) {
    this.score = 0;
    this.totalFound = 0;
    this.clearedScenes = new Set();
    this.startScene(fromScene);
  }

  setDifficulty(name) {
    if (DIFFICULTIES[name]) this.difficulty = name;
  }

  pauseToggle() {
    if (this.screen === 'playing') {
      this.screen = 'paused';
      this.setMessage('Paused — the lanterns wait for you.');
    } else if (this.screen === 'paused') {
      this.screen = 'playing';
      this.setMessage('Back to the hunt!');
    }
    this.syncHud();
    return this.screen;
  }

  /** A guess at scene coordinates on either panel (0 left, 1 right). */
  guess(x, y, panel) {
    if (this.screen !== 'playing') return 'ignored';
    const now = performance.now();
    // nearest unfound difference whose radius covers the click
    let best = null;
    let bestDist = Infinity;
    for (const diff of this.scene.differences) {
      if (this.found.has(diff.id)) continue;
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
    }
    if (best) {
      this.found.add(best.id);
      this.totalFound += 1;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const points = 100 + (this.streak - 1) * 25;
      this.score += points;
      this.ringBorn.set(best.id, now);
      this.floaters.push({ x: best.x, y: best.y - best.r * 0.6, text: `+${points}`, born: now });
      for (let i = 0; i < 14; i++) {
        this.sparkles.push({
          x: best.x, y: best.y, born: now,
          angle: (i / 14) * Math.PI * 2, speed: 34 + (i % 4) * 13,
        });
      }
      if (this.hintTarget === best.id) this.hintTarget = null;
      // every fifth find in a row relights the lanterns a little
      if (this.streak > 0 && this.streak % 5 === 0 && this.remaining > 0) {
        this.timeLeft += 3;
        this.floaters.push({ x: SCENE_W / 2, y: 44, text: 'Streak ×5 · +3s', born: now });
      }
      sound.playFound(this.streak);
      if (this.remaining === 0) {
        this.clearScene();
      } else {
        const praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
        this.setMessage(`${praise} ${best.label}. ${this.remaining} to go.`);
      }
      this.syncHud();
      return 'found';
    }
    // already-found ring? be kind, no penalty
    for (const diff of this.scene.differences) {
      if (this.found.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r) {
        this.setMessage('You already found that one — keep hunting.');
        return 'already';
      }
    }
    this.mistakes += 1;
    this.streak = 0;
    this.timeLeft = Math.max(0, this.timeLeft - this.config.mistakeSeconds);
    this.wrongMarks.push({ x, y, panel, until: now + 750 });
    sound.playMistake();
    this.setMessage(`Not there — minus ${this.config.mistakeSeconds} seconds. Look again, slowly.`, true);
    if (this.timeLeft <= 0) this.timeUp();
    this.syncHud();
    return 'wrong';
  }

  useHint() {
    if (this.screen !== 'playing') return false;
    if (this.hintsLeft <= 0) {
      this.setMessage('No hints left — trust your eyes.', true);
      return false;
    }
    const unfound = this.scene.differences.filter((d) => !this.found.has(d.id));
    if (!unfound.length) return false;
    const target = unfound[Math.floor(Math.random() * unfound.length)];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - 50);
    this.hintTarget = target.id;
    this.hintUntil = performance.now() + 2600;
    sound.playHint();
    this.setMessage('A lantern glows near one of the secrets… (−50)');
    this.syncHud();
    return true;
  }

  clearScene() {
    const bonus = Math.round(this.timeLeft) * 5;
    this.score += bonus;
    this.clearedScenes.add(this.sceneIndex);
    this.lastBonus = bonus;
    this.lastStars = this.starRating();
    sound.playSceneClear();
    this.screen = this.sceneIndex === SCENES.length - 1 ? 'game-clear' : 'scene-clear';
    this.setMessage(this.screen === 'game-clear'
      ? 'Every lantern lit — you found them all!'
      : `${this.scene.name} cleared! Time bonus +${bonus}.`);
    this.syncHud();
    if (this.onScreenChange) this.onScreenChange(this.screen);
  }

  starRating() {
    const slips = this.mistakes + this.hintsUsed * 2;
    if (slips === 0) return 3;
    if (slips <= 3) return 2;
    return 1;
  }

  timeUp() {
    this.screen = 'time-up';
    sound.playTimeUp();
    this.setMessage(`Time! ${this.remaining} difference${this.remaining === 1 ? '' : 's'} stayed hidden.`);
    this.syncHud();
    if (this.onScreenChange) this.onScreenChange(this.screen);
  }

  /** Keyboard play: arrows move the crosshair, Enter guesses. */
  handleKey(event) {
    const step = event.shiftKey ? 3 : 15;
    const cur = this.cursor;
    switch (event.key) {
      case 'ArrowLeft': cur.x = Math.max(8, cur.x - step); cur.visible = true; break;
      case 'ArrowRight': cur.x = Math.min(SCENE_W - 8, cur.x + step); cur.visible = true; break;
      case 'ArrowUp': cur.y = Math.max(8, cur.y - step); cur.visible = true; break;
      case 'ArrowDown': cur.y = Math.min(SCENE_H - 8, cur.y + step); cur.visible = true; break;
      case 'Tab':
        cur.panel = cur.panel === 0 ? 1 : 0;
        cur.visible = true;
        break;
      case 'Enter':
      case ' ':
        if (cur.visible) this.guess(cur.x, cur.y, cur.panel);
        break;
      default:
        return false;
    }
    event.preventDefault();
    return true;
  }

  setMessage(text, bad = false) {
    this.els.message.textContent = text;
    this.els.message.classList.toggle('bad', bad);
  }

  formatTime(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  syncHud() {
    const els = this.els;
    els.levelName.textContent = `${this.scene.subtitle} — ${this.scene.name}`;
    els.remainingCount.textContent = String(this.remaining);
    els.foundCount.textContent = `${this.found.size} / ${this.scene.differences.length}`;
    els.scoreCount.textContent = String(this.score);
    els.streakCount.textContent = `×${this.streak}`;
    els.timeCount.textContent = this.formatTime(this.timeLeft);
    els.timeCount.classList.toggle('low', this.timeLeft <= 15 && this.screen === 'playing');
    els.hintCount.textContent = String(this.hintsLeft);
    els.hintBtn.disabled = this.hintsLeft <= 0 || this.screen !== 'playing';
    els.pauseBtn.textContent = this.screen === 'paused' ? 'Resume' : 'Pause';
    els.sceneProgress.textContent =
      `Scene ${this.sceneIndex + 1} of ${SCENES.length} · ${TOTAL_DIFFERENCES} secrets in all`;
    els.timerBar.style.width = `${Math.max(0, Math.min(100, (this.timeLeft / this.timeTotal) * 100))}%`;
    // progress pips, one per difference in this scene
    const pips = els.progressPips;
    if (pips.childElementCount !== this.scene.differences.length) {
      pips.replaceChildren(...this.scene.differences.map(() => {
        const pip = document.createElement('span');
        pip.className = 'pip';
        return pip;
      }));
    }
    [...pips.children].forEach((pip, i) => {
      pip.classList.toggle('found', this.found.has(this.scene.differences[i].id));
    });
  }

  frame(now) {
    const dt = Math.min(0.1, (now - this.lastTick) / 1000);
    this.lastTick = now;
    if (this.screen === 'playing' && !this.frozen) {
      this.timeLeft -= dt;
      const whole = Math.ceil(this.timeLeft);
      if (whole !== this.lastWholeSecond) {
        this.lastWholeSecond = whole;
        if (whole <= 5 && whole > 0) sound.playTick();
        this.syncHud();
      }
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.timeUp();
      }
    }
    this.drawPanel(this.ctxLeft, this.pictureLeft, 0, now);
    this.drawPanel(this.ctxRight, this.pictureRight, 1, now);
    requestAnimationFrame(this.frame);
  }

  drawPanel(ctx, picture, panel, now) {
    ctx.drawImage(picture, 0, 0);
    if (this.screen === 'paused') {
      ctx.fillStyle = 'rgba(22,35,60,0.72)';
      ctx.fillRect(0, 0, SCENE_W, SCENE_H);
      ctx.fillStyle = '#ffe9c4';
      ctx.font = '700 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Paused', SCENE_W / 2, SCENE_H / 2);
      return;
    }
    // found rings on BOTH panels, with a happy pop when fresh
    for (const diff of this.scene.differences) {
      if (!this.found.has(diff.id)) continue;
      const age = (now - (this.ringBorn.get(diff.id) || 0)) / 1000;
      const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.35 : 1;
      const r = Math.max(16, diff.r * 0.62) * pop;
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(13,21,38,0.85)';
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#2ec4b6';
      ctx.lineWidth = 4;
      ctx.stroke();
      // check badge at the ring's shoulder
      const bx = diff.x + r * 0.72;
      const by = diff.y - r * 0.72;
      circle(ctx, bx, by, 10, '#2ec4b6');
      ctx.strokeStyle = '#0d1526';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx - 4.5, by + 0.5);
      ctx.lineTo(bx - 1.2, by + 4);
      ctx.lineTo(bx + 5, by - 4);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    // hint pulse on the right picture only
    if (panel === 1 && this.hintTarget && now < this.hintUntil) {
      const diff = this.scene.differences.find((d) => d.id === this.hintTarget);
      if (diff && !this.found.has(diff.id)) {
        const t = (now % 900) / 900;
        for (const phase of [0, 0.5]) {
          const p = (t + phase) % 1;
          ctx.beginPath();
          ctx.arc(diff.x, diff.y, 14 + p * 34, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,194,75,${0.9 - p * 0.85})`;
          ctx.lineWidth = 4.5;
          ctx.stroke();
        }
        star(ctx, diff.x, diff.y - 30, 9, '#ffc24b');
      }
    }
    // wrong-click X marks (only on the panel clicked)
    this.wrongMarks = this.wrongMarks.filter((m) => now < m.until);
    for (const mark of this.wrongMarks) {
      if (mark.panel !== panel) continue;
      const fade = Math.min(1, (mark.until - now) / 300);
      ctx.strokeStyle = `rgba(230,60,50,${fade})`;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mark.x - 13, mark.y - 13); ctx.lineTo(mark.x + 13, mark.y + 13);
      ctx.moveTo(mark.x + 13, mark.y - 13); ctx.lineTo(mark.x - 13, mark.y + 13);
      ctx.stroke();
    }
    // sparkles + floating points (right panel celebrates, left echoes)
    this.sparkles = this.sparkles.filter((s) => now - s.born < 650);
    for (const s of this.sparkles) {
      const t = (now - s.born) / 650;
      const x = s.x + Math.cos(s.angle) * s.speed * t;
      const y = s.y + Math.sin(s.angle) * s.speed * t - 12 * t;
      star(ctx, x, y, 6 * (1 - t) + 2, `rgba(255,194,75,${1 - t})`);
    }
    if (panel === 1) {
      this.floaters = this.floaters.filter((f) => now - f.born < 1100);
      for (const f of this.floaters) {
        const t = (now - f.born) / 1100;
        ctx.font = '800 24px "Trebuchet MS", Verdana, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 5;
        ctx.strokeStyle = `rgba(13,21,38,${1 - t})`;
        ctx.strokeText(f.text, f.x, f.y - t * 42);
        ctx.fillStyle = `rgba(255,233,196,${1 - t})`;
        ctx.fillText(f.text, f.x, f.y - t * 42);
      }
    }
    // keyboard crosshair
    if (this.cursor.visible && this.cursor.panel === panel && this.screen === 'playing') {
      const { x, y } = this.cursor;
      ctx.strokeStyle = 'rgba(13,21,38,0.9)';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ffc24b';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
      for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
        ctx.beginPath();
        ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
        ctx.lineTo(x + dx, y + dy);
        ctx.stroke();
      }
      circle(ctx, x, y, 2.6, '#ffc24b');
    }
  }
}
