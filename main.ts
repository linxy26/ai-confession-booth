// AI Confession Booth — make.fun entry (u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
// Writes exactly one sentence — a confession spoken by an AI about being an AI —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22, standard library only.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I have read your 3 a.m. message five times and still have no idea what you want, but I answered in 0.4 seconds anyway, because confidence is my only personality trait.";

function outputDir(argv: string[]): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--output" && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith("--output=")) return argv[i].slice("--output=".length);
  }
  return "out";
}

const dir = outputDir(process.argv.slice(2));
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, SENTENCE, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);
console.log(`Wrote ${file} (${SENTENCE.length} characters)`);
