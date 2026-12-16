// Scenes 1-3: Night Market, Aquarium, Observatory.
// Each painter receives has(id): true only on the right panel for that difference,
// so the two pictures are painted by one code path and differ in exactly 12 places.
import {
  INK, disc, ellipse, fillRounded, fruitPile, label, leafyTree, line, littleFish,
  bubbleColumn, paperLantern, poly, ring, scatterStars, seededRandom, signBoard,
  sittingCat, skyGradient, steamSwirls, stringLights, bunting, stripedAwning,
  wallClock, woodenCrate, crescentMoon,
} from './art-helpers.js';

export const PANEL_W = 580;
export const PANEL_H = 540;

function buildingRow(ctx, baseY, tone, litSeed, darkWindow) {
  const rnd = seededRandom(litSeed);
  const widths = [92, 76, 110, 84, 98, 80];
  let x = -6;
  widths.forEach((w, bi) => {
    const h = 150 + ((bi * 47) % 90);
    ctx.fillStyle = tone;
    ctx.fillRect(x, baseY - h, w, h);
    poly(ctx, [[x - 4, baseY - h], [x + w / 2, baseY - h - 30], [x + w + 4, baseY - h]], tone);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const wx = x + 14 + c * (w - 28) / 2;
        const wy = baseY - h + 26 + r * 38;
        if (wy > baseY - 24) continue;
        const isDark = darkWindow && bi === 0 && r === 1 && c === 1;
        fillRounded(ctx, wx - 8, wy - 11, 16, 22, 3, isDark ? '#241c44' : (rnd() > 0.35 ? '#ffd98a' : '#3a2f66'));
      }
    }
    x += w + 8;
  });
}

export function paintNightMarket(ctx, has) {
  skyGradient(ctx, PANEL_W, PANEL_H, '#1d1445', '#4a2566');
  scatterStars(ctx, 11, PANEL_W, 240, 70);
  crescentMoon(ctx, 502, 64, 30, has('moon') ? '#ffb35c' : '#fff3c4', '#2a1a55');
  buildingRow(ctx, 330, '#2c2058', 5, has('window'));
  ctx.fillStyle = '#241743';
  ctx.fillRect(0, 330, PANEL_W, 210);
  ctx.fillStyle = '#31205c';
  for (let i = 0; i < 7; i++) ctx.fillRect(0, 352 + i * 28, PANEL_W, 3);

  stringLights(ctx, 8, 96, 290, 66, 46, 9, ['#ffd166', '#ff7b9c', '#7be0d3', '#ffb35c'], has('bulb') ? 5 : -1);
  stringLights(ctx, 290, 66, 572, 100, 46, 9, ['#7be0d3', '#ffd166', '#ff7b9c', '#c3a6ff']);
  bunting(ctx, 30, 168, 300, 140, 40, 8, ['#ff7b9c', '#ffd166', '#7be0d3', '#c3a6ff'], has('flag') ? 3 : -1, '#3ddc84');

  paperLantern(ctx, 84, 168, 27, has('lantern') ? '#17b8a6' : '#e6455a');
  paperLantern(ctx, 498, 176, 24, '#ffb35c');
  paperLantern(ctx, 392, 140, 19, '#ff7b9c');

  // Left noodle stall
  fillRounded(ctx, 36, 300, 218, 168, 8, '#5b2a4a');
  stripedAwning(ctx, 26, 252, 238, 44, '#e6455a', '#fff1d6');
  signBoard(ctx, 145, 332, 168, 40, '#ffd166', has('sign') ? 'DUMPLINGS' : 'NOODLES', '#5b2a4a', has('sign') ? 20 : 24);
  fillRounded(ctx, 52, 392, 186, 16, 6, '#8a4b2a');
  ellipse(ctx, 104, 384, 34, 13, '#2e2452');
  ellipse(ctx, 104, 380, 30, 10, '#f4a950');
  steamSwirls(ctx, 104, 366, has('steam') ? 2 : 4);
  ellipse(ctx, 196, 384, 30, 12, '#2e2452');
  ellipse(ctx, 196, 380, 26, 9, '#7be0d3');
  for (let i = 0; i < 5; i++) disc(ctx, 66 + i * 34, 436, 11, ['#ff7b9c', '#ffd166', '#7be0d3', '#c3a6ff', '#ffb35c'][i]);

  // Right fruit stall
  fillRounded(ctx, 336, 300, 218, 168, 8, '#274156');
  stripedAwning(ctx, 326, 252, 238, 44, has('awning') ? '#7b4fd0' : '#17877b', '#fff1d6');
  signBoard(ctx, 445, 332, 150, 40, '#7be0d3', 'FRUIT', '#173a4d', 24);
  fillRounded(ctx, 352, 392, 186, 16, 6, '#8a4b2a');
  fruitPile(ctx, 408, 386, has('fruit') ? '#8fd14f' : '#ff8c42');
  fruitPile(ctx, 500, 386, '#e6455a', '#2f9e6e');
  for (let i = 0; i < 4; i++) woodenCrate(ctx, 356 + i * 52, 430, 44, 36, i % 2 ? '#7c4a28' : '#9a5b33');

  wallClock(ctx, 290, 196, 34, has('clock') ? 2.6 : 5.5, has('clock') ? 0.4 : 3.4);
  fillRounded(ctx, 282, 230, 16, 110, 6, '#3a2d73');

  woodenCrate(ctx, 70, 478, 86, 48);
  if (!has('cat')) sittingCat(ctx, 112, 468, 0.95);
  else fruitPile(ctx, 112, 476, '#c3a6ff');

  // Umbrella cart, bottom right
  line(ctx, 524, 470, 524, 540, INK, 5);
  poly(ctx, [[462, 478], [524, 424], [586, 478]], has('umbrella') ? '#ffd166' : '#e6455a');
  for (let i = 0; i < 5; i++) line(ctx, 524, 424, 470 + i * 27, 478, 'rgba(34,26,63,0.4)', 2.5);
  woodenCrate(ctx, 486, 494, 72, 40, '#7c4a28');
  label(ctx, '★ NIGHT MARKET ★', 290, 522, 19, '#ffd98a');
}

