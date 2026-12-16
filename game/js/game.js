// Twin Windows — a spot-the-difference hunt across six painted scenes.
// Click a difference in either picture (or steer the magnifier with the arrow
// keys and press Enter). Twelve differences per scene, a draining timer bar,
// a hint that costs time, combo scoring and rising difficulty scene by scene.
import { INK, disc, fillRounded, label, line, ring, roundedRect } from './art-helpers.js';
import { NIGHT_MARKET, AQUARIUM, OBSERVATORY, PANEL_W, PANEL_H } from './scenes-a.js';
import { BAKERY, HARBOUR, GREENHOUSE } from './scenes-b.js';

export const SCENES = [NIGHT_MARKET, AQUARIUM, OBSERVATORY, BAKERY, HARBOUR, GREENHOUSE];

const LEFT_X = 20;
const RIGHT_X = 640;
const PANEL_Y = 104;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  hintsUsed: 0,
  mistakes: 0,
  secondsLeft: SCENES[0].seconds,
  mode: 'playing', // playing | won | lost
  hintId: null,
  hintUntil: 0,
  pops: [],
  wrongMarks: [],
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2, shown: false },
  muted: false,
  startedAt: performance.now(),
  lastTick: performance.now(),
  shakeUntil: 0,
  message: '',
  messageUntil: 0,
};

function currentScene() {
  return SCENES[state.sceneIndex];
}

function remainingCount() {
  return currentScene().diffs.length - state.found.size;
}

export function startScene(index, keepScore = true) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set();
  state.streak = 0;
  state.hintsUsed = 0;
  state.mistakes = 0;
  state.secondsLeft = currentScene().seconds;
  state.mode = 'playing';
  state.hintId = null;
  state.pops = [];
  state.wrongMarks = [];
  if (!keepScore) state.score = 0;
  say(`${currentScene().name} — find all 12 differences!`);
}

function say(text, ms = 2600) {
  state.message = text;
  state.messageUntil = performance.now() + ms;
}

// ---- sound: tiny WebAudio chimes, created on first user gesture ----
let audio = null;
function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  if (state.muted) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, audio.currentTime + at);
    amp.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + at + dur);
    osc.connect(amp).connect(audio.destination);
    osc.start(audio.currentTime + at);
    osc.stop(audio.currentTime + at + dur);
  } catch { /* sound is decoration; never break the game for it */ }
}
const soundFound = (streak) => { tone(660 + streak * 60, 0, 0.16); tone(990 + streak * 60, 0.08, 0.22); };
const soundWrong = () => tone(160, 0, 0.25, 'square', 0.07);
const soundWin = () => [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3));

// ---- core rules ----
export function tryMark(sceneX, sceneY) {
  if (state.mode !== 'playing') return false;
  const hit = currentScene().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - sceneX, d.y - sceneY) <= Math.max(d.r, 30),
  );
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    state.pops.push({ x: hit.x, y: hit.y, at: performance.now(), points });
    if (state.hintId === hit.id) state.hintId = null;
    soundFound(state.streak);
    if (remainingCount() === 0) {
      state.mode = 'won';
      state.score += Math.round(state.secondsLeft) * 5;
      soundWin();
      say('All 12 found — scene complete!');
    } else {
      say(`Found: ${hit.label}. ${remainingCount()} to go.`);
    }
    return true;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.secondsLeft = Math.max(0, state.secondsLeft - 5);
  state.wrongMarks.push({ x: sceneX, y: sceneY, at: performance.now() });
  state.shakeUntil = performance.now() + 260;
  soundWrong();
  say('Not a difference — minus 5 seconds!');
  return false;
}

export function useHint() {
  if (state.mode !== 'playing') return;
  const left = currentScene().diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2400;
  state.hintsUsed += 1;
  state.secondsLeft = Math.max(0, state.secondsLeft - 10);
  state.score = Math.max(0, state.score - 50);
  tone(880, 0, 0.18, 'triangle');
  say('Hint ring shown — minus 10 seconds.');
}

