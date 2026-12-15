// paint-square.js — Scene 4: "Clocktower Square at Dawn".
// A clock tower, café awnings, a fountain, pigeons, a bicycle and
// a hot-air balloon drifting over the rooftops.

import {
  SCENE_W, SCENE_H, seededRandom, fillRect, roundRect, circle, ellipse,
  triangle, polygon, strokeLine, strokeArc, gradientWash, glow, drawText,
  star, paperLantern, leafySprig, flower,
} from './painter.js';

function townhouse(ctx, x, w, topY, wall, roof, litSet) {
  fillRect(ctx, x, topY, w, 366 - topY, wall);
  polygon(ctx, [[x - 8, topY], [x + w / 2, topY - 44], [x + w + 8, topY]], roof);
  fillRect(ctx, x + w - 30, topY - 52, 14, 30, '#8a5a44');
  ellipse(ctx, x + w - 23, topY - 60, 9, 6, 'rgba(255,255,255,0.75)');
  ellipse(ctx, x + w - 14, topY - 72, 12, 7, 'rgba(255,255,255,0.6)');
  const cols = 3;
  const rows = Math.max(2, Math.floor((330 - topY) / 52));
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const wx = x + 18 + i * ((w - 52) / (cols - 1));
      const wy = topY + 22 + j * 52;
      const lit = litSet.has(`${i},${j}`);
      roundRect(ctx, wx, wy, 24, 34, 9, lit ? '#ffd98a' : '#5c6e8c');
      strokeLine(ctx, wx + 12, wy, wx + 12, wy + 34, 'rgba(34,48,74,0.5)', 2.4);
      strokeLine(ctx, wx, wy + 17, wx + 24, wy + 17, 'rgba(34,48,74,0.5)', 2.4);
      // flower box under some windows
      if ((i + j) % 2 === 0) {
        roundRect(ctx, wx - 3, wy + 34, 30, 9, 3, '#8a5a34');
        for (let f = 0; f < 4; f++) flower(ctx, wx + 3 + f * 7, wy + 33, 4.6, ['#f27aa8', '#ffd94d', '#ff8a5c'][f % 3]);
      }
    }
  }
}

function clockTower(ctx, changed) {
  const cx = 280;
  // tower body
  fillRect(ctx, cx - 42, 150, 84, 216, '#e8c9a0');
  fillRect(ctx, cx - 42, 150, 14, 216, 'rgba(160,110,70,0.35)');
  for (let y = 176; y < 366; y += 30) strokeLine(ctx, cx - 42, y, cx + 42, y, 'rgba(160,110,70,0.35)', 2.4);
  // arched doorway + windows
  roundRect(ctx, cx - 17, 312, 34, 54, 16, '#5b3a29');
  circle(ctx, cx + 9, 342, 3, '#ffc24b');
  roundRect(ctx, cx - 11, 246, 22, 36, 10, '#ffd98a');
  roundRect(ctx, cx - 11, 196, 22, 30, 10, '#5c6e8c');
  // belfry + spire
  fillRect(ctx, cx - 48, 138, 96, 14, '#a85f3e');
  fillRect(ctx, cx - 34, 76, 68, 64, '#f2d5a0');
  roundRect(ctx, cx - 24, 88, 20, 40, 9, '#33415e');
  roundRect(ctx, cx + 4, 88, 20, 40, 9, '#33415e');
  ellipse(ctx, cx - 14, 104, 6, 9, '#ffc24b'); // bells
  ellipse(ctx, cx + 14, 104, 6, 9, '#ffc24b');
  polygon(ctx, [[cx - 44, 78], [cx, 14], [cx + 44, 78]], '#2e7d8c');
  strokeLine(ctx, cx, 14, cx, -2 + 16, '#33415e', 3.4);
  // pennant flag (its colour is a difference)
  triangle(ctx, cx, 16, cx, 36, cx + 34, 26, changed.has('tower-flag') ? '#2ec4b6' : '#ff7a59');
  circle(ctx, cx, 14, 4.5, '#ffc24b');
  // the clock face (the time is a difference)
  glow(ctx, cx, 190, 56, 'rgba(255,230,180,0.4)');
  circle(ctx, cx, 190, 37, '#a85f3e');
  circle(ctx, cx, 190, 32, '#fff7e8');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    strokeLine(ctx,
      cx + Math.cos(a) * (big ? 24 : 27), 190 + Math.sin(a) * (big ? 24 : 27),
      cx + Math.cos(a) * 30, 190 + Math.sin(a) * 30, '#33415e', big ? 3.4 : 2);
  }
  const hourAngle = changed.has('clock-time') ? -Math.PI * 0.72 : -Math.PI * 0.28;
  const minAngle = changed.has('clock-time') ? Math.PI * 0.42 : -Math.PI * 0.5;
  strokeLine(ctx, cx, 190, cx + Math.cos(hourAngle) * 17, 190 + Math.sin(hourAngle) * 17, '#22304a', 5);
  strokeLine(ctx, cx, 190, cx + Math.cos(minAngle) * 25, 190 + Math.sin(minAngle) * 25, '#22304a', 3.6);
  circle(ctx, cx, 190, 4.4, '#c94f38');
}

