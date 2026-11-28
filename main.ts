// Entry program for makefun-x-reposts-02 (Node 22, standard library only).
//
// What this program does is small on purpose: it hands the entry's post list
// from the repository to the grader by copying POSTS.json into the output
// directory, byte for byte. The entry itself is not this code — it is the
// @rieryoff posts on X whose addresses POSTS.json names, and the house reads
// their reposts, quotes and likes straight from X. Nothing this program
// prints or writes about the posts is scored.
//
// It takes no network, no clock and no randomness, so two runs over the same
// input write identical bytes. It reads only two environment values, both
// with the grader's defaults: MAKEFUN_BOT_DIR (default /bot) for where
// POSTS.json lives, and MAKEFUN_OUTPUT_DIR (default /output) for where the
// copy goes. Locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`cannot read POSTS.json in ${botDir}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null) {
  fail(`POSTS.json must be a JSON object with a "posts" array`);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail(`POSTS.json must be a JSON object with a "posts" array`);
}
if (posts.length < 1 || posts.length > 15) {
  fail(`"posts" must hold 1 to 15 entries, found ${posts.length}`);
}
// The list is checked before anything is written: each entry must look like
// an X post address, https://x.com/<handle>/status/<id> (twitter.com and the
// /i/web/status/<id> form read the same way). A malformed list fails loudly
// instead of handing the gate a copy it cannot use.
const postAddress =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/\s]+\/status\/\d+$/;
const webAddress =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/\d+$/;
for (const entry of posts) {
  if (typeof entry !== "string" || entry.length === 0) {
    fail(`every entry in "posts" must be a non-empty string`);
  }
  if (!postAddress.test(entry) && !webAddress.test(entry)) {
    fail(
      `"${entry}" is not an X post address (expected https://x.com/<handle>/status/<id>)`,
    );
  }
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
} catch (err) {
  fail(`cannot write POSTS.json into ${outputDir}: ${(err as Error).message}`);
}
console.log(`copied POSTS.json (${posts.length} posts)`);
