// A text from the mug, sent at 3 PM sharp.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "hi, it's me, your mug — empty since 11:47. you've refilled your water 3 times like we're strangers. coffee, or I tell the keyboard you cried at lunch.";

if (text.includes("\n") || text.length < 1 || text.length > 160) {
  throw new Error(`text is ${text.length} chars, gate is 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