function balloon(ctx, changed) {
  const x = 96; const y = 74;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 40, 46, 0, 0, Math.PI * 2);
  ctx.clip();
  const stripes = changed.has('balloon-stripes')
    ? ['#2ec4b6', '#fff3da', '#7a5ca8', '#fff3da', '#2ec4b6']
    : ['#ff7a59', '#fff3da', '#ffc24b', '#fff3da', '#ff7a59'];
  for (let i = 0; i < 5; i++) fillRect(ctx, x - 40 + i * 16, y - 48, 16, 96, stripes[i]);
  gradientWash(ctx, x - 40, y - 48, 80, 96, 'rgba(255,255,255,0.22)', 'rgba(90,40,60,0.20)');
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(x, y, 40, 46, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(90,50,60,0.45)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  strokeLine(ctx, x - 22, y + 38, x - 12, y + 62, '#7a5a3e', 2.6);
  strokeLine(ctx, x + 22, y + 38, x + 12, y + 62, '#7a5a3e', 2.6);
  roundRect(ctx, x - 15, y + 60, 30, 20, 3, '#a8744e');
  strokeLine(ctx, x - 15, y + 67, x + 15, y + 67, '#7a5a3e', 2.4);
  strokeLine(ctx, x - 15, y + 74, x + 15, y + 74, '#7a5a3e', 2.4);
  circle(ctx, x, y + 56, 6, '#f2c49b'); // tiny pilot
  ellipse(ctx, x, y + 51, 8, 3, '#c94f38');
}

function cafeFront(ctx, changed) {
  // shopfront with striped awning (its colour is a difference)
  fillRect(ctx, 22, 268, 148, 98, '#f7e3c2');
  roundRect(ctx, 34, 300, 52, 52, 4, '#bfe0ea');
  roundRect(ctx, 98, 300, 52, 52, 4, '#bfe0ea');
  strokeLine(ctx, 60, 300, 60, 352, 'rgba(34,48,74,0.4)', 3);
  strokeLine(ctx, 124, 300, 124, 352, 'rgba(34,48,74,0.4)', 3);
  // cakes in the window
  for (let i = 0; i < 3; i++) {
    roundRect(ctx, 40 + i * 16, 336, 13, 10, 2, ['#f2a7c3', '#ffd98a', '#8fd45e'][i]);
    circle(ctx, 46 + i * 16, 334, 3, '#e2604a');
  }
  const awn = changed.has('cafe-awning') ? '#7a5ca8' : '#2e9db0';
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(16, 268); ctx.lineTo(176, 268); ctx.lineTo(188, 300); ctx.lineTo(4, 300);
  ctx.closePath(); ctx.clip();
  for (let i = 0; i < 9; i++) fillRect(ctx, 4 + i * 21, 266, 21, 36, i % 2 === 0 ? awn : '#fff3da');
  ctx.restore();
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.arc(14 + i * 21, 300, 10.5, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? awn : '#fff3da';
    ctx.fill();
  }
  drawText(ctx, 'CAFÉ LUNE', 96, 284, 17, '#fff7e8');
  // pavement tables with umbrellas
  for (const tx of [52, 132]) {
    strokeLine(ctx, tx, 366, tx, 330, '#7a5a3e', 3.4);
    triangle(ctx, tx - 30, 334, tx, 308, tx + 30, 334, tx === 52 ? '#ff8a5c' : '#ffc24b');
    ellipse(ctx, tx, 362, 20, 5, '#fff7e8');
    fillRect(ctx, tx - 2, 362, 4, 14, '#7a5a3e');
    circle(ctx, tx - 8, 357, 4, '#c94f38');
    circle(ctx, tx + 9, 357, 4, '#2e9db0');
  }
}

