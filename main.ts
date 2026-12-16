// The Funniest One-Line Text From Your Cat at 3 A.M. (make.fun entry)
// One line, gate 1-120 characters. The cat is not asking for food;
// it is keeping score, which is funnier and more cat.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: the face-sitting report, then the rent threat as the
// short kicker. Lowercase throughout, like a text typed with paws.
const ENTRY =
  "3am. sat on your face twice, you called it a dream. third time is rent.";

const MAX_CHARS = 120;
const MIN_CHARS = 1;
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.includes("\n")) {
    throw new Error(`entry must be one line of ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
}
validateEntry(ENTRY);

// A 3 A.M. text is short: keep it inside 50-65% of the gate.
const entryChars = [...ENTRY].length;
if (entryChars < 60 || entryChars > 78) {
  throw new Error(`entry is ${entryChars} chars, outside the 60-78 target`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
