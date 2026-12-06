// make.fun entry: "Vibe Check"
// (u-pucuys-vibe-check-d15fe71b).
//
// The program writes one line (at most 199 characters) naming the
// vibe the author's own codebase gives off, to /output/entry.txt,
// and checks the gate limit itself before writing, so a local run
// surfaces problems before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My codebase gives off 'abandoned mall food court at midnight' energy: half the shops are closed, the fountain still runs, and the pretzel stand has no owner, only a TODO from 2019.";
const MAX_CHARS = 199;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  console.error("main.ts: line must be exactly one line with no surrounding whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
