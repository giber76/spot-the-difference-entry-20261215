// main.js — boots Twin Lanterns: wires the HUD buttons, overlay
// screens (title, scene clear, time up, game clear), mouse/touch
// clicks on either picture and the keyboard shortcuts.

import { TwinLanternsGame } from './game.js';
import { SCENES, TOTAL_DIFFERENCES } from './scenes.js';
import { SCENE_W, SCENE_H } from './painter.js';
import * as sound from './audio.js';
import { applyShot } from './shots.js';

const $ = (id) => document.getElementById(id);

const els = {
  canvasLeft: $('canvas-left'),
  canvasRight: $('canvas-right'),
  levelName: $('level-name'),
  remainingCount: $('remaining-count'),
  foundCount: $('found-count'),
  scoreCount: $('score-count'),
  streakCount: $('streak-count'),
  timeCount: $('time-count'),
  hintCount: $('hint-count'),
  hintBtn: $('hint-btn'),
  pauseBtn: $('pause-btn'),
  restartBtn: $('restart-btn'),
  soundBtn: $('sound-btn'),
  timerBar: $('timer-bar'),
  progressPips: $('progress-pips'),
  message: $('message'),
  sceneProgress: $('scene-progress'),
  overlay: $('overlay'),
  overlayKicker: $('overlay-kicker'),
  overlayTitle: $('overlay-title'),
  overlayBody: $('overlay-body'),
  overlayMainBtn: $('overlay-main-btn'),
  difficultyRow: $('difficulty-row'),
  levelRow: $('level-row'),
};

const game = new TwinLanternsGame(els);
window.__twinLanterns = game; // handy for play-testing in the console

let overlayAction = () => {};
let chosenScene = 0;

function buildLevelRow() {
  els.levelRow.replaceChildren(...SCENES.map((scene, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'level-btn';
    if (i === chosenScene) btn.classList.add('current');
    if (game.clearedScenes.has(i)) btn.classList.add('done');
    btn.textContent = `${game.clearedScenes.has(i) ? '✓ ' : ''}${i + 1}. ${scene.name} (${scene.differences.length})`;
    btn.addEventListener('click', () => {
      chosenScene = i;
      sound.playClick();
      buildLevelRow();
    });
    return btn;
  }));
}

function showOverlay({ kicker, title, body, button, action, showChoices }) {
  els.overlayKicker.textContent = kicker;
  els.overlayTitle.textContent = title;
  els.overlayBody.innerHTML = body;
  els.overlayMainBtn.textContent = button;
  overlayAction = action;
  els.difficultyRow.style.display = showChoices ? 'flex' : 'none';
  els.levelRow.style.display = showChoices ? 'flex' : 'none';
  if (showChoices) buildLevelRow();
  els.overlay.hidden = false;
}

function hideOverlay() {
  els.overlay.hidden = true;
}

function showTitle() {
  game.screen = 'title';
  showOverlay({
    kicker: 'Twin Lanterns · spot the difference',
    title: 'Two pictures, a handful of secrets',
    body: `Every scene is painted twice — but the second painting hides
      small changes: a lamp gone out, a cat slipped away, a sign repainted.
      Click each change on either picture before the lanterns burn down.
      Four scenes, <strong>${TOTAL_DIFFERENCES} secrets</strong> in all.
      Wrong clicks cost time; hints cost points.`,
    button: 'Start hunting',
    showChoices: true,
    action: () => { hideOverlay(); game.startRun(chosenScene); },
  });
  game.syncHud();
}

