// Scenes 4-6: Bakery at Dawn, The Harbour, The Greenhouse.
// Same contract as scenes-a.js: has(id) is true only on the right panel,
// so each pair differs in exactly the twelve listed places.
import {
  INK, disc, ellipse, fillRounded, label, leafyTree, line, paperLantern, poly,
  ring, scatterStars, seededRandom, signBoard, sittingCat, skyGradient,
  steamSwirls, stringLights, stripedAwning, wallClock, woodenCrate,
} from './art-helpers.js';
import { PANEL_W, PANEL_H } from './scenes-a.js';

export function paintBakery(ctx, has) {
  skyGradient(ctx, PANEL_W, PANEL_H, '#f7c98b', '#f9e3bd');
  disc(ctx, 512, 76, 34, '#ffb35c');
  disc(ctx, 512, 76, 46, 'rgba(255,179,92,0.3)');
  for (const [x, y, s] of [[96, 70, 1], [250, 48, 0.8], [392, 88, 0.7]]) {
    ellipse(ctx, x, y, 44 * s, 17 * s, '#fff6e8');
    ellipse(ctx, x + 30 * s, y + 4 * s, 32 * s, 14 * s, '#fff6e8');
  }
  ctx.fillStyle = '#e8b07d';
  ctx.fillRect(0, 452, PANEL_W, 88);
  for (let i = 0; i < 8; i++) line(ctx, i * 82, 452, i * 82 - 30, 540, 'rgba(122,72,40,0.35)', 3);

  // Shopfront
  fillRounded(ctx, 70, 170, 440, 292, 12, '#fff3df');
  fillRounded(ctx, 70, 170, 440, 26, 12, '#c65b39');
  stripedAwning(ctx, 84, 214, 412, 46, has('awning') ? '#2b7fd4' : '#e6455a', '#fff6e8');
  signBoard(ctx, 290, 142, 300, 52, '#8a4b2a', has('sign') ? 'WARM & CRUSTY' : 'FRESH & CRUSTY', '#fff3df', 27);
  if (!has('bird')) {
    ellipse(ctx, 452, 104, 17, 12, '#2b7fd4');
    disc(ctx, 468, 96, 9, '#2b7fd4');
    poly(ctx, [[476, 96], [488, 100], [476, 104]], '#ffb35c');
    disc(ctx, 470, 94, 2.4, INK);
    poly(ctx, [[438, 102], [420, 92], [424, 110]], '#1c5d99');
    line(ctx, 450, 116, 450, 126, INK, 2.5);
    line(ctx, 460, 116, 460, 126, INK, 2.5);
  }

  // Window with shelves of bread
  fillRounded(ctx, 96, 278, 252, 160, 10, '#bfe3ea');
  ctx.strokeStyle = '#8a4b2a';
  ctx.lineWidth = 7;
  ctx.strokeRect(96, 278, 252, 160);
  line(ctx, 222, 278, 222, 438, '#8a4b2a', 6);
  const loaf = (x, y, s, scores) => {
    ellipse(ctx, x, y, 30 * s, 17 * s, '#d98e4a');
    ellipse(ctx, x, y - 4 * s, 26 * s, 13 * s, '#eda85c');
    for (let i = 0; i < scores; i++) line(ctx, x - 14 * s + i * 13 * s, y - 12 * s, x - 6 * s + i * 13 * s, y - 2 * s, '#b96f2e', 3);
  };
  fillRounded(ctx, 108, 342, 228, 8, 4, '#8a4b2a');
  loaf(150, 326, 1, has('loaf') ? 4 : 2);
  loaf(222, 326, 1, 3);
  loaf(294, 326, 1, 3);
  fillRounded(ctx, 108, 404, 228, 8, 4, '#8a4b2a');
  const croissants = has('croissant') ? 3 : 5;
  for (let i = 0; i < croissants; i++) {
    const x = 136 + i * 46;
    ctx.beginPath();
    ctx.arc(x, 392, 17, 0.35, Math.PI - 0.35);
    ctx.strokeStyle = '#c97b35';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.stroke();
    disc(ctx, x, 380, 6, '#e8a85c');
  }
  if (!has('cat')) sittingCat(ctx, 316, 300, 0.62, '#5d4037', '#ffd166');

  // Door + menu + clock
  fillRounded(ctx, 382, 278, 104, 184, 10, '#17877b');
  fillRounded(ctx, 396, 294, 76, 76, 8, '#bfe3ea');
  disc(ctx, 468, 386, 7, '#ffd166');
  signBoard(ctx, 434, 330, 76, 34, '#fff6e8', has('open') ? 'CLOSED' : 'OPEN', has('open') ? '#c0392b' : '#17877b', 17);
  wallClock(ctx, 434, 228, 26, has('clock') ? 1.9 : 5.8, has('clock') ? 4.2 : 0.6);

  // Counter cake + coffee + menu board
  fillRounded(ctx, 84, 462, 200, 14, 6, '#8a4b2a');
  line(ctx, 100, 476, 100, 522, '#6e4525', 9);
  line(ctx, 268, 476, 268, 522, '#6e4525', 9);
  ellipse(ctx, 150, 458, 52, 10, '#ffffff');
  fillRounded(ctx, 108, 414, 84, 42, 8, '#ff9ecb');
  fillRounded(ctx, 108, 414, 84, 14, 7, '#fff6e8');
  const cherries = has('cherry') ? 2 : 5;
  for (let i = 0; i < cherries; i++) {
    disc(ctx, 122 + i * 15, 408, 7, '#c0392b');
    line(ctx, 122 + i * 15, 402, 126 + i * 15, 394, '#2f7a3d', 2);
  }
  fillRounded(ctx, 222, 428, 38, 28, 6, '#ffffff');
  ctx.beginPath(); ctx.arc(266, 442, 10, -1.2, 1.2);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.stroke();
  ellipse(ctx, 241, 430, 17, 5, '#6e4525');
  steamSwirls(ctx, 241, 420, has('steam') ? 1 : 3, 'rgba(122,72,40,0.55)');

  fillRounded(ctx, 330, 452, 92, 74, 8, '#2e2452');
  label(ctx, 'MENU', 376, 470, 17, '#ffd166');
  label(ctx, has('price') ? 'BUN … 8' : 'BUN … 3', 376, 494, 16, '#ffffff');
  label(ctx, 'TEA … 2', 376, 514, 16, '#ffffff');

  // Flower pots + rolling pin + lantern
  for (const [x, tone] of [[472, has('pot') ? '#2b7fd4' : '#c65b39'], [522, '#c65b39']]) {
    poly(ctx, [[x - 20, 486], [x + 20, 486], [x + 14, 524], [x - 14, 524]], tone);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.42;
      ellipse(ctx, x + Math.cos(a) * 22, 484 + Math.sin(a) * 22, 13, 6, '#2f9e6e', a);
      disc(ctx, x + Math.cos(a) * 30, 484 + Math.sin(a) * 30, 6, i % 2 ? '#ff7b9c' : '#ffd166');
    }
  }
  ctx.save();
  ctx.translate(150, 516);
  ctx.rotate(has('pin') ? 0.5 : -0.12);
  fillRounded(ctx, -42, -9, 84, 18, 9, '#e8c39a');
  fillRounded(ctx, -58, -5, 18, 10, 5, '#b96f2e');
  fillRounded(ctx, 40, -5, 18, 10, 5, '#b96f2e');
  ctx.restore();
  paperLantern(ctx, 52, 250, 20, '#ffb35c');
  paperLantern(ctx, 528, 250, 20, '#ff7b9c');
  label(ctx, '☀ BAKERY AT DAWN ☀', 290, 524, 18, '#7a4828');
}