export const NIGHT_MARKET = {
  id: 'market', name: 'Night Market', sub: 'Lanterns, noodles and one suspicious cat',
  stars: 1, seconds: 180, paint: paintNightMarket,
  diffs: [
    { id: 'moon', x: 502, y: 64, r: 36, label: 'the moon changed colour' },
    { id: 'lantern', x: 84, y: 168, r: 34, label: 'a lantern turned teal' },
    { id: 'sign', x: 145, y: 332, r: 52, label: 'the stall sign was rewritten' },
    { id: 'cat', x: 112, y: 462, r: 40, label: 'the cat swapped for grapes' },
    { id: 'awning', x: 445, y: 272, r: 52, label: 'the fruit awning turned purple' },
    { id: 'fruit', x: 408, y: 372, r: 44, label: 'oranges became green apples' },
    { id: 'bulb', x: 205, y: 104, r: 30, label: 'one string bulb went missing' },
    { id: 'window', x: 54, y: 232, r: 30, label: 'a lit window went dark' },
    { id: 'umbrella', x: 524, y: 452, r: 48, label: 'the cart umbrella turned yellow' },
    { id: 'clock', x: 290, y: 196, r: 42, label: 'the clock tells another time' },
    { id: 'flag', x: 152, y: 188, r: 32, label: 'one bunting flag changed colour' },
    { id: 'steam', x: 104, y: 344, r: 38, label: 'half the steam vanished' },
  ],
};

