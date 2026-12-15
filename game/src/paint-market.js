// paint-market.js — Scene 2: "The Night Market".
// Three striped stalls under strings of paper lanterns, shoppers,
// jars of spice, piles of fruit and a cat asleep on a roof.

import {
  SCENE_W, SCENE_H, seededRandom, fillRect, roundRect, circle, ellipse,
  triangle, polygon, strokeLine, strokeArc, gradientWash, glow, drawText,
  star, scatterStars, paperLantern, sittingCat, flower,
} from './painter.js';

function lanternString(ctx, y0, sag, count, seed, skipIndex = -1) {
  const rnd = seededRandom(seed);
  const colors = ['#ffb35c', '#ff8a7a', '#8ff0e2', '#ffd98a', '#f2a7c3'];
  // the sagging wire
  ctx.beginPath();
  ctx.moveTo(-6, y0);
  ctx.quadraticCurveTo(SCENE_W / 2, y0 + sag * 2, SCENE_W + 6, y0);
  ctx.strokeStyle = 'rgba(20,30,50,0.85)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / count;
    const x = -6 + (SCENE_W + 12) * t;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
    strokeLine(ctx, x, y, x, y + 7, 'rgba(20,30,50,0.85)', 2);
    paperLantern(ctx, x, y + 7 + 11, 10.5, colors[Math.floor(rnd() * colors.length)]);
  }
}

function stripedAwning(ctx, x, y, w, colorA, colorB) {
  // trapezoid canopy with scalloped front edge
  const topW = w - 36;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 18, y);
  ctx.lineTo(x + 18 + topW, y);
  ctx.lineTo(x + w, y + 42);
  ctx.lineTo(x, y + 42);
  ctx.closePath();
  ctx.clip();
  const stripeW = w / 8;
  for (let i = 0; i < 8; i++) {
    fillRect(ctx, x + i * stripeW, y - 2, stripeW + 1, 48, i % 2 === 0 ? colorA : colorB);
  }
  gradientWash(ctx, x, y, w, 44, 'rgba(255,255,255,0.16)', 'rgba(0,0,0,0.18)');
  ctx.restore();
  for (let i = 0; i < 8; i++) {
    const cx = x + (i + 0.5) * (w / 8);
    ctx.beginPath();
    ctx.arc(cx, y + 42, w / 16, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fill();
  }
  strokeLine(ctx, x + 18, y, x + 18 + topW, y, 'rgba(20,30,50,0.35)', 3);
}

function stallFrame(ctx, x, w, backColor) {
  fillRect(ctx, x + 8, 168, w - 16, 196, backColor); // shaded interior
  gradientWash(ctx, x + 8, 168, w - 16, 196, 'rgba(255,190,110,0.20)', 'rgba(0,0,0,0.28)');
  for (const px of [x + 4, x + w - 12]) fillRect(ctx, px, 158, 8, 210, '#5b3a29');
  // counter
  roundRect(ctx, x - 2, 322, w + 4, 16, 4, '#8a5a34');
  fillRect(ctx, x + 4, 338, w - 8, 34, '#6e4526');
  for (let i = 0; i < 5; i++) strokeLine(ctx, x + 16 + i * ((w - 32) / 4), 340, x + 16 + i * ((w - 32) / 4), 370, 'rgba(40,24,14,0.45)', 2.6);
  // hanging bulb inside
  strokeLine(ctx, x + w / 2, 172, x + w / 2, 196, '#22304a', 2.4);
  glow(ctx, x + w / 2, 204, 40, 'rgba(255,214,140,0.55)');
  circle(ctx, x + w / 2, 204, 7, '#ffe9b8');
}

function spiceJar(ctx, x, y, s, body, lid = '#5b3a29') {
  roundRect(ctx, x - 13 * s, y - 30 * s, 26 * s, 32 * s, 7 * s, body);
  ellipse(ctx, x, y - 30 * s, 13 * s, 4.6 * s, 'rgba(255,255,255,0.35)');
  roundRect(ctx, x - 9 * s, y - 40 * s, 18 * s, 9 * s, 3 * s, lid);
  roundRect(ctx, x - 8 * s, y - 20 * s, 16 * s, 12 * s, 3 * s, 'rgba(255,247,232,0.9)');
  star(ctx, x, y - 14 * s, 4.4 * s, '#c94f38');
}

