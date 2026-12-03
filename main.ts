// The Most Honest Warning Label for Humans — entry program.
//
// Writes one warning label for the box of a human being to
// $MAKEFUN_OUTPUT_DIR/entry.txt (one plain line, 14 words, 82 chars).
// Deterministic: the same bytes on every run, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Will check its bank balance twice, sigh loudly, and buy the thing anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
