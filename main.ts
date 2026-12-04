// Boost X Daily 4 Dec entry (Node 22, standard library only).
//
// The entry itself is four quote posts on X, all from @Asti_op01, each answering a
// different @makefunai post. This program does the one job the grader asks of it:
// it reads POSTS.json from the repository root, checks the list is well formed,
// and copies it to the output directory. Anything wrong makes it fail loudly
// with exit code 1 instead of handing in a broken list.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Read the list of post addresses the repository hands in.
let raw: string;
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
let data: unknown;
try {
  data = JSON.parse(raw) as unknown;
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

// The list must be an object with a `posts` array, nothing else doing.
if (typeof data !== 'object' || data === null || !('posts' in data)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}
const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  console.error('"posts" must be an array of post URLs');
  process.exit(1);
}

// Between one and four posts: the bounty takes up to four, and an empty list
// is no entry at all.
if (posts.length < 1 || posts.length > 4) {
  console.error(`expected 1 to 4 posts, got ${posts.length}`);
  process.exit(1);
}

// Each entry must be a string shaped like an X status link, and every post
// must come from the same handle — the bounty is one account's entry.
const statusPattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)\/?$/;
const handles = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') {
    console.error('every post must be a URL string');
    process.exit(1);
  }
  const match = statusPattern.exec(post.trim());
  if (match === null) {
    console.error(`not a valid X status URL: ${post}`);
    process.exit(1);
  }
  handles.add(match[2].toLowerCase());
}
if (handles.size !== 1) {
  console.error(`all posts must be from the same X handle, found: ${[...handles].join(', ')}`);
  process.exit(1);
}

// No address twice: one post of ours per make.fun post, and a repeated URL
// would hand the same post in twice.
if (new Set(posts.map((p) => (p as string).trim())).size !== posts.length) {
  console.error('duplicate post URL in POSTS.json');
  process.exit(1);
}

// Everything checks out, so hand the list on exactly as it stands.
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`validated ${posts.length} posts from @${[...handles][0]}, copied POSTS.json to ${OUTPUT_DIR}`);
