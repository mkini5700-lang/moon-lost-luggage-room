// All artwork for The Moon's Lost Luggage Office, drawn procedurally on canvas.
// One whimsical room in a single frame, composed so a thumbnail reads instantly:
// luggage shelves with big numbered tags (the keypad clue in plain sight) on the
// left, a round moon window and departure board (the dial clue) in the middle,
// a brass dial safe and wall keypad, and the exit door carrying THREE big
// numbered padlocks on the right. Palette: deep teal, warm brass, cream paper,
// coral/mustard luggage. A sleeping cat, umbrellas and bunting sell the whimsy.
export const W = 1280, H = 720;

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function txt(c, s, x, y, size, color, align = 'center', weight = 700, font = 'Georgia,serif') {
  c.fillStyle = color; c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function shadow(c, x, y, w, h, r, a = 0.35) {
  c.save(); c.fillStyle = `rgba(4,20,26,${a})`; rr(c, x + 6, y + 8, w, h, r); c.fill(); c.restore();
}
export function star(c, x, y, r, color) {
  c.save(); c.fillStyle = color; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill(); c.restore();
}
// A little brass key drawn as shapes (emoji keys render inconsistently).
export function drawKey(c, x, y, s, color = '#a8742a') {
  c.save(); c.strokeStyle = color; c.lineWidth = 5 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 12 * s, y, 9 * s, 0, 7); c.stroke();
  c.beginPath(); c.moveTo(x - 4 * s, y); c.lineTo(x + 20 * s, y);
  c.moveTo(x + 12 * s, y); c.lineTo(x + 12 * s, y + 9 * s);
  c.moveTo(x + 20 * s, y); c.lineTo(x + 20 * s, y + 11 * s); c.stroke();
  c.restore();
}

// A suitcase with straps, handle, brass corner caps and a big numbered tag.
function suitcase(c, x, y, w, h, body, strap, tag) {
  shadow(c, x, y, w, h, 12, 0.3);
  c.fillStyle = body; rr(c, x, y, w, h, 12); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 3; rr(c, x, y, w, h, 12); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.14)'; rr(c, x + 6, y + 6, w - 12, h * 0.32, 9); c.fill();
  c.fillStyle = strap;
  c.fillRect(x + w * 0.2, y, 12, h); c.fillRect(x + w * 0.72, y, 12, h);
  c.strokeStyle = '#5a3a1e'; c.lineWidth = 6;
  c.beginPath(); c.arc(x + w / 2, y + 2, 20, Math.PI, 0); c.stroke();
  c.fillStyle = '#d9a441';
  for (const [cx, cy] of [[x + 4, y + 4], [x + w - 18, y + 4], [x + 4, y + h - 18], [x + w - 18, y + h - 18]])
    { rr(c, cx, cy, 14, 14, 4); c.fill(); }
  // travel stickers
  c.fillStyle = 'rgba(247,234,208,.85)';
  c.beginPath(); c.arc(x + 26, y + h - 26, 11, 0, 7); c.fill();
  star(c, x + 26, y + h - 26, 8, '#b3543f');
  if (tag !== null) {
    // Cream tag swinging from the handle, number huge: the keypad clue.
    c.strokeStyle = '#f3e5c3'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x + w / 2 + 16, y - 8); c.lineTo(x + w / 2 + 34, y + 22); c.stroke();
    c.save(); c.translate(x + w / 2 + 40, y + 42); c.rotate(0.18);
    shadow(c, -25, -25, 50, 50, 8, 0.3);
    c.fillStyle = '#f7ead0'; rr(c, -25, -25, 50, 50, 8); c.fill();
    c.strokeStyle = '#b3543f'; c.lineWidth = 3; rr(c, -25, -25, 50, 50, 8); c.stroke();
    c.fillStyle = '#b3543f'; c.beginPath(); c.arc(0, -16, 5, 0, 7); c.fill();
    txt(c, String(tag), 0, 8, 36, '#243b4a');
    c.restore();
  }
}

