// The Moon's Lost Luggage Office — a one-room escape game.
// Puzzle chain (three chained locks on the exit door):
//   1. Departure-board gates 07·03·08 set the dial safe -> brass key. The brass
//      key unlocks the wall keypad's cover, which is Lock 1 on the door.
//   2. Numbered luggage tags 2·5·1·9 (plain sight on the shelves) are the
//      keypad code; entering it springs the counter drawer -> star key, and
//      drops Lock 2's bolt.
//   3. The star key turns Lock 3. All three locks open -> the door to Earth.
// A moon ticket hides in a suitcase strap and the office cat sleeps through it
// all. Controls: mouse click / hover, Tab+Enter for hotspots, digits on the
// keypad and safe, H hint, M mute, R restart, Esc closes a close-up.
// ?shot=start|play|keypad|win renders deterministic frames for screenshots.
import { W, H, drawRoom, drawHud, rr, txt, star, drawKey } from './art.js';
import { sfx, toggleMute, muted } from './audio.js';

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const status = document.getElementById('status');
const DIAL_CODE = [7, 3, 8];
const KEYPAD_CODE = '2519';

let S;
function fresh() {
  return {
    inv: [], dial: [0, 0, 0], code: '', safeOpen: false, keypadDone: false,
    drawerOpen: false, locks: [false, false, false], overlay: null, won: false,
    msg: 'Locked in after closing time! Three locks on the door — start by looking around.',
    hintStep: 0, seconds: 0, time: '0:00', started: Date.now(), sparkle: 0,
  };
}
S = fresh();

const HOTSPOTS = [
  { id: 'shelves', x: 26, y: 110, w: 372, h: 440, label: 'Lost luggage shelves' },
  { id: 'board', x: 472, y: 336, w: 330, h: 150, label: 'Departure board' },
  { id: 'window', x: 490, y: 66, w: 244, h: 244, label: 'Round moon window' },
  { id: 'safe', x: 828, y: 372, w: 150, h: 196, label: 'Dial safe' },
  { id: 'keypad', x: 988, y: 326, w: 74, h: 176, label: 'Wall keypad' },
  { id: 'drawer', x: 472, y: 488, w: 330, h: 104, label: 'Counter drawer' },
  { id: 'door', x: 1072, y: 96, w: 176, h: 496, label: 'Exit door · 3 locks' },
  { id: 'umbrellas', x: 400, y: 396, w: 70, h: 196, label: 'Lost umbrellas' },
];
const BUTTONS = [
  { id: 'hint', x: 724, y: 664, w: 128, h: 48, label: '💡 Hint (H)' },
  { id: 'sound', x: 864, y: 664, w: 150, h: 48, label: '🔊 Sound (M)' },
  { id: 'restart', x: 1026, y: 664, w: 150, h: 48, label: '↻ Restart (R)' },
  { id: 'help', x: 1186, y: 664, w: 82, h: 48, label: '? Help' },
];
let hover = null, focusIdx = -1, mouse = { x: -1, y: -1 };

function say(m) { S.msg = m; status.textContent = m; }
function give(id, m) { if (!S.inv.includes(id)) S.inv.push(id); say(m); sfx('key'); S.sparkle = Date.now(); }

