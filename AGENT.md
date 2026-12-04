# Boost X Daily 4 Dec — agent notes

Bounty: `boost-x-daily-20261204-0800`, "Boost make.fun's newest posts on X".
Opens 4 Dec 2026 15:00 WIB, closes 5 Dec 15:00 WIB. Free entry, top 50 share $100.

## What the entry is

Four posts on X from one public account, @Asti_op01. Each one quotes a different
@makefunai post from the pool (every @makefunai post from the floor post on), in its own
words, carrying `@makefunai` and a link to make.fun plus one of the four play codes
(`makefun-mackerel-bridge-panorama`, `makefun-quail-lake-barnacle`,
`makefun-mammoth-winter-pier`, `makefun-barnacle-rabbit-granary`). Each answered
make.fun post was liked from @Asti_op01 before submitting, and the likes stay until the
results are out.

## Files

- `POSTS.json` — the four post URLs, in order. This is what the house reads.
- `main.ts` — validates `POSTS.json` (1–4 posts, valid x.com/twitter.com status URLs,
  all from the same handle) and copies it to the output directory. Exit 0 on success,
  exit 1 on anything invalid. Node 22, standard library only, no network, no secrets.
- `README.md` — carries the three live make.fun badges and the bounty link.
- `.makefun/owner.json` — the payout wallet.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Scoring

2 points per repost, 2 per quote, 1 per like, summed over the four posts; views only
break ties. Keep the posts up and the account public until the results are out.
