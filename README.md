<h1 align="center">Knight & Duck: Last stand</h1>

<p align="center"><i>One knight. One duck. One last spark of fire in a forest gone dark.</i></p>

<p align="center"><img src="docs/screenshots/duck-fire.png" alt="The duck on the knight's helmet breathes a long blast of fire across three mushroom brutes" width="100%"></p>

## The story

Long ago, the forest of Mossmere glowed. Lanterns hung from every branch, waterfalls ran
warm, and at the heart of the wood burned the **Hearthseed**, a small flame that kept
everything green.

Then the Grimcaps came. A rot that walks on two legs, they crept up from the roots, and
wherever they went the lanterns went out, one by one, until only one light was left.

That light sits on a knight's helmet. It is a duck. A small, grumpy, yellow duck who
swallowed the last ember of the Hearthseed the night it fell, and who has been
breathing fire ever since.

The knight never asked to be a hero. The duck never asked to be carried. But they are
the last two who remember what the forest looked like with the lights on. So they walk
east, with a hammer, a bad temper and a stubborn kind of loyalty, toward the heart of the
forest, to plant the ember again before it goes out for good.

The road is long, and it doesn't end. The Grimcaps are many. And deeper in the wood, the
great Milltoads sit on the path, carrying whole windmills on their backs, waiting to blow
the last fire out. And worse, the Kettleslugs: slow, steaming things with teapots for
shells, that scald anyone who comes close. Fire doesn't burn them. It brings them to the
boil, and then they burst, taking everything around them with them.

But the Hearthseed still remembers them. Here and there along the road, where its roots
reach, a **heart bloom** pushes up through the moss. Break one open when you're wounded,
and the forest gives a little of its life back to you. And deeper still, old stone shrines to the duck
stand in the moss, humming with a storm. Crack one open and the sky answers: lightning
strikes, and the duck is ready to breathe fire again.

<p align="center"><img src="docs/screenshots/milltoad-fan.png" alt="A Milltoad turns on its windmill and blows the duck's fire back short" width="100%"></p>
<p align="center"><i>Swing hard. Charge your hammer. When the duck is ready, let it burn.</i></p>

<p align="center"><b>Made entirely with <a href="https://claude.ai">Claude</a></b>: the game, its code, the desktop
build and this page, written in a single long conversation, from the first sprite to the last
spark.</p>

## Play

**Windows:** download the latest `KnightDuck-…-portable.exe` from
[Releases](https://github.com/consequencesunintended/knightduck/releases/latest) and double-click it.
The game isn't code-signed yet, so Windows may show a SmartScreen warning: click *More info*, then *Run anyway*.

**In a browser:** the game is a single page, `index.html`, with no build step. Some browsers block images on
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
| hold C, release | hold LB or LT, release | thunderstrike, earned every 10 kills: kills everything in its path, big enemies too |
| hold E + ← → | hold RT + left / right | push or pull a crate; stand on it to reach high ledges |
| ↑ ↓ on the title screen | up / down | pick the hero: Sir Knight or Pip (on a phone, tap ▲) |
| ← → on the title screen | left / right | pick the level: Woodland Spring or Wispwood |
| Enter | Start | start |
| Esc | Start | pause |

From the second area on, the ground has valleys: jump them (a wide one has a stepping stone in the middle), because falling in ends the run. Staircases of a stump or pillar, a floating ledge and a tall trunk or stump let you climb above the fight. Some valleys are too wide to jump: push the nearby crate under the high ledge, climb it, and leap across from the ledge. Crates stop at a valley's edge, so you can't lose one.

Two heroes. **Sir Knight** and his duck breathe fire: it burns mushrooms and sets a kettleslug boiling, but a milltoad fans the flame back. **Pip** the mouse swings an acorn mallet and hurls a volley of acorns: they knock out mushrooms and milltoads, but bounce off a kettleslug's shell (and anything hiding behind it is safe). Her thunderstrike is a wave of roots. Her sheets are in `assets/pip/`, drop-in swaps for the knight's.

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

### Making a release

The **Release** workflow builds the Windows game and publishes it on the Releases page as a
one-file portable `.exe` and a `.zip` of the game folder. Start it either way:

- **Actions** tab → **Release** → **Run workflow**, and type a new version such as `0.2.0`
  (leave it empty to use the version in `package.json`).
- Or push a version tag:

```bash
git tag v0.2.0 && git push origin v0.2.0
```

Each version can be released once; a run with a version that already has a release stops with an error.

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
    milltoad/              the Milltoad: your three HD sheets stacked in one atlas, clips in milltoad.json
    kettleslug/            the Kettleslug: crawl and smoke, hurt and death, fuse and explosion; clips in kettleslug.json
  fonts/                   Press Start 2P, bundled so the game works offline
  level/                   backdrop, level atlas (tiles, props, trees), animated items, the heart bloom and the duck shrine
    wispwood/              the second level, a moonlit wood: its backdrop and scenery sheet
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