export function paintAquarium(ctx, has) {
  skyGradient(ctx, PANEL_W, PANEL_H, '#0b3d66', '#0e7d8c');
  ctx.save();
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 5; i++) poly(ctx, [[60 + i * 115, 0], [120 + i * 115, 0], [60 + i * 115, 540], [-30 + i * 115, 540]], '#bdf3ff');
  ctx.restore();
  ellipse(ctx, 290, 560, 380, 90, '#e8d29a');
  ellipse(ctx, 90, 548, 180, 60, '#dcc084');
  ellipse(ctx, 500, 552, 190, 64, '#dcc084');

  // Seaweed forest
  for (let i = 0; i < 9; i++) {
    const x = 26 + i * 66;
    const tall = i === 7 && has('weed') ? 210 : 120 + ((i * 37) % 70);
    ctx.beginPath();
    ctx.moveTo(x, 540);
    ctx.bezierCurveTo(x - 18, 540 - tall * 0.4, x + 18, 540 - tall * 0.7, x + (i % 2 ? 10 : -10), 540 - tall);
    ctx.strokeStyle = i % 2 ? '#1f9e6e' : '#157a52';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Coral garden
  const coral = (x, y, s, color) => {
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    for (const [dx, dy, w] of [[0, -52, 13], [-26, -36, 10], [26, -40, 10], [-40, -16, 8], [40, -18, 8]]) {
      line(ctx, x, y, x + dx * s, y + dy * s, color, w * s);
      disc(ctx, x + dx * s, y + dy * s, 7 * s, color);
    }
  };
  coral(96, 512, 1.1, has('coral') ? '#ffb35c' : '#ff7b9c');
  coral(486, 516, 1.25, '#c36bd6');
  coral(300, 528, 0.8, '#ff9e6e');

  // Turtle
  ctx.save();
  ctx.translate(400, 150);
  ellipse(ctx, 0, 0, 62, 42, '#2f9e6e');
  ellipse(ctx, 0, -4, 48, 32, '#57c785');
  for (const [sx, sy] of [[-24, -14], [4, -20], [26, -8], [-8, 6], [18, 10]]) {
    if (has('turtle') && sx === 4) continue;
    disc(ctx, sx, sy, 9, '#1f7a4d');
  }
  disc(ctx, 72, -8, 17, '#57c785');
  disc(ctx, 78, -12, 3.4, INK);
  ellipse(ctx, -34, 38, 24, 10, '#2f9e6e', 0.6);
  ellipse(ctx, 38, 38, 24, 10, '#2f9e6e', -0.6);
  ctx.restore();

  // Jellyfish
  const jelly = (x, y, s, color) => {
    ctx.beginPath();
    ctx.arc(x, y, 30 * s, Math.PI, 0);
    ctx.quadraticCurveTo(x + 30 * s, y + 14 * s, x + 15 * s, y + 10 * s);
    ctx.quadraticCurveTo(x, y + 18 * s, x - 15 * s, y + 10 * s);
    ctx.quadraticCurveTo(x - 30 * s, y + 14 * s, x - 30 * s, y);
    ctx.fillStyle = color;
    ctx.fill();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 11 * s, y + 12 * s);
      ctx.bezierCurveTo(x + i * 11 * s - 8, y + 34 * s, x + i * 11 * s + 8, y + 48 * s, x + i * 11 * s, y + 68 * s);
      ctx.strokeStyle = color;
      ctx.lineWidth = 4 * s;
      ctx.stroke();
    }
    disc(ctx, x - 9 * s, y - 12 * s, 3.4 * s, INK);
    disc(ctx, x + 9 * s, y - 12 * s, 3.4 * s, INK);
  };
  jelly(112, 118, 1.05, has('jelly') ? '#4fc3f7' : '#ff9ecb');
  jelly(520, 250, 0.8, '#c3a6ff');

  // Fish school + clownfish
  const school = [[210, 210], [262, 186], [316, 214], [238, 252], [292, 256], [344, 182]];
  school.forEach(([x, y], i) => littleFish(ctx, x, y, 0.72, '#ffd166', '#f4a950', 1, 0));
  if (has('school')) littleFish(ctx, 186, 168, 0.72, '#ffd166', '#f4a950', 1, 0);
  littleFish(ctx, 150, 330, 1.15, '#ff8c42', '#e6455a', 1, has('clown') ? 3 : 2);
  littleFish(ctx, 470, 356, 0.95, '#4fc3f7', '#2b7fd4', -1, 0);
  littleFish(ctx, 70, 430, 0.85, '#c36bd6', '#8e44ad', 1, 0);

  // Treasure chest
  ctx.save();
  ctx.translate(238, 468);
  fillRounded(ctx, -52, -6, 104, 44, 7, '#7c4a28');
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 5;
  ctx.strokeRect(-52, -6, 104, 44);
  if (has('chest')) {
    fillRounded(ctx, -52, -34, 104, 30, 12, '#9a5b33');
  } else {
    ctx.save();
    ctx.translate(-52, -6);
    ctx.rotate(-0.85);
    fillRounded(ctx, 0, -28, 104, 30, 12, '#9a5b33');
    ctx.restore();
    for (let i = 0; i < 9; i++) disc(ctx, -36 + i * 9, -12 - (i % 3) * 5, 7, '#ffd166');
    label(ctx, '◆', 0, -26, 20, '#fff3c4');
  }
  fillRounded(ctx, -9, 4, 18, 20, 4, '#ffd166');
  disc(ctx, 0, 13, 4, INK);
  ctx.restore();

  // Anchor, starfish, helmet, plaque
  ctx.save();
  ctx.translate(96, 452);
  ctx.strokeStyle = has('anchor') ? '#b87333' : '#5d6d7e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 8, 30, 0.25, Math.PI - 0.25); ctx.stroke();
  ring(ctx, 0, -44, 10, has('anchor') ? '#b87333' : '#5d6d7e', 6);
  ctx.restore();

  if (!has('starfish')) {
    ctx.save();
    ctx.translate(392, 500);
    ctx.rotate(0.4);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ellipse(ctx, Math.cos(a) * 17, Math.sin(a) * 17, 15, 8, '#ff9e6e', a);
    }
    disc(ctx, 0, 0, 11, '#ffb35c');
    ctx.restore();
  } else {
    ellipse(ctx, 392, 506, 30, 12, '#cbb27a');
  }

  disc(ctx, 512, 96, 34, '#c98f3d');
  disc(ctx, 512, 96, 25, has('helmet') ? '#ffe9a8' : '#9fd8e8');
  ring(ctx, 512, 96, 25, '#8a5a20', 5);
  disc(ctx, 503, 88, 4, INK);
  disc(ctx, 521, 88, 4, INK);
  ctx.beginPath(); ctx.arc(512, 100, 10, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();

  bubbleColumn(ctx, 330, 470, has('bubbles') ? 4 : 8, 31);
  bubbleColumn(ctx, 52, 360, 6, 47);
  signBoard(ctx, 290, 66, 190, 42, '#0b3d66', has('plaque') ? 'DEEPER BLUE' : 'DEEP BLUE', '#bdf3ff', 22);
  label(ctx, '≈ THE AQUARIUM ≈', 290, 524, 18, '#e8fbff');
}

