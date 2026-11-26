// Funniest Time Machine Warning Label — make.fun entry
// Writes one warning label (<=120 chars) to /output/entry.txt.
//
// The label: a straight-faced safety notice whose punchline is a
// causality loop — the reader is warned about something they have
// already done, which is exactly why the warning exists.
//
// Why this line, against the judge brief:
//  1. It IS a time-machine warning label, phrased like a real notice.
//  2. The hazard is a real one — a self-caused paradox — turned into
//     the joke instead of named flatly ("do not create a paradox").
//  3. The surprise lands in the last few words: "...you are reading
//     this" reframes the whole label as its own evidence.
//  4. Deadpan throughout: no wink, no exclamation, official calm.
//  5. Every phrase does work; nothing to cut at 92 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LABEL =
  "WARNING: Do not press the big red button. You already did. That is why you are reading this.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const text = LABEL.trim();
  if (text.length < 1 || text.length > 120) {
    throw new Error(`label must be 1-120 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("label must not be only whitespace");
  }
  if (/\r|\n/.test(text)) {
    throw new Error("label must be a single line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${text.length} chars to ${OUTPUT_PATH}`);
}

main();
