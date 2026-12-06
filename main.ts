// The Last Lantern — the hand-in program (Node 22, standard library only).
//
// It hands the game to make.fun: it copies this repository's game/ and
// screenshots/ into /output (or MAKEFUN_OUTPUT_DIR outside the grader) and
// writes /output/dossier.json with buildDossier from vendor/makefun-game.ts,
// the kit's library, unchanged. It runs twice in the grader and both runs
// must write identical bytes, so nothing here depends on time, randomness
// or the environment: the copy is a plain recursive walk in directory
// order, and the dossier is whatever the library writes from those files.
//
// The output directory itself is never removed — in the grader it is a
// mount the program cannot delete. Only its contents are cleared first.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Empty the output directory's contents, leaving the directory itself in
// place. Called before every copy so a stale file can never survive.
function clearOutputContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// Copy one tree, plain files and directories only. Symlinks are refused:
// the gate only accepts plain files, and a link would break the dossier.
function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) copyTree(src, dst);
    else if (entry.isFile()) cpSync(src, dst);
    else throw new Error(`refusing to copy ${src}: not a plain file or directory`);
  }
}

clearOutputContents(outDir);
copyTree(join(repoRoot, 'game'), join(outDir, 'game'));
if (existsSync(join(repoRoot, 'screenshots'))) {
  copyTree(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'));
}

// The scorer's own caps: the dossier text is capped at 160 KiB, at most
// four screenshots of 256 KiB each, at most 993 files and 48 MiB of game
// files, and no path under game/ longer than 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

let dossier: string;
try {
  dossier = buildDossier(outDir, caps);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: buildDossier refused this entry: ${err.message}`);
  console.error(
    `main.ts: caps are ${DOSSIER_MAX_IMAGES} screenshots of at most ${DOSSIER_MAX_BYTES} bytes; ` +
      'check screenshots/ and game/ against them, then run again.',
  );
  process.exit(1);
}
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`main.ts: wrote ${join(outDir, 'dossier.json')} (${dossier.length} bytes)`);
