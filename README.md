# The Last Lantern

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/yorstann/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/yorstann/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure game, built for the
[make.fun bounty "Make the best point and click game"](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
It runs offline in a desktop browser from static files — no network
requests, no libraries, no build step. All art is painted in code on
canvas; all sounds are synthesised with WebAudio.

## The game

You are **Nara**, apprentice keeper of the old cliff lighthouse, on the
night the great lamp dies — with a storm coming and a ship due before
dawn. Relight the lamp, go down to the shore to save the sailor the beam
reveals, then row out to the Meridian herself and bring her home.

Four scenes, three story-driven puzzle chains:

1. **The Keeper's Cottage** — talk to old keeper **Pak Darma** (he
   remembers what you already did), take the **oil can** from the shelf,
   read the **logbook** for the lamp's secret, and win the **flint** from
   **Kiki the cat** by trading her the dried fish.
2. **The Lamp Room** — climb the stairs, oil the great brass lamp, trim
   the wick, turn the lens wheel to the red mark, and strike the flint.
   The beam sweeps the sea and the ship comes home — but the light also
   shows someone stranded on the rocks below.
3. **The Rocky Shore** — take the **coiled rope** from the lamp room and
   go down the cliff path. **Mira**, the Meridian's mate, is stranded on
   a rock in the surf: throw her the rope, haul her ashore, and she
   gives you her **captain's compass**. The ship is safe — but not yet home.
4. **The Meridian's Deck** — row out at dawn. **Kapten Bayu** waits by
   the wheel: the ship's binnacle compass is shattered and her stern
   lantern is dark. Fit Mira's compass into the binnacle, light the
   stern lantern with the flint, and the Meridian answers the
   lighthouse, light for light. The captain's thanks is his **spyglass**
   — and the way home is yours to choose: raise the glass, find the
   reef gap lit gold by your own beam, and sail it home. The open sea
   is still the storm's, and the captain will say so.

Click a glowing spot to look, take, talk or use it. Click an item in
the inventory strip, then a spot, to use the item there. `M` mutes the
sound, `Esc` puts an item back.

## How to run it

```sh
node serve.ts        # serves game/ on http://localhost:8080
```

Open http://localhost:8080 in desktop Chrome and play. Screenshot
states are driven by URL: `?shot=start`, `?shot=play`,
`?shot=puzzle`, `?shot=end` (each with `&seed=1`).

## Layout

- `game/index.html` — canvas + HUD shell
- `game/src/config.js` — palette, layout, hotspots, all dialogue text
- `game/src/random.js` — seeded RNG (mulberry32); no Math.random anywhere
- `game/src/audio.js` — WebAudio synth sound effects
- `game/src/art.js` — painted backgrounds and characters
- `game/src/shore.js` — the rocky shore: tower, ship, Mira, beach
- `game/src/world.js` — scenes, hotspots, puzzle state machine
- `game/src/dialogue.js` — dialogue bar text and wrapping
- `game/src/input.js` — mouse hover/click, cursors, hit-testing
- `game/src/render.js` — the draw loop: scene, markers, HUD
- `game/src/shots.js` — deterministic screenshot state presets
- `game/src/main.js` — bootstrap and game loop
- `main.ts` — the hand-in program: copies `game/` and `screenshots/`
  to `/output` and writes `dossier.json`
- `shots.json` — the four screenshot states
- `screenshots/` — real renders of the game's own code

## License

MIT — see [LICENSE](LICENSE).
