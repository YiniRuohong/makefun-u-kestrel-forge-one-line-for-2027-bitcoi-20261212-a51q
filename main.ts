// Usage: MAKEFUN_OUTPUT=/path/to/entry.txt node main.ts
// Writes the one-line 2027 Bitcoin/AI entry to MAKEFUN_OUTPUT (default /output/entry.txt).
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { sentence as entry } from "./sentence.ts";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

if (/\s$/.test(entry)) {
  throw new Error("entry must not end with whitespace");
}

console.log(entry);
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

console.log(entry.length);