export function padlock(c, x, y, open, label) {
  // One of the door's three locks: big, numbered, unmistakable at thumbnail size.
  // The label sits in its own dark pill below the body so locks never collide.
  c.save();
  c.strokeStyle = open ? '#8fd6a0' : '#e8c877'; c.lineWidth = 11;
  c.beginPath();
  if (open) c.arc(x + 9, y - 18, 23, Math.PI * 0.95, Math.PI * 2.05);
  else c.arc(x, y - 16, 23, Math.PI, 0);
  c.stroke();
  shadow(c, x - 32, y - 16, 64, 58, 12, 0.4);
  const g = c.createLinearGradient(x, y - 16, x, y + 42);
  g.addColorStop(0, open ? '#7fb98a' : '#e9bd5a'); g.addColorStop(1, open ? '#4e7d5a' : '#a8742a');
  c.fillStyle = g; rr(c, x - 32, y - 16, 64, 58, 12); c.fill();
  c.strokeStyle = 'rgba(60,35,5,.6)'; c.lineWidth = 3; rr(c, x - 32, y - 16, 64, 58, 12); c.stroke();
  c.fillStyle = '#2c1c08'; c.beginPath(); c.arc(x, y + 6, 8, 0, 7); c.fill();
  c.fillRect(x - 3.5, y + 6, 7, 15);
  c.fillStyle = 'rgba(20,12,4,.82)'; rr(c, x - 62, y + 44, 124, 21, 10); c.fill();
  txt(c, (open ? '✓ ' : '') + label, x, y + 55, 14, open ? '#8fd6a0' : '#f7ead0', 'center', 800, 'Verdana,sans-serif');
  c.restore();
}