function bookshopFront(ctx, changed) {
  fillRect(ctx, 390, 268, 148, 98, '#e3d3f2');
  roundRect(ctx, 402, 302, 56, 50, 4, '#cfe0f2');
  roundRect(ctx, 470, 302, 38, 64, 6, '#5b3a29');
  circle(ctx, 478, 336, 3, '#ffc24b');
  // book spines in the window
  const cols = ['#e2604a', '#2ec4b6', '#ffc24b', '#7a5ca8', '#3f9e63', '#f2a7c3'];
  for (let i = 0; i < 6; i++) {
    fillRect(ctx, 406 + i * 8.6, 318 + (i % 3) * 3, 7, 30 - (i % 3) * 3, cols[i]);
  }
  fillRect(ctx, 404, 348, 52, 4, '#8a5a34');
  // hanging sign (the word is a difference)
  strokeLine(ctx, 430, 268, 430, 252, '#33415e', 3);
  strokeLine(ctx, 494, 268, 494, 252, '#33415e', 3);
  roundRect(ctx, 404, 222, 116, 34, 9, '#33415e');
  ctx.strokeStyle = '#ffc24b'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.roundRect(404, 222, 116, 34, 9); ctx.stroke();
  drawText(ctx, changed.has('shop-sign') ? 'CAKES' : 'BOOKS', 462, 240, 22, '#ffd98a');
  // crates of books outside
  roundRect(ctx, 398, 368, 34, 26, 2, '#b07a4a');
  for (let i = 0; i < 4; i++) fillRect(ctx, 402 + i * 8, 356 + (i % 2) * 3, 6.4, 14, cols[(i + 2) % 6]);
}

function fountain(ctx, changed) {
  const cx = 280;
  ellipse(ctx, cx, 384, 96, 15, 'rgba(0,0,0,0.22)');
  // basin
  polygon(ctx, [[cx - 88, 348], [cx + 88, 348], [cx + 72, 382], [cx - 72, 382]], '#8fa3c4');
  ellipse(ctx, cx, 348, 88, 15, '#b8cbe8');
  ellipse(ctx, cx, 348, 76, 11.5, '#7fd4e8');
  // centre column + upper bowl
  fillRect(ctx, cx - 9, 296, 18, 52, '#8fa3c4');
  polygon(ctx, [[cx - 38, 300], [cx + 38, 300], [cx + 26, 316], [cx - 26, 316]], '#a8bde0');
  ellipse(ctx, cx, 300, 38, 8, '#7fd4e8');
  circle(ctx, cx, 288, 9, '#a8bde0');
  star(ctx, cx, 274, 9, '#ffc24b');
  if (!changed.has('fountain-jets')) {
    // arcing jets of water
    ctx.strokeStyle = 'rgba(190,235,255,0.9)';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      for (const reach of [52, 72]) {
        ctx.beginPath();
        ctx.moveTo(cx, 282);
        ctx.quadraticCurveTo(cx + dir * reach * 0.55, 262, cx + dir * reach, 344);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(cx + dir * 30, 306);
      ctx.quadraticCurveTo(cx + dir * 56, 318, cx + dir * 66, 346);
      ctx.stroke();
    }
    const rnd = seededRandom(9);
    for (let i = 0; i < 22; i++) {
      circle(ctx, cx + (rnd() - 0.5) * 150, 300 + rnd() * 46, 1.8 + rnd() * 1.8, 'rgba(220,245,255,0.9)');
    }
  } else {
    // still water: only ripple rings
    strokeArc(ctx, cx - 34, 348, 16, 0.1, Math.PI - 0.1, 'rgba(255,255,255,0.8)', 2.6);
    strokeArc(ctx, cx + 38, 350, 12, 0.1, Math.PI - 0.1, 'rgba(255,255,255,0.8)', 2.6);
  }
  // coins glinting in the basin
  for (const dx of [-48, -18, 22, 52]) circle(ctx, cx + dx, 350, 3, '#ffd94d');
}

