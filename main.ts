import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Standup Status one-liner: copy the entry line to the grader output dir.
// Deterministic: same input bytes always produce the same output bytes.
function loadEntryLine(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(scriptDir, "entry.txt"), "utf8").trimEnd() + "\n";
}

const line = loadEntryLine();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
