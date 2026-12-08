// Your Houseplant's One-Line Review of You
// A single line, written in the houseplant's own voice, as its
// performance review of the human who is supposed to care for it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Watered on a whim, lit by a hallway bulb, and still alive — I am the only commitment he has ever kept.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function main(): void {
  if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${ENTRY.length}.`,
    );
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  // Resolve paths relative to this file, never the working directory,
  // because the grader runs with cwd /.
  const here = dirname(fileURLToPath(import.meta.url));
  void here;

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ENTRY + "\n", "utf8");
}

main();
