// Twin Lanterns — make.fun hand-in program (Node 22, standard library only).
//
// The entry is the game/ folder beside this file: a static, offline
// spot-the-difference game (game/index.html plus its ES modules, no
// library, no network request) and the screenshots/ folder of real
// renders. This program copies both to /output and writes
// /output/dossier.json with buildDossier from the kit's vendored
// library, exactly as the starter's main.ts lays out.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly and early if the entry layout is broken, rather than
// handing the grader an empty game/ and a dossier of nothing.
for (const required of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, required))) {
    console.error(`main.ts: ${required} is missing beside main.ts — nothing handed in.`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: dossier text, screenshot count/size, and the
// game/ file-count, byte and path limits the gate enforces.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Twin Lanterns: game/, screenshots/ and dossier.json written to', out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