function useHotspot(id) {
  if (S.won) return;
  sfx('click');
  if (id === 'board') { S.overlay = 'board'; say('The departure board — gates for three moon destinations.'); }
  else if (id === 'window') say('The Moon, huge and unbothered. A single lost sock drifts past, going nowhere slowly.');
  else if (id === 'umbrellas') say('Three umbrellas, lost in a place with no rain. One is labelled “for meteor showers”.');
  else if (id === 'shelves') {
    if (!S.inv.includes('ticket')) give('ticket', 'Tucked in a suitcase strap: a MOON TICKET. And look — the cream tags read 2, 5, 1, 9…');
    else say('Suitcases from Crater City, the Sea of Tranquility… their tags read 2 · 5 · 1 · 9, left to right, top to bottom.');
  } else if (id === 'safe') {
    if (S.safeOpen) say('The safe is open and empty — the brass key is already yours. The plant says nothing.');
    else { S.overlay = 'safe'; say('A brass dial safe. Three numbers. Somewhere in this room they are written down…'); }
  } else if (id === 'keypad') {
    if (S.keypadDone) say('The keypad glows green. Lock 2 is open and the drawer has sprung.');
    else if (!S.inv.includes('brass')) { say('The keypad cover is locked with a small brass keyhole. You need a brass key first.'); sfx('bad'); }
    else {
      S.overlay = 'keypad';
      if (!S.locks[0]) { S.locks[0] = true; sfx('unlock'); S.sparkle = Date.now(); }
      say('You unlock the keypad cover with the brass key — Lock 1 clicks open! Now the 4-digit code…');
    }
  } else if (id === 'drawer') {
    if (!S.drawerOpen) say('A locked counter drawer. A wire runs from it to the wall keypad. The cat sleeps on, unimpressed.');
    else if (!S.inv.includes('star')) give('star', 'Inside the drawer, on green velvet: the STAR KEY ★');
    else say('The drawer is empty now, apart from a smell of moon dust.');
  } else if (id === 'door') {
    const open = S.locks.filter(Boolean).length;
    if (S.inv.includes('star') && S.locks[0] && S.locks[1] && !S.locks[2]) {
      S.locks[2] = true; sfx('unlock'); S.sparkle = Date.now();
      say('The star key turns with a musical clunk — Lock 3 open! Click the door once more…');
    } else if (open === 3) { S.won = true; S.overlay = 'win'; sfx('win'); }
    else say(`The exit door has THREE locks. ${open} of 3 open. ${!S.locks[0] ? 'Lock 1 wants a brass key.' : !S.locks[1] ? 'Lock 2 wants a code.' : 'Lock 3 is star-shaped.'}`);
  }
}

const HINTS = [
  'Hint: read the departure board closely — gate numbers love dials.',
  'Hint: the safe dial takes the three gate numbers, top to bottom.',
  'Hint: the brass key opens the keypad cover beside the door.',
  'Hint: four cream luggage tags on the shelves, read in order, are the keypad code.',
  'Hint: the sprung drawer holds something star-shaped for Lock 3.',
  'Hint: with all three locks open, click the door and go home.',
];
function hint() {
  const step = !S.safeOpen ? Math.min(S.hintStep, 1)
    : !S.keypadDone ? 2 + Math.min(S.hintStep, 1)
    : !S.inv.includes('star') ? 4 : 5;
  S.hintStep++; say(HINTS[step]); sfx('click');
}