// ---- drawing ----
function drawPanel(originX, isRight, now) {
  ctx.save();
  const shake = now < state.shakeUntil ? Math.sin(now / 18) * 4 : 0;
  ctx.translate(originX + shake, PANEL_Y);
  roundedRect(ctx, 0, 0, PANEL_W, PANEL_H, 16);
  ctx.clip();
  currentScene().paint(ctx, (id) => isRight && currentScene().diffs.some((d) => d.id === id));
  // found markers: glowing ring + tick badge on BOTH pictures
  for (const d of currentScene().diffs) {
    if (!state.found.has(d.id)) continue;
    const pop = state.pops.find((p) => p.x === d.x && p.y === d.y);
    const grow = pop ? Math.min(1, (now - pop.at) / 280) : 1;
    const r = (d.r + 8) * (0.6 + 0.4 * grow);
    ring(ctx, d.x, d.y, r + 5, 'rgba(20,14,40,0.55)', 7);
    ring(ctx, d.x, d.y, r, '#3ddc84', 5);
    disc(ctx, d.x + r * 0.72, d.y - r * 0.72, 13, '#3ddc84');
    line(ctx, d.x + r * 0.72 - 6, d.y - r * 0.72, d.x + r * 0.72 - 1, d.y - r * 0.72 + 5, '#0d3b24', 3.4);
    line(ctx, d.x + r * 0.72 - 1, d.y - r * 0.72 + 5, d.x + r * 0.72 + 7, d.y - r * 0.72 - 6, '#0d3b24', 3.4);
  }
  // hint ring pulses around one unfound difference
  if (state.hintId && now < state.hintUntil) {
    const d = currentScene().diffs.find((x) => x.id === state.hintId);
    if (d) {
      const pulse = 1 + Math.sin(now / 130) * 0.16;
      ring(ctx, d.x, d.y, (d.r + 20) * pulse, '#ffd166', 6);
      ring(ctx, d.x, d.y, (d.r + 30) * pulse, 'rgba(255,209,102,0.45)', 4);
    }
  }
  // wrong-click X marks fade out
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 700);
  for (const m of state.wrongMarks) {
    const a = 1 - (now - m.at) / 700;
    ctx.save();
    ctx.globalAlpha = a;
    line(ctx, m.x - 14, m.y - 14, m.x + 14, m.y + 14, '#ff4757', 6);
    line(ctx, m.x + 14, m.y - 14, m.x - 14, m.y + 14, '#ff4757', 6);
    ctx.restore();
  }
  // keyboard magnifier cursor, mirrored on both panels
  if (state.cursor.shown && state.mode === 'playing') {
    ring(ctx, state.cursor.x, state.cursor.y, 26, '#ffffff', 4);
    ring(ctx, state.cursor.x, state.cursor.y, 26, 'rgba(20,14,40,0.6)', 8);
    line(ctx, state.cursor.x - 36, state.cursor.y, state.cursor.x - 14, state.cursor.y, '#ffffff', 3);
    line(ctx, state.cursor.x + 14, state.cursor.y, state.cursor.x + 36, state.cursor.y, '#ffffff', 3);
    line(ctx, state.cursor.x, state.cursor.y - 36, state.cursor.x, state.cursor.y - 14, '#ffffff', 3);
    line(ctx, state.cursor.x, state.cursor.y + 14, state.cursor.x, state.cursor.y + 36, '#ffffff', 3);
  }
  // lost: reveal what was missed
  if (state.mode === 'lost') {
    for (const d of currentScene().diffs) {
      if (state.found.has(d.id)) continue;
      ring(ctx, d.x, d.y, d.r + 10, '#ff4757', 5);
    }
  }
  ctx.restore();
  roundedRect(ctx, originX, PANEL_Y, PANEL_W, PANEL_H, 16);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.stroke();
  // window name tag, top-left corner of each picture
  fillRounded(ctx, originX + 12, PANEL_Y + 10, 128, 26, 13, 'rgba(20,14,40,0.72)');
  label(ctx, isRight ? 'RIGHT WINDOW' : 'LEFT WINDOW', originX + 76, PANEL_Y + 24, 13.5, '#ffd98a', 'center', 800);
}

function drawHud(now) {
  const scene = currentScene();
  label(ctx, 'TWIN WINDOWS', 24, 34, 34, '#ffd166', 'left', 900);
  label(ctx, `${scene.name}  ${'★'.repeat(scene.stars)}${'☆'.repeat(5 - scene.stars)}`, 24, 68, 21, '#ffffff', 'left');
  label(ctx, scene.sub, 24, 90, 15, '#b9b0e8', 'left', 600);

  // The counter the brief demands: huge, centred, impossible to miss.
  const left = remainingCount();
  fillRounded(ctx, 470, 10, 300, 62, 31, left === 0 ? '#1f9e6e' : '#e6455a');
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  roundedRect(ctx, 470, 10, 300, 62, 31);
  ctx.stroke();
  label(ctx, left === 0 ? 'ALL 12 FOUND!' : `${left} LEFT TO FIND`, 620, 42, 33, '#ffffff', 'center', 900);
  // found pips
  for (let i = 0; i < 12; i++) {
    disc(ctx, 505 + i * 21, 88, 7.5, i < state.found.size ? '#3ddc84' : 'rgba(255,255,255,0.22)');
    if (i < state.found.size) disc(ctx, 505 + i * 21, 88, 3, '#0d3b24');
  }

  label(ctx, `SCORE ${state.score}`, 1216, 30, 24, '#ffffff', 'right', 900);
  label(ctx, state.streak > 1 ? `COMBO ×${state.streak} 🔥` : `best combo ×${Math.max(state.bestStreak, 1)}`, 1216, 58, 17, '#ffb35c', 'right');
  label(ctx, `hints ${state.hintsUsed} · misses ${state.mistakes}`, 1216, 82, 14, '#b9b0e8', 'right', 600);

  // Timer bar across the whole frame: pressure you can feel.
  const frac = Math.max(0, state.secondsLeft / scene.seconds);
  fillRounded(ctx, 20, 96, 1200, 6, 3, 'rgba(255,255,255,0.16)');
  const danger = state.secondsLeft <= 30 && state.mode === 'playing';
  fillRounded(ctx, 20, 96, 1200 * frac, 6, 3, danger && Math.floor(now / 300) % 2 ? '#ff4757' : danger ? '#ff8c42' : '#3ddc84');
  label(ctx, `${Math.ceil(state.secondsLeft)}s left`, 812, 88, 15, danger ? '#ff8c42' : '#8f86c4', 'left', 800);
}