function fruitPile(ctx, x, y, fruit, leaf = '#3f9e63') {
  // woven basket with a pyramid of fruit
  polygon(ctx, [[x - 34, y], [x + 34, y], [x + 27, y + 24], [x - 27, y + 24]], '#a8744e');
  for (let i = 0; i < 4; i++) strokeLine(ctx, x - 32 + i * 4, y + 6 + i * 5, x + 32 - i * 4, y + 6 + i * 5, 'rgba(95,63,42,0.6)', 2.2);
  const rows = [[-22, -8], [-8, -10], [7, -10], [21, -8], [-15, -21], [0, -23], [14, -21], [-6, -34], [7, -34]];
  for (const [dx, dy] of rows) {
    circle(ctx, x + dx, y + dy, 10, fruit);
    circle(ctx, x + dx - 3, y + dy - 3, 3, 'rgba(255,255,255,0.5)');
    ellipse(ctx, x + dx + 4, y + dy - 9, 5, 2.6, leaf, -0.6);
  }
}

function shopper(ctx, x, groundY, coat, hatColor, skin = '#f2c49b') {
  ellipse(ctx, x, groundY + 2, 22, 5, 'rgba(0,0,0,0.3)');
  // coat body
  polygon(ctx, [[x - 17, groundY], [x - 12, groundY - 58], [x + 12, groundY - 58], [x + 17, groundY]], coat);
  fillRect(ctx, x - 2.5, groundY - 58, 5, 58, 'rgba(0,0,0,0.18)');
  // scarf + head + hat
  roundRect(ctx, x - 11, groundY - 66, 22, 9, 4, '#ffd98a');
  circle(ctx, x, groundY - 78, 13, skin);
  ellipse(ctx, x, groundY - 88, 19, 5, hatColor);
  roundRect(ctx, x - 11, groundY - 104, 22, 17, 6, hatColor);
  fillRect(ctx, x - 11, groundY - 92, 22, 5, 'rgba(0,0,0,0.22)');
  circle(ctx, x - 4.5, groundY - 78, 1.8, '#22304a');
  circle(ctx, x + 4.5, groundY - 78, 1.8, '#22304a');
  strokeArc(ctx, x, groundY - 73, 4.5, 0.15 * Math.PI, 0.85 * Math.PI, '#a85f3e', 1.8);
  circle(ctx, x - 9, groundY - 73, 3.4, 'rgba(255,138,122,0.65)');
  circle(ctx, x + 9, groundY - 73, 3.4, 'rgba(255,138,122,0.65)');
  // shopping bag
  strokeLine(ctx, x + 14, groundY - 44, x + 26, groundY - 30, coat, 7);
  roundRect(ctx, x + 17, groundY - 32, 19, 24, 3, '#f2d5a0');
  flower(ctx, x + 26, groundY - 20, 6, '#f2a7c3');
}