// ---- close-up overlays ------------------------------------------------------
function panel(w, h, title) {
  c.fillStyle = 'rgba(6,24,32,.72)'; c.fillRect(0, 0, W, 656);
  const x = (W - w) / 2, y = (656 - h) / 2;
  c.fillStyle = '#f7ead0'; rr(c, x, y, w, h, 20); c.fill();
  c.strokeStyle = '#a8742a'; c.lineWidth = 6; rr(c, x, y, w, h, 20); c.stroke();
  txt(c, title, W / 2, y + 44, 32, '#243b4a');
  txt(c, '✕  Esc / click outside to close', W / 2, y + h - 30, 16, '#8a6a45', 'center', 600, 'Verdana,sans-serif');
  return { x, y, w, h };
}
const overlayButtons = [];
function obtn(x, y, w, h, label, fn, fill = '#175263', fg = '#f7ead0', size = 26) {
  c.fillStyle = fill; rr(c, x, y, w, h, 12); c.fill();
  c.strokeStyle = '#a8742a'; c.lineWidth = 3; rr(c, x, y, w, h, 12); c.stroke();
  txt(c, label, x + w / 2, y + h / 2, size, fg, 'center', 800, 'Verdana,sans-serif');
  overlayButtons.push({ x, y, w, h, fn });
}
function drawOverlay(t) {
  overlayButtons.length = 0;
  if (S.overlay === 'board') {
    const p = panel(640, 400, '✈  DEPARTURES — tonight');
    const rows = [['CRATER CITY', 'GATE 07'], ['SEA OF TRANQUILITY', 'GATE 03'], ['BAY OF RAINBOWS', 'GATE 08'], ['EARTH (you are here-ish)', 'DELAYED']];
    rows.forEach(([a, b], i) => {
      const y = p.y + 116 + i * 56;
      c.fillStyle = i % 2 ? '#efe0bd' : '#fbf3dd'; rr(c, p.x + 40, y - 24, 560, 48, 9); c.fill();
      txt(c, a, p.x + 62, y, 23, '#243b4a', 'left', 700, 'Verdana,sans-serif');
      txt(c, b, p.x + 578, y, 25, i === 3 ? '#b3543f' : '#17705f', 'right', 800, 'Verdana,sans-serif');
    });
    txt(c, '“Mind the gap between the Moon and the platform.”', W / 2, p.y + 348, 18, '#8a6a45', 'center', 600);
  } else if (S.overlay === 'safe') {
    const p = panel(600, 440, '🔐  Dial safe');
    txt(c, 'Three numbers, in order. Click ▲▼ or type 0–9, Enter to open.', W / 2, p.y + 86, 18, '#6a5136', 'center', 600, 'Verdana,sans-serif');
    // miniature rotating dial echoing the safe in the room
    c.fillStyle = '#17303c'; c.beginPath(); c.arc(p.x + 92, p.y + 226, 58, 0, 7); c.fill();
    c.strokeStyle = '#d9a441'; c.lineWidth = 6; c.beginPath(); c.arc(p.x + 92, p.y + 226, 58, 0, 7); c.stroke();
    for (let n = 0; n < 10; n++) {
      const a = -Math.PI / 2 + n * Math.PI / 5;
      txt(c, String(n), p.x + 92 + Math.cos(a) * 42, p.y + 226 + Math.sin(a) * 42, 18, '#f3e5c3', 'center', 800, 'Verdana,sans-serif');
    }
    c.strokeStyle = '#ff8a6b'; c.lineWidth = 6; c.lineCap = 'round';
    const pa = -Math.PI / 2 + S.dial[2] * Math.PI / 5;
    c.beginPath(); c.moveTo(p.x + 92, p.y + 226);
    c.lineTo(p.x + 92 + Math.cos(pa) * 34, p.y + 226 + Math.sin(pa) * 34); c.stroke();
    S.dial.forEach((d, i) => {
      const x = W / 2 - 70 + i * 130;
      obtn(x, p.y + 116, 100, 52, '▲', () => { S.dial[i] = (S.dial[i] + 1) % 10; sfx('dial'); }, '#3f7f8c');
      c.fillStyle = '#17303c'; rr(c, x, p.y + 178, 100, 96, 14); c.fill();
      txt(c, String(d), x + 50, p.y + 226, 64, '#ffd968', 'center', 800, 'Verdana,sans-serif');
      obtn(x, p.y + 284, 100, 52, '▼', () => { S.dial[i] = (S.dial[i] + 9) % 10; sfx('dial'); }, '#3f7f8c');
    });
    obtn(W / 2 - 120, p.y + 356, 240, 54, 'TURN & OPEN', trySafe, '#b3543f', '#fff3d0', 24);
  } else if (S.overlay === 'keypad') {
    const p = panel(460, 520, '▦  Wall keypad');
    txt(c, 'Four digits. The room itself remembers them.', W / 2, p.y + 84, 18, '#6a5136', 'center', 600, 'Verdana,sans-serif');
    c.fillStyle = '#17303c'; rr(c, W / 2 - 140, p.y + 106, 280, 64, 12); c.fill();
    txt(c, (S.code + '····').slice(0, 4).split('').join(' '), W / 2, p.y + 138, 42, '#8fd6c9', 'center', 800, 'Verdana,sans-serif');
    '123456789C0⌫'.split('').forEach((k, i) => {
      const x = W / 2 - 150 + (i % 3) * 104, y = p.y + 192 + Math.floor(i / 3) * 70;
      obtn(x, y, 92, 58, k, () => pressKey(k), k === 'C' ? '#b3543f' : '#175263');
    });
  } else if (S.overlay === 'help') {
    const p = panel(660, 420, 'How to escape');
    const lines = [
      '🖱  Click things to examine and use them. Hover shows names.',
      '⌨  Tab cycles hotspots · Enter uses · digits type on the keypad.',
      '💡  H = hint   🔊 M = mute   ↻ R = restart   Esc = close close-up.',
      '',
      'Three locks guard the door: a brass key, a code, and a star.',
      'Every clue is in this one room, hiding in plain sight.',
      'No timer pressure — the Moon is patient. Escape when ready.',
    ];
    lines.forEach((l, i) => txt(c, l, W / 2, p.y + 118 + i * 38, 21, '#3a2f22', 'center', 600, 'Verdana,sans-serif'));
  } else if (S.overlay === 'win') {
    c.fillStyle = 'rgba(10,31,56,.82)'; c.fillRect(0, 0, W, 656);
    for (let i = 0; i < 44; i++)
      star(c, (i * 173) % W, ((i * 97) % 560) + Math.sin(t / 700 + i) * 4, 4 + (i % 4) * 2, '#ffe9b0');
    c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(W / 2, 204, 92, 0, 7); c.fill();
    c.fillStyle = 'rgba(190,165,105,.55)';
    for (const [mx, my, mr] of [[-30, -24, 18], [26, 18, 22], [-10, 42, 13]]) { c.beginPath(); c.arc(W / 2 + mx, 204 + my, mr, 0, 7); c.fill(); }
    drawKey(c, W / 2 - 8, 204, 1.6, '#a8742a');
    txt(c, 'YOU ESCAPED!  🎉', W / 2, 366, 58, '#ffe9b0', 'center', 800, 'Verdana,sans-serif');
    txt(c, `Out of the Lost Luggage Office in ${S.time}, ticket in hand.`, W / 2, 418, 24, '#f3e5c3', 'center', 600, 'Verdana,sans-serif');
    txt(c, 'Somewhere, a traveller is still missing one umbrella. The cat remains.', W / 2, 452, 21, '#cfe3ea', 'center', 600);
    obtn(W / 2 - 150, 486, 300, 58, '↻  PLAY AGAIN (R)', restart, '#b3543f', '#fff3d0', 24);
  }
}
function trySafe() {
  if (S.dial.join() === DIAL_CODE.join()) {
    S.safeOpen = true; S.overlay = null; sfx('unlock');
    give('brass', 'CLUNK! The safe swings open — inside, a BRASS KEY on a luggage tag.');
  } else { say('The dial spins… nothing. Wrong numbers, or wrong order.'); sfx('bad'); }
}
function pressKey(k) {
  sfx('dial');
  if (k === 'C') S.code = '';
  else if (k === '⌫') S.code = S.code.slice(0, -1);
  else if (S.code.length < 4) S.code += k;
  if (S.code.length === 4) {
    if (S.code === KEYPAD_CODE) {
      S.keypadDone = true; S.drawerOpen = true; S.locks[1] = true; S.overlay = null; sfx('unlock'); S.sparkle = Date.now();
      say('BEEP-BEEP ✓ Lock 2 drops open — and across the room, the counter drawer springs ajar!');
    } else { say('Buzz! Wrong code. Four cream tags somewhere know the right one…'); sfx('bad'); S.code = ''; }
  }
}
function restart() { S = fresh(); say('A new night shift. Three locks, one room, every clue in plain sight.'); sfx('click'); }

