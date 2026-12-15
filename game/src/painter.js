// painter.js — tiny canvas drawing kit shared by every scene.
// All art is procedural vector shapes; a seeded RNG keeps the two
// pictures identical except for the deliberate differences.

export const SCENE_W = 560;
export const SCENE_H = 420;

/** Deterministic RNG so both panels scatter stars/waves identically. */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fillRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width = 3, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function strokeArc(ctx, x, y, r, from, to, color, width = 3) {
  ctx.beginPath();
  ctx.arc(x, y, r, from, to);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

/** Vertical two-stop gradient wash over a rectangle. */
export function gradientWash(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** Soft radial glow, used behind lamps, lanterns and the moon. */
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawText(ctx, text, x, y, size, color, align = 'center', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

/** A five-point star, for crate marks, bunting and sparkle. */
export function star(ctx, x, y, r, color, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rotation + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/** Scattered four-point sparkles / stars in a sky band. */
export function scatterStars(ctx, seed, count, yMax, color = 'rgba(255,244,214,0.9)') {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * SCENE_W;
    const y = rnd() * yMax;
    const r = 1 + rnd() * 2.2;
    if (rnd() > 0.72) star(ctx, x, y, r + 2.4, color);
    else circle(ctx, x, y, r, color);
  }
}

/** A hanging paper lantern with ribs and a tassel. */
export function paperLantern(ctx, x, y, r, body, rib = 'rgba(90,40,20,0.35)') {
  glow(ctx, x, y, r * 2.6, 'rgba(255,196,90,0.35)');
  ellipse(ctx, x, y, r, r * 0.86, body);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.86, 0, 0, Math.PI * 2);
  ctx.clip();
  for (const f of [-0.62, -0.32, 0, 0.32, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + 1.5, r * 0.86, 0, 0, Math.PI * 2);
    ctx.strokeStyle = rib;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  ctx.restore();
  roundRect(ctx, x - r * 0.34, y - r * 0.98, r * 0.68, 5, 2, '#5b3a29');
  roundRect(ctx, x - r * 0.34, y + r * 0.86, r * 0.68, 5, 2, '#5b3a29');
  strokeLine(ctx, x, y + r * 0.92, x, y + r * 1.35, '#c94f38', 2.5);
  circle(ctx, x, y + r * 1.42, 3, '#c94f38');
}

/** A simple sitting cat silhouette with ears, tail and closed happy eyes. */
export function sittingCat(ctx, x, y, s, fur, belly = null) {
  // tail curling around the side
  strokeArc(ctx, x + 16 * s, y - 4 * s, 15 * s, -0.4, 2.4, fur, 7 * s);
  ellipse(ctx, x, y - 14 * s, 15 * s, 17 * s, fur); // body
  if (belly) ellipse(ctx, x, y - 9 * s, 8 * s, 11 * s, belly);
  circle(ctx, x, y - 36 * s, 12.5 * s, fur); // head
  triangle(ctx, x - 11 * s, y - 43 * s, x - 13 * s, y - 56 * s, x - 3 * s, y - 47 * s, fur);
  triangle(ctx, x + 11 * s, y - 43 * s, x + 13 * s, y - 56 * s, x + 3 * s, y - 47 * s, fur);
  triangle(ctx, x - 9.5 * s, y - 45 * s, x - 10.5 * s, y - 52 * s, x - 5 * s, y - 46.5 * s, '#ffb59d');
  triangle(ctx, x + 9.5 * s, y - 45 * s, x + 10.5 * s, y - 52 * s, x + 5 * s, y - 46.5 * s, '#ffb59d');
  strokeArc(ctx, x - 5 * s, y - 37 * s, 3 * s, 0.15 * Math.PI, 0.85 * Math.PI, '#22304a', 1.8 * s);
  strokeArc(ctx, x + 5 * s, y - 37 * s, 3 * s, 0.15 * Math.PI, 0.85 * Math.PI, '#22304a', 1.8 * s);
  triangle(ctx, x - 2 * s, y - 33 * s, x + 2 * s, y - 33 * s, x, y - 30.5 * s, '#e2607a');
  ellipse(ctx, x - 9 * s, y - 1 * s, 7 * s, 3.4 * s, fur); // paws
  ellipse(ctx, x + 9 * s, y - 1 * s, 7 * s, 3.4 * s, fur);
}

/** Leafy sprig: a stem with alternating oval leaves. */
export function leafySprig(ctx, x, y, len, angle, leaf, stem = '#2e7d5b') {
  const tipX = x + Math.cos(angle) * len;
  const tipY = y + Math.sin(angle) * len;
  strokeLine(ctx, x, y, tipX, tipY, stem, 3);
  for (let i = 1; i <= 4; i++) {
    const t = i / 4.6;
    const px = x + (tipX - x) * t;
    const py = y + (tipY - y) * t;
    const s = 13 - i * 1.8;
    ellipse(ctx, px + Math.cos(angle - 0.9) * s * 0.7, py + Math.sin(angle - 0.9) * s * 0.7, s, s * 0.42, leaf, angle - 0.9);
    ellipse(ctx, px + Math.cos(angle + 0.9) * s * 0.7, py + Math.sin(angle + 0.9) * s * 0.7, s, s * 0.42, leaf, angle + 0.9);
  }
  ellipse(ctx, tipX, tipY, 9, 4, leaf, angle);
}

/** A round five-petal flower with a golden centre. */
export function flower(ctx, x, y, r, petal, centre = '#ffc24b') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.55, petal);
  }
  circle(ctx, x, y, r * 0.42, centre);
  circle(ctx, x - r * 0.12, y - r * 0.12, r * 0.13, 'rgba(255,255,255,0.65)');
}