export const BAKERY = {
  id: 'bakery', name: 'Bakery at Dawn', sub: 'Warm bread, one bird, twelve small lies',
  stars: 3, seconds: 150, paint: paintBakery,
  diffs: [
    { id: 'croissant', x: 228, y: 388, r: 48, label: 'two croissants were eaten' },
    { id: 'sign', x: 290, y: 142, r: 56, label: 'the sign changed its promise' },
    { id: 'cherry', x: 150, y: 404, r: 42, label: 'cherries left the cake' },
    { id: 'awning', x: 290, y: 234, r: 54, label: 'the awning turned blue' },
    { id: 'cat', x: 316, y: 292, r: 36, label: 'the window cat slipped away' },
    { id: 'loaf', x: 150, y: 322, r: 40, label: 'a loaf gained score marks' },
    { id: 'steam', x: 241, y: 404, r: 36, label: 'the coffee went quiet' },
    { id: 'clock', x: 434, y: 228, r: 36, label: 'opening time moved' },
    { id: 'pot', x: 472, y: 500, r: 40, label: 'a flower pot turned blue' },
    { id: 'price', x: 376, y: 494, r: 38, label: 'the bun price jumped' },
    { id: 'pin', x: 150, y: 516, r: 44, label: 'the rolling pin rolled' },
    { id: 'bird', x: 456, y: 104, r: 36, label: 'the sign bird flew off' },
  ],
};

