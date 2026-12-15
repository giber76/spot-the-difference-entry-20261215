// paint-harbor.js — Scene 1: "Lantern Cove at Dusk".
// A sailboat, a lighthouse, shore houses and a dock with a cat.
// `changed` holds the difference ids that differ in the right picture.

import {
  SCENE_W, SCENE_H, seededRandom, fillRect, roundRect, circle, ellipse,
  triangle, polygon, strokeLine, strokeArc, gradientWash, glow, drawText,
  star, scatterStars, paperLantern, sittingCat,
} from './painter.js';

function drawMoon(ctx, full) {
  glow(ctx, 66, 58, 62, 'rgba(255,236,190,0.5)');
  circle(ctx, 66, 58, 25, '#ffeec2');
  if (!full) {
    // crescent: bite a sky-coloured disc out of the moon
    circle(ctx, 80, 50, 21, '#3b3f6e');
  } else {
    circle(ctx, 57, 50, 4.5, '#ecd9a8');
    circle(ctx, 74, 66, 3.4, '#ecd9a8');
    circle(ctx, 64, 72, 2.6, '#ecd9a8');
  }
}

function drawGull(ctx, x, y, s, color = '#f4ead8') {
  strokeArc(ctx, x - 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92, color, 3.2 * s);
  strokeArc(ctx, x + 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92, color, 3.2 * s);
  ellipse(ctx, x, y + 2 * s, 6 * s, 3.6 * s, color);
  circle(ctx, x + 6 * s, y, 3.2 * s, color);
  triangle(ctx, x + 8.6 * s, y - 1 * s, x + 13 * s, y + 0.6 * s, x + 8.6 * s, y + 2 * s, '#ff9d4d');
}

function drawShoreHouse(ctx, x, baseY, w, h, wall, roof, litWindows) {
  fillRect(ctx, x, baseY - h, w, h, wall);
  polygon(ctx, [[x - 6, baseY - h], [x + w / 2, baseY - h - 24], [x + w + 6, baseY - h]], roof);
  fillRect(ctx, x + w - 16, baseY - h - 30, 9, 18, '#8a5a44'); // chimney
  const cols = Math.max(2, Math.floor(w / 26));
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < 2; j++) {
      const wx = x + 9 + i * ((w - 18) / Math.max(1, cols - 1 || 1)) - 5;
      const wy = baseY - h + 14 + j * 26;
      const lit = litWindows.includes(i * 2 + j);
      roundRect(ctx, wx, wy, 11, 14, 2, lit ? '#ffd98a' : '#33415e');
      strokeLine(ctx, wx + 5.5, wy, wx + 5.5, wy + 14, 'rgba(34,48,74,0.55)', 1.6);
    }
  }
  roundRect(ctx, x + w / 2 - 8, baseY - 26, 16, 26, 6, '#5b3a29');
  circle(ctx, x + w / 2 + 4, baseY - 13, 2, '#ffc24b');
}

