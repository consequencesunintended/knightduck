# Knight & Duck: Last stand

A small pixel-art brawler that runs in the browser. A knight with a hammer (and a duck
on his helmet) walks right through an endless forest of procedurally built areas,
fighting Grimcap mushroom brutes on the way.

## Play

The game is one page, `index.html`, with no build step. Browsers block images from
`file://` pages in some cases, so serve the folder:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

| Key | Action |
|---|---|
| ← → or A D | move |
| ↑ or W | jump |
| Space or J | smash; in mid-air, ground pound |
| hold Space | wind up and spin; release when charged for a power slam that kills |
| X | duck fire, earned by 3 charged slams that hit an enemy |
| Enter | start |

Two enemies so far: the **Grimcap** mushroom brutes, and from the second area the **Old Cork**
oaks, slow and tough with a long branch whip. Fire can't kill an oak: it roots in place while
its leaves burn away and grow back. It doesn't stagger then, which is the moment to smash it.

Being hit while charging cancels the charge. Clearing an area gives a heart, but you can
also just keep walking right.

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
    cork-elder/            Old Cork, the walking oak: one sheet (160x96 cells) with its own clips
  fonts/                   Press Start 2P, bundled so the game works offline
  level/                   backdrop, level atlas (tiles, props, trees) and animated items
source-sheets/             the original art, kept untouched, for re-cutting
  knight/  enemies/grimcap/  enemies/cork-elder/  level/  reference/
docs/ENEMY-GUIDE.md        how to draw and add a new enemy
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
