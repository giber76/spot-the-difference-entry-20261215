// paint-greenhouse.js — Scene 3: "The Glasshouse".
// Arched glass, shelves of pots, a monstera on the potting table,
// hanging ferns, a butterfly, a snail and a cat in the sun patch.

import {
  SCENE_W, SCENE_H, seededRandom, fillRect, roundRect, circle, ellipse,
  triangle, polygon, strokeLine, strokeArc, gradientWash, glow, drawText,
  star, paperLantern, sittingCat, leafySprig, flower,
} from './painter.js';

function terracottaPot(ctx, x, baseY, w, body = '#c96f4a', stripe = null) {
  const h = w * 0.78;
  polygon(ctx, [[x - w / 2, baseY - h], [x + w / 2, baseY - h], [x + w * 0.38, baseY], [x - w * 0.38, baseY]], body);
  roundRect(ctx, x - w / 2 - 3, baseY - h - 9, w + 6, 11, 3, '#b25a38');
  if (stripe) fillRect(ctx, x - w * 0.44, baseY - h * 0.52, w * 0.88, 7, stripe);
  ellipse(ctx, x, baseY - h - 8, w / 2, 4, '#5f4632'); // soil
}

function leafyPlant(ctx, x, baseY, s, greens = ['#3f9e63', '#57b877', '#2e7d5b']) {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    leafySprig(ctx, x, baseY, (46 + (i % 3) * 12) * s, a, greens[i % 3]);
  }
}

function shelfUnit(ctx, x, w, boards) {
  for (const px of [x, x + w - 8]) fillRect(ctx, px, 168, 8, 228, '#7a5a3e');
  for (const y of boards) {
    roundRect(ctx, x - 6, y, w + 12, 10, 3, '#96684a');
    fillRect(ctx, x - 6, y + 7, w + 12, 3, 'rgba(60,38,20,0.4)');
  }
}

function hangingPlant(ctx, x, potY, vineColor = '#3f9e63') {
  strokeLine(ctx, x, 0, x, potY - 16, 'rgba(90,70,50,0.8)', 2.4);
  strokeLine(ctx, x, potY - 16, x - 17, potY, 'rgba(90,70,50,0.8)', 2);
  strokeLine(ctx, x, potY - 16, x + 17, potY, 'rgba(90,70,50,0.8)', 2);
  polygon(ctx, [[x - 20, potY], [x + 20, potY], [x + 13, potY + 24], [x - 13, potY + 24]], '#2e9db0');
  fillRect(ctx, x - 21, potY - 4, 42, 7, '#247d8c');
  // trailing vines with leaves
  const rnd = seededRandom(x * 7 + 3);
  for (let v = 0; v < 5; v++) {
    const vx = x - 16 + v * 8;
    const len = 34 + rnd() * 30;
    ctx.beginPath();
    ctx.moveTo(vx, potY + 2);
    ctx.quadraticCurveTo(vx + (rnd() - 0.5) * 16, potY + len * 0.6, vx + (rnd() - 0.5) * 10, potY + len);
    ctx.strokeStyle = vineColor;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    for (let i = 1; i <= 3; i++) {
      const t = i / 3.4;
      ellipse(ctx, vx + (rnd() - 0.5) * 10, potY + len * t, 7, 3.6, vineColor, rnd() * 2 - 1);
    }
  }
  leafySprig(ctx, x - 6, potY - 4, 26, -Math.PI / 2 - 0.5, '#57b877');
  leafySprig(ctx, x + 6, potY - 4, 26, -Math.PI / 2 + 0.5, '#3f9e63');
}

function monstera(ctx, x, baseY) {
  const leaves = [
    [-52, -96, 0.9, -0.7], [52, -100, 0.95, 0.7], [-24, -128, 1.05, -0.3],
    [26, -132, 1.1, 0.3], [0, -152, 1.15, 0], [-66, -56, 0.75, -1.0], [66, -60, 0.8, 1.0],
  ];
  for (const [dx, dy] of leaves) {
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + dx * 0.4, baseY + dy * 0.6, x + dx, baseY + dy);
    ctx.strokeStyle = '#2e7d5b';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  for (const [dx, dy, s, rot] of leaves) {
    ellipse(ctx, x + dx, baseY + dy, 30 * s, 24 * s, '#2f9e63', rot);
    ellipse(ctx, x + dx - 6 * s, baseY + dy - 6 * s, 20 * s, 15 * s, '#43b878', rot);
    // fenestration slits
    for (const f of [-0.45, 0, 0.45]) {
      strokeLine(
        ctx,
        x + dx + Math.cos(rot + f) * 8 * s, baseY + dy + Math.sin(rot + f) * 8 * s,
        x + dx + Math.cos(rot + f) * 26 * s, baseY + dy + Math.sin(rot + f) * 20 * s,
        'rgba(220,245,220,0.75)', 3.4 * s,
      );
    }
  }
}

