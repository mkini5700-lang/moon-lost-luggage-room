// Procedural WebAudio sounds: no audio files, everything is synthesised.
// A tiny synth with named cues (click, chime, clunk, fanfare) and a mute flag.
let ctx = null;
export let muted = false;
export function toggleMute() { muted = !muted; return muted; }
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', gain = 0.12) {
  const a = ac(), o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.02);
}
export function sfx(name) {
  if (muted) return;
  try {
    if (name === 'click') tone(660, 0, 0.07, 'triangle', 0.06);
    else if (name === 'dial') { tone(320, 0, 0.06, 'square', 0.04); tone(480, 0.05, 0.06, 'square', 0.04); }
    else if (name === 'key') [880, 1174, 1568].forEach((f, i) => tone(f, i * 0.07, 0.22, 'sine', 0.1));
    else if (name === 'clunk') { tone(110, 0, 0.25, 'sine', 0.2); tone(73, 0.02, 0.3, 'triangle', 0.16); }
    else if (name === 'bad') { tone(196, 0, 0.18, 'sawtooth', 0.05); tone(185, 0.14, 0.22, 'sawtooth', 0.05); }
    else if (name === 'unlock') { tone(523, 0, 0.15); tone(784, 0.1, 0.25); tone(1046, 0.2, 0.35); }
    else if (name === 'win') [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => tone(f, i * 0.13, 0.5, 'triangle', 0.12));
  } catch { /* audio is optional decoration */ }
}
