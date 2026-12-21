// The Moon's Lost Luggage Office — make.fun escape-room entry (Node 22, stdlib only).
//
// The game is this directory's game/ folder: plain static files a desktop browser
// loads offline. game/index.html plus three ES modules — src/main.js (puzzle
// state, hotspots, close-up overlays, keyboard/mouse input), src/art.js (the
// whole room drawn procedurally on canvas: luggage shelves with numbered tags,
// moon window, departure board, dial safe, keypad, triple-locked door) and
// src/audio.js (synthesised WebAudio cues, mutable). No library, no assets,
// no network request.
//
// This program hands the entry in: it copies game/ and screenshots/ from beside
// this file to the output directory and writes dossier.json there with the
// vendored make.fun library, under the scorer's caps (at most 4 screenshots of
// 256 KiB each; game/ file-count, total-byte and path-length caps). A refused
// dossier is reported with the library's own message and a non-zero exit code,
// so a local run surfaces problems before submission.
//
//   Play:  serve game/ statically (npx serve game) or open game/index.html
//   Build: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = readdirSync(join(out, 'screenshots')).sort()
    .map(name => `${name} (${statSync(join(out, 'screenshots', name)).size} B)`);
  console.log(`The Moon's Lost Luggage Office: dossier ${dossier.length} B -> ${join(out, 'dossier.json')}`);
  console.log(`screenshots: ${shots.join(', ') || 'none'}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}
