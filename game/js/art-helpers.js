// Shared drawing helpers for every Twin Windows scene.
// All art is procedural canvas vector work: no images, no fonts, no network.

export const INK = '#221a3f';

export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, color) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function disc(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 800) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

export function skyGradient(ctx, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function scatterStars(ctx, seed, w, h, count, color = '#fff7d6') {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = rnd() * h, r = 1 + rnd() * 2.2;
    disc(ctx, x, y, r, color);
    if (rnd() > 0.82) {
      line(ctx, x - r * 3, y, x + r * 3, y, color, 1.4);
      line(ctx, x, y - r * 3, x, y + r * 3, color, 1.4);
    }
  }
}

export function crescentMoon(ctx, x, y, r, color, shadow) {
  disc(ctx, x, y, r, color);
  disc(ctx, x + r * 0.45, y - r * 0.25, r * 0.85, shadow);
}

export function stringLights(ctx, x1, y1, x2, y2, sag, bulbs, colors, skipIndex = -1) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(20,14,40,0.75)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / bulbs;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    line(ctx, x, y, x, y + 7, INK, 2);
    disc(ctx, x, y + 13, 6.5, colors[i % colors.length]);
    disc(ctx, x - 2, y + 11, 2, 'rgba(255,255,255,0.85)');
  }
}

export function bunting(ctx, x1, y1, x2, y2, sag, flags, colors, flipIndex = -1, flipColor = '#ffffff') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(20,14,40,0.7)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[x - 13, y], [x + 13, y], [x, y + 26]], i === flipIndex ? flipColor : colors[i % colors.length]);
  }
}

export function stripedAwning(ctx, x, y, w, h, colorA, colorB) {
  const stripe = w / 8;
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? colorB : colorA;
    ctx.beginPath();
    ctx.moveTo(x + i * stripe, y + h);
    ctx.lineTo(x + i * stripe + 10, y);
    ctx.lineTo(x + (i + 1) * stripe + 10, y);
    ctx.lineTo(x + (i + 1) * stripe, y + h);
    ctx.closePath();
    ctx.fill();
    disc(ctx, x + i * stripe + stripe / 2, y + h, stripe / 2, i % 2 ? colorB : colorA);
  }
}

export function paperLantern(ctx, x, y, r, color, rib = 'rgba(34,26,63,0.35)') {
  line(ctx, x, y - r - 16, x, y - r + 2, INK, 2.5);
  ellipse(ctx, x, y, r, r * 1.12, color);
  for (const f of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(f) + 2), r * 1.12, 0, 0, Math.PI * 2);
    ctx.strokeStyle = rib;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  fillRounded(ctx, x - 7, y - r * 1.12 - 5, 14, 8, 3, '#ffd166');
  line(ctx, x, y + r * 1.12, x, y + r * 1.12 + 14, '#ffd166', 3);
  disc(ctx, x - r * 0.35, y - r * 0.4, r * 0.22, 'rgba(255,255,255,0.5)');
}

export function sittingCat(ctx, x, y, scale, fur = '#2e2452', eye = '#ffd166') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 26, 20, fur);
  disc(ctx, -16, -22, 15, fur);
  poly(ctx, [[-28, -30], [-24, -46], [-14, -34]], fur);
  poly(ctx, [[-12, -34], [-4, -46], [-2, -30]], fur);
  ctx.beginPath();
  ctx.arc(24, 2, 16, -0.4, 2.2);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.stroke();
  disc(ctx, -21, -23, 2.6, eye);
  disc(ctx, -11, -23, 2.6, eye);
  line(ctx, -30, -16, -38, -15, 'rgba(255,255,255,0.7)', 1.4);
  line(ctx, -2, -16, 6, -15, 'rgba(255,255,255,0.7)', 1.4);
  ctx.restore();
}

