# SUNSPROUT GARDEN

[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/shusay12/makefun-best-gardening-game-20261201-2200/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/shusay12/makefun-best-gardening-game-20261201-2200/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

An original gardening game for make.fun's **best-gardening-game-20261201-2200** bounty.

You are the gardener of Sunsprout Garden, with 28 days — four seasons of
seven days — to turn a patch of empty beds into a golden harvest. Plant five
original crops (Sunberry, Cloud Carrot, Ember Chili, Moonmelon, Star
Pumpkin), each ripening on its own schedule. Water carries between days, so
wet soil keeps working tomorrow; a bed left dry two days running wilts.
Every crop grows twice as fast in its favourite season and half as fast in
the Winter frost, so the year is one long choice between what pays now and
what the season rewards. Harvest ripe crops to earn coins: reach 600 coins
by the end of Day 28 and the season ends in glory.

## How to play

- **WASD / arrow keys** — walk the gardener around the beds
- **Mouse click** — use the selected tool on a bed
- **Keys 1–8** — pick a tool: five seed pouches, watering can, hoe, harvest basket
- **Space / END DAY button** — end the day (crops drink and grow overnight)
- **P** — pause, **R** — restart after the season ends

## Scoring

- Harvest a ripe crop: its sell price in coins (25–160 by crop)
- Planting buys a seed automatically when the pouch is empty (12–60 coins)
- Season goal: earn 600 coins by the end of Day 28 to win

## Running it

Serve `game/` with any static server and open `game/index.html` in a desktop
browser. No build step, no libraries, no network requests — every sound is
synthesised with WebAudio and every sprite is drawn in code.

```sh
node serve.ts   # serves game/ at http://localhost:8080
```

## Layout

- `game/index.html` — the page
- `game/src/config.js` — tuning: beds, crops, seasons, scoring, day length
- `game/src/audio.js` — synthesised sound effects and the garden tune
- `game/src/input.js` — keyboard + mouse
- `game/src/world.js` — game state, planting / watering / harvest, days and seasons
- `game/src/render.js` — canvas drawing, HUD, season calendar, inventories, screens
- `game/src/shots.js` — deterministic `?shot=` scenes for screenshots
- `game/src/main.js` — boot and frame loop
- `screenshots/` — real renders of the game's own code (see `shots.json`)
- `main.ts` — the entry program; writes `game/`, `screenshots/` and `dossier.json`

## Screenshots

Taken from genuine renders of the game in headless Chromium via the
`?shot=` scenes in `game/src/shots.js` (fixed seeds, the real rules played
forward). See `shots.json` for the scene behind each file.