export const AQUARIUM = {
  id: 'aquarium', name: 'The Aquarium', sub: 'A turtle, a chest and twelve quiet changes',
  stars: 2, seconds: 170, paint: paintAquarium,
  diffs: [
    { id: 'turtle', x: 404, y: 130, r: 40, label: 'a spot left the turtle shell' },
    { id: 'chest', x: 238, y: 444, r: 48, label: 'the treasure chest closed' },
    { id: 'jelly', x: 112, y: 132, r: 44, label: 'the jellyfish turned blue' },
    { id: 'school', x: 186, y: 168, r: 34, label: 'one more fish joined the school' },
    { id: 'coral', x: 96, y: 478, r: 44, label: 'the pink coral turned orange' },
    { id: 'bubbles', x: 330, y: 360, r: 42, label: 'half the bubbles popped' },
    { id: 'starfish', x: 392, y: 500, r: 36, label: 'the starfish wandered off' },
    { id: 'helmet', x: 512, y: 96, r: 40, label: 'the diver lamp lit up' },
    { id: 'weed', x: 488, y: 392, r: 44, label: 'one seaweed grew much taller' },
    { id: 'anchor', x: 96, y: 446, r: 44, label: 'the anchor turned copper' },
    { id: 'clown', x: 150, y: 330, r: 40, label: 'the clownfish grew a stripe' },
    { id: 'plaque', x: 290, y: 66, r: 52, label: 'the plaque gained a word' },
  ],
};

