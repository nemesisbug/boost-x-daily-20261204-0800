# Boost make.fun's newest posts on X — 4 December 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/nemesisbug/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/nemesisbug/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800) — $100 shared over 50 places, score 2 points per repost and per quote plus 1 per like of our posts.

## What this entry is

Four posts from the public X account [@hachiman000011](https://x.com/hachiman000011), each one a quote of a different one of [@makefunai](https://x.com/makefunai)'s newest posts (the pool from the floor post of 1 December 2026 on), each in words written for the post it answers, carrying make.fun and our play code. The same account likes each make.fun post the entry answers, before submitting, and keeps the posts and the likes up and public until the results are out.

The four drafts — exact post text, the pool post each one answers, and the posting steps — are in [POSTS-DRAFTS.md](POSTS-DRAFTS.md). Once the posts are up on X, their addresses replace the placeholder in `POSTS.json`. The pool is @makefunai's posts from the floor post of 1 December 2026 on (Wave AI, https://x.com/makefunai/status/2127815299768492175); the four drafts answer its newest posts of 4 December 2026 (space exploration game bounty, NFL draft game 20-0, token launch radar bounty, ResalePal photo-pricing app). Each draft carries one of our four play codes for this bounty.

## Files

- `main.ts` — Node 22, standard library only. Copies `POSTS.json` to `/output/POSTS.json` and exits 0. Nothing it writes is scored; the house reads `POSTS.json` from this repository and each post's counts from X.
- `POSTS.json` — the list of our four posts' addresses on X (placeholder until the posts are made).
- `POSTS-DRAFTS.md` — the four draft posts with their pool posts and posting instructions.
- `LICENSE` — MIT.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and finishes with exit code 0.
