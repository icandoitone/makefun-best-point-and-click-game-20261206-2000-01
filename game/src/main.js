// main.js — boots The Clockmaker's Cat: the loop, the walking, the clicks.
// Pip walks to the hotspot you click, then the puzzle answers.

import { SCENE, paintRoom } from './scene.js';
import { drawPip, drawCat } from './characters.js';
import { buildHotspots, hotspotAt, paintHotspotHints } from './hotspots.js';
import { say, catGreeting } from './dialogue.js';
import { renderSatchel } from './inventory.js';
import { freshState, answerHotspot } from './puzzle.js';
import { ensureAudio, playSound, toggleMuted } from './sound.js';
import { applyShotPreset, runAutoplay } from './shots.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');

const state = freshState();
const pip = { x: 640, y: 600, targetX: 640, facing: 1, bob: 0, walking: false, talkingUntil: 0 };
let selected = null;
let hovered = null;
let spots = buildHotspots(state);
let catTalkingUntil = 0;
let startTime = performance.now();

const game = {
  state,
  /** Pick an inventory item up into Pip's hand. */
  selectItem(id) {
    selected = id;
    renderSatchel(state, selected);
  },
  /**
   * Answer a click on a hotspot, as if Pip had walked there and used it.
   * `done` runs after the action lands. A newer click retargets Pip and
   * drops any earlier walk that had not finished yet.
   */
  clickSpot(spot, done) {
    const s = spots.find((h) => h.spot === spot);
    if (!s) return;
    pip.targetX = spot === 'cat' ? 880 : spot === 'clock' ? 470 : spot === 'oilcan' ? 1010 : 260;
    pip.walking = true;
    walkThen(() => {
      useHotspot(s);
      if (done) done();
    });
  },
};

let walkToken = 0;

function walkThen(fn) {
  // Wait until Pip arrives, then act. A newer click bumps the token and
  // drops this walk, so only the latest destination ever answers. If the
  // walk ever stalls (a paused tab, a headless run without animation
  // frames), arrive anyway after 2.5 s so the click is never lost.
  const mine = ++walkToken;
  const started = performance.now();
  const check = () => {
    if (mine !== walkToken) return;
    if (!pip.walking) { fn(); return; }
    if (performance.now() - started > 2500) {
      pip.x = pip.targetX;
      pip.walking = false;
      fn();
      return;
    }
    setTimeout(check, 60);
  };
  check();
}

function useHotspot(s) {
  const answer = answerHotspot(state, s.spot, selected);
  say(answer.speaker, answer.line);
  playSound(answer.sound);
  if (answer.speaker === 'Marmalade') catTalkingUntil = performance.now() + 1400;
  else pip.talkingUntil = performance.now() + 1200;
  if (selected) { selected = null; }
  spots = buildHotspots(state);
  renderSatchel(state, selected);
  if (state.won) setTimeout(showWin, 1600);
  updateClockRead();
}

function showWin() {
  const mins = Math.max(0, Math.round((Date.now() - state.startedAt) / 60000));
  document.getElementById('winstats').textContent =
    `Solved in ${state.moves} moves and about ${mins} minute${mins === 1 ? '' : 's'} — with a little help from a cat.`;
  document.getElementById('winpanel').hidden = false;
}

function updateClockRead() {
  document.getElementById('clockread').textContent = state.won
    ? 'midnight — right on time'
    : state.hasKey ? 'five to midnight — the key is yours' : 'five to midnight';
}

function restart() {
  const fresh = freshState();
  Object.assign(state, fresh);
  state.startedAt = Date.now();
  selected = null;
  pip.x = 640; pip.targetX = 640; pip.walking = false;
  spots = buildHotspots(state);
  renderSatchel(state, selected);
  document.getElementById('winpanel').hidden = true;
  say('Marmalade', catGreeting(state));
  updateClockRead();
}