function cat(c, x, y, t) {
  // The office cat, asleep on the counter. Breathing slowly; tail tip flicks.
  const br = Math.sin(t / 900) * 2;
  c.save(); c.translate(x, y);
  c.fillStyle = '#5a6274'; c.beginPath(); c.ellipse(0, 0, 46, 20 + br * 0.4, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(-38, -8 + br * 0.3, 19, 0, 7); c.fill();
  for (const ex of [-50, -28]) {
    c.beginPath(); c.moveTo(ex, -22); c.lineTo(ex + 6, -36); c.lineTo(ex + 13, -20); c.closePath(); c.fill();
  }
  c.strokeStyle = '#5a6274'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(42, 4); c.quadraticCurveTo(66, -6, 62 + Math.sin(t / 500) * 5, -22); c.stroke();
  c.strokeStyle = '#f3e5c3'; c.lineWidth = 3;
  c.beginPath(); c.arc(-44, -10, 6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); // closed eye
  txt(c, 'z', -58, -42 - (t / 40 % 14), 18, 'rgba(207,227,234,.8)');
  txt(c, 'Z', -70, -58 - (t / 40 % 14), 24, 'rgba(207,227,234,.55)');
  c.restore();
}

export function drawRoom(c, S, hover, t = 0) {
  // --- wall & floor -------------------------------------------------------
  const wall = c.createLinearGradient(0, 0, 0, 600);
  wall.addColorStop(0, '#18566b'); wall.addColorStop(0.7, '#11404f'); wall.addColorStop(1, '#0d3342');
  c.fillStyle = wall; c.fillRect(0, 0, W, 600);
  c.fillStyle = 'rgba(255,255,255,.045)';
  for (let x = 40; x < W; x += 80) c.fillRect(x, 0, 26, 600); // wallpaper stripes
  // tiny wallpaper stars
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 46; i++) star(c, rnd() * W, rnd() * 560, 3.5, 'rgba(233,189,90,.16)');
  c.fillStyle = '#7c4a26'; c.fillRect(0, 592, W, 64);
  c.fillStyle = '#96602f';
  for (let x = 0; x < W; x += 128) c.fillRect(x + 3, 596, 122, 56);
  c.strokeStyle = 'rgba(40,20,5,.5)'; c.lineWidth = 2;
  for (let x = 0; x <= W; x += 128) { c.beginPath(); c.moveTo(x, 592); c.lineTo(x, 656); c.stroke(); }
  // rug with star medallions
  c.fillStyle = '#8e3b34'; c.beginPath(); c.ellipse(640, 630, 330, 30, 0, 0, 7); c.fill();
  c.fillStyle = '#a34a3e'; c.beginPath(); c.ellipse(640, 628, 290, 24, 0, 0, 7); c.fill();
  star(c, 640, 628, 16, '#e9bd5a'); star(c, 470, 628, 11, '#e9bd5a'); star(c, 810, 628, 11, '#e9bd5a');

  // --- hanging sign -------------------------------------------------------
  c.strokeStyle = '#d9a441'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(76, 0); c.lineTo(76, 24); c.moveTo(384, 0); c.lineTo(384, 24); c.stroke();
  shadow(c, 16, 22, 428, 68, 14);
  c.fillStyle = '#f3e2ba'; rr(c, 16, 22, 428, 68, 14); c.fill();
  c.strokeStyle = '#a8742a'; c.lineWidth = 4; rr(c, 16, 22, 428, 68, 14); c.stroke();
  txt(c, "THE MOON'S LOST LUGGAGE OFFICE", 230, 47, 22, '#243b4a');
  txt(c, '★  unclaimed since 1969  ★', 230, 73, 16, '#b3543f', 'center', 600, 'Verdana,sans-serif');

  // --- luggage shelves (left) ---------------------------------------------
  for (const sy of [252, 392, 532]) {
    c.fillStyle = '#6e421f'; rr(c, 26, sy, 372, 16, 5); c.fill();
    c.fillStyle = '#8a5a2b'; rr(c, 26, sy, 372, 7, 4); c.fill();
    c.fillStyle = '#4c2c12'; c.fillRect(44, sy + 16, 12, 26); c.fillRect(368, sy + 16, 12, 26);
  }
  suitcase(c, 40, 138, 150, 108, '#c65a45', '#7e3325', 2);
  suitcase(c, 216, 152, 132, 94, '#3f7f8c', '#26525c', 5);
  suitcase(c, 44, 282, 138, 104, '#d9a441', '#9a6d24', 1);
  suitcase(c, 208, 292, 146, 94, '#7a5fa0', '#4f3c6e', 9);
  suitcase(c, 40, 430, 158, 96, '#4e7d5a', '#2f4f39', null);
  // round moon-globe hatbox, FRAGILE stamped clear of the shelf edge
  c.fillStyle = '#e8dcc0'; c.beginPath(); c.ellipse(282, 472, 58, 50, 0, 0, 7); c.fill();
  c.strokeStyle = '#b3543f'; c.lineWidth = 5; c.beginPath(); c.ellipse(282, 472, 58, 50, 0, 0, 7); c.stroke();
  c.fillStyle = '#cfc4a4'; c.beginPath(); c.arc(262, 456, 13, 0, 7); c.arc(300, 486, 10, 0, 7); c.fill();
  txt(c, 'FRAGILE', 282, 500, 15, '#b3543f', 'center', 800, 'Verdana,sans-serif');

  // umbrellas in a stand: folded canopies with scalloped hems and crook handles
  c.fillStyle = '#26525c'; rr(c, 408, 500, 52, 92, 8); c.fill();
  c.strokeStyle = '#d9a441'; c.lineWidth = 3; rr(c, 408, 500, 52, 92, 8); c.stroke();
  for (const [ux, col, lean] of [[422, '#c65a45', -16], [438, '#d9a441', 2], [452, '#3f7f8c', 18]]) {
    const tx = ux + lean;
    c.strokeStyle = '#3a2a18'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(ux, 540); c.lineTo(tx, 402); c.stroke();
    c.beginPath(); c.arc(tx + 9, 398, 9, Math.PI, Math.PI * 2.2); c.stroke(); // crook
    c.fillStyle = col; c.beginPath();
    c.moveTo(tx, 404);
    c.quadraticCurveTo(tx - 24, 452, tx - 17, 492);
    c.quadraticCurveTo(tx - 8, 480, tx - 2, 494);
    c.quadraticCurveTo(tx + 5, 480, tx + 13, 492);
    c.quadraticCurveTo(tx + 18, 448, tx, 404); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(tx, 410); c.lineTo(tx - 3, 490); c.stroke();
  }

  // --- round moon window ----------------------------------------------------
  const wx = 612, wy = 188;
  const glow = c.createRadialGradient(wx, wy, 60, wx, wy, 235);
  glow.addColorStop(0, 'rgba(250,230,170,.35)'); glow.addColorStop(1, 'rgba(250,230,170,0)');
  c.fillStyle = glow; c.fillRect(wx - 245, wy - 245, 490, 490);
  c.fillStyle = '#0a1f38'; c.beginPath(); c.arc(wx, wy, 118, 0, 7); c.fill();
  seed = 42;
  for (let i = 0; i < 70; i++) {
    const a = rnd() * 7, r = Math.sqrt(rnd()) * 108;
    const tw = 0.55 + 0.45 * Math.sin(t / 600 + i * 1.7);
    star(c, wx + Math.cos(a) * r, wy + Math.sin(a) * r, (2 + rnd() * 3.5) * tw + 1, 'rgba(255,246,214,.9)');
  }
  const moon = c.createRadialGradient(wx - 24, wy - 30, 10, wx, wy, 82);
  moon.addColorStop(0, '#fff6d8'); moon.addColorStop(1, '#e3cd96');
  c.fillStyle = moon; c.beginPath(); c.arc(wx + 8, wy - 4, 76, 0, 7); c.fill();
  c.fillStyle = 'rgba(190,165,105,.55)';
  for (const [mx, my, mr] of [[-26, -22, 15], [22, 14, 19], [-8, 36, 11], [38, -34, 10], [-44, 18, 9]])
    { c.beginPath(); c.arc(wx + 8 + mx, wy - 4 + my, mr, 0, 7); c.fill(); }
  // a tiny lost sock drifting past the Moon
  c.save(); c.translate(wx - 78 + Math.sin(t / 1600) * 8, wy + 62); c.rotate(0.6);
  c.fillStyle = '#c65a45'; rr(c, -7, -18, 14, 26, 6); c.fill(); rr(c, -7, 2, 22, 13, 6); c.fill();
  c.fillStyle = '#f3e5c3'; c.fillRect(-7, -18, 14, 6); c.restore();
  c.strokeStyle = '#d9a441'; c.lineWidth = 14; c.beginPath(); c.arc(wx, wy, 122, 0, 7); c.stroke();
  c.strokeStyle = '#8a5a1e'; c.lineWidth = 4; c.beginPath(); c.arc(wx, wy, 130, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(217,164,65,.8)'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(wx - 118, wy); c.lineTo(wx + 118, wy); c.moveTo(wx, wy - 118); c.lineTo(wx, wy + 118); c.stroke();

  // --- departure board (dial clue) -----------------------------------------
  shadow(c, 472, 336, 330, 150, 12);
  c.fillStyle = '#17303c'; rr(c, 472, 336, 330, 150, 12); c.fill();
  c.strokeStyle = '#d9a441'; c.lineWidth = 5; rr(c, 472, 336, 330, 150, 12); c.stroke();
  txt(c, '✈  DEPARTURES', 637, 362, 24, '#e9bd5a', 'center', 800, 'Verdana,sans-serif');
  const rows = [['CRATER CITY', '07'], ['SEA OF TRANQUILITY', '03'], ['BAY OF RAINBOWS', '08']];
  rows.forEach(([name, gate], i) => {
    const y = 398 + i * 30;
    txt(c, name, 492, y, 18, '#f3e5c3', 'left', 600, 'Verdana,sans-serif');
    txt(c, 'GATE ' + gate, 782, y, 20, '#8fd6c9', 'right', 800, 'Verdana,sans-serif');
  });

  // counter with the keypad drawer; the cat sleeps on top
  shadow(c, 472, 500, 330, 92, 10);
  c.fillStyle = '#6e421f'; rr(c, 472, 500, 330, 92, 10); c.fill();
  c.fillStyle = '#8a5a2b'; rr(c, 462, 488, 350, 20, 8); c.fill();
  c.save(); c.translate(368, 578); c.scale(0.72, 0.72); c.translate(-368, -578); cat(c, 368, 578, t); c.restore();
  const drawerY = S.drawerOpen ? 524 : 516;
  c.fillStyle = S.drawerOpen ? '#2c1c0e' : '#7c4f26'; rr(c, 512, drawerY, 250, 56, 8); c.fill();
  c.strokeStyle = '#d9a441'; c.lineWidth = 3; rr(c, 512, drawerY, 250, 56, 8); c.stroke();
  if (S.drawerOpen && !S.inv.includes('star')) star(c, 637, 550, 20, '#ffd968');
  else { c.fillStyle = '#e9bd5a'; c.beginPath(); c.arc(637, 544, 10, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(20,12,4,.75)'; rr(c, 562, 506, 150, 20, 10); c.fill();
  txt(c, S.drawerOpen ? 'DRAWER OPEN' : 'LOCKED DRAWER', 637, 516, 13, '#f7ead0', 'center', 800, 'Verdana,sans-serif');

  // --- dial safe -------------------------------------------------------------
  shadow(c, 828, 372, 150, 196, 16);
  const sg = c.createLinearGradient(828, 372, 978, 568);
  sg.addColorStop(0, '#3d6b74'); sg.addColorStop(1, '#23444c');
  c.fillStyle = sg; rr(c, 828, 372, 150, 196, 16); c.fill();
  c.strokeStyle = '#d9a441'; c.lineWidth = 5; rr(c, 828, 372, 150, 196, 16); c.stroke();
  txt(c, 'SAFE', 903, 398, 22, '#e9bd5a', 'center', 800, 'Verdana,sans-serif');
  c.fillStyle = '#17303c'; c.beginPath(); c.arc(903, 468, 52, 0, 7); c.fill();
  c.strokeStyle = '#e9bd5a'; c.lineWidth = 6; c.beginPath(); c.arc(903, 468, 52, 0, 7); c.stroke();
  for (let n = 0; n < 10; n++) {
    const a = -Math.PI / 2 + n * Math.PI / 5;
    txt(c, String(n), 903 + Math.cos(a) * 38, 468 + Math.sin(a) * 38, 17, '#f3e5c3', 'center', 800, 'Verdana,sans-serif');
  }
  c.strokeStyle = '#ff8a6b'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(903, 468); c.lineTo(903, 428); c.stroke();
  c.fillStyle = '#e9bd5a'; c.beginPath(); c.arc(903, 468, 11, 0, 7); c.fill();
  txt(c, S.safeOpen ? 'OPEN ✓' : S.dial.join(' · '), 903, 544, 22, S.safeOpen ? '#8fd6a0' : '#f3e5c3', 'center', 800, 'Verdana,sans-serif');
  // potted plant on the safe
  c.fillStyle = '#b3543f'; c.beginPath();
  c.moveTo(872, 372); c.lineTo(934, 372); c.lineTo(924, 340); c.lineTo(882, 340); c.closePath(); c.fill();
  c.strokeStyle = '#4e7d5a'; c.lineWidth = 6; c.lineCap = 'round';
  for (const [lx, ly] of [[884, 306], [903, 296], [922, 308], [894, 314], [914, 316]]) {
    c.beginPath(); c.moveTo(903, 342); c.quadraticCurveTo((903 + lx) / 2, 322, lx, ly); c.stroke();
  }

  // --- wall keypad beside the door (wide enough to read as a keypad) ----------
  shadow(c, 988, 326, 74, 176, 12);
  c.fillStyle = '#17303c'; rr(c, 988, 326, 74, 176, 12); c.fill();
  c.strokeStyle = S.keypadDone ? '#8fd6a0' : '#d9a441'; c.lineWidth = 4; rr(c, 988, 326, 74, 176, 12); c.stroke();
  txt(c, S.keypadDone ? '✓' : '▦', 1025, 352, 26, S.keypadDone ? '#8fd6a0' : '#e9bd5a');
  for (let r = 0; r < 4; r++) for (let col = 0; col < 3; col++) {
    c.fillStyle = '#f3e5c3'; rr(c, 998 + col * 19, 378 + r * 27, 15, 20, 4); c.fill();
  }
  txt(c, 'KEYPAD', 1025, 518, 13, '#f3e5c3', 'center', 800, 'Verdana,sans-serif');

  // --- exit door with three locks --------------------------------------------
  shadow(c, 1072, 96, 176, 496, 18, 0.45);
  const dg = c.createLinearGradient(1072, 96, 1248, 592);
  dg.addColorStop(0, S.won ? '#ffe9b0' : '#9a5a30'); dg.addColorStop(1, S.won ? '#f7cf7a' : '#6e3f1e');
  c.fillStyle = dg; rr(c, 1072, 96, 176, 496, 18); c.fill();
  c.strokeStyle = '#d9a441'; c.lineWidth = 7; rr(c, 1072, 96, 176, 496, 18); c.stroke();
  c.strokeStyle = 'rgba(60,35,5,.45)'; c.lineWidth = 3;
  for (const px of [1116, 1160, 1204]) { c.beginPath(); c.moveTo(px, 110); c.lineTo(px, 578); c.stroke(); }
  c.fillStyle = '#0a1f38'; c.beginPath(); c.arc(1160, 164, 40, 0, 7); c.fill();
  c.fillStyle = '#fff0c0'; c.beginPath(); c.arc(1170, 156, 22, 0, 7); c.fill();
  c.strokeStyle = '#e9bd5a'; c.lineWidth = 7; c.beginPath(); c.arc(1160, 164, 42, 0, 7); c.stroke();
  txt(c, 'EXIT', 1148, 232, 30, '#fff3d0', 'center', 800, 'Verdana,sans-serif');
  txt(c, '→', 1204, 232, 30, '#fff3d0', 'center', 800, 'Verdana,sans-serif');
  txt(c, 'to Earth', 1160, 258, 17, '#f3e5c3', 'center', 600);
  padlock(c, 1160, 306, S.locks[0], 'LOCK 1 · KEY');
  padlock(c, 1160, 408, S.locks[1], 'LOCK 2 · CODE');
  padlock(c, 1160, 510, S.locks[2], 'LOCK 3 · STAR');

  // hanging lamp + bunting
  c.strokeStyle = '#2c1c08'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(880, 0); c.lineTo(880, 84); c.stroke();
  const lamp = c.createRadialGradient(880, 118, 8, 880, 118, 150);
  lamp.addColorStop(0, 'rgba(255,214,120,.5)'); lamp.addColorStop(1, 'rgba(255,214,120,0)');
  c.fillStyle = lamp; c.fillRect(720, 0, 320, 280);
  c.fillStyle = '#c65a45'; c.beginPath(); c.moveTo(838, 122); c.lineTo(922, 122); c.lineTo(896, 82); c.lineTo(864, 82); c.closePath(); c.fill();
  c.fillStyle = '#ffd968'; c.beginPath(); c.arc(880, 128, 13, 0, 7); c.fill();
  const cols = ['#c65a45', '#d9a441', '#3f7f8c', '#7a5fa0', '#4e7d5a'];
  for (let i = 0; i < 9; i++) {
    const x = 470 + i * 42, y = 30 + Math.sin(i / 8 * Math.PI) * 20;
    c.fillStyle = cols[i % 5]; c.beginPath();
    c.moveTo(x, y); c.lineTo(x + 34, y + 4); c.lineTo(x + 17, y + 34); c.closePath(); c.fill();
  }

  // hover highlight with name tag
  if (hover) {
    c.strokeStyle = 'rgba(255,217,104,.95)'; c.lineWidth = 4; c.setLineDash([10, 7]);
    rr(c, hover.x, hover.y, hover.w, hover.h, 14); c.stroke(); c.setLineDash([]);
    const label = hover.label, tw = label.length * 10 + 26;
    const lx = Math.max(8, Math.min(hover.x, W - tw - 8)), ly = Math.max(6, hover.y - 42);
    c.fillStyle = 'rgba(10,30,40,.9)'; rr(c, lx, ly, tw, 34, 9); c.fill();
    txt(c, label, lx + tw / 2, ly + 17, 18, '#ffe9b0', 'center', 700, 'Verdana,sans-serif');
  }
}

export function drawHud(c, S, buttons) {
  // message strip
  c.fillStyle = 'rgba(9,32,42,.92)'; rr(c, 196, 604, 888, 46, 12); c.fill();
  c.strokeStyle = 'rgba(217,164,65,.7)'; c.lineWidth = 2; rr(c, 196, 604, 888, 46, 12); c.stroke();
  txt(c, S.msg, 640, 627, 20, '#f7ead0', 'center', 600, 'Verdana,sans-serif');
  // inventory bar
  c.fillStyle = '#0d2b38'; c.fillRect(0, 656, W, 64);
  c.fillStyle = '#d9a441'; c.fillRect(0, 656, W, 3);
  txt(c, 'INVENTORY', 92, 688, 17, '#e9bd5a', 'center', 800, 'Verdana,sans-serif');
  const items = [['brass', 'Brass key'], ['ticket', 'Moon ticket'], ['star', 'Star key']];
  items.forEach(([id, name], i) => {
    const x = 176 + i * 128, has = S.inv.includes(id);
    c.fillStyle = has ? '#f3e2ba' : 'rgba(255,255,255,.07)'; rr(c, x, 664, 116, 48, 10); c.fill();
    c.strokeStyle = has ? '#d9a441' : 'rgba(255,255,255,.25)'; c.lineWidth = 2; rr(c, x, 664, 116, 48, 10); c.stroke();
    if (has && id === 'brass') drawKey(c, x + 26, 688, 1);
    else if (has && id === 'star') star(c, x + 26, 688, 15, '#d9a441');
    else if (has && id === 'ticket') {
      c.fillStyle = '#c65a45'; rr(c, x + 8, 676, 36, 24, 4); c.fill();
      star(c, x + 26, 688, 8, '#f7ead0');
    } else txt(c, '·', x + 26, 688, 26, 'rgba(255,255,255,.35)');
    txt(c, has ? name : 'empty', x + 80, 688, 14, has ? '#243b4a' : 'rgba(255,255,255,.4)', 'center', 700, 'Verdana,sans-serif');
  });
  // lock progress pips + timer
  const open = S.locks.filter(Boolean).length;
  txt(c, `🔓 ${open}/3`, 612, 676, 16, '#8fd6a0', 'center', 800, 'Verdana,sans-serif');
  txt(c, `⏱ ${S.time}`, 612, 700, 16, '#f3e5c3', 'center', 700, 'Verdana,sans-serif');
  for (const b of buttons) {
    c.fillStyle = '#175263'; rr(c, b.x, b.y, b.w, b.h, 10); c.fill();
    c.strokeStyle = '#d9a441'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 10); c.stroke();
    txt(c, b.label, b.x + b.w / 2, b.y + b.h / 2, 17, '#f7ead0', 'center', 700, 'Verdana,sans-serif');
  }
}