export function paintHarbour(ctx, has) {
  skyGradient(ctx, PANEL_W, PANEL_H, '#f9a86e', '#f7d9a0');
  disc(ctx, 290, 300, has('sun') ? 58 : 42, '#ffdf8a');
  disc(ctx, 290, 300, has('sun') ? 74 : 56, 'rgba(255,223,138,0.35)');
  for (const [x, y, s] of [[110, 84, 1], [452, 64, 0.85], [300, 120, 0.65]]) {
    ellipse(ctx, x, y, 48 * s, 17 * s, '#fff1dc');
    ellipse(ctx, x + 34 * s, y + 5 * s, 34 * s, 14 * s, '#fff1dc');
  }
  if (has('cloud')) {
    ellipse(ctx, 168, 168, 40, 15, '#ffe8cc');
    ellipse(ctx, 196, 174, 28, 12, '#ffe8cc');
  }
  const gulls = has('gulls') ? 3 : 6;
  ctx.strokeStyle = '#4a3b5c';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < gulls; i++) {
    const x = 70 + i * 78, y = 60 + ((i * 53) % 90);
    ctx.beginPath();
    ctx.moveTo(x - 15, y);
    ctx.quadraticCurveTo(x - 5, y - 10, x, y);
    ctx.quadraticCurveTo(x + 5, y - 10, x + 15, y);
    ctx.stroke();
  }
  // Sea
  const sea = ctx.createLinearGradient(0, 310, 0, 540);
  sea.addColorStop(0, '#2e8fa3');
  sea.addColorStop(1, '#14586e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 310, PANEL_W, 230);
  const rnd = seededRandom(9);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 560 + 10, y = 326 + rnd() * 196;
    line(ctx, x, y, x + 22 + rnd() * 26, y, 'rgba(255,255,255,0.4)', 3);
  }
  ctx.fillStyle = 'rgba(255,223,138,0.5)';
  for (let i = 0; i < 12; i++) ctx.fillRect(258 + ((i * 37) % 60), 322 + i * 17, 34 - i, 5);

  // Lighthouse on rocks
  ellipse(ctx, 92, 356, 96, 34, '#5d5468');
  ellipse(ctx, 60, 338, 54, 26, '#6e6379');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(64, 340); ctx.lineTo(78, 150); ctx.lineTo(112, 150); ctx.lineTo(126, 340); ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#fff6e8';
  ctx.fillRect(56, 140, 80, 210);
  ctx.fillStyle = has('lighthouse') ? '#17877b' : '#e6455a';
  for (const y of [176, 228, 280]) ctx.fillRect(56, y, 80, 26);
  ctx.restore();
  fillRounded(ctx, 72, 118, 46, 34, 6, '#2e2452');
  disc(ctx, 95, 135, 12, has('lamp') ? '#3a2f66' : '#ffe9a8');
  poly(ctx, [[64, 118], [95, 92], [126, 118]], '#2e2452');
  fillRounded(ctx, 86, 300, 18, 40, 8, '#2e2452');

  // Sailboat
  ctx.save();
  ctx.translate(392, 392);
  poly(ctx, [[-74, 26], [74, 26], [52, 58], [-52, 58]], '#8a4b2a');
  fillRounded(ctx, -74, 18, 148, 12, 5, '#c65b39');
  line(ctx, 0, 24, 0, -128, '#5d4037', 7);
  poly(ctx, [[6, -124], [6, 14], [66, 14]], has('sail') ? '#7be0d3' : '#fff6e8');
  poly(ctx, [[-6, -108], [-6, 14], [-56, 14]], '#ffd166');
  poly(ctx, [[0, -128], [has('flag') ? -40 : 40, -116], [0, -104]], '#e6455a');
  disc(ctx, -30, 42, 8, '#fff6e8');
  disc(ctx, 0, 42, 8, '#fff6e8');
  disc(ctx, 30, 42, 8, '#fff6e8');
  ctx.restore();
  ellipse(ctx, 392, 462, 92, 10, 'rgba(255,255,255,0.35)');

  // Small rowboat + buoy
  ctx.save();
  ctx.translate(196, 452);
  poly(ctx, [[-52, 0], [52, 0], [36, 26], [-36, 26]], has('rowboat') ? '#c36bd6' : '#17877b');
  line(ctx, -20, -4, -64, -34, '#8a4b2a', 6);
  line(ctx, 20, -4, 64, -34, '#8a4b2a', 6);
  ctx.restore();
  poly(ctx, [[512, 430], [532, 472], [492, 472]], has('buoy') ? '#ffd166' : '#e6455a');
  fillRounded(ctx, 498, 448, 28, 9, 4, '#ffffff');
  disc(ctx, 512, 424, 7, '#ffe9a8');
  ellipse(ctx, 512, 482, 34, 7, 'rgba(255,255,255,0.4)');

  // Dock, crates, rope, fish sign
  ctx.fillStyle = '#7c4a28';
  ctx.fillRect(0, 496, 250, 16);
  for (let i = 0; i < 5; i++) ctx.fillRect(18 + i * 52, 512, 12, 28);
  const crates = has('crates') ? 2 : 3;
  for (let i = 0; i < crates; i++) woodenCrate(ctx, 24 + i * 58, 448, 52, 48, i % 2 ? '#9a5b33' : '#7c4a28');
  woodenCrate(ctx, 52, 402, 52, 48);
  ctx.beginPath();
  ctx.arc(216, 478, 20, 0, Math.PI * 2);
  ctx.strokeStyle = has('rope') ? '#2b7fd4' : '#d9b380';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(216, 478, 10, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 520, 540, 520, 452, '#5d4037', 8);
  signBoard(ctx, 520, 430, 104, 40, '#fff6e8', has('fishsign') ? 'FISH ←' : 'FISH →', '#14586e', 20);
  label(ctx, '⚓ THE HARBOUR ⚓', 392, 524, 18, '#e8fbff');
}

