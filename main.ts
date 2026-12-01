// NEON DODGE — entry program for the make.fun bounty
// "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800).
//
// The entry itself is the X post; this program's only job is to hand the
// post's address to the grader: it copies POST.json from the repository
// root into the output directory, where the house reads it and looks the
// post up on X. Nothing written here is scored — the post's own public
// counts are.
//
// Node 22, standard library only. In the grader's container the two
// directories are /bot and /output; outside it, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for them:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no clock, no files outside the repository: the copy is
// byte-for-byte, so repeated runs write identical bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourceFile = join(sourceDir, 'POST.json');
const targetFile = join(targetDir, 'POST.json');

if (!existsSync(sourceFile)) {
  console.error(`main.ts: no POST.json found in ${sourceDir} — nothing to hand in.`);
  process.exit(1);
}

mkdirSync(targetDir, { recursive: true });

try {
  copyFileSync(sourceFile, targetFile);
} catch (err) {
  console.error(`main.ts: copying POST.json to ${targetDir} failed: ${(err as Error).message}`);
  process.exit(1);
}

// Read the copy back and compare: a truncated or altered POST.json would
// name no post at all, so fail loudly here instead of handing in a dud.
const handedIn = readFileSync(targetFile);
if (!handedIn.equals(readFileSync(sourceFile))) {
  console.error('main.ts: the copied POST.json differs from the repository one.');
  process.exit(1);
}
