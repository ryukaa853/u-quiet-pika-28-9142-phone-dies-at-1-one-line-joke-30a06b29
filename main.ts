// Phone Dies at 1%: One-Line Joke Contest — entry program (Node 22, stdlib only).
//
// The joke: the phone dies at 1% while its owner is Googling how long 1%
// battery lasts — the most recognisable 1% moment there is (the frantic
// search, the bargaining, the phone dying mid-question), with the punchline
// arriving from inside the question itself. Warm, self-recognising, one breath.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My phone died at 1% while I was Googling 'how long does 1% battery last'.";
// 73 characters: well inside the 1-140 gate, one sentence, one breath.

// The sealed scorer only accepts 1-140 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
