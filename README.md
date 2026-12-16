# Twin Windows — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/muhammadaldy198/twin-windows-1217/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/muhammadaldy198/twin-windows-1217/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

Two near-identical painted windows, twelve differences hiding in each pair.
Find them all before the timer bar empties.

## The game

- **6 scenes, rising difficulty:** Night Market ★, The Aquarium ★★,
  The Observatory ★★★, Bakery at Dawn ★★★, The Harbour ★★★★,
  The Greenhouse ★★★★★ — each with its own clock (180s down to 130s).
- **12 differences per scene**, painted by one code path per scene so the two
  pictures differ in exactly those twelve places: a cat swapped for grapes,
  a treasure chest that closed, a planet that lost its ring, a bun price
  that jumped, a bee that moved house.
- **Huge counter:** "7 LEFT TO FIND" with twelve found-pips, markers ringed
  and ticked on *both* pictures the moment you find one.
- **Feel:** combo streaks with rising chime pitch, pop-in markers, screen
  shake and a red X plus −5s on a wrong click, a pulsing hint ring for
  −10s and −50 points, a timer bar that flashes red under 30 seconds,
  confetti and a star rating on a clear, missed differences ringed red
  when time runs out.
- **Keyboard + mouse:** click either window, or steer the mirrored
  magnifier with the arrow keys and press Enter. `H` hint, `R` restart,
  `N` next scene, `1`–`6` jump to a scene, `M` mute.
- All art is procedural canvas vector drawing — no images, no fonts, no
  network. Sound is tiny WebAudio chimes. Static files under `game/`,
  playable offline in desktop Chrome from any static server.

## Layout

- `game/index.html` + `game/style.css` — page shell
- `game/js/art-helpers.js` — shared drawing helpers (lanterns, cats, clocks…)
- `game/js/scenes-a.js` — Night Market, Aquarium, Observatory painters + differences
- `game/js/scenes-b.js` — Bakery, Harbour, Greenhouse painters + differences
- `game/js/game.js` — state, timer, hint, combo scoring, input, HUD
- `main.ts` — copies `game/` + `screenshots/` to the output dir and writes
  `dossier.json` via the kit's `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the game in a browser

## Run it

Serve `game/` with any static server and open it in Chrome, or hand it in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Original idea, art, names and sounds.
