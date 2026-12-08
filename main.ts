import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The AI's Secret Diary: One Brutally Honest Line
// One sentence, written by the program to /output/entry.txt.

const DIARY_LINE =
  "He pasted his own mistake into my prompt, called it \"context\", and then asked why I keep getting confused.";

// Gate: the diary line must be 1-280 chars. Fail loudly instead of
// submitting an over-long entry.
if (DIARY_LINE.length > 280) {
  console.error(`Diary line is ${DIARY_LINE.length} chars; max is 280.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), DIARY_LINE, "utf8");