function drawLighthouse(ctx, lampLit) {
  // rocks
  polygon(ctx, [[452, 300], [478, 268], [512, 262], [540, 292], [548, 312], [448, 312]], '#4a4a68');
  polygon(ctx, [[470, 300], [494, 276], [520, 292], [528, 310], [466, 310]], '#5c5c7e');
  // striped tower
  const tx = 494;
  polygon(ctx, [[tx - 19, 272], [tx - 13, 128], [tx + 13, 128], [tx + 19, 272]], '#f6ead2');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tx - 19, 272); ctx.lineTo(tx - 13, 128); ctx.lineTo(tx + 13, 128); ctx.lineTo(tx + 19, 272);
  ctx.closePath(); ctx.clip();
  for (const [y, h] of [[150, 24], [198, 26], [246, 26]]) fillRect(ctx, tx - 22, y, 44, h, '#e2604a');
  ctx.restore();
  roundRect(ctx, tx - 6, 232, 12, 20, 5, '#5b3a29'); // door
  roundRect(ctx, tx - 5, 182, 10, 13, 3, '#ffd98a'); // window
  // gallery + lamp room
  fillRect(ctx, tx - 20, 120, 40, 8, '#33415e');
  for (let i = 0; i < 6; i++) fillRect(ctx, tx - 19 + i * 7.4, 108, 2.6, 13, '#33415e');
  if (lampLit) {
    glow(ctx, tx, 104, 58, 'rgba(255,214,120,0.75)');
    // light beams sweeping over the water
    polygon(ctx, [[tx - 8, 100], [tx - 168, 150], [tx - 160, 196], [tx - 8, 112]], 'rgba(255,224,150,0.20)');
    polygon(ctx, [[tx + 8, 100], [tx + 62, 78], [tx + 66, 112], [tx + 8, 112]], 'rgba(255,224,150,0.16)');
  }
  roundRect(ctx, tx - 13, 90, 26, 30, 3, lampLit ? '#ffe29a' : '#3c4a66');
  strokeLine(ctx, tx, 90, tx, 120, '#33415e', 3);
  if (lampLit) circle(ctx, tx, 105, 6.5, '#fff3cf');
  polygon(ctx, [[tx - 17, 90], [tx, 68], [tx + 17, 90]], '#c94f38');
  circle(ctx, tx, 66, 4, '#ffc24b');
}

function drawSailboat(ctx, stripedSail) {
  const mx = 158;
  // reflection
  ellipse(ctx, mx, 362, 58, 7, 'rgba(255,170,110,0.28)');
  // hull
  polygon(ctx, [[mx - 56, 330], [mx + 58, 330], [mx + 40, 354], [mx - 38, 354]], '#8a4b32');
  fillRect(ctx, mx - 56, 324, 114, 9, '#a85f3e');
  for (let i = 0; i < 4; i++) circle(ctx, mx - 34 + i * 23, 341, 4.6, '#ffd98a');
  // mast and rigging
  strokeLine(ctx, mx, 330, mx, 232, '#5b3a29', 5);
  strokeLine(ctx, mx, 236, mx - 54, 326, 'rgba(244,234,216,0.75)', 1.8);
  strokeLine(ctx, mx, 236, mx + 56, 326, 'rgba(244,234,216,0.75)', 1.8);
  // main sail (the difference: plain cream vs coral stripes)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(mx + 4, 240); ctx.lineTo(mx + 4, 322); ctx.lineTo(mx + 52, 322);
  ctx.quadraticCurveTo(mx + 20, 282, mx + 4, 240);
  ctx.closePath(); ctx.clip();
  fillRect(ctx, mx, 236, 58, 90, '#fff3da');
  if (stripedSail) {
    for (let i = 0; i < 3; i++) fillRect(ctx, mx, 256 + i * 24, 58, 11, '#ff7a59');
  }
  ctx.restore();
  // fore sail
  ctx.beginPath();
  ctx.moveTo(mx - 4, 248); ctx.lineTo(mx - 4, 322); ctx.lineTo(mx - 44, 322);
  ctx.quadraticCurveTo(mx - 18, 288, mx - 4, 248);
  ctx.closePath();
  ctx.fillStyle = '#ffe3ba'; ctx.fill();
  // pennant + lantern at the stern
  triangle(ctx, mx, 232, mx + 26, 238, mx, 245, '#2ec4b6');
  paperLantern(ctx, mx - 46, 310, 9, '#ffb35c');
  // fisher silhouette
  circle(ctx, mx + 22, 308, 7, '#33415e');
  roundRect(ctx, mx + 15, 314, 14, 14, 5, '#33415e');
  ellipse(ctx, mx + 22, 303, 11, 3.4, '#c94f38'); // hat brim
}

