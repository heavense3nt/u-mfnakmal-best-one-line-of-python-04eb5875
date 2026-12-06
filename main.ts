#!/usr/bin/env node
// Best One Line of Python — entry #482
// Writes a single line of Python to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR when set). The line draws a Sierpinski triangle
// with one bitwise test: row i, column j is filled exactly when every
// 1-bit of j is also a 1-bit of i, i.e. (i & j) == j. That is Pascal's
// triangle mod 2, so the fractal falls out of a single comparison —
// no recursion, no loops over a grid, just the shape hiding in the
// bitwise AND of the coordinates.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const LINE =
  "print('\\n'.join(''.join('#' if i&j==j else ' ' for j in range(i+1)) for i in range(16)))";

// Gate: 1-500 characters (code points), exactly one line, not blank.
const length = [...LINE].length;
if (length < 1 || length > 500) {
  throw new Error(`entry line must be 1-500 characters, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

// Use MAKEFUN_OUTPUT_DIR exactly as given when it is absolute;
// otherwise fall back to /output. Never join it under this repo.
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawDir && isAbsolute(rawDir) ? rawDir : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${length} chars) to ${outDir}`);
