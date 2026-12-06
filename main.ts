import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Jon, I've watched you burn rice in me for six years and blame the cooker, and tonight, for once, the cooker is blaming you.";

// Loud-fail gate: entry must be 1-140 chars of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  console.error(`Invalid entry: ${ENTRY.length} chars, must be 1-140 non-whitespace chars.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Create the output dir if missing; write contents only, never remove the dir itself.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-char entry to ${join(outDir, "entry.txt")}`);
