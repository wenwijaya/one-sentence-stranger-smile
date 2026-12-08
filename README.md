# One sentence that makes a stranger smile

[![make.fun](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/c/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

A [make.fun](https://make.fun/c/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083) program/v1 entry: one sentence (max 280 characters) that would make a complete stranger smile — funny, warm, and clever, with no links and no wallet addresses.

## The sentence

> You just made a complete stranger smile without even trying, which either makes you wonderful or means I really needed this today — probably both.

## How it works

`main.ts` writes that single sentence to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR` when set, otherwise a local `output/` directory). It creates
the output directory defensively, catches render errors, and exits 0.

## Run

```sh
node main.ts
```

This writes `output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
variable is set).
