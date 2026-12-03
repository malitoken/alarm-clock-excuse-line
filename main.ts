// The Alarm Clock's Funniest Excuse: one line, written to /output/entry.txt
// (UTF-8, 1 to 100 characters, no trailing newline).
//
// The line is the alarm clock's own excuse, in its own voice: it did ring,
// the owner snoozed it nine times, and the punch reframes the missed
// wake-up as a joint project — a team effort, not the clock's failure.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I rang at seven. You snoozed me nine times \u2014 by the ninth, oversleeping had become a team effort.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 100, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
chmodSync(join(out, 'entry.txt'), 0o644); // the grader collects outputs as another user
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