export function paintMarket(ctx, changed) {
  gradientWash(ctx, 0, 0, SCENE_W, SCENE_H, '#123a44', '#0d2436');
  scatterStars(ctx, 23, 40, 120);
  // moon, top-left (the difference: crescent vs full)
  glow(ctx, 48, 48, 52, 'rgba(255,236,190,0.45)');
  circle(ctx, 48, 48, 21, '#ffeec2');
  if (!changed.has('market-moon')) circle(ctx, 60, 41, 17, '#16404c');
  else { circle(ctx, 41, 42, 3.6, '#ecd9a8'); circle(ctx, 55, 55, 2.8, '#ecd9a8'); }

  // rooftops behind the stalls
  polygon(ctx, [[0, 168], [70, 118], [150, 168]], '#1a2c42');
  polygon(ctx, [[400, 168], [478, 112], [560, 168]], '#1a2c42');
  roundRect(ctx, 452, 128, 16, 20, 2, '#ffd98a');
  roundRect(ctx, 52, 140, 14, 17, 2, '#33415e');

  // cat asleep on the right roof (the difference: gone)
  if (!changed.has('roof-cat')) sittingCat(ctx, 478, 142, 0.78, '#3c4a66', '#8fa3c4');

  // stalls
  stallFrame(ctx, 30, 162, '#4a3226');
  stallFrame(ctx, 205, 150, '#3d2c3a');
  stallFrame(ctx, 368, 162, '#2c3a33');

  // left stall goods: fruit + jars (fruit colour is a difference)
  fruitPile(ctx, 82, 300, changed.has('fruit-colour') ? '#8fd45e' : '#ff9d4d');
  fruitPile(ctx, 152, 302, '#e2607a');
  spiceJar(ctx, 44, 322, 0.8, '#c94f38');
  // shelves of bottles behind
  for (let i = 0; i < 5; i++) {
    const bx = 52 + i * 30;
    roundRect(ctx, bx, 238, 13, 30, 4, ['#2ec4b6', '#ffc24b', '#f2a7c3', '#8fd45e', '#ff8a7a'][i]);
    fillRect(ctx, bx + 4, 230, 5, 9, '#5b3a29');
  }
  fillRect(ctx, 44, 268, 140, 5, '#5b3a29');

  // centre stall: teapots, cups, hanging sign (the word is a difference)
  for (let i = 0; i < 3; i++) {
    const tx = 238 + i * 42;
    ellipse(ctx, tx, 306, 16, 13, ['#2e9db0', '#e2604a', '#7a5ca8'][i]);
    circle(ctx, tx, 292, 4.5, '#22304a');
    triangle(ctx, tx + 13, 300, tx + 24, 294, tx + 14, 308, ['#2e9db0', '#e2604a', '#7a5ca8'][i]);
    strokeArc(ctx, tx - 15, 304, 8, Math.PI * 0.5, Math.PI * 1.5, '#22304a', 3);
  }
  for (let i = 0; i < 4; i++) roundRect(ctx, 228 + i * 32, 252, 18, 13, 3, ['#ffd98a', '#8ff0e2', '#f2a7c3', '#fff3da'][i]);
  fillRect(ctx, 220, 266, 122, 5, '#5b3a29');
  strokeLine(ctx, 262, 176, 262, 188, '#22304a', 2.4);
  strokeLine(ctx, 298, 176, 298, 188, '#22304a', 2.4);
  roundRect(ctx, 240, 188, 80, 34, 8, '#fff3da');
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(240, 188, 80, 34, 8); ctx.stroke();
  drawText(ctx, changed.has('tea-sign') ? 'PIE' : 'TEA', 280, 206, 21, '#7a4a7e');

  // right stall: spice jars (the big jar's colour is a difference) + sacks
  spiceJar(ctx, 404, 322, 0.85, '#e8913a');
  spiceJar(ctx, 452, 322, 1.05, changed.has('jar-colour') ? '#8a5cc9' : '#ffc24b');
  spiceJar(ctx, 500, 322, 0.85, '#3f9e63');
  for (const [x, c] of [[392, '#c94f38'], [430, '#e8b48a'], [468, '#2e9db0'], [502, '#f2a7c3']]) {
    ellipse(ctx, x, 262, 17, 13, c);
    ellipse(ctx, x, 254, 12, 6, 'rgba(255,255,255,0.4)');
    polygon(ctx, [[x - 17, 264], [x + 17, 264], [x + 13, 282], [x - 13, 282]], '#a8744e');
  }
  fillRect(ctx, 374, 282, 150, 5, '#5b3a29');

  // awnings (left awning's colour is a difference)
  stripedAwning(ctx, 22, 126, 178, changed.has('awning-colour') ? '#2ec4b6' : '#e2604a', '#fff3da');
  stripedAwning(ctx, 197, 126, 166, '#7a5ca8', '#ffe9c4');
  stripedAwning(ctx, 360, 126, 178, '#2e9db0', '#fff3da');

  // flag on the centre stall pole (its colour is a difference)
  strokeLine(ctx, 358, 300, 358, 118, '#5b3a29', 4.5);
  triangle(ctx, 358, 120, 358, 146, 392, 133, changed.has('flag-colour') ? '#ffc24b' : '#ff7a59');
  circle(ctx, 358, 116, 4.5, '#ffc24b');

  // lantern strings + the big centre lantern (the difference: missing)
  lanternString(ctx, 26, 26, 9, 41);
  lanternString(ctx, 62, 20, 7, 43);
  if (!changed.has('big-lantern')) {
    strokeLine(ctx, 280, 44, 280, 62, 'rgba(20,30,50,0.9)', 2.6);
    paperLantern(ctx, 280, 86, 21, '#ff8a5c');
    star(ctx, 280, 86, 8, '#fff3da');
  }

  // cobbled ground
  gradientWash(ctx, 0, 372, SCENE_W, 48, '#2c3a52', '#1c2942');
  const rnd = seededRandom(55);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, rnd() * SCENE_W, 378 + rnd() * 38, 13 + rnd() * 12, 4.5, 'rgba(190,214,255,0.13)');
  }
  ellipse(ctx, 280, 392, 250, 16, 'rgba(255,190,110,0.10)');

  // shoppers (the middle one's hat colour is a difference)
  shopper(ctx, 120, 404, '#7a5ca8', '#ffc24b');
  shopper(ctx, 205, 408, '#c94f38', changed.has('hat-colour') ? '#2ec4b6' : '#33415e');
  shopper(ctx, 452, 404, '#2e7d8c', '#f2a7c3', '#c98a5e');
  // a small dog trotting by the right stall
  ellipse(ctx, 338, 398, 17, 10, '#e8b48a');
  circle(ctx, 354, 390, 8.5, '#e8b48a');
  ellipse(ctx, 350, 384, 4, 7, '#b07a4a', 0.4);
  circle(ctx, 357, 389, 1.7, '#22304a');
  strokeLine(ctx, 322, 394, 312, 384, '#e8b48a', 5);
  for (const dx of [-11, -4, 8, 14]) fillRect(ctx, 338 + dx, 404, 5, 12, '#d9a06e');
  roundRect(ctx, 344, 394, 12, 5, 2, '#e2604a');
}
