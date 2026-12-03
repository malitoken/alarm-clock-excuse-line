// One-liner entry for the "alarm clock's funniest excuse" bounty on make.fun.
// The program writes one funny excuse, told by the alarm clock, to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rang at seven. You snoozed me nine times — by the ninth, oversleeping had become a team effort.";

// Count Unicode code points, not UTF-16 units, so the gate measures characters.
const len = [...LINE].length;
if (LINE.trim().length === 0 || len < 1 || len > 100) {
  throw new Error(`LINE must be 1-100 characters, got ${len}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE);
chmodSync(outPath, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
