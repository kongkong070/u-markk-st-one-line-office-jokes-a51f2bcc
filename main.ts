// One-Line Office Jokes — u-markk-st-one-line-office-jokes-a51f2bcc
// One single-line joke about office life, written to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). The gate: UTF-8 text of 1 to 199 characters,
// not only whitespace, on one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke turns on a real office detail — the printer that only jams at
// the worst possible moment — and lands its laugh in the last few words.
// Kept as plain ASCII-safe text: the em dash is the only non-ASCII glyph,
// and the file is written as UTF-8 exactly as the gate expects.
const JOKE =
  "Our printer only jams when the document is urgent, the deadline is today, and someone important is watching — it is not a printer, it is a performance review.";

// Gate check: 1-199 characters, one line, not only whitespace.
if ([...JOKE].length < 1 || [...JOKE].length > 199) {
  throw new Error("joke must be 1 to 199 characters");
}
if (JOKE.trim().length === 0 || JOKE.includes("\n")) {
  throw new Error("joke must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
