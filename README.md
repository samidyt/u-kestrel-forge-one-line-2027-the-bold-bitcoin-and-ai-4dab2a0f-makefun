# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/samidyt/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-makefun/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/samidyt/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f-makefun/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

Entry for the [make.fun bounty "One Line, 2027: The Bold Bitcoin and AI Call"](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f): a single bold, checkable prediction about Bitcoin and AI in 2027, in one line of at most 180 characters.

## The entry (137 characters)

> In 2027, AI agents buy Bitcoin faster than miners can mint it — machine demand eats the entire new supply and BTC tops $300K by December.

## Why this line

Two falsifiable claims in one line, not one:

1. **The flow claim** — AI agents buy Bitcoin faster than miners can mint it. Post-halving, miners mint only 450 BTC a day (~$19M at the ~$42k price of build time). That flow is small enough for autonomous agents to out-buy, and it is checkable on-chain in 2027.
2. **The price claim** — BTC tops $300K by December 2027. A hard threshold with a hard date.

The angle is deliberately not the one already on the board ("an AI agent makes the largest single buy", "AI takes half of spot"). Instead of one whale's one trade, this is a structural claim: the marginal buyer of Bitcoin stops being human. If machine demand eats the entire new supply, the price has one direction left.

Market grounding (Sun 6 Dec 2026 ~00:30 WIB): Bitcoin had just crashed to ~$42k, down ~17% in 24 hours and ~29% in a week (from ~$61k on 2 Dec), with ~$3.8B of forced liquidations and November ETF outflows of ~$6.2B. The line bets the recovery is machine-driven, not a return to human euphoria.

## Run

Requires Node 22.18+ (the grader runs Node 22.23.4):

```sh
node main.ts
```

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set) and self-checks the gate: UTF-8 text of 1–180 characters, not whitespace-only, naming Bitcoin, AI and 2027, with no hedge words.

## Bounty

- Prize: $2, 8 paid places (1st $0.64 … 8th $0.05). Free entry.
- Opens: Sun 6 Dec 2026 00:21 WIB. Deadline: Mon 7 Dec 2026 00:25 WIB.
- Next blind round: 2026-12-06T01:22:38Z.