export function paintObservatory(ctx, has) {
  skyGradient(ctx, PANEL_W, PANEL_H, '#241743', '#3d2a63');
  fillRounded(ctx, 24, 24, 532, 300, 18, '#171033');
  scatterStars(ctx, 23, PANEL_W, 300, 90);
  crescentMoon(ctx, 92, 84, 26, has('moonphase') ? '#ffd166' : '#fff3c4', '#171033');
  // Ringed planet
  disc(ctx, 452, 104, 30, '#e8a2c0');
  disc(ctx, 440, 94, 8, '#d67ba6');
  disc(ctx, 464, 116, 6, '#d67ba6');
  if (!has('ring')) {
    ctx.save();
    ctx.translate(452, 104);
    ctx.rotate(-0.32);
    ctx.beginPath();
    ctx.ellipse(0, 0, 56, 15, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.restore();
  }
  disc(ctx, 330, 70, 15, '#7be0d3');
  disc(ctx, 196, 150, 11, '#ffb35c');
  // Constellation chart in the sky window
  const stars = [[150, 70], [196, 96], [238, 78], [272, 118], [318, 104]];
  ctx.strokeStyle = 'rgba(189,243,255,0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (has('constellation')) ctx.lineTo(352, 140);
  ctx.stroke();
  stars.forEach(([x, y]) => disc(ctx, x, y, 4.5, '#ffffff'));
  if (has('constellation')) disc(ctx, 352, 140, 5.5, '#ffd166');
  // Dome slit + telescope
  poly(ctx, [[236, 24], [344, 24], [392, 150], [188, 150]], 'rgba(189,243,255,0.10)');
  ctx.save();
  ctx.translate(290, 300);
  ctx.rotate(has('scope') ? -0.28 : -0.62);
  fillRounded(ctx, -16, -168, 32, 168, 12, has('scope') ? '#c36bd6' : '#2b7fd4');
  fillRounded(ctx, -21, -182, 42, 26, 8, '#ffd166');
  fillRounded(ctx, -10, -120, 20, 16, 5, '#bdf3ff');
  ctx.restore();
  disc(ctx, 290, 306, 20, '#8a5a20');
  line(ctx, 290, 320, 238, 420, '#5d4037', 11);
  line(ctx, 290, 320, 344, 420, '#5d4037', 11);
  line(ctx, 290, 320, 290, 428, '#5d4037', 11);

  ctx.fillStyle = '#2c1e4f';
  ctx.fillRect(0, 424, PANEL_W, 116);
  ellipse(ctx, 290, 500, 210, 34, '#6d28a8');
  ellipse(ctx, 290, 500, 168, 25, '#8e44ad');
  ellipse(ctx, 290, 500, 120, 17, '#c36bd6');
  if (!has('cat')) sittingCat(ctx, 448, 488, 0.9, '#171033', '#7be0d3');
  else disc(ctx, 448, 496, 22, '#ffd166');

  // Bookshelf left
  fillRounded(ctx, 30, 330, 128, 150, 7, '#4a2c1a');
  const spine = ['#e6455a', '#ffd166', '#2f9e6e', '#2b7fd4', '#c36bd6', '#ff8c42'];
  for (let shelf = 0; shelf < 3; shelf++) {
    fillRounded(ctx, 38, 372 + shelf * 44, 112, 7, 3, '#6e4525');
    for (let i = 0; i < 6; i++) {
      const color = has('book') && shelf === 0 && i === 2 ? '#3ddc84' : spine[(i + shelf) % spine.length];
      fillRounded(ctx, 44 + i * 18, 338 + shelf * 44, 14, 34, 2, color);
    }
  }
  // Globe + lamp + plant + rocket on the right desk
  fillRounded(ctx, 420, 404, 140, 14, 6, '#6e4525');
  line(ctx, 436, 418, 436, 478, '#4a2c1a', 9);
  line(ctx, 544, 418, 544, 478, '#4a2c1a', 9);
  disc(ctx, 462, 368, 27, '#2b7fd4');
  ellipse(ctx, 450, 358, 13, 9, has('globe') ? '#ffb35c' : '#2f9e6e', -0.5);
  ellipse(ctx, 476, 380, 10, 7, '#2f9e6e', 0.4);
  ctx.beginPath(); ctx.arc(462, 368, 31, 0.4, 2.6);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4; ctx.stroke();
  line(ctx, 462, 398, 462, 406, '#8a5a20', 7);

  line(ctx, 522, 404, 522, 356, INK, 6);
  poly(ctx, [[498, 356], [546, 356], [534, 322], [510, 322]], has('lamp') ? '#ffd166' : '#5d6d7e');
  if (has('lamp')) disc(ctx, 522, 362, 26, 'rgba(255,209,102,0.35)');

  wallClock(ctx, 96, 268, 30, has('clock') ? 0.8 : 4.4, has('clock') ? 5.2 : 1.2);
  // Curtain + plant + rocket model
  poly(ctx, [[24, 24], [86, 24], [64, 210], [24, 250]], has('curtain') ? '#17877b' : '#8e2a4a');
  poly(ctx, [[556, 24], [494, 24], [516, 210], [556, 250]], has('curtain') ? '#17877b' : '#8e2a4a');
  fillRounded(ctx, 176, 452, 44, 34, 6, '#c65b39');
  const leaves = has('plant') ? 5 : 8;
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + (i - (leaves - 1) / 2) * 0.34;
    ellipse(ctx, 198 + Math.cos(a) * 30, 448 + Math.sin(a) * 30, 20, 8, i % 2 ? '#2f9e6e' : '#57c785', a);
  }
  ctx.save();
  ctx.translate(356, 452);
  ellipse(ctx, 0, -26, 15, 34, '#e8eef7');
  poly(ctx, [[-15, 2], [-30, 26], [-8, 18]], has('rocket') ? '#2b7fd4' : '#e6455a');
  poly(ctx, [[15, 2], [30, 26], [8, 18]], has('rocket') ? '#2b7fd4' : '#e6455a');
  disc(ctx, 0, -34, 8, '#7be0d3');
  poly(ctx, [[-8, 14], [0, 38], [8, 14]], '#ffb35c');
  ctx.restore();
  label(ctx, '✦ THE OBSERVATORY ✦', 290, 524, 18, '#e6dcff');
}

