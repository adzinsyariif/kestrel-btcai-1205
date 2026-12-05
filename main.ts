// kestrel-btcai-1205 — entry for make.fun "One Line on Next Week: Bitcoin and AI Agents"
// (u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e), Node 22, standard library only.
//
// The program writes one sentence to entry.txt in the output directory.
// The gate takes UTF-8 text of 1 to 280 characters, not only white space.
// No network, no input files: the line is fixed below so every run hands in
// exactly the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Final line: a dated two-leg round trip for Bitcoin (crash Tuesday, back by
// Thursday) and one deadpan habit for the agents — billing for both panics.
// See CANDIDATES.md for the drafts this replaced.
const LINE: string =
  'Next week Bitcoin will crash 20% on Tuesday, recover by Thursday, and AI agents will charge for the panic in both directions.';

const here: string = dirname(fileURLToPath(import.meta.url));
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target: string = join(outputDir, 'entry.txt');

// Fail loudly on a line the gate would refuse, rather than hand in a dud.
if (LINE.trim().length === 0 || [...LINE].length > 280) {
  throw new Error(`entry line must be 1..280 characters, got ${[...LINE].length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read back what the judge will see: the exact bytes must round-trip, stay
// inside the gate, and remain one sentence (a single terminal period).
const written: string = readFileSync(target, 'utf8');
if (written !== LINE) {
  throw new Error('entry.txt read-back does not match the line');
}
if ([...written].length < 1 || [...written].length > 280 || written.trim().length === 0) {
  throw new Error(`entry.txt must be 1..280 non-blank characters, got ${[...written].length}`);
}
if (!written.endsWith('.') || written.slice(0, -1).includes('.')) {
  throw new Error('entry.txt must be a single sentence ending in one period');
}

console.log(`wrote ${[...written].length} chars to ${target} (script dir: ${here})`);