/** One frame: walk Pip, paint the room, the characters and the hotspot hints. */
function frame(now) {
  const time = now - startTime;

  if (pip.walking) {
    const dx = pip.targetX - pip.x;
    const step = Math.sign(dx) * 3.4;
    if (Math.abs(dx) <= 4) { pip.x = pip.targetX; pip.walking = false; }
    else { pip.x += step; pip.facing = dx > 0 ? 1 : -1; pip.bob += 0.22; }
  } else if (pip.bob % (Math.PI * 2) > 0.05) {
    pip.bob += 0.22;
    if (Math.abs(Math.sin(pip.bob)) < 0.08) pip.bob = 0;
  }

  ctx.clearRect(0, 0, SCENE.width, SCENE.height);
  paintRoom(ctx, state, time);
  paintHotspotHints(ctx, spots, time, hovered);
  drawCat(ctx, 1035, 336, time, now < catTalkingUntil);
  drawPip(ctx, pip.x, pip.y, pip.facing, pip.bob, now < pip.talkingUntil);
  requestAnimationFrame(frame);
}

function canvasPoint(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) * (SCENE.width / rect.width),
    y: (ev.clientY - rect.top) * (SCENE.height / rect.height),
  };
}

canvas.addEventListener('mousemove', (ev) => {
  const p = canvasPoint(ev);
  const hit = hotspotAt(spots, p.x, p.y);
  hovered = hit ? hit.spot : null;
  canvas.style.cursor = hit ? 'pointer' : 'default';
  if (hit) {
    tooltip.hidden = false;
    tooltip.textContent = selected ? `Use ${selected === 'oil' ? 'oil can' : 'brass key'} on: ${hit.label}` : hit.label;
    tooltip.style.left = `${ev.clientX - canvas.getBoundingClientRect().left + 14}px`;
    tooltip.style.top = `${ev.clientY - canvas.getBoundingClientRect().top - 10}px`;
  } else {
    tooltip.hidden = true;
  }
});

canvas.addEventListener('mouseleave', () => {
  hovered = null;
  tooltip.hidden = true;
});

canvas.addEventListener('click', (ev) => {
  ensureAudio();
  const p = canvasPoint(ev);
  const hit = hotspotAt(spots, p.x, p.y);
  if (!hit) {
    // Clicking the floor just walks Pip there.
    pip.targetX = Math.max(60, Math.min(1220, p.x));
    pip.walking = true;
    return;
  }
  game.clickSpot(hit.spot);
});

document.getElementById('slots').addEventListener('click', (ev) => {
  const slot = ev.target.closest('.slot[data-item]');
  if (!slot) return;
  ensureAudio();
  const id = slot.dataset.item;
  selected = selected === id ? null : id;
  renderSatchel(state, selected);
  playSound('click');
});

document.getElementById('soundbtn').addEventListener('click', (ev) => {
  const muted = toggleMuted();
  ev.target.textContent = muted ? 'Sound: off' : 'Sound: on';
});

document.getElementById('restartbtn').addEventListener('click', restart);
document.getElementById('againbtn').addEventListener('click', restart);

// Keyboard: 1-4 jump to a hotspot, Enter uses the hovered one, R restarts.
document.addEventListener('keydown', (ev) => {
  const keys = ['clock', 'drawer', 'oilcan', 'cat'];
  const idx = ['1', '2', '3', '4'].indexOf(ev.key);
  if (idx >= 0 && spots[idx]) { ensureAudio(); game.clickSpot(spots[idx].spot); }
  if (ev.key === 'r' || ev.key === 'R') restart();
});

// Screenshot presets and the autoplay test, from the URL.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  const preset = applyShotPreset(state, shot);
  if (preset) say(preset.speaker, preset.line);
  spots = buildHotspots(state);
  renderSatchel(state, selected);
  // Stand Pip where the screenshot's story is: by the clock for the cover
  // and the ending, by the cat for the opening, by the drawer mid-puzzle.
  const standAt = { 1: [470, -1], 2: [880, 1], 3: [300, -1], 4: [470, -1] }[shot];
  if (standAt) {
    pip.x = standAt[0]; pip.targetX = standAt[0]; pip.facing = standAt[1];
  }
  if (state.won) {
    updateClockRead();
    setTimeout(showWin, 900);
  }
} else {
  say('Marmalade', catGreeting(state));
}
renderSatchel(state, selected);
updateClockRead();
requestAnimationFrame(frame);

if (params.get('autoplay') === '1') {
  runAutoplay(game, () => {});
}
