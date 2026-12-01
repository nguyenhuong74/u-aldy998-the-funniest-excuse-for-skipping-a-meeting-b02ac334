// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes one original excuse line to /output/entry.txt.
// No network, no dependencies, reads nothing outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH: string = "/output/entry.txt";
const MAX_CHARS: number = 140;

// The excuse itself: one line, written fresh for this bounty.
const ENTRY: string =
  "Sorry I missed the meeting \u2014 my chair rolled me out of the room the second someone said 'quick sync', and I didn't fight it.";

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
