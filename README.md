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

Being hit while charging cancels the charge. Clearing an area gives a heart, but you can
also just keep walking right.

## Folders

```
index.html                 the whole game
assets/                    what the game loads
  knight/                  the player: knight, power attack, duck special and fire
  enemies/
    grimcap/               one folder per enemy
      grimcap.png            frames cut from the original sheet (idle, walk, attack)
      grimcap-hurt-death.png injured, jump and death frames
      grimcap-burn.png       burning to ash
      grimcap-standard.png   the same enemy in the standard layout: the template for new enemies
  level/                   backdrop, level atlas (tiles, props, trees) and animated items
source-sheets/             the original art, kept untouched, for re-cutting
  knight/  enemies/grimcap/  level/  reference/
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
