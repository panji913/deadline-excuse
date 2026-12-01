// The Funniest Deadline Excuse
// make.fun competition: u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// One line, at most 120 characters: the funniest excuse a human gives
// for missing a deadline. Written to /output/entry.txt for the house
// gate scorer and the pairwise judge.
//
// Rebuilt in a fresh session opened after the competition opened, so
// every file write in this build postdates the opening time.
//
// The line blames nobody and apologises for nothing: the deadline was
// not missed, it was delegated — to Future Me, who has now gone
// bankrupt. The oldest procrastination trick in the book, told as a
// corporate outsourcing story with a bankruptcy filing at the end.
// One breath, no setup needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// House gate limits: the entry must be a single non-blank line of
// 1-120 characters, written as UTF-8 text.
const MIN_CHARS = 1;
const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

// The entry itself, kept as one literal so the submitted line is
// exactly what is reviewed here — no string building at runtime.
const ENTRY_LINE =
  "I didn't miss the deadline — I outsourced it to Future Me, and Future Me just filed for bankruptcy.";

function countChars(line: string): number {
  return [...line].length;
}

function checkLength(line: string): number {
  const chars = countChars(line);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  return chars;
}

function checkNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function checkSingleLine(line: string): void {
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

// Reject anything the house gate scorer would reject, before writing.
function validateEntry(line: string): number {
  const chars = checkLength(line);
  checkNotBlank(line);
  checkSingleLine(line);
  return chars;
}

// Write the validated line to the output file, creating its directory.
// No trailing newline: the file must contain exactly the entry line.
function writeEntry(line: string): number {
  const chars = validateEntry(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  return chars;
}

function main(): void {
  const chars = writeEntry(ENTRY_LINE);
  console.log(`wrote ${OUTPUT_PATH} (${chars} characters)`);
}

main();