export function woodenCrate(ctx, x, y, w, h, tone = '#9a5b33') {
  fillRounded(ctx, x, y, w, h, 4, tone);
  ctx.strokeStyle = 'rgba(34,26,63,0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  line(ctx, x + 3, y + h / 2, x + w - 3, y + h / 2, 'rgba(34,26,63,0.45)', 3);
  line(ctx, x + 3, y + 3, x + w - 3, y + h - 3, 'rgba(34,26,63,0.3)', 3);
  line(ctx, x + w - 3, y + 3, x + 3, y + h - 3, 'rgba(34,26,63,0.3)', 3);
}

export function fruitPile(ctx, x, y, color, leaf = '#2f9e6e') {
  const spots = [[-34, 0], [-12, 2], [12, 2], [34, 0], [-22, -18], [0, -20], [22, -18], [0, -38]];
  for (const [dx, dy] of spots) {
    disc(ctx, x + dx, y + dy, 15, color);
    disc(ctx, x + dx - 5, y + dy - 5, 4.5, 'rgba(255,255,255,0.55)');
    ellipse(ctx, x + dx + 6, y + dy - 15, 7, 3.5, leaf, -0.6);
  }
}

export function wallClock(ctx, x, y, r, hourAngle, minuteAngle, face = '#fff6e0') {
  disc(ctx, x, y, r + 5, '#8a4b2a');
  disc(ctx, x, y, r, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7), i % 3 ? 1.8 : 3, INK);
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, INK, 5);
  line(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.78, y - Math.cos(minuteAngle) * r * 0.78, '#d64550', 3.5);
  disc(ctx, x, y, 4, INK);
}

export function steamSwirls(ctx, x, y, count, color = 'rgba(255,255,255,0.8)') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const sx = x + (i - (count - 1) / 2) * 22;
    ctx.beginPath();
    ctx.moveTo(sx, y);
    ctx.bezierCurveTo(sx - 10, y - 18, sx + 10, y - 30, sx, y - 48);
    ctx.stroke();
  }
}

export function leafyTree(ctx, x, y, scale, greens = ['#1f7a4d', '#2f9e6e', '#57c785']) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  fillRounded(ctx, -7, -70, 14, 74, 6, '#6e4525');
  const blobs = [[0, -118, 46], [-38, -88, 34], [38, -88, 34], [-18, -140, 32], [20, -138, 30]];
  blobs.forEach(([bx, by, br], i) => disc(ctx, bx, by, br, greens[i % greens.length]));
  const rnd = seededRandom(77);
  for (let i = 0; i < 14; i++) disc(ctx, -45 + rnd() * 90, -155 + rnd() * 80, 3.5, 'rgba(255,255,255,0.35)');
  ctx.restore();
}

export function littleFish(ctx, x, y, scale, body, fin, flip = 1, stripes = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * flip, scale);
  poly(ctx, [[-18, 0], [-34, -13], [-34, 13]], fin);
  ellipse(ctx, 0, 0, 24, 13, body);
  poly(ctx, [[-4, -11], [8, -22], [12, -9]], fin);
  for (let i = 0; i < stripes; i++) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 13, 0, 0, Math.PI * 2);
    ctx.clip();
    fillRounded(ctx, -12 + i * 13, -14, 6, 28, 3, '#ffffff');
    ctx.restore();
  }
  disc(ctx, 13, -3, 3.4, '#ffffff');
  disc(ctx, 14, -3, 1.9, INK);
  ctx.restore();
}

export function bubbleColumn(ctx, x, baseY, count, seed) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const bx = x + (rnd() - 0.5) * 26;
    const by = baseY - i * 34 - rnd() * 12;
    const r = 4 + rnd() * 7;
    ring(ctx, bx, by, r, 'rgba(220,245,255,0.85)', 2);
    disc(ctx, bx - r * 0.35, by - r * 0.35, r * 0.25, 'rgba(255,255,255,0.9)');
  }
}

export function signBoard(ctx, x, y, w, h, board, text, textColor, size = 21) {
  fillRounded(ctx, x - w / 2, y - h / 2, w, h, 9, board);
  ctx.strokeStyle = 'rgba(34,26,63,0.55)';
  ctx.lineWidth = 3;
  roundedRect(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 6);
  ctx.stroke();
  label(ctx, text, x, y + 1, size, textColor);
}