function drawFooter(now) {
  const y = PANEL_Y + PANEL_H + 14;
  SCENES.forEach((scene, i) => {
    const x = 20 + i * 148;
    const active = i === state.sceneIndex;
    fillRounded(ctx, x, y, 138, 46, 12, active ? '#ffd166' : 'rgba(255,255,255,0.10)');
    label(ctx, `${i + 1}. ${scene.name}`, x + 69, y + 16, 14.5, active ? INK : '#e6dcff');
    label(ctx, '★'.repeat(scene.stars) + `  ${scene.seconds}s`, x + 69, y + 34, 13, active ? '#7a4828' : '#b9b0e8', 'center', 700);
  });
  fillRounded(ctx, 920, y, 140, 46, 12, '#2b7fd4');
  label(ctx, '💡 HINT  (H)', 990, y + 23, 18, '#ffffff', 'center', 900);
  fillRounded(ctx, 1072, y, 148, 46, 12, 'rgba(255,255,255,0.10)');
  label(ctx, '↻ RESTART (R)', 1146, y + 23, 16, '#e6dcff', 'center', 800);
  if (now < state.messageUntil && state.message) {
    label(ctx, state.message, 620, y + 72, 19, '#ffd98a', 'center', 800);
  } else {
    label(ctx, 'Click a difference in either window · arrows + Enter = magnifier · H hint · 1–6 scenes · N next · M mute',
      620, y + 72, 15.5, '#8f86c4', 'center', 600);
  }
}

function drawOverlay(now) {
  if (state.mode === 'playing') return;
  ctx.fillStyle = 'rgba(16,10,38,0.62)';
  ctx.fillRect(0, PANEL_Y, 1240, PANEL_H);
  const won = state.mode === 'won';
  fillRounded(ctx, 370, 250, 500, 250, 22, '#fff6e8');
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 5;
  roundedRect(ctx, 370, 250, 500, 250, 22);
  ctx.stroke();
  label(ctx, won ? '🎉 ALL 12 FOUND!' : '⏰ TIME UP!', 620, 302, 42, won ? '#1f7a4d' : '#c0392b', 'center', 900);
  label(ctx, won
    ? `${currentScene().name} cleared with ${Math.ceil(state.secondsLeft)}s to spare`
    : `${remainingCount()} differences stayed hidden — they are ringed in red`,
  620, 344, 19, INK, 'center', 700);
  const stars = won ? (state.hintsUsed === 0 && state.mistakes <= 2 ? 3 : state.hintsUsed <= 2 ? 2 : 1) : 0;
  label(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), 620, 384, 40, '#f4a950', 'center', 900);
  label(ctx, `score ${state.score} · best combo ×${Math.max(state.bestStreak, 1)} · hints ${state.hintsUsed} · misses ${state.mistakes}`,
    620, 424, 17, '#5d5470', 'center', 700);
  fillRounded(ctx, 470, 444, 300, 42, 21, won ? '#1f9e6e' : '#e6455a');
  label(ctx, won ? 'NEXT SCENE  (N)  →' : 'TRY AGAIN  (R)', 620, 466, 20, '#ffffff', 'center', 900);
  if (won) {
    for (let i = 0; i < 60; i++) {
      const x = (i * 197 + Math.floor(now / 9) * (1 + (i % 5))) % 1240;
      const y = PANEL_Y + ((i * 131 + Math.floor(now / 6) * (2 + (i % 3))) % PANEL_H);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(now / 300 + i);
      ctx.fillStyle = ['#ffd166', '#ff7b9c', '#3ddc84', '#4fc3f7'][i % 4];
      ctx.fillRect(-6, -3, 12, 6);
      ctx.restore();
    }
  }
}

