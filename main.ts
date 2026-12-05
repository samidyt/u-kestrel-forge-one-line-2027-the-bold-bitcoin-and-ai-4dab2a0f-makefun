// One Line, 2027: The Bold Bitcoin and AI Call.
// Single-line prediction entrypoint. Node 22+, no dependencies, no network.
//
// Determinism contract: the output is a pure function of the ENTRY constant.
// No timestamps, no randomness, no environment-dependent branching in the
// payload — only the output directory is configurable, and the written bytes
// are identical for every run. The entry file carries NO trailing newline;
// the trailing "\n" exists only on stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY: Readonly<string> =
  "In 2027, AI agents buy Bitcoin faster than miners can mint it — machine demand eats the entire new supply and BTC tops $300K by December.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

const HEDGE_WORDS = ["could", "maybe", "might", "likely"] as const;
const REQUIRED_TOKENS = ["Bitcoin", "AI", "2027"] as const;

// Gate self-check: throw on any violation before anything is written.
function assertEntry(entry: string): void {
  if (entry.length < 1 || entry.length > 180) {
    throw new Error(`entry must be 1-180 chars, got ${entry.length}`);
  }
  for (const token of REQUIRED_TOKENS) {
    if (!entry.includes(token)) {
      throw new Error(`entry must name ${token}`);
    }
  }
  for (const hedge of HEDGE_WORDS) {
    if (new RegExp(`\\b${hedge}\\b`, "i").test(entry)) {
      throw new Error(`entry contains hedge word: ${hedge}`);
    }
  }
}

// Pure render step: validated entry -> exact file bytes and stdout line.
function render(entry: string): { fileBytes: string; stdoutLine: string } {
  return { fileBytes: entry, stdoutLine: entry + "\n" };
}

function main(): void {
  assertEntry(ENTRY);
  const { fileBytes, stdoutLine } = render(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, fileBytes, "utf8");
  process.stdout.write(stdoutLine);
}

main();