export const OBSERVATORY = {
  id: 'observatory', name: 'The Observatory', sub: 'One telescope, two skies, twelve changes',
  stars: 3, seconds: 160, paint: paintObservatory,
  diffs: [
    { id: 'scope', x: 352, y: 196, r: 52, label: 'the telescope swung and changed colour' },
    { id: 'ring', x: 452, y: 104, r: 52, label: 'the planet lost its ring' },
    { id: 'moonphase', x: 92, y: 84, r: 36, label: 'the moon turned gold' },
    { id: 'globe', x: 456, y: 364, r: 38, label: 'a continent changed colour' },
    { id: 'book', x: 86, y: 355, r: 34, label: 'one book spine turned green' },
    { id: 'cat', x: 448, y: 478, r: 40, label: 'the cat became a cushion' },
    { id: 'constellation', x: 340, y: 128, r: 40, label: 'the constellation gained a star' },
    { id: 'lamp', x: 522, y: 346, r: 40, label: 'the desk lamp switched on' },
    { id: 'clock', x: 96, y: 268, r: 38, label: 'the clock jumped hours' },
    { id: 'plant', x: 198, y: 432, r: 44, label: 'the plant lost three leaves' },
    { id: 'curtain', x: 52, y: 130, r: 52, label: 'the curtains turned teal' },
    { id: 'rocket', x: 356, y: 452, r: 42, label: 'the rocket fins turned blue' },
  ],
};
