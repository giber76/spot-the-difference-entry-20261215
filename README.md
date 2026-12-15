# spot-the-difference-entry-20261215

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/giber76/spot-the-difference-entry-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/giber76/spot-the-difference-entry-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — a spot-the-difference game in four hand-painted scenes.
Every picture is drawn twice in code, but the second painting hides small
changes: a lighthouse lamp gone out, a dock cat slipped away, a tea sign
repainted to sell pie. Hunt through Lantern Cove at Dusk (7 differences),
The Night Market (9), The Glasshouse (11) and Clocktower Square at Dawn
(12) — 39 secrets in all — against the clock, with streaks, hints,
mistake penalties, three difficulties, keyboard crosshair play and
WebAudio chimes. No assets, no network: every scene is procedural canvas
art and every sound is an oscillator phrase.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser — it plays
offline from static files. Click either picture to mark a difference;
arrow keys + Enter work too (H hint, P pause, M mute, R restart).

Hand the entry in (copies `game/` and `screenshots/` to `out/` and
writes the dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=giber-way&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