function drawRowboat(ctx) {
  const bx = 392;
  ellipse(ctx, bx, 356, 52, 6, 'rgba(255,170,110,0.22)');
  polygon(ctx, [[bx - 50, 332], [bx + 52, 332], [bx + 36, 352], [bx - 34, 352]], '#2e7d8c');
  fillRect(ctx, bx - 50, 326, 102, 8, '#3a9db0');
  strokeLine(ctx, bx - 8, 326, bx - 8, 272, '#5b3a29', 4); // little mast
  triangle(ctx, bx - 8, 274, bx - 8, 296, bx + 24, 296, '#ffd98a'); // flag sail
  // crates and a coiled rope aboard
  roundRect(ctx, bx - 38, 306, 24, 20, 2, '#b07a4a');
  strokeLine(ctx, bx - 38, 316, bx - 14, 316, '#8a5a34', 2.4);
  strokeArc(ctx, bx + 26, 320, 9, 0, Math.PI * 2, '#e8d3a8', 3);
  strokeArc(ctx, bx + 26, 320, 5, 0, Math.PI * 2, '#e8d3a8', 2.4);
  paperLantern(ctx, bx + 42, 306, 8, '#ff8a7a');
  strokeLine(ctx, bx + 42, 326, bx + 42, 316, '#5b3a29', 3);
}

