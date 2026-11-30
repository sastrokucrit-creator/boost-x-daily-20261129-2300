# Boost make.fun's newest posts on X — boost-x-daily-20261129-2300

Entry for the make.fun bounty `boost-x-daily-20261129-2300`
("Boost make.fun's newest posts on X", $121, top 50 share).

## What this is

Up to 4 posts on X from one public account (@SastroKucrit), each a quote
of — or a direct reply to — a different post of @makefunai from the pool
(every @makefunai post with id at or above the floor post
2126921423385944263). Each post's own words carry make.fun and/or
@makefunai plus one of the entrant's play codes. Score = 2 points per
repost, 2 per quote, 1 per like, summed over all 4 posts, as the house
reads them through FxTwitter at the deadline (1 Des 2026, 11:00 WIB).

## Files

- `main.ts` — Node 22, standard library only. Copies `POSTS.json` to
  `/output` (or `$MAKEFUN_OUTPUT_DIR`), byte for byte. Exits 0. Nothing
  it writes is scored.
- `POSTS.json` — the list of the entrant's 4 X post addresses
  (`{"posts": [...]}`). Filled in with the real post URLs after the
  posts are made on X.
- `LICENSE` — MIT.

## Pool posts used

1. 2126921423385944263 (floor) — Black Friday deal finder results
   (nomind $50, kiencx $35, brisk-marten-17 $25)
2. 2127044154693984262 — Kolbo.AI, $1M ARR (Lovable + Cursor + Claude Code)
3. 2127104047454748981 — Fastlane, $69K/month (Claude Code)
4. 2127164702958498053 — Suika Watermelon Game, $25,000+ (ChatGPT)
   Backup pool post: 2127165006102057234 — best game on make.fun
   (puzzle and arcade included).

Play code used: `makefun-trolley-shovel-belfry` (code 0 of 4;
the other codes are `makefun-copper-atlas-duck`,
`makefun-aqua-pouch-radar`, `makefun-bandana-whale-pigeon`).

## Status

Built 30 Nov 2026. Awaiting the 4 X posts (human step — Elvira posts
from @SastroKucrit), then POSTS.json is filled in, the entry is checked
(CHECK + grader test, byte-identical twice) and submitted.
Deadline: 1 Des 2026, 11:00 WIB.