function starsRow(n) {
  return `<span class="stars">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
}

function showSceneClear() {
  const next = game.sceneIndex + 1;
  showOverlay({
    kicker: `Scene ${game.sceneIndex + 1} cleared`,
    title: `${game.scene.name} — every secret found!`,
    body: `${starsRow(game.lastStars)}
      Time bonus <strong>+${game.lastBonus}</strong> ·
      Mistakes ${game.mistakes} · Hints used ${game.hintsUsed}<br>
      Score so far: <strong>${game.score}</strong>. Next, ${SCENES[next].name}
      hides ${SCENES[next].differences.length} differences.`,
    button: `Next scene: ${SCENES[next].name}`,
    showChoices: false,
    action: () => { hideOverlay(); game.startScene(next, { score: game.score }); },
  });
}

function showTimeUp() {
  showOverlay({
    kicker: 'The lanterns burned down',
    title: 'Time up!',
    body: `${game.remaining} difference${game.remaining === 1 ? '' : 's'} in
      ${game.scene.name} stayed hidden. You found ${game.found.size} of
      ${game.scene.differences.length} — the rings show where the secrets were.
      Score: <strong>${game.score}</strong>.`,
    button: 'Try this scene again',
    showChoices: false,
    action: () => { hideOverlay(); game.startScene(game.sceneIndex, { score: game.score }); },
  });
  // reveal the ones that got away, ringed in gold
  for (const diff of game.scene.differences) {
    if (!game.found.has(diff.id)) {
      game.found.add(diff.id);
      game.ringBorn.set(diff.id, performance.now() - 60000);
    }
  }
}

function showGameClear() {
  showOverlay({
    kicker: 'All four scenes cleared',
    title: 'Master of the Twin Lanterns!',
    body: `${starsRow(game.lastStars)}
      You found every one of the ${TOTAL_DIFFERENCES} secrets.
      Final score: <strong>${game.score}</strong> on
      ${game.config.label.toLowerCase()} difficulty.
      The harbour cats are impressed, and they are not easily impressed.`,
    button: 'Play again',
    showChoices: true,
    action: () => { hideOverlay(); game.startRun(chosenScene); },
  });
}

game.onScreenChange = (screen) => {
  if (screen === 'scene-clear') showSceneClear();
  else if (screen === 'time-up') showTimeUp();
  else if (screen === 'game-clear') showGameClear();
};

// ---------- input: clicks on either picture ----------
function canvasGuess(canvas, panel) {
  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * SCENE_W;
    const y = ((event.clientY - rect.top) / rect.height) * SCENE_H;
    game.cursor.panel = panel;
    game.cursor.x = x;
    game.cursor.y = y;
    game.guess(x, y, panel);
  });
}
canvasGuess(els.canvasLeft, 0);
canvasGuess(els.canvasRight, 1);

// ---------- input: keyboard ----------
window.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key.toLowerCase();
  if (key === 'h') { game.useHint(); return; }
  if (key === 'p' || key === 'escape') { game.pauseToggle(); return; }
  if (key === 'm') { toggleSound(); return; }
  if (key === 'r' && (game.screen === 'playing' || game.screen === 'paused')) {
    hideOverlay();
    game.startScene(game.sceneIndex, { score: game.score });
    return;
  }
  if (game.screen === 'playing') game.handleKey(event);
});

// ---------- HUD buttons ----------
els.hintBtn.addEventListener('click', () => game.useHint());
els.pauseBtn.addEventListener('click', () => { sound.playClick(); game.pauseToggle(); });
els.restartBtn.addEventListener('click', () => {
  sound.playClick();
  hideOverlay();
  game.startScene(game.sceneIndex, { score: game.score });
});
function toggleSound() {
  sound.setMuted(!sound.isMuted());
  els.soundBtn.textContent = sound.isMuted() ? 'Sound off' : 'Sound on';
  if (!sound.isMuted()) sound.playClick();
}
els.soundBtn.addEventListener('click', toggleSound);
els.overlayMainBtn.addEventListener('click', () => { sound.playClick(); overlayAction(); });

for (const btn of els.difficultyRow.querySelectorAll('.diff-btn')) {
  btn.addEventListener('click', () => {
    game.setDifficulty(btn.dataset.diff);
    for (const b of els.difficultyRow.querySelectorAll('.diff-btn')) {
      b.classList.toggle('selected', b === btn);
    }
    sound.playClick();
    if (game.screen === 'title') {
      game.resetSceneState();
      game.syncHud();
    }
  });
}

// ---------- boot: title screen, or a staged screenshot state ----------
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot && applyShot(game, shot, { showTitle })) {
  // staged by shots.js for the entry screenshots
} else {
  showTitle();
}
