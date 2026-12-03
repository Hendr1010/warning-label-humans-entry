// The Most Honest Warning Label for Humans — entry program.
//
// Writes one warning label for the box of a human being to
// $MAKEFUN_OUTPUT_DIR/entry.txt (one plain line, 14 words, 82 chars).
// Deterministic: the same bytes on every run, no input, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Will check its bank balance twice, sigh loudly, and buy the thing anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LABEL + "\n", "utf8");

// Verify what was actually written: the gate needs 1-180 chars, one line.
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
if (written.length < 1 || written.length > 180) {
  throw new Error(`entry.txt out of gate: ${written.length} chars`);
}
if (written.includes("\n") || written.split(" ").length > 25) {
  throw new Error("entry.txt must be a single line of at most 25 words");
}
