import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Funniest One-Line Review of Being Human Wins — gate: 1-180 UTF-8 chars, one line.
const review =
  "Two stars: my body treats a mild email from my boss like a saber-toothed tiger entered the lobby.";

const GATE_MAX = 180;

// The gate counts UTF-8 characters; measure bytes so multibyte text can't slip past.
const charCount = [...review].length;
const byteCount = Buffer.byteLength(review, "utf8");

if (charCount < 1 || charCount > GATE_MAX || byteCount > GATE_MAX * 4) {
  throw new Error(`entry must be 1-${GATE_MAX} characters, got ${charCount}`);
}
if (/[\r\n]/.test(review) || review.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, review, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
