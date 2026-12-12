import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const entry: string =
  "By end-2027 Bitcoin will touch $150k at least once, one AI agent will pay another in sats with no human in the loop, and the funniest line item will be a 40% tip nobody authorized.";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

console.log(entry.length);