function pigeon(ctx, x, y, body = '#9db2d0') {
  ellipse(ctx, x, y, 13, 9, body, -0.25);
  circle(ctx, x + 11, y - 8, 6, body);
  triangle(ctx, x + 16, y - 9, x + 22, y - 6.5, x + 16, y - 4.5, '#ff9d4d');
  circle(ctx, x + 12.5, y - 9, 1.6, '#22304a');
  ellipse(ctx, x - 2, y - 2, 9, 5.5, 'rgba(70,90,130,0.55)', -0.4);
  triangle(ctx, x - 12, y + 2, x - 24, y + 8, x - 10, y + 8, 'rgba(70,90,130,0.8)');
  strokeLine(ctx, x - 2, y + 8, x - 2, y + 14, '#e2604a', 2.2);
  strokeLine(ctx, x + 4, y + 8, x + 4, y + 14, '#e2604a', 2.2);
}

function bicycle(ctx, changed) {
  const y = 388;
  for (const wx of [404, 462]) {
    ctx.beginPath();
    ctx.arc(wx, y, 21, 0, Math.PI * 2);
    ctx.strokeStyle = '#33415e';
    ctx.lineWidth = 4;
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      strokeLine(ctx, wx, y, wx + Math.cos(a) * 19, y + Math.sin(a) * 19, 'rgba(120,140,170,0.8)', 1.8);
    }
    circle(ctx, wx, y, 3.4, '#33415e');
  }
  // frame
  strokeLine(ctx, 404, y, 428, y - 30, '#e2604a', 5);
  strokeLine(ctx, 428, y - 30, 452, y - 34, '#e2604a', 5);
  strokeLine(ctx, 452, y - 34, 462, y, '#e2604a', 5);
  strokeLine(ctx, 428, y - 30, 436, y - 4, '#e2604a', 5);
  strokeLine(ctx, 436, y - 4, 404, y, '#e2604a', 4);
  strokeLine(ctx, 436, y - 4, 452, y - 34, '#e2604a', 4);
  circle(ctx, 436, y - 4, 6, '#33415e');
  // saddle + handlebars
  ellipse(ctx, 426, y - 36, 11, 4.4, '#5b3a29');
  strokeLine(ctx, 452, y - 34, 456, y - 48, '#33415e', 4);
  strokeArc(ctx, 458, y - 50, 8, Math.PI * 0.9, Math.PI * 2.1, '#33415e', 3.6);
  // front basket (its flowers are a difference)
  polygon(ctx, [[458, y - 44], [486, y - 44], [481, y - 22], [463, y - 22]], '#b07a4a');
  for (let i = 0; i < 3; i++) strokeLine(ctx, 460, y - 38 + i * 6, 484, y - 38 + i * 6, 'rgba(95,63,42,0.65)', 2.2);
  if (!changed.has('basket-flowers')) {
    flower(ctx, 464, y - 48, 7.5, '#f27aa8');
    flower(ctx, 474, y - 52, 8.5, '#ffd94d');
    flower(ctx, 483, y - 47, 7, '#ff8a5c');
    leafySprig(ctx, 472, y - 44, 16, -Math.PI / 2 + 0.4, '#3f9e63');
  } else {
    // a baguette instead of flowers
    ellipse(ctx, 472, y - 52, 20, 6, '#e8b48a', -0.5);
    for (const f of [-0.5, 0, 0.5]) {
      strokeLine(ctx, 472 + f * 22 - 3, y - 58 - f * 10, 472 + f * 22 + 3, y - 50 - f * 10, '#c98a5e', 2.6);
    }
  }
}

