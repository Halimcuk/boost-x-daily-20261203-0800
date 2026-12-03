import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copy POSTS.json byte-for-byte into the output folder and print the post count.
// No network, no re-serialization: the output bytes are identical to the source.
const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "output/";

mkdirSync(outputDir, { recursive: true });

const data = readFileSync(join(entryDir, "POSTS.json"));
const parsed = JSON.parse(data.toString("utf-8"));
const posts = Array.isArray(parsed.posts) ? parsed.posts : [];

writeFileSync(join(outputDir, "POSTS.json"), data);

console.log(`Posts: ${posts.length}`);
// Output POSTS.json is byte-identical to the source file.
