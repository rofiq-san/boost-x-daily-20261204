[![make.fun](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261204-0800/rofiq-san/boost-x-daily-20261204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261204-0800/rofiq-san/boost-x-daily-20261204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

# Boost X Daily 4 Dec — Grand Lantern, round 2

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800)
(`boost-x-daily-20261204-0800`), 4 December 2026. Top 50 share $100; 1st place $20.

Four quote posts from one public X account, [@Asti_op01](https://x.com/Asti_op01), each
quoting a different post from [@makefunai](https://x.com/makefunai) in the pool, each in its
own words with `@makefunai`, a link to make.fun, and one of the four play codes. All four
make.fun posts were liked from the same account before submitting.

## The posts

| # | Post | Quoting | Play code |
|---|------|---------|-----------|
| 1 | https://x.com/Asti_op01/status/2128834293413875821 | https://x.com/makefunai/status/2128748100911255987 (space exploration game bounty) | makefun-mackerel-bridge-panorama |
| 2 | https://x.com/Asti_op01/status/2128834692329972196 | https://x.com/makefunai/status/2128745973161902250 (20-0, Nick Baumeyer) | makefun-quail-lake-barnacle |
| 3 | https://x.com/Asti_op01/status/2128835087240487123 | https://x.com/makefunai/status/2128705995912396808 (Token Radar bounty) | makefun-mammoth-winter-pier |
| 4 | https://x.com/Asti_op01/status/2128835473930059839 | https://x.com/makefunai/status/2128683009801175095 (ResalePal) | makefun-barnacle-rabbit-granary |

The full list lives in [`POSTS.json`](POSTS.json). `main.ts` validates that list — 1 to 4
posts, valid `x.com`/`twitter.com` status URLs, all from the same handle — and copies it to
the output directory. It exits 1 on anything invalid, 0 on success.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Scoring

The house reads each post through FxTwitter: 2 points per repost, 2 per quote, 1 per like,
summed over all four posts. The pool is every @makefunai post from the floor post on; the
posts above were made 4 December 2026, 19:50–19:55 WIB, after the 15:00 WIB opening and
before the 5 December 15:00 WIB deadline.

## Links

- Bounty: https://make.fun/bounty/boost-x-daily-20261204-0800
- make.fun: https://make.fun
- X account: https://x.com/Asti_op01
