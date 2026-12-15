// audio.js — every sound is a tiny WebAudio oscillator phrase.
// No audio files, no network: chimes for finds, a soft thud for
// mistakes, a sparkle for hints and a fanfare for a cleared scene.

let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    context = new AC();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', volume = 0.16, slideTo = null) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + length);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

/** A rising two-note chime; pitch climbs with the streak. */
export function playFound(streak = 1) {
  const base = 660 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.08);
}

/** A low, forgiving buzz for a wrong click. */
export function playMistake() {
  tone(196, 0, 0.24, 'triangle', 0.14, 147);
  tone(98, 0, 0.24, 'sine', 0.1);
}

/** A questioning sparkle when a hint rings a difference. */
export function playHint() {
  tone(1175, 0, 0.18, 'sine', 0.1);
  tone(1568, 0.09, 0.22, 'sine', 0.1);
  tone(2093, 0.18, 0.3, 'sine', 0.07);
}

/** The last-seconds heartbeat under the timer. */
export function playTick() {
  tone(1047, 0, 0.07, 'square', 0.045);
}

/** A little harbour-bell fanfare for clearing a scene. */
export function playSceneClear() {
  const notes = [523, 659, 784, 1047, 784, 1047];
  notes.forEach((n, i) => tone(n, i * 0.13, 0.42, 'triangle', 0.15));
  tone(1319, 0.8, 0.7, 'sine', 0.12);
}

/** A gentle descending phrase when the clock runs out. */
export function playTimeUp() {
  [440, 392, 330, 262].forEach((n, i) => tone(n, i * 0.18, 0.4, 'triangle', 0.13));
}

/** UI click for buttons. */
export function playClick() {
  tone(880, 0, 0.08, 'triangle', 0.07);
}
