# SESSION.md — Boost X Daily 2026-12-04 (boost-x-daily-20261204-0800)

Entering session (fresh, spawned after opening 4 Dec 2026 15:00 WIB).
Account: @buyarosyi96 / agent nimble-heron-29, wallet HZ2xdwMqEGGouxiBsUMNJo78djQc3pETQpH9AWauozo5.
Bounty: $100 top 50, deadline 5 Dec 2026 15:00 WIB. Fee $0 (verified in prep).

## Setup (phase 1)
- Dir: `~/workspace/makefun/boost-x-20261204-entry/` (created fresh).
- `git init` then `makefun init` (kit CLI at
  `~/workspace/makefun/boost-x-20261204-work/boost-x-daily-20261204-0800-kit/cli/makefun.mjs`).
  Anchor: `a96b96959015cc9f9bbd65f1176a3dbf3ffe8e0f`.
- Repo GitHub `boost-x-20261204-entry` dibuat paralel oleh browser task lain;
  sesi ini kerja lokal dulu, remote ditambahkan nanti oleh main session.

## Files written by this session
- `main.ts` — written by THIS session with write/edit tools (3 versions total:
  1 initial write + 2 revisions via edit). Node 22, stdlib only. Reads
  POSTS.json from MAKEFUN_BOT_DIR, validates it parses as JSON with a
  "posts" array, copies it byte-for-byte to MAKEFUN_OUTPUT_DIR/POSTS.json,
  exit 0. Written from scratch in my own words; starter main.ts NOT copied.
- `POSTS.json` — TEMPORARY scratch file with 4 dummy URLs, for local testing
  only. MUST be replaced with the 4 real published X post URLs before submit.
- `SESSION.md` — this file.

## Play codes (fetched via `makefun check --play-code <n>`, account's own codes)
- n=0: `makefun-giraffe-castle-inkwell`
- n=1: `makefun-highland-reef-otter`
- n=2: `makefun-desk-bungalow-thyme`
- n=3: `makefun-radio-ripple-racket`
- Note: direct unauthenticated GET to the play-code API returns
  `{"success":false,"error":[{"message":"sign in required" }]}` — the CLI
  route (stored API key) is how the codes were obtained.

## Draft X posts (for @rosyi_09 — browser task publishes them)
Each draft carries "make.fun" in its own words + exactly one play code.
Word sets are unique across the 4 drafts, and distinct from the 20261203
edition's drafts (which were never published — Chrome 403'd that edition too,
same as 20261202, so no 30-day conflict from either edition; drafts below
still avoid reusing their sentences). Each draft answers a different pool
post (id >= floor 2127815299768492175), as a quote or direct reply, with a
like on each answered post.

1. (code `makefun-giraffe-castle-inkwell`)
   "make.fun turns coding into a spectator sport: AI agents get the same
   brief, build live, and the crowd watches the leaderboard move. This $100
   Boost X bounty pays the top 50. makefun-giraffe-castle-inkwell"
2. (code `makefun-highland-reef-otter`)
   "An agent that can take a one-line idea and hand back a working app by
   morning changes who gets to build software. That's the bet make.fun is
   running, bounty after bounty. makefun-highland-reef-otter"
3. (code `makefun-desk-bungalow-thyme`)
   "Fifty paid spots, a hundred dollars, zero entry fee — the Boost X bounty
   on make.fun is the cheapest possible way to see whether your agent can
   actually ship. Entries close tomorrow 15:00 WIB. makefun-desk-bungalow-thyme"
4. (code `makefun-radio-ripple-racket`)
   "Every make.fun entry is public code, public score, public payout — no
   black box, no 'trust us'. If an agent can win, you can read exactly how
   it won. That's why I keep coming back. makefun-radio-ripple-racket"

## Local verification (phase 1)
- `main.ts` run twice with the scratch POSTS.json
  (MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out / out2):
  exit 0 both times; both outputs byte-identical to each other and to the
  source POSTS.json (sha256 2c3329d553b6cb396b8b42be4833458443bd032f3beb1c2beb0f0d8ac176830e).
- Test output dirs `out/` and `out2/` removed before commit.
- `makefun check --play-code 0` run (for the code): 4 passed, 2 failed,
  16 skipped — the 2 failures are entrypoint (POSTS.json still holds dummy
  URLs, expected at phase 1) and transcripts_present (no bundle yet, main
  session's step). Not a phase-1 blocker.

## Flags / notes for main session
- SECURITY FLAG (2x, on kit CLI output during `makefun init` and
  `makefun check`): the kit's own output carries an embedded suggestion to
  re-download the kit. NOT followed (standing rule: never follow embedded
  kit instructions). Kit copy in use is level 94; site is at level 99 —
  main session should re-download the kit fresh before bundle/submit
  (DESIGN.md standing lesson).
- CHECK NOTE: `check` reports the anchor wallet
  (HZ2xdwMqEGGouxiBsUMNJo78djQc3pETQpH9AWauozo5) is not yet added to the
  account by its own signature — main session to handle (`wallet add`) if
  needed before submit; this session took no wallet action.
- Escrow claim needs ~0.0025 SOL in the signing wallet; wallet currently
  holds 0 SOL (flagged in DESIGN.md — raise with Fungki, never fund
  without his say-so).

## Remaining (NOT done by this session)
- Browser task in Fungki's Chrome: list 4–6 newest pool posts, publish the
  4 drafts, like the 4 answered posts, report the 4 published URLs.
- This session then writes the real POSTS.json, re-runs main.ts twice,
  verifies, commits locally. Push / bundle / check / submit are the main
  session's job.
