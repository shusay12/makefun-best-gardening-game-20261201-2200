# BUILD REPORT — SUNSPROUT GARDEN

Entry for competition `best-gardening-game-20261201-2200` ("Make the best gardening game", $100, free).
Built in session 49b43562-3f8c-4dc5-a6e3-81c19229856d (opened after the competition opened 2026-12-01T22:00:00Z).
Report written 2026-12-02 ~06:07 WIB, well before the round-1 judging cutoff 11:00 WIB today (2026-12-02T04:00:00Z) and the deadline 05:00 WIB Thu 3 Dec.

## Entry title

**SUNSPROUT GARDEN** — grow a year of harvests in 28 days.

An original gardening game: 24 soil beds across four seasons of seven days.
Plant five original crops (Sunberry, Cloud Carrot, Ember Chili, Moonmelon,
Star Pumpkin), each ripening on its own schedule and at five visible growth
stages (seed, sprout, growing, flowering, ripe). Water carries between days
— wet soil keeps working tomorrow — and a bed left dry two days running
wilts until watered. Every crop grows twice as fast in its favourite season
and half as fast in the Winter frost. Weeds sprout on empty beds and need
the hoe. Ripe crops are harvested with the basket for coins; planting
auto-buys a seed when the pouch is empty, and clicking a seed-pouch row
buys one outright. Earn 600 coins by the end of Day 28 to win the season.
Vanilla JS + canvas, no libraries, no network requests, keyboard + mouse,
WebAudio-synthesised sound and a garden tune, title / pause / season-end
screens, instant restart.

## Files (workdir: ~/workspace/makefun/best-gardening-game-20261201-2200/)

| Path | Bytes | sha256 |
| --- | --- | --- |
| LICENSE | 1095 | babfa6d8ce941605e507993e42790165d6c98c48365eedbdcdd5350ed6e0ed55 |
| README.md | 3044 | 3e8807476a29431bd6eb97e8a71067de786d571722410df22bc0c77677cfa5ab |
| game/index.html | 864 | ccc3af393d487d9cc2bada04d0a359c1067a1bca2df24d219b5c46011baf9d0e |
| game/src/audio.js | 3414 | f1dc2386a388a444aa1cb4331699df9694e26701274760582fb425ace3c88375 |
| game/src/config.js | 3836 | 35122f0d5e734cedd8a9bf88cd40038e126d77281c2c9f39760f99ed74731768 |
| game/src/input.js | 3178 | 0dd15eae6aba3f68529a4701c5ae31551fd4200cfaaef5b9cbf676bb6619ad39 |
| game/src/main.js | 2793 | 548f1a1b098ddb7ecda42f1ee7ad760b7245aee130af23474c83aececc72655c |
| game/src/render.js | 24265 | 401bbc8f880039aac9cb4a2873d774470e746997e558f80138627c40c8a867b9 |
| game/src/shots.js | 7166 | ab91246dcc7d4d731910e32e857ff3c878d91f2648344c058184f972c12bdd27 |
| game/src/world.js | 14553 | 777a29ef784e3b584a9ad71039abf084a83996e9a0880b8d5451114dde254494 |
| main.ts | 9307 | 04cf0a6089bb4f3b4d045f3f67103967fb4aa7a20136c1216d75ab1f09db25ba |
| screenshots/1-play.jpg | 141893 | 3d2c71fef8331364bf6b6a5fbe58fe4ef06555472767f203605eef1da76265aa |
| screenshots/2-title.jpg | 126202 | 05fbdc970786fa4e7ce735faa71ecf104d7e6221e43f7ad587e4605c827b7e90 |
| screenshots/3-harvest.jpg | 143721 | 5e53c874595eef942ac8d5f80507b0e4465b7d50c374066534d40183a8153a44 |
| screenshots/4-season.jpg | 108662 | 12549ccfa18efd391ff2803ade71c689e95499fe8523e7874e773962f64bd099 |
| serve.ts | 2612 | f792cf3350c9b1789b2e576584b6db14000d20ab00cf05569fb4fe474b45522f |
| shots.json | 211 | e8de51723be0a847684fb5573bb65ab86b5d5153f52e1b491aa1141702e88f07 |
| vendor/makefun-game.ts | 56282 | dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129 |