function drawDock(ctx, changed) {
  // plank deck across the foreground
  gradientWash(ctx, 0, 376, SCENE_W, 44, '#7a5238', '#5f3f2a');
  for (let x = 8; x < SCENE_W; x += 46) strokeLine(ctx, x, 378, x - 6, 420, 'rgba(40,24,14,0.5)', 3);
  fillRect(ctx, 0, 374, SCENE_W, 5, '#96684a');
  // posts into the water
  for (const x of [36, 150, 300, 440, 530]) fillRect(ctx, x, 356, 10, 24, '#4e3423');

  // fish-market sign on a post (the difference: the word)
  strokeLine(ctx, 74, 408, 74, 366, '#4e3423', 6);
  roundRect(ctx, 34, 332, 80, 38, 7, '#fff3da');
  roundRect(ctx, 34, 332, 80, 38, 7, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(34, 332, 80, 38, 7); ctx.stroke();
  drawText(ctx, changed.has('sign-word') ? 'CRAB' : 'FISH', 74, 346, 19, '#c94f38');
  // little fish doodle under the word
  ellipse(ctx, 66, 361, 10, 4.6, '#2e9db0');
  triangle(ctx, 75, 361, 83, 356, 83, 366, '#2e9db0');
  circle(ctx, 60, 360, 1.7, '#22304a');

  // barrels and crates, left of the cat
  for (const [x, c] of [[150, '#96684a'], [182, '#a8744e']]) {
    roundRect(ctx, x, 384, 28, 34, 7, c);
    strokeLine(ctx, x + 1, 394, x + 27, 394, '#5f3f2a', 3);
    strokeLine(ctx, x + 1, 408, x + 27, 408, '#5f3f2a', 3);
  }
  roundRect(ctx, 120, 392, 30, 26, 2, '#b07a4a');
  strokeLine(ctx, 120, 392, 150, 418, '#8a5a34', 2.6);
  strokeLine(ctx, 150, 392, 120, 418, '#8a5a34', 2.6);

  // the dock cat (the difference: present or gone)
  if (!changed.has('dock-cat')) {
    ellipse(ctx, 268, 416, 30, 5, 'rgba(0,0,0,0.25)');
    sittingCat(ctx, 268, 416, 0.92, '#e8913a', '#ffe3ba');
  } else {
    // empty cushion where the cat sat
    ellipse(ctx, 268, 412, 26, 8, '#c94f38');
    ellipse(ctx, 268, 409, 21, 6, '#e2604a');
  }

  // stacked crates right (the difference: painted star)
  roundRect(ctx, 420, 388, 34, 30, 2, '#b07a4a');
  roundRect(ctx, 452, 388, 34, 30, 2, '#a8744e');
  roundRect(ctx, 436, 360, 34, 28, 2, '#96684a');
  for (const [x, y, w, h] of [[420, 388, 34, 30], [452, 388, 34, 30], [436, 360, 34, 28]]) {
    strokeLine(ctx, x, y, x + w, y + h, 'rgba(95,63,42,0.7)', 2.4);
    strokeLine(ctx, x + w, y, x, y + h, 'rgba(95,63,42,0.7)', 2.4);
  }
  if (!changed.has('crate-star')) star(ctx, 469, 403, 10, '#ffd98a');
  else star(ctx, 469, 403, 10, 'rgba(0,0,0,0)');

  // lantern posts framing the dock
  for (const x of [318, 524]) {
    strokeLine(ctx, x, 414, x, 352, '#33415e', 5);
    paperLantern(ctx, x, 340, 11, x === 318 ? '#ffb35c' : '#8ff0e2');
  }
  // coiled rope + bucket near the sign
  strokeArc(ctx, 228, 408, 13, 0, Math.PI * 2, '#e8d3a8', 4);
  strokeArc(ctx, 228, 408, 7, 0, Math.PI * 2, '#d9c08e', 3);
  polygon(ctx, [[336, 396], [358, 396], [354, 418], [340, 418]], '#2e9db0');
  strokeArc(ctx, 347, 396, 11, Math.PI, Math.PI * 2, '#22304a', 2.6);
}

export function paintHarbor(ctx, changed) {
  // dusk sky
  gradientWash(ctx, 0, 0, SCENE_W, 300, '#2c2f5e', '#7a4a7e');
  gradientWash(ctx, 0, 170, SCENE_W, 130, 'rgba(255,140,90,0)', 'rgba(255,140,90,0.55)');
  scatterStars(ctx, 11, 46, 150);
  drawMoon(ctx, changed.has('moon-shape'));
  // low sun glow on the horizon
  glow(ctx, 250, 292, 130, 'rgba(255,150,90,0.55)');
  circle(ctx, 250, 296, 30, '#ffb35c');

  // gulls (one is the difference)
  drawGull(ctx, 196, 96, 0.9);
  drawGull(ctx, 252, 128, 0.7, '#e8dcc4');
  if (!changed.has('missing-gull')) drawGull(ctx, 322, 74, 1.05);
  drawGull(ctx, 402, 118, 0.65, '#e8dcc4');

  // distant headland + shore houses
  polygon(ctx, [[0, 268], [90, 226], [210, 250], [330, 232], [452, 262], [560, 244], [560, 306], [0, 306]], '#3d3a63');
  drawShoreHouse(ctx, 18, 292, 64, 58, '#e8b48a', '#a84a3a', [0, 3]);
  drawShoreHouse(ctx, 92, 296, 56, 70, '#f2d5a0', '#7a4a7e', [1, 2]);
  drawShoreHouse(ctx, 300, 294, 60, 62, '#d99a7a', '#5c6e9e', [0, 2]);
  drawShoreHouse(ctx, 368, 290, 50, 52, '#eecfa8', '#a84a3a', [3]);
  // pine silhouettes between houses
  for (const [x, s] of [[162, 1], [186, 0.8], [282, 0.9], [432, 0.85]]) {
    triangle(ctx, x - 13 * s, 292, x, 292 - 52 * s, x + 13 * s, 292, '#2c4a4e');
    triangle(ctx, x - 10 * s, 268, x, 268 - 40 * s, x + 10 * s, 268, '#35605e');
  }

  // sea
  gradientWash(ctx, 0, 296, SCENE_W, 84, '#4a5a8c', '#2c3a66');
  const rnd = seededRandom(77);
  for (let i = 0; i < 60; i++) {
    const x = rnd() * SCENE_W;
    const y = 302 + rnd() * 70;
    const len = 8 + rnd() * 22;
    strokeLine(ctx, x, y, x + len, y, rnd() > 0.6 ? 'rgba(255,190,130,0.5)' : 'rgba(190,214,255,0.35)', 2.2);
  }
  // sun path glitter
  for (let i = 0; i < 16; i++) {
    const y = 302 + i * 4.6;
    const w = 14 + rnd() * 34;
    strokeLine(ctx, 250 - w / 2 + (rnd() - 0.5) * 16, y, 250 + w / 2, y, 'rgba(255,190,120,0.65)', 2.6);
  }

  drawLighthouse(ctx, !changed.has('lighthouse-lamp'));
  drawSailboat(ctx, changed.has('sail-stripes'));
  drawRowboat(ctx);
  drawDock(ctx, changed);
}