export const HARBOUR = {
  id: 'harbour', name: 'The Harbour', sub: 'Dawn tide, gulls and twelve shifting details',
  stars: 4, seconds: 140, paint: paintHarbour,
  diffs: [
    { id: 'lighthouse', x: 95, y: 240, r: 54, label: 'the lighthouse stripes turned teal' },
    { id: 'sail', x: 424, y: 330, r: 52, label: 'the big sail turned sea-green' },
    { id: 'flag', x: 398, y: 270, r: 38, label: 'the flag flipped direction' },
    { id: 'gulls', x: 226, y: 96, r: 56, label: 'half the gulls left' },
    { id: 'buoy', x: 512, y: 452, r: 40, label: 'the buoy turned yellow' },
    { id: 'sun', x: 290, y: 300, r: 62, label: 'the sun grew' },
    { id: 'crates', x: 166, y: 470, r: 42, label: 'a dock crate vanished' },
    { id: 'lamp', x: 95, y: 135, r: 34, label: 'the lighthouse lamp went out' },
    { id: 'rope', x: 216, y: 478, r: 36, label: 'the rope coil turned blue' },
    { id: 'fishsign', x: 520, y: 430, r: 48, label: 'the fish sign points the other way' },
    { id: 'cloud', x: 182, y: 170, r: 46, label: 'a new cloud drifted in' },
    { id: 'rowboat', x: 196, y: 462, r: 48, label: 'the rowboat turned purple' },
  ],
};

