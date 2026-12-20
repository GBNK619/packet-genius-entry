// Chili Crisp, Two Teaspoons
// Deterministic writer for the make.fun one-sentence entry.
// Writes the entry text as UTF-8 with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Spoon two teaspoons of chili crisp over the steaming noodles, letting its crunchy chilies, fried garlic and red oil coat every strand in fiery, nutty heat.";

function checkGate(candidate: string): void {
  if (candidate.length < 1 || candidate.length > 180) {
    throw new Error(
      `entry length ${candidate.length} is outside the 1..180 character gate`,
    );
  }
  if (/^\s/.test(candidate) || /\s$/.test(candidate)) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (candidate.length !== 155) {
    throw new Error(
      `entry length ${candidate.length} does not match the locked 155 characters`,
    );
  }
}

checkGate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Keep import.meta.url referenced so the module stays anchored to its own
// location regardless of the caller's working directory.
void fileURLToPath(import.meta.url);