function lampPost(ctx, x, lit) {
  strokeLine(ctx, x, 402, x, 322, '#33415e', 6);
  ellipse(ctx, x, 404, 14, 4, 'rgba(0,0,0,0.25)');
  if (lit) glow(ctx, x, 306, 44, 'rgba(255,214,140,0.65)');
  polygon(ctx, [[x - 13, 322], [x + 13, 322], [x + 9, 292], [x - 9, 292]], lit ? '#ffe29a' : '#5c6e8c');
  polygon(ctx, [[x - 16, 292], [x, 278], [x + 16, 292]], '#33415e');
  circle(ctx, x, 276, 3.6, '#ffc24b');
  strokeLine(ctx, x, 292, x, 322, 'rgba(34,48,74,0.6)', 2.6);
}

export function paintSquare(ctx, changed) {
  // dawn sky
  gradientWash(ctx, 0, 0, SCENE_W, 300, '#7a6bb0', '#f2b48a');
  gradientWash(ctx, 0, 200, SCENE_W, 130, 'rgba(255,170,120,0)', 'rgba(255,170,120,0.5)');
  glow(ctx, 280, 330, 170, 'rgba(255,190,130,0.5)');
  // early birds
  for (const [x, y, s] of [[180, 66, 0.7], [228, 48, 0.55], [392, 60, 0.65], [448, 88, 0.5]]) {
    strokeArc(ctx, x - 8 * s, y, 8 * s, Math.PI * 1.1, Math.PI * 1.9, 'rgba(60,50,90,0.8)', 2.6);
    strokeArc(ctx, x + 8 * s, y, 8 * s, Math.PI * 1.1, Math.PI * 1.9, 'rgba(60,50,90,0.8)', 2.6);
  }
  balloon(ctx, changed);

  // townhouses (one right-hand window's light is a difference)
  const rightLit = new Set(['0,0', '1,1', '2,0']);
  if (changed.has('lit-window')) rightLit.add('2,1');
  townhouse(ctx, 6, 168, 150, '#e8a88a', '#7a4a6e', new Set(['0,1', '2,0', '1,2']));
  townhouse(ctx, 386, 168, 150, '#a8c4e0', '#5c4a7e', rightLit);
  clockTower(ctx, changed);

  // bunting across the square
  for (const [x1, y1, x2, y2] of [[170, 196, 240, 222], [320, 222, 392, 196]]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 26, x2, y2);
    ctx.strokeStyle = 'rgba(60,50,90,0.7)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    const cols = ['#ff7a59', '#ffc24b', '#2ec4b6', '#f2a7c3', '#8fd45e'];
    for (let i = 0; i < 5; i++) {
      const t = (i + 0.5) / 5;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 26) + t * t * y2;
      triangle(ctx, x - 8, y, x + 8, y, x, y + 17, cols[i]);
    }
  }

  cafeFront(ctx, changed);
  bookshopFront(ctx, changed);

  // apple tree between café and tower (the apples are a difference)
  strokeLine(ctx, 196, 392, 192, 300, '#7a5a3e', 13);
  strokeLine(ctx, 193, 322, 168, 282, '#7a5a3e', 8);
  strokeLine(ctx, 194, 314, 222, 276, '#7a5a3e', 8);
  for (const [x, y, r, c] of [
    [196, 238, 52, '#3f9e63'], [158, 262, 38, '#57b877'], [234, 260, 40, '#2e7d5b'],
    [196, 206, 40, '#43b878'], [166, 224, 32, '#57c98a'], [228, 222, 32, '#3f9e63'],
  ]) circle(ctx, x, y, r, c);
  if (!changed.has('tree-apples')) {
    const rnd = seededRandom(17);
    for (let i = 0; i < 14; i++) {
      const a = rnd() * Math.PI * 2;
      const d = 14 + rnd() * 44;
      const x = 196 + Math.cos(a) * d;
      const y = 238 + Math.sin(a) * d * 0.82;
      circle(ctx, x, y, 5.4, '#e2604a');
      circle(ctx, x - 1.8, y - 1.8, 1.8, 'rgba(255,255,255,0.7)');
    }
  }
  ellipse(ctx, 196, 396, 44, 7, 'rgba(0,0,0,0.2)');
  roundRect(ctx, 172, 384, 48, 12, 4, '#8a5a34'); // bench under the tree
  fillRect(ctx, 178, 396, 6, 12, '#5f3f2a');
  fillRect(ctx, 208, 396, 6, 12, '#5f3f2a');

  // plaza cobbles
  gradientWash(ctx, 0, 366, SCENE_W, 54, '#c9a888', '#a8886a');
  const rnd = seededRandom(67);
  for (let i = 0; i < 52; i++) {
    ellipse(ctx, rnd() * SCENE_W, 372 + rnd() * 44, 15 + rnd() * 14, 5, 'rgba(120,90,60,0.22)');
  }
  ellipse(ctx, 280, 398, 190, 17, 'rgba(255,220,180,0.28)');

  fountain(ctx, changed);
  lampPost(ctx, 52, !changed.has('lamp-lit'));
  lampPost(ctx, 508, true);
  bicycle(ctx, changed);

  // pigeons pecking by the fountain (one is a difference)
  pigeon(ctx, 168, 390);
  if (!changed.has('missing-pigeon')) pigeon(ctx, 210, 382, '#b8c4dc');
  pigeon(ctx, 138, 402, '#8fa3c4');
  // scattered crumbs
  for (const [x, y] of [[188, 398], [222, 394], [156, 410], [240, 402]]) circle(ctx, x, y, 2.2, '#e8d3a8');

  // a small dog waiting by the fountain (the difference: gone)
  if (!changed.has('square-dog')) {
    ellipse(ctx, 352, 398, 20, 11, '#f2e3c8');
    circle(ctx, 370, 388, 10, '#f2e3c8');
    ellipse(ctx, 364, 382, 5, 9, '#c98a5e', 0.35);
    circle(ctx, 373, 387, 2, '#22304a');
    circle(ctx, 379, 391, 2.6, '#33415e');
    ellipse(ctx, 346, 394, 9, 7, '#e8b48a'); // patch
    strokeLine(ctx, 333, 394, 322, 382, '#f2e3c8', 6);
    for (const dx of [-13, -5, 9, 15]) fillRect(ctx, 352 + dx, 404, 6, 13, '#e8d9bc');
    roundRect(ctx, 358, 394, 14, 6, 3, '#e2604a');
    circle(ctx, 365, 402, 3, '#ffc24b');
  } else {
    // empty lead tied to the fountain rail
    strokeArc(ctx, 352, 402, 15, 0.2, Math.PI * 1.7, '#e2604a', 3.4);
  }

  // flower planters flanking the plaza
  for (const x of [96, 464]) {
    polygon(ctx, [[x - 26, 392], [x + 26, 392], [x + 20, 416], [x - 20, 416]], '#c96f4a');
    leafySprig(ctx, x - 10, 392, 24, -Math.PI / 2 - 0.5, '#3f9e63');
    leafySprig(ctx, x + 10, 392, 24, -Math.PI / 2 + 0.5, '#57b877');
    flower(ctx, x - 14, 374, 8, '#f27aa8');
    flower(ctx, x + 2, 366, 9, '#ffd94d');
    flower(ctx, x + 16, 376, 8, '#ff8a5c');
  }
  paperLantern(ctx, 330, 150, 9, '#ffb35c');
  paperLantern(ctx, 230, 150, 9, '#8ff0e2');
}