function draw(now) {
  ctx.fillStyle = '#1b1438';
  ctx.fillRect(0, 0, 1240, 760);
  drawHud(now);
  drawPanel(LEFT_X, false, now);
  drawPanel(RIGHT_X, true, now);
  // centre divider badge
  disc(ctx, 620, PANEL_Y + PANEL_H / 2, 27, '#ffd166');
  ring(ctx, 620, PANEL_Y + PANEL_H / 2, 27, '#ffffff', 3);
  label(ctx, 'VS', 620, PANEL_Y + PANEL_H / 2 + 1, 19, INK, 'center', 900);
  drawFooter(now);
  drawOverlay(now);
}

function tick(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.mode === 'playing') {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      state.mode = 'lost';
      tone(220, 0, 0.4, 'triangle', 0.1);
      say('Time up — the missed differences are ringed in red.');
    }
  }
  draw(now);
  requestAnimationFrame(tick);
}

// ---- input ----
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (1240 / rect.width),
    y: (event.clientY - rect.top) * (760 / rect.height),
  };
}

canvas.addEventListener('pointerdown', (event) => {
  canvas.focus();
  const p = canvasPoint(event);
  const footerY = PANEL_Y + PANEL_H + 14;
  if (state.mode !== 'playing' && p.x > 470 && p.x < 770 && p.y > 444 && p.y < 486) {
    if (state.mode === 'won') startScene(state.sceneIndex + 1);
    else startScene(state.sceneIndex);
    return;
  }
  if (p.y >= footerY && p.y <= footerY + 46) {
    if (p.x >= 920 && p.x <= 1060) { useHint(); return; }
    if (p.x >= 1072 && p.x <= 1220) { startScene(state.sceneIndex); return; }
    const idx = Math.floor((p.x - 20) / 148);
    if (idx >= 0 && idx < SCENES.length && p.x - 20 - idx * 148 <= 138) { startScene(idx); return; }
  }
  for (const originX of [LEFT_X, RIGHT_X]) {
    if (p.x >= originX && p.x <= originX + PANEL_W && p.y >= PANEL_Y && p.y <= PANEL_Y + PANEL_H) {
      state.cursor = { x: p.x - originX, y: p.y - PANEL_Y, shown: false };
      tryMark(p.x - originX, p.y - PANEL_Y);
      return;
    }
  }
});

canvas.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 36 : 14;
  const k = event.key.toLowerCase();
  if (k.startsWith('arrow')) {
    state.cursor.shown = true;
    if (k === 'arrowleft') state.cursor.x = Math.max(0, state.cursor.x - step);
    if (k === 'arrowright') state.cursor.x = Math.min(PANEL_W, state.cursor.x + step);
    if (k === 'arrowup') state.cursor.y = Math.max(0, state.cursor.y - step);
    if (k === 'arrowdown') state.cursor.y = Math.min(PANEL_H, state.cursor.y + step);
    event.preventDefault();
  } else if (k === 'enter' || k === ' ') {
    state.cursor.shown = true;
    tryMark(state.cursor.x, state.cursor.y);
    event.preventDefault();
  } else if (k === 'h') useHint();
  else if (k === 'r') startScene(state.sceneIndex);
  else if (k === 'n') startScene(state.sceneIndex + 1);
  else if (k === 'm') { state.muted = !state.muted; say(state.muted ? 'Sound off.' : 'Sound on.'); }
  else if (/^[1-6]$/.test(k)) startScene(Number(k) - 1);
});

// Screenshot staging + deep links: ?scene=2&found=5&hint=1&time=95&score=640
function applyUrlStaging() {
  const q = new URLSearchParams(location.search);
  if (q.has('scene')) startScene(Number(q.get('scene')) || 0, false);
  const foundCount = Math.min(11, Math.max(0, Number(q.get('found')) || 0));
  // spread the pre-found markers across the picture, not clustered in one corner
  const order = [0, 5, 9, 2, 7, 11, 4, 8, 1, 10, 3, 6];
  for (let i = 0; i < foundCount; i++) state.found.add(currentScene().diffs[order[i]].id);
  if (q.has('time')) state.secondsLeft = Math.max(1, Number(q.get('time')) || state.secondsLeft);
  if (q.has('score')) state.score = Number(q.get('score')) || 0;
  if (q.has('streak')) { state.streak = Number(q.get('streak')) || 0; state.bestStreak = state.streak; }
  if (q.get('hint') === '1') {
    const left = currentScene().diffs.find((d) => !state.found.has(d.id));
    if (left) { state.hintId = left.id; state.hintUntil = performance.now() + 60000; }
  }
  if (q.get('cursor') === '1') state.cursor.shown = true;
  state.messageUntil = 0;
}

applyUrlStaging();
// exposed for automated play-tests (click a difference, read the counter)
window.__twinWindows = { state, SCENES, startScene, tryMark, useHint, remainingCount };
requestAnimationFrame(tick);