// ---- input ------------------------------------------------------------------
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}
const inRect = (p, r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
canvas.addEventListener('pointermove', e => { mouse = toGame(e); focusIdx = -1; });
canvas.addEventListener('pointerdown', e => {
  const p = toGame(e);
  for (const b of BUTTONS) if (inRect(p, b)) {
    if (b.id === 'hint') hint();
    else if (b.id === 'sound') { toggleMute(); b.label = muted ? '🔇 Muted (M)' : '🔊 Sound (M)'; say(muted ? 'Sound off.' : 'Sound on.'); }
    else if (b.id === 'restart') restart();
    else S.overlay = S.overlay === 'help' ? null : 'help';
    return;
  }
  if (S.overlay) {
    for (const b of overlayButtons) if (inRect(p, b)) { b.fn(); return; }
    if (S.overlay !== 'win') S.overlay = null;
    return;
  }
  const h = HOTSPOTS.find(h => inRect(p, h));
  if (h) useHotspot(h.id);
  else say('Just moon dust and good intentions. Try the board, shelves, safe, keypad or door.');
});
window.addEventListener('keydown', e => {
  if (e.key === 'Tab') { e.preventDefault(); focusIdx = (focusIdx + 1) % HOTSPOTS.length; hover = HOTSPOTS[focusIdx]; say('Focused: ' + hover.label + ' — Enter to use.'); }
  else if (e.key === 'Enter' && !S.overlay && focusIdx >= 0) useHotspot(HOTSPOTS[focusIdx].id);
  else if (e.key === 'Escape') { if (S.overlay !== 'win') S.overlay = null; }
  else if (e.key.toLowerCase() === 'h') hint();
  else if (e.key.toLowerCase() === 'm') { toggleMute(); BUTTONS[1].label = muted ? '🔇 Muted (M)' : '🔊 Sound (M)'; }
  else if (e.key.toLowerCase() === 'r') restart();
  else if (S.overlay === 'keypad' && /^[0-9]$/.test(e.key)) pressKey(e.key);
  else if (S.overlay === 'keypad' && e.key === 'Backspace') pressKey('⌫');
  else if (S.overlay === 'safe' && /^[0-9]$/.test(e.key)) { S.dial.push(+e.key); S.dial = S.dial.slice(-3); sfx('dial'); }
  else if (S.overlay === 'safe' && e.key === 'Enter') trySafe();
});

// ---- deterministic screenshot states -----------------------------------------
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'play') {
  S.inv = ['ticket', 'brass']; S.safeOpen = true; S.dial = [7, 3, 8]; S.locks[0] = true; S.time = '2:41';
  say('Brass key in hand, Lock 1 open. The cream tags read 2 · 5 · 1 · 9 — now the keypad…');
  hover = HOTSPOTS.find(h => h.id === 'keypad');
} else if (shot === 'keypad') {
  S.inv = ['ticket', 'brass']; S.safeOpen = true; S.locks[0] = true; S.overlay = 'keypad'; S.code = '25'; S.time = '3:07';
  say('Keypad cover unlocked with the brass key. Four digits from the luggage tags…');
} else if (shot === 'win') {
  S.inv = ['ticket', 'brass', 'star']; S.safeOpen = true; S.keypadDone = true; S.drawerOpen = true;
  S.locks = [true, true, true]; S.won = true; S.overlay = 'win'; S.time = '4:52';
} else if (shot === 'start') {
  S.time = '0:00';
}

function frame(t) {
  if (!shot && !S.won) {
    S.seconds = Math.floor((Date.now() - S.started) / 1000);
    S.time = `${Math.floor(S.seconds / 60)}:${String(S.seconds % 60).padStart(2, '0')}`;
  }
  if (!S.overlay && focusIdx < 0 && !shot) hover = HOTSPOTS.find(h => inRect(mouse, h)) || null;
  c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  drawRoom(c, S, S.overlay ? null : hover, shot ? 1200 : t);
  // brief sparkle burst after collecting / unlocking
  const age = Date.now() - S.sparkle;
  if (S.sparkle && age < 900 && !shot) {
    for (let i = 0; i < 14; i++)
      star(c, 200 + (i * 83) % 880, 560 - age / 3 - (i % 5) * 18, 7, `rgba(255,217,104,${1 - age / 900})`);
  }
  drawHud(c, S, BUTTONS);
  if (S.overlay) drawOverlay(shot ? 1200 : t);
  requestAnimationFrame(frame);
}
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
}
addEventListener('resize', resize); resize(); requestAnimationFrame(frame);
