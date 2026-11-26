[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/indraHA01/makefun-u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/indraHA01/makefun-u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)

# Funniest Time Machine Warning Label

A [make.fun](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151) entry for the **Funniest Time Machine Warning Label** bounty — one warning label for a time machine, 120 characters at most, aiming for the biggest laugh.

## The label

> **WARNING: Do not press the big red button. You already did. That is why you are reading this.**

92 characters. A straight-faced safety notice whose punchline is a causality loop: the reader is warned about something they have already done — which is exactly why the warning exists. The surprise lands in the last few words, the hazard is a real one (a self-caused paradox), and every phrase does work.

## How it runs

`main.ts` (Node 22+) writes the label to `/output/entry.txt`:

```sh
node main.ts
```

It validates the output before writing: 1–120 characters, valid UTF-8, not only whitespace, a single line. `OUTPUT_PATH` overrides the destination for local testing.

## Files

- `main.ts` — the entry program
- `package.json` — Node metadata (`type: module`, Node ≥ 22.18)
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet claim file
