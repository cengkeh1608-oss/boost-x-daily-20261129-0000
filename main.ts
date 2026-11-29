// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// It copies POSTS.json from the repository root to /output/POSTS.json, where the
// gate reads it. The entry is the posts themselves: up to 4 posts of our own on X,
// each quoting or replying directly to a different one of make.fun's newest posts
// on x.com/makefunai, with make.fun or @makefunai and our play code in each post's
// own words. Nothing this program writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  // Guard: refuse a placeholder or malformed list instead of handing in junk.
  const listed = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8')) as {
    posts?: unknown;
  };
  if (!Array.isArray(listed.posts) || listed.posts.length === 0 || listed.posts.length > 4) {
    console.error('POSTS.json must name 1 to 4 post addresses.');
    process.exit(1);
  }
  console.log(`POSTS.json copied: ${listed.posts.length} post(s) listed.`);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