function butterfly(ctx, x, y, wing) {
  ellipse(ctx, x - 13, y - 9, 14, 9, wing, -0.7);
  ellipse(ctx, x + 13, y - 9, 14, 9, wing, 0.7);
  ellipse(ctx, x - 11, y + 8, 11, 7.5, wing, 0.6);
  ellipse(ctx, x + 11, y + 8, 11, 7.5, wing, -0.6);
  circle(ctx, x - 14, y - 10, 3.4, 'rgba(255,255,255,0.85)');
  circle(ctx, x + 14, y - 10, 3.4, 'rgba(255,255,255,0.85)');
  ellipse(ctx, x, y, 4, 13, '#33415e');
  circle(ctx, x, y - 14, 4.6, '#33415e');
  strokeArc(ctx, x - 6, y - 20, 6, Math.PI * 0.9, Math.PI * 1.7, '#33415e', 2);
  strokeArc(ctx, x + 6, y - 20, 6, Math.PI * 1.3, Math.PI * 2.1, '#33415e', 2);
  circle(ctx, x - 11, y - 24, 2.4, '#33415e');
  circle(ctx, x + 11, y - 24, 2.4, '#33415e');
}

function snail(ctx, x, y) {
  ellipse(ctx, x, y, 17, 7, '#a8d8a0'); // body
  circle(ctx, x + 15, y - 6, 6, '#a8d8a0'); // head
  strokeLine(ctx, x + 17, y - 10, x + 21, y - 20, '#7ab873', 2.6);
  strokeLine(ctx, x + 13, y - 10, x + 13, y - 21, '#7ab873', 2.6);
  circle(ctx, x + 21, y - 21, 3, '#33415e');
  circle(ctx, x + 13, y - 22, 3, '#33415e');
  circle(ctx, x - 4, y - 12, 13, '#e8913a'); // shell
  strokeArc(ctx, x - 4, y - 12, 8.5, 0, Math.PI * 2, '#b25a38', 3);
  strokeArc(ctx, x - 4, y - 12, 4, 0, Math.PI * 2, '#b25a38', 2.6);
  circle(ctx, x + 17, y - 5, 1.6, '#33415e');
}

function wateringCan(ctx, x, baseY, body) {
  roundRect(ctx, x - 26, baseY - 40, 52, 40, 9, body);
  ellipse(ctx, x, baseY - 40, 26, 6, 'rgba(255,255,255,0.35)');
  // spout with rose head
  polygon(ctx, [[x - 24, baseY - 34], [x - 52, baseY - 56], [x - 44, baseY - 62], [x - 18, baseY - 44]], body);
  ellipse(ctx, x - 50, baseY - 60, 9, 6, '#33415e', -0.7);
  // handle
  strokeArc(ctx, x + 30, baseY - 22, 15, -Math.PI * 0.55, Math.PI * 0.55, body, 7);
  strokeArc(ctx, x, baseY - 44, 17, Math.PI, Math.PI * 2, body, 6);
  flower(ctx, x, baseY - 20, 9, '#fff3da');
  // droplets
  for (const [dx, dy] of [[-58, -44], [-64, -32], [-52, -28]]) {
    ellipse(ctx, x + dx, baseY + dy, 2.6, 4, '#7fd4e8');
  }
}

