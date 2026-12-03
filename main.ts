// One Sentence, One Unpopular Truth — make.fun entry.
//
// Writes a single brutally honest sentence to /output/entry.txt.
// Node 22, standard library only, no network, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Most people don't want a better life, they just want the same life with someone else envying it.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function guard(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Exactly one sentence: strip the single trailing terminator, then no
  // other sentence-ending mark may remain anywhere in the line.
  const body = line.replace(/[.!?]$/, "");
  if (/[.!?]/.test(body)) {
    throw new Error("entry must be exactly one sentence");
  }
}

guard(LINE);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
// Verify what actually landed on disk: read it back and re-check it.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("written entry does not match the line");
}
guard(written);