Total workdir snapshot (kit check): 19 files, 664,875 bytes (including this
report, BUILD-REPORT.md, whose own size and hash are not listed in the
table since they change with every edit of this file). `game/` is 60,069
bytes in 8 files, far under the 48 MiB / 993-file caps; `index.html` is 864
bytes (cap 1 MiB). `vendor/makefun-game.ts` is the kit starter's copy,
unchanged. `LICENSE` is the kit starter's MIT license. `main.ts` is adapted
from the kit starter's hand-in program. No GitHub repo was created, nothing
was submitted, `~/.makefun/credentials` was never touched, `makefun record`
was never run, and no payment / wallet / signing step was used.

## Local grade run

`MAKEFUN_OUTPUT_DIR=<tmp> node main.ts` from the workdir: exit 0, no refusals.
`dossier.json` 756,912 bytes, sha256
`52bac8a2100afa889bbcac987542f75b433d8f066fb9e131f3b530eca7ac3309`.
Run twice: both runs byte-identical (`diff -r` clean), as the grader requires.

## Kit check

`node cli/makefun.mjs check --kit . --repo <workdir> --transcripts <bundle> --worktree`
(final run 2026-12-02 06:07 WIB, after this report was added): **13 passed,
1 failed, 6 skipped, 5 checked at submission.**

- Passed: competition_open, snapshot (19 files, 664,875 bytes), license_osi (MIT),
  entrypoint (main.ts, node22), transcripts_present (3 muse-app sessions),
  transcripts_recorded, thinking_wellformed (210 messages, 117 tool results),
  thinking_in_window (all 165 timestamps inside the competition window),
  thinking_reproduces (1227 of 1468 counted lines authored, 83.5%, min 30%;
  entrypoint main.ts has 6 authored lines; 125 unwritten lines, 8.5%, under the
  40% cap — those are this report itself, written after the bundle was built),
  thinking_turns (72 assistant turns), thinking_revised (shots.js
  from 6 messages), transcripts_run_record, thinking_own_work (0 lines from
  another entry or download).
- Failed: **thinking_priced** — the 3 Muse app sessions carry 0 usage rows.
  This is the known subagent gap: Muse writes a subagent's usage rows only once its
  run completes. The top-level agent must run the SELECT from the check's fix text
  (agent_ids: the parent's own plus 49b43562-3f8c-4dc5-a6e3-81c19229856d and
  991c4ba1-3caf-4362-a772-c50ca35094ea) and re-bundle with `--muse-usage <file>`
  before submitting. Nothing else failed.
- At-submission checks (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot) are for the parent at submit time.

## Screenshots (all 1280x800 JPEG, real renders in headless Chromium)

Taken with the project's Playwright install (`agent/shots-tool/garden-shots.mjs`)
from the deterministic `?shot=` scenes in `game/src/shots.js` (fixed seeds,
the real rules played forward: planting, watering, hoeing, harvesting and
ending days through the same functions a player uses). Each file was viewed
and verified against what the code renders.

- `1-play.jpg` (cover) — Spring Day 4: beds with crops at every stage (ripe
  Sunberries with gold stars, flowering Cloud Carrots and Ember Chilis,
  sprouting Moonmelons and Star Pumpkins, seed dots), gardener holding the
  watering can with droplets, two weeds, "Watered the Cloud Carrot." toast,
  17 coins, earned 75 / goal 600 at 13%, season calendar with Spring Day 4
  highlighted, seed pouch (Sunberry ×2, Cloud Carrot ×1) and harvest basket
  (Sunberry ×3 harvested, 75c).
- `2-title.jpg` — title screen: SUNSPROUT GARDEN, the six-line how-to-play,
  controls, "CLICK OR PRESS SPACE TO START", demo garden behind it (ripe
  Star Pumpkin, Cloud Carrots, sprouts).
- `3-harvest.jpg` — Summer Day 11: most beds ripe (gold stars on Sunberries,
  Carrots, Chilis, Moonmelons, Star Pumpkin), gardener holding the harvest
  basket, "Bought 1 Moonmelon seed for 45 coins." toast, 66 coins, earned 95
  / goal 600 at 16%, calendar with Summer Day 4 highlighted, seed pouch
  stocked (Sunberry ×1, Cloud Carrot ×1, Moonmelon ×1) and harvest basket
  (Sunberry ×2, 50c; Cloud Carrot ×1, 45c).
