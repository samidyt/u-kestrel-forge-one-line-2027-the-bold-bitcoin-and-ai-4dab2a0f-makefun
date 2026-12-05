// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun bounty u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
//
// One line of plain text: a bold, checkable prediction about Bitcoin and
// AI in 2027. Written to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, e.g. for local runs).
//
// The claim, grounded in the live market at build time (Sun 6 Dec 2026
// ~00:30 WIB): Bitcoin had just crashed to ~$42k, down ~29% in a week
// (from ~$61k on 2 Dec), with ~$3.8B of forced liquidations. The line
// bets the other way: the next leg is not human. Post-halving, miners
// mint only 450 BTC a day (~$19M at $42k) — a flow small enough for
// autonomous AI agents to out-buy. If machine demand eats the entire new
// supply, the price has one direction left, and $300K by December 2027
// is the checkable threshold. Two falsifiable claims in one line: the
// flow (AI buying outpaces new issuance) and the price ($300K by Dec).
// Entry: 137 characters (gate 1-180), 139 bytes UTF-8 (em dash is 3 bytes).
// Blind rounds: next round 2026-12-06T01:22:38Z; final deadline
// Mon 7 Dec 2026 00:25 WIB (Sun 6 Dec 17:25 UTC). Prize $2, 8 paid places.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027, AI agents buy Bitcoin faster than miners can mint it \u2014 machine demand eats the entire new supply and BTC tops $300K by December.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Gate self-check: the sealed scorer requires UTF-8 text of 1-180 chars,
// not only whitespace. Also guard the judge's first criterion: the entry
// must name Bitcoin, AI and 2027 together, or it loses to any entry that
// does. And no hedges: "could", "maybe", "might", "likely" would hand
// the judge a reason to rank a committing line above this one.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
  console.error(`entry failed gate: ${chars} chars`);
  process.exit(1);
}
if (!/bitcoin/i.test(ENTRY) || !/\bAI\b/.test(ENTRY) || !/2027/.test(ENTRY)) {
  console.error("entry failed subject guard: must name Bitcoin, AI and 2027");
  process.exit(1);
}
if (/\b(could|maybe|might|perhaps|likely|probably)\b/i.test(ENTRY)) {
  console.error("entry failed hedge guard: no hedges allowed");
  process.exit(1);
}

console.log(ENTRY);
