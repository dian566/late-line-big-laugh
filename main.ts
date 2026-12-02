// Late Line, Big Laugh — make.fun bounty u-adzinsyariif-late-line-big-laugh-5cda898d
// The program writes a single short line: the funniest excuse for being late to work.
// The judge compares entries in pairs on wit, surprise and punch, so the line must be
// on-subject (a late-for-work excuse), fresh, and tight enough to land in one read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My alarm didn't fail — it unionized with my bed and filed for overtime.";

// The gate only accepts 1–140 characters of UTF-8 text. The line is 71
// characters, but guard it anyway: a too-long line would score 0 and never
// reach the judge. Trimming here keeps the punch intact instead of cutting
// the joke mid-word the way a blind slice would.
const MAX_CHARS = 140;

function entryText(): string {
  const line = ENTRY.trim();
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  return line;
}

function main(): void {
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entryText() + "\n", "utf8");
}

main();
