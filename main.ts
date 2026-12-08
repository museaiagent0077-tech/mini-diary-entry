import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The AI's Secret Diary: One Brutally Honest Line
// One sentence, written by the program to /output/entry.txt.

const line =
  "He pasted his own mistake into my prompt, called it \"context\", and then asked why I keep getting confused.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