export function paintGreenhouse(ctx, has) {
  skyGradient(ctx, PANEL_W, PANEL_H, '#cdeffd', '#eafbe7');
  disc(ctx, 78, 66, 30, '#ffd166');
  // Glasshouse frame
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  poly(ctx, [[70, 470], [70, 190], [290, 70], [510, 190], [510, 470]], 'rgba(255,255,255,0.35)');
  ctx.strokeStyle = '#2f7a5c';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(70, 470); ctx.lineTo(70, 190); ctx.lineTo(290, 70); ctx.lineTo(510, 190); ctx.lineTo(510, 470);
  ctx.stroke();
  for (const x of [150, 230, 350, 430]) line(ctx, x, 470, x, x < 290 ? 190 - (x - 70) * 0.55 : 190 - (510 - x) * 0.55, 'rgba(47,122,92,0.55)', 4);
  line(ctx, 70, 300, 510, 300, 'rgba(47,122,92,0.55)', 4);
  line(ctx, 70, 390, 510, 390, 'rgba(47,122,92,0.55)', 4);
  if (has('pane')) {
    line(ctx, 350, 300, 392, 348, 'rgba(70,110,140,0.8)', 3);
    line(ctx, 392, 348, 372, 390, 'rgba(70,110,140,0.8)', 3);
    line(ctx, 392, 348, 430, 340, 'rgba(70,110,140,0.8)', 3);
  }
  ctx.fillStyle = '#8a6844';
  ctx.fillRect(0, 470, PANEL_W, 70);
  ctx.fillStyle = '#75552f';
  for (let i = 0; i < 9; i++) ctx.fillRect(i * 68, 470, 4, 70);

  // Sunflower + tomato vine
  line(ctx, 128, 470, 128, 300, '#2f7a3d', 9);
  ellipse(ctx, 104, 392, 30, 13, '#2f9e6e', -0.6);
  ellipse(ctx, 154, 352, 30, 13, '#57c785', 0.6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(ctx, 128 + Math.cos(a) * 40, 262 + Math.sin(a) * 40, 24, 11, has('sunflower') ? '#ff7b9c' : '#ffd166', a);
  }
  disc(ctx, 128, 262, 30, '#7c4a28');
  const rnd = seededRandom(4);
  for (let i = 0; i < 22; i++) disc(ctx, 108 + rnd() * 40, 242 + rnd() * 40, 3, '#5d3517');
  disc(ctx, 118, 256, 3.6, INK);
  disc(ctx, 138, 256, 3.6, INK);
  ctx.beginPath(); ctx.arc(128, 264, 11, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(452, 470);
  ctx.bezierCurveTo(420, 380, 486, 320, 452, 210);
  ctx.strokeStyle = '#2f7a3d';
  ctx.lineWidth = 7;
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const y = 440 - i * 36;
    ellipse(ctx, 452 + (i % 2 ? 30 : -30), y, 26, 12, i % 2 ? '#57c785' : '#2f9e6e', i % 2 ? 0.5 : -0.5);
  }
  disc(ctx, 424, 330, 17, has('tomato') ? '#8fd14f' : '#e6455a');
  disc(ctx, 482, 272, 15, '#e6455a');
  disc(ctx, 430, 238, 13, '#ff8c42');
  disc(ctx, 418, 324, 5, 'rgba(255,255,255,0.6)');

  // Shelf of pots
  fillRounded(ctx, 196, 356, 196, 12, 6, '#8a6844');
  const pots = has('pots') ? 3 : 4;
  for (let i = 0; i < pots; i++) {
    const x = 224 + i * 50;
    poly(ctx, [[x - 18, 322], [x + 18, 322], [x + 13, 356], [x - 13, 356]], ['#c65b39', '#2b7fd4', '#c36bd6', '#17877b'][i]);
    for (let j = 0; j < 5; j++) {
      const a = -Math.PI / 2 + (j - 2) * 0.45;
      ellipse(ctx, x + Math.cos(a) * 18, 320 + Math.sin(a) * 18, 14, 6, '#2f9e6e', a);
    }
    disc(ctx, x, 296, 8, ['#ff7b9c', '#ffd166', '#ffffff', '#ffb35c'][i]);
  }
  // Hanging vine flowers
  ctx.beginPath();
  ctx.moveTo(290, 84);
  ctx.bezierCurveTo(250, 150, 330, 180, 290, 252);
  ctx.strokeStyle = '#2f7a3d';
  ctx.lineWidth = 5;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const x = 290 + Math.sin(i * 1.7) * 26, y = 116 + i * 26;
    ellipse(ctx, x - 16, y, 15, 7, '#57c785', -0.6);
    disc(ctx, x + 12, y + 4, 9, has('vineflower') ? '#4fc3f7' : '#ff7b9c');
    disc(ctx, x + 12, y + 4, 3.6, '#ffd166');
  }

  // Birdhouse, butterfly, bee, frog, mushrooms, sign, watering can
  line(ctx, 356, 470, 356, 300, '#6e4525', 8);
  fillRounded(ctx, 326, 238, 60, 62, 8, '#ffb35c');
  poly(ctx, [[318, 242], [356, 206], [394, 242]], has('birdhouse') ? '#2b7fd4' : '#e6455a');
  disc(ctx, 356, 266, 13, '#5d3517');
  line(ctx, 342, 290, 370, 290, '#6e4525', 6);

  if (!has('butterfly')) {
    ellipse(ctx, 196, 168, 22, 13, '#c36bd6', -0.7);
    ellipse(ctx, 232, 168, 22, 13, '#ff9ecb', 0.7);
    ellipse(ctx, 214, 176, 6, 18, INK);
    line(ctx, 214, 160, 202, 144, INK, 2.5);
    line(ctx, 214, 160, 226, 144, INK, 2.5);
  }
  const beeX = has('bee') ? 386 : 322;
  ellipse(ctx, beeX, 150, 20, 14, '#ffd166');
  fillRounded(ctx, beeX - 8, 137, 7, 26, 3, INK);
  fillRounded(ctx, beeX + 4, 137, 7, 26, 3, INK);
  ellipse(ctx, beeX - 4, 132, 15, 8, 'rgba(255,255,255,0.85)', -0.5);
  disc(ctx, beeX + 14, 146, 3, INK);

  ellipse(ctx, 238, 452, 74, 16, '#2f9e6e');
  if (!has('frog')) {
    ellipse(ctx, 238, 436, 26, 17, '#57c785');
    disc(ctx, 226, 420, 8, '#57c785');
    disc(ctx, 250, 420, 8, '#57c785');
    disc(ctx, 226, 419, 3.4, INK);
    disc(ctx, 250, 419, 3.4, INK);
    ctx.beginPath(); ctx.arc(238, 438, 11, 0.3, Math.PI - 0.3);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ellipse(ctx, 212, 452, 14, 7, '#2f9e6e');
    ellipse(ctx, 264, 452, 14, 7, '#2f9e6e');
  }
  const shrooms = has('mushroom') ? 2 : 4;
  for (let i = 0; i < shrooms; i++) {
    const x = 96 + i * 34;
    fillRounded(ctx, x - 6, 492, 12, 22, 5, '#fff3df');
    ctx.beginPath(); ctx.arc(x, 494, 17, Math.PI, 0);
    ctx.fillStyle = '#e6455a'; ctx.fill();
    disc(ctx, x - 6, 484, 3.4, '#ffffff');
    disc(ctx, x + 7, 488, 2.8, '#ffffff');
  }
  signBoard(ctx, 290, 428, 150, 42, '#2f7a5c', has('sign') ? 'BLOOM!' : 'GROW!', '#ffffff', 24);
  ctx.save();
  ctx.translate(486, 478);
  fillRounded(ctx, -30, -26, 60, 48, 10, has('can') ? '#c36bd6' : '#2b7fd4');
  poly(ctx, [[-30, -12], [-62, -34], [-54, -16], [-30, 4]], has('can') ? '#c36bd6' : '#2b7fd4');
  disc(ctx, -60, -36, 9, '#ffd166');
  ctx.beginPath(); ctx.arc(8, -30, 22, Math.PI, 0);
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();
  stringLights(ctx, 84, 196, 496, 196, 34, 11, ['#ffd166', '#ff7b9c', '#7be0d3']);
  label(ctx, '❀ THE GREENHOUSE ❀', 290, 524, 18, '#1f5c40');
}

