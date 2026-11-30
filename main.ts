// The One-Liner Room: Funniest Programmer Joke — make.fun entry.
// Bounty: https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
// A deterministic program: it writes one fixed programmer joke to
// /output/entry.txt. No randomness, no network, no clock reads —
// two runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: first person, one concrete detail (a deploy that worked on
// the first try), and the punch lands on the very last word — the
// rollback. 85 characters: inside the 1-140 gate, 61% of the limit.
const JOKE =
  "The deploy worked first try, so I spent the rest of the day waiting for the rollback.";

// The grader sets MAKEFUN_OUTPUT_DIR; the task names /output/entry.txt.
// Never a relative path: the grading working directory is /, not /bot.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Keep the entry inside the gate: 1-140 characters, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`joke length ${JOKE.length} is outside the 1-140 gate`);
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the joke, byte for byte.
writeFileSync(outFile, JOKE, { encoding: "utf8", mode: 0o644 });
// Force 0644: the mode above is still masked by the process umask.
chmodSync(outFile, 0o644);
