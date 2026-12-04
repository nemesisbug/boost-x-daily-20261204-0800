// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// The entry is the posts themselves: up to 4 posts of our own on X, each quoting or
// directly replying to a different one of @makefunai's newest posts, with make.fun and
// our play code in each one's own words. This program only copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0; the house reads POSTS.json from
// the repository and each post's reposts, quotes and likes from X. Nothing written
// here is scored. The copy is byte-for-byte and deterministic, so the two runs
// the grader does write the same bytes every time.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