export function paintGreenhouse(ctx, changed) {
  // glasshouse light
  gradientWash(ctx, 0, 0, SCENE_W, SCENE_H, '#cfe8c8', '#f2e3ba');
  // garden blobs beyond the glass
  const rnd = seededRandom(31);
  for (let i = 0; i < 26; i++) {
    circle(ctx, rnd() * SCENE_W, 60 + rnd() * 300, 26 + rnd() * 44,
      ['rgba(120,190,120,0.35)', 'rgba(90,170,110,0.3)', 'rgba(170,220,150,0.4)'][i % 3]);
  }
  // sun + cloud through the glass (the cloud is a difference)
  glow(ctx, 486, 56, 74, 'rgba(255,230,160,0.8)');
  circle(ctx, 486, 56, 27, '#ffe29a');
  if (!changed.has('glass-cloud')) {
    ellipse(ctx, 112, 72, 40, 17, 'rgba(255,255,255,0.92)');
    ellipse(ctx, 140, 60, 30, 15, 'rgba(255,255,255,0.92)');
    ellipse(ctx, 84, 62, 24, 12, 'rgba(255,255,255,0.92)');
  }
  // arched pane frames
  ctx.strokeStyle = 'rgba(70,110,90,0.55)';
  ctx.lineWidth = 5;
  for (const x of [70, 175, 280, 385, 490]) {
    ctx.beginPath();
    ctx.moveTo(x, 420);
    ctx.lineTo(x, 130);
    ctx.quadraticCurveTo(x, 30, 280 + (x - 280) * 0.35, 12);
    ctx.stroke();
  }
  for (const y of [118, 218, 318]) strokeLine(ctx, 0, y, SCENE_W, y, 'rgba(70,110,90,0.4)', 4);
  // sun rays
  polygon(ctx, [[430, 0], [520, 0], [380, 420], [270, 420]], 'rgba(255,240,190,0.20)');
  polygon(ctx, [[540, 40], [560, 90], [470, 420], [410, 420]], 'rgba(255,240,190,0.16)');

  // tiled floor
  gradientWash(ctx, 0, 378, SCENE_W, 42, '#d9b48a', '#bd9668');
  for (let x = 0; x <= SCENE_W; x += 56) strokeLine(ctx, x, 378, x - 14, 420, 'rgba(120,85,50,0.45)', 3);
  strokeLine(ctx, 0, 399, SCENE_W, 399, 'rgba(120,85,50,0.45)', 3);
  ellipse(ctx, 452, 404, 62, 13, 'rgba(255,236,180,0.55)'); // sun patch for the cat

  // hanging sign (the word is a difference)
  strokeLine(ctx, 244, 34, 244, 62, '#7a5a3e', 3);
  strokeLine(ctx, 316, 34, 316, 62, '#7a5a3e', 3);
  roundRect(ctx, 216, 62, 128, 42, 10, '#2e7d5b');
  ctx.strokeStyle = '#1f5c40'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(216, 62, 128, 42, 10); ctx.stroke();
  drawText(ctx, changed.has('fern-sign') ? 'HERBS' : 'FERNS', 280, 84, 25, '#fff3da');
  leafySprig(ctx, 232, 92, 18, -0.7, '#8fd45e');
  leafySprig(ctx, 328, 92, 18, Math.PI + 0.7, '#8fd45e');

  // hanging plants (one pot is a difference)
  hangingPlant(ctx, 104, 128);
  if (!changed.has('hanging-pot')) hangingPlant(ctx, 196, 112, '#57b877');
  else {
    strokeLine(ctx, 196, 0, 196, 96, 'rgba(90,70,50,0.8)', 2.4);
    strokeArc(ctx, 196, 102, 7, Math.PI * 0.1, Math.PI * 1.5, '#7a5a3e', 3);
  }
  hangingPlant(ctx, 368, 122, '#2e7d5b');
  hangingPlant(ctx, 462, 140);

  // left shelves: big bloom (colour diff), pots, snail leaf (snail diff)
  shelfUnit(ctx, 26, 158, [252, 322]);
  leafyPlant(ctx, 84, 238, 0.95);
  terracottaPot(ctx, 84, 252, 46);
  flower(ctx, 58, 196, 15, changed.has('bloom-colour') ? '#ffd94d' : '#f27aa8');
  flower(ctx, 96, 182, 12, '#f2a7c3');
  flower(ctx, 116, 206, 11, '#e2607a');
  leafyPlant(ctx, 150, 240, 0.7, ['#57b877', '#3f9e63', '#8fd45e']);
  terracottaPot(ctx, 150, 252, 36, '#2e9db0');
  // lower-left shelf
  leafyPlant(ctx, 62, 308, 0.72);
  terracottaPot(ctx, 62, 322, 38);
  ellipse(ctx, 138, 300, 34, 13, '#43b878', -0.18); // big leaf the snail rides
  ellipse(ctx, 138, 296, 28, 9, '#57c98a', -0.18);
  if (!changed.has('snail')) snail(ctx, 150, 292);
  terracottaPot(ctx, 138, 322, 42, '#c96f4a', '#ffd98a');
  for (let i = 0; i < 3; i++) flower(ctx, 118 + i * 20, 282 - (i % 2) * 8, 8, ['#ffd94d', '#f2a7c3', '#ff8a5c'][i]);

  // right shelves: mushrooms (colour diff), jars, cactus
  shelfUnit(ctx, 382, 152, [282, 348]);
  // mushroom cluster on a log
  roundRect(ctx, 388, 268, 64, 15, 7, '#8a5a34');
  for (const [mx, s] of [[404, 1], [426, 0.75], [444, 0.9]]) {
    fillRect(ctx, mx - 4 * s, 268 - 14 * s, 8 * s, 15 * s, '#fff3da');
    ctx.beginPath();
    ctx.arc(mx, 268 - 13 * s, 13 * s, Math.PI, 0);
    ctx.fillStyle = changed.has('mushroom-colour') ? '#2e9db0' : '#e2604a';
    ctx.fill();
    circle(ctx, mx - 5 * s, 268 - 19 * s, 2.6 * s, '#fff3da');
    circle(ctx, mx + 4 * s, 268 - 23 * s, 2 * s, '#fff3da');
  }
  // seed jars + cactus with a flower
  for (let i = 0; i < 3; i++) {
    roundRect(ctx, 468 + i * 24, 252, 18, 30, 4, ['#ffd98a', '#f2a7c3', '#8fd45e'][i]);
    fillRect(ctx, 471 + i * 24, 246, 12, 7, '#7a5a3e');
  }
  leafyPlant(ctx, 420, 334, 0.78, ['#2e7d5b', '#43b878', '#57b877']);
  terracottaPot(ctx, 420, 348, 40, '#7a5ca8');
  roundRect(ctx, 482, 292, 20, 42, 10, '#3f9e63');
  roundRect(ctx, 468, 306, 12, 22, 6, '#3f9e63');
  roundRect(ctx, 504, 300, 12, 26, 6, '#3f9e63');
  flower(ctx, 492, 288, 9, '#ffd94d');
  terracottaPot(ctx, 492, 348, 38);

  // branch with a bird, entering from the right (bird is a difference)
  ctx.beginPath();
  ctx.moveTo(560, 168);
  ctx.quadraticCurveTo(520, 190, 470, 214);
  ctx.strokeStyle = '#7a5a3e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();
  leafySprig(ctx, 528, 182, 30, -2.4, '#57b877');
  leafySprig(ctx, 500, 198, 26, -2.9, '#3f9e63');
  if (!changed.has('branch-bird')) {
    ellipse(ctx, 486, 198, 15, 11, '#4a90d9', -0.35);
    ellipse(ctx, 482, 203, 10, 7, '#cfe6ff', -0.35);
    circle(ctx, 498, 188, 8.5, '#4a90d9');
    triangle(ctx, 505, 186, 516, 190, 505, 193, '#ff9d4d');
    circle(ctx, 500, 187, 1.9, '#22304a');
    ellipse(ctx, 482, 194, 11, 6, '#3570b0', -0.5); // wing
    triangle(ctx, 472, 206, 456, 220, 476, 214, '#3570b0'); // tail
    strokeLine(ctx, 488, 208, 488, 216, '#e8913a', 2.4);
    strokeLine(ctx, 494, 207, 494, 215, '#e8913a', 2.4);
  }

  // centre potting table + monstera (pot stripe colour is a difference)
  fillRect(ctx, 222, 348, 116, 10, '#96684a');
  for (const x of [232, 318]) fillRect(ctx, x, 358, 9, 42, '#7a5a3e');
  fillRect(ctx, 232, 384, 95, 7, '#7a5a3e');
  monstera(ctx, 280, 312);
  terracottaPot(ctx, 280, 348, 62, '#c96f4a', changed.has('pot-stripe') ? '#ff7a59' : '#2ec4b6');
  // seed packets + trowel on the table
  roundRect(ctx, 228, 322, 20, 26, 2, '#ffd98a');
  flower(ctx, 238, 333, 6, '#e2607a');
  roundRect(ctx, 312, 326, 18, 22, 2, '#8ff0e2');
  star(ctx, 321, 336, 5, '#2e7d5b');
  // pots under the table
  terracottaPot(ctx, 256, 400, 30, '#b25a38');
  terracottaPot(ctx, 292, 400, 24, '#2e9db0');

  // watering can (colour is a difference) + tools bucket
  wateringCan(ctx, 104, 408, changed.has('can-colour') ? '#e2604a' : '#2e9db0');
  polygon(ctx, [[176, 372], [206, 372], [201, 406], [181, 406]], '#7a5ca8');
  strokeLine(ctx, 186, 372, 180, 348, '#8a5a34', 5);
  triangle(ctx, 174, 348, 186, 348, 180, 334, '#9db2d0');
  strokeLine(ctx, 196, 372, 204, 350, '#8a5a34', 5);
  for (let i = 0; i < 3; i++) strokeLine(ctx, 198 + i * 5, 350, 196 + i * 6, 338, '#9db2d0', 3);

  // butterfly (wing colour is a difference)
  butterfly(ctx, 420, 140, changed.has('butterfly') ? '#f2a7c3' : '#7a5ca8');
  // a second, smaller butterfly that never changes
  butterfly(ctx, 150, 150, '#ff9d4d');

  // the sun-patch cat (the difference: gone)
  if (!changed.has('sun-cat')) sittingCat(ctx, 452, 408, 0.95, '#f2e3c8', '#fffaf0');
  else {
    ellipse(ctx, 452, 402, 30, 8, '#c94f38');
    ellipse(ctx, 452, 399, 24, 6, '#e2604a');
  }
  // string of tiny bulbs along the arch
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 60 + t * 440;
    const y = 128 - Math.sin(t * Math.PI) * 62;
    paperLantern(ctx, x, y + 16, 7.5, ['#ffb35c', '#8ff0e2', '#f2a7c3'][i % 3]);
  }
}
