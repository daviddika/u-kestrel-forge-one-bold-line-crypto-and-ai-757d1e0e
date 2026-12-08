// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry.
//
// Writes one bold, specific prediction for crypto and AI in 2027 to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By December 2027, AI agents will own more crypto wallets than humans do.";

// The gate: UTF-8 text of 1 to 200 characters, not only whitespace,
// a single line. The prediction commits to a concrete, checkable
// outcome — the count of crypto wallets held by AI agents overtaking
// those held by humans by December 2027 — rather than vague optimism.
// A wallet count is a number anyone can check at the end of 2027.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