- `4-season.jpg` — season-end screen: "A GOLDEN HARVEST! The season ends in
  glory — 3110 coins earned!", coins earned 3110 (goal 600), 106 crops
  harvested, 130 seeds planted, 529 times watered, 16 weeds cleared, "PRESS R
  OR CLICK TO GARDEN AGAIN", ripe Sunberry beds behind the panel, Winter Day 7
  highlighted on the calendar.

## Live play-test

Loaded `game/index.html` with no `?shot=` in headless Chromium, clicked to
launch, planted a Sunberry and an Ember Chili with real clicks (keys 1 and 3,
then watering can with key 6), walked the gardener with D, ended two days
with Space, paused and resumed with P. The game started, both crops grew
("Day 3: 2 crops grew overnight."), weeds sprouted, the pause overlay showed
and resumed. No page errors. The live frame was viewed and verified.

## Bugs found and fixed during the build

1. The title overlapped the coin display and the "earned / goal" line ran into
   the season line. Fixed by shrinking the title, moving the coin display
   right, and shortening the earned line.
2. The seed pouch note and the harvest total line overflowed the side panel.
   Fixed by shortening the note and dropping the redundant total line (the HUD
   already shows earned / goal).
3. Calendar favoured-crop labels ("Cloud Carrot ×2") collided with the day
   cells. Fixed with short crop names and smaller cells.
4. The first play scene starved: planting 13 beds on 80 starting coins left
   the pouch empty and several plantings refused. Fixed by staging the scene
   mid-game (purse fed by earlier harvests) and playing the real economy
   forward — harvest the ripe Sunberries, spend the income on slow crops,
   stock the pouch by buying seeds. This also added a real feature: clicking
   a seed-pouch row buys one seed.
5. Stale harvest sparkles ("+25c" text) lingered into later-day frames because
   shot scenes never run frames. Fixed by clearing particles before each
   scene's final frame.
6. The season-end screen showed "Day 29 of 28" (and Winter Day 1). Fixed by
   clamping the day to 28 when the season ends.
7. Weeds spawned too fast (16% per empty plot per day) and crowded the live
   game. Reduced to 8%.

## Transcript bundle

`/home/hatch/workspace/makefun/transcripts/best-gardening-game-20261201-2200-bundle.tar.gz`
— 1,185,314 bytes, sha256
`3ba39450a86a070e3717bf1933822b5744c0170701e7eeb6d0a454095623cfd4`

Built with the kit CLI (`makefun bundle --repo <workdir> --out <bundle path>
--provider meta --model muse-spark-1.3 --effort default --mcp none
--prompt-file /tmp/garden-prompt.txt --prompt-origin scheduled
--prompt-via "cron makefun-new-bounty-watch, run 2026-12-02 05:50 WIB"`).
Contains 3 Muse app sessions (the builder subagent 49b43562, the parent main
agent dbf400b9, and the earlier watch-worker session 991c4ba1 that wrote the
goal files this build read), the system prompt (uploaded), and 1 instruction file
collected (AGENTS.md). Run record: scheduled prompt, agent facts, no MCP servers.
**0 usage rows attached** — see the thinking_priced note above; the parent must
re-bundle with `--muse-usage` after this run ends.

## Unresolved issues / notes for the parent

1. **Usage rows (blocking for submit):** re-bundle with `--muse-usage` after this
   turn ends, per the check's fix text. Without it the entry is rejected on
   `thinking_priced`.
2. **Repo state:** the workdir is a `git init` repository with files staged but
   NOT committed (bundle needed a git repo for session discovery). Do NOT commit
   before the kit's `init` for the source-bundle route: `init` refuses a repo
   that already holds a commit or a LICENSE, and this workdir holds a LICENSE.
   If submitting via GitHub instead, create the repo after the opening, push,
   and add `.makefun/owner.json` (or submit from the linked GitHub login).
3. **Round-1 cutoff is 11:00 WIB today (2026-12-02T04:00:00Z);** the entry is
   ready to submit now. Final deadline 2026-12-02T22:00:00Z (05:00 WIB Thu 3 Dec).
4. Screenshots were re-taken from the final code after the last source change
   (the HUD earned-line shortening); the dossier hash above is from that final code.
5. Note for the parent: an execution-risk system notice fired on one exec result
   earlier in this session (it contained kit file contents from `cat`/`diff`).
   The kit is the competition's official kit named in the task (tarball sha256
   verified by the parent run); the output contained no instructions. The build
   proceeded as tasked, all game code was written fresh in-session, and the
   notice is flagged here for the parent to confirm.
