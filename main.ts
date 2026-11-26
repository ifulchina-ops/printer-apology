// The Printer Apology — make.fun entry
// Writes one funny one-line apology from an office printer to /output/entry.txt.
// The line is fixed and deterministic: the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The apology: 115 characters, one line, punch at the end.
// A printer that jammed on the second-to-last page, blaming the cheap
// paper and the shouting — as if it applied for this job. The gate
// allows 1–120 characters, so the line is checked before it is written.
const APOLOGY =
  "Sorry I jammed on page 47 of 48 \u2014 you fed me paper thinner than your patience, then screamed like I chose this job.";

if (APOLOGY.length < 1 || APOLOGY.length > 120) {
  throw new Error(`apology must be 1-120 characters, got ${APOLOGY.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, APOLOGY, "utf8");
