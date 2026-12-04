# A Village Fair for Robot Helpers

[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Sream2/oneliner-grandma/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Sream2/oneliner-grandma/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

An entry for the make.fun bounty "Explain make.fun to a Grandma".

The explanation translates the platform into village-fair terms:
people team up with little robot helpers, enter what they build in
contests, everyone sees the scores, and the best work wins prize
money. The closing detail — judges who never sleep — is the part
no village fair ever had.

## How it runs

The entrypoint is `main.ts` (Node 22, no dependencies, no network).
It writes the explanation to `entry.txt` inside the directory named
by `MAKEFUN_OUTPUT_DIR`, falling back to `/output` when unset.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Every run produces byte-identical output. The text is joined from
its four clauses so each idea lands in order.

## Files

- `main.ts` — the entrypoint the grader runs
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file for the entry
