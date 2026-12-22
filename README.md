<h1 align="center">Knight & Duck: Last stand</h1>

<p align="center"><b>A pixel-art brawler about a knight, his hammer, and the fire-breathing duck on his helmet.</b></p>

<p align="center"><img src="docs/screenshots/duck-fire.png" alt="The duck on the knight's helmet breathes a long blast of fire across three mushroom brutes" width="100%"></p>

Walk right through an endless, hand-painted forest that builds itself as you go. Mushroom
brutes swarm out of the undergrowth, giant toads with windmills on their backs block the path,
and all you have is a hammer, a good jump and a duck with a temper.

## What's in it

- 🔨 **A heavy hammer.** Smash, ground-pound from mid-air, or hold to wind up a spinning
  charge and release it as a power slam that flattens anything it hits. Get hit while
  winding up and the charge is lost.
- 🦆 **The duck.** Land three charged slams that connect and the yellow bar under your
  hearts fills up. Then let the duck loose: a long torrent of fire that burns enemies to ash.
- 🍄 **Grimcaps.** Mushroom brutes that walk you down, swing, leap at you from a distance,
  flinch when hit and crumble to dust when they die.
- 🐸 **Milltoads.** Huge, too big to jump over and painful to touch. They doze until you get
  close, then hop after you and lash out with a tongue that reels you in. Breathe fire at one
  and it switches on its windmill, blowing your flames back short.
- 🌲 **A forest that never ends.** Every area is generated from the art: ruins, giant
  trees, waterfalls, lanterns and swaying plants. Clear an area for an extra heart, or just
  keep walking.
- 🎮 **Made for the couch too.** Runs in a browser, or as a desktop app with fullscreen and
  controller support, ready for Steam and the Steam Deck.

<p align="center"><img src="docs/screenshots/milltoad-fan.png" alt="A Milltoad turns on its windmill and blows the duck's fire back short" width="100%"></p>
<p align="center"><i>A Milltoad's fan blows the duck's fire back, and anything standing near the toad is safe.</i></p>

## Play

The game is a single page, `index.html`, with no build step. Some browsers block images on
`file://` pages, so serve the folder:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

| Keyboard | Controller | Action |
|---|---|---|
| ← → or A D | left stick / d-pad | move |
| ↑ or W | A or d-pad up | jump |
| Space or J | X or B | smash; in mid-air, ground pound |
| hold Space | hold X | wind up and spin; release when charged for a power slam |
| X | Y or RB | duck fire, once the bar is full |
| Enter | Start | start |
| Esc | Start | pause |

## Desktop and Steam

The same game runs as a desktop app (Electron) for Windows, macOS, Linux and the Steam Deck,
fullscreen and with controller support:

```bash
npm install
```

```bash
npm start
```

Building, and putting it on Steam step by step, is in [docs/STEAM.md](docs/STEAM.md).

## Folders

```
index.html                 the whole game
desktop/                   the desktop app (Electron): window, fullscreen, quit
build/icon.png             the app icon
steam/app_build.vdf        Steam upload script (fill in your App ID and depots)
.github/workflows/         builds Windows, macOS and Linux on GitHub
assets/                    what the game loads
  knight/                  the player: knight, power attack, duck special and fire
  enemies/
    grimcap/               one folder per enemy
      grimcap.png            frames cut from the original sheet (idle, walk, attack)
      grimcap-hurt-death.png injured, jump and death frames
      grimcap-burn.png       burning to ash
      grimcap-standard.png   the same enemy in the standard layout: the template for new enemies
    milltoad/              the Milltoad: your three sheets combined (192x96 cells), clips in milltoad.json
  fonts/                   Press Start 2P, bundled so the game works offline
  level/                   backdrop, level atlas (tiles, props, trees) and animated items
source-sheets/             the original art, kept untouched, for re-cutting
  knight/  enemies/grimcap/  enemies/milltoad/  level/  reference/
docs/ENEMY-GUIDE.md        how to draw and add a new enemy
docs/screenshots/          the pictures in this README
tools/cut_sheet.py         checks, builds and cuts sheets in the standard layout
```

## Adding enemies

Draw the new enemy in the standard sheet layout (64 × 64 cells, 9 columns, feet on
(37, 58), facing left), put it in `assets/enemies/<name>/`, and add one line to
`ENEMY_TYPES` in `index.html`. The full spec, the row order and tips for generating
matching art are in [docs/ENEMY-GUIDE.md](docs/ENEMY-GUIDE.md).

```bash
python3 tools/cut_sheet.py check assets/enemies/<name>/<name>.png
```

checks a sheet before you add it.
