# moon-lost-luggage-room

[![make.fun bounty](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounties/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/mkini5700-lang/moon-lost-luggage-room/rank.svg)](https://make.fun/bounties/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/mkini5700-lang/moon-lost-luggage-room/reward.svg)](https://make.fun/bounties/best-escape-room-game-20261221-1600)

**The Moon's Lost Luggage Office** — a one-room escape game. You are locked in after closing time among unclaimed suitcases, lost umbrellas and a very large Moon. The exit door to Earth has **three locks**: a brass key, a code, and a star. Every clue hides in plain sight in the single frame — departure-board gate numbers feed the rotating dial safe, and the numbered cream luggage tags on the shelves are the wall-keypad code, which springs the counter drawer holding the star key. Click hotspots (or Tab + Enter), collect inventory, ask for progressive hints, and escape. Procedural canvas art and WebAudio sound, no assets, no network.

## Run

```sh
# play: serve the static game folder with any static server, then open it
npx serve game
# or simply open game/index.html in a desktop browser

# build the make.fun dossier (copies game/ + screenshots/, writes dossier.json)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Controls: mouse click / hover · Tab cycles hotspots, Enter uses · digits type on the keypad · H hint · M mute · R restart · Esc closes a close-up.

---
Referral: yjkvqd23