export const GREENHOUSE = {
  id: 'greenhouse', name: 'The Greenhouse', sub: 'Glass, petals and twelve growing changes',
  stars: 5, seconds: 130, paint: paintGreenhouse,
  diffs: [
    { id: 'sunflower', x: 128, y: 262, r: 54, label: 'the sunflower blushed pink' },
    { id: 'can', x: 486, y: 468, r: 48, label: 'the watering can turned purple' },
    { id: 'butterfly', x: 214, y: 168, r: 40, label: 'the butterfly fluttered away' },
    { id: 'pots', x: 374, y: 330, r: 44, label: 'a shelf pot vanished' },
    { id: 'vineflower', x: 302, y: 184, r: 48, label: 'the vine flowers turned blue' },
    { id: 'birdhouse', x: 356, y: 228, r: 46, label: 'the birdhouse roof turned blue' },
    { id: 'frog', x: 238, y: 436, r: 42, label: 'the frog hopped off' },
    { id: 'sign', x: 290, y: 428, r: 52, label: 'the sign changed its mind' },
    { id: 'mushroom', x: 164, y: 492, r: 44, label: 'two mushrooms shrank away' },
    { id: 'pane', x: 392, y: 348, r: 44, label: 'a glass pane cracked' },
    { id: 'bee', x: 354, y: 150, r: 52, label: 'the bee moved house' },
    { id: 'tomato', x: 424, y: 330, r: 36, label: 'a tomato is still green' },
  ],
};
