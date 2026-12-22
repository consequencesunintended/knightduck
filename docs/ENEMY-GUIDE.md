# Making a new enemy

New enemies are one PNG sheet in a fixed **standard layout** plus one line in `index.html`.
Grimcap's own sheet in that layout is the reference:
`assets/enemies/grimcap/grimcap-standard.png` (with `grimcap-standard.json`).

## 1. The sheet

| | |
|---|---|
| Size | **576 × 832** PNG, transparent background |
| Grid | **64 × 64** cells, **9 columns**, **13 rows**, no padding |
| Pivot | **(37, 58)** in every cell: the point between the feet where they touch the ground |
| Facing | **left** (the game mirrors it to face right) |
| Height | about **33–37 px** tall when idle, like Grimcap; set `scale` for bigger or smaller enemies |
| Style | pixel art, 1 px dark outline, light from the top left, no blur or anti-aliasing |

Every frame must keep the feet on the pivot, so the character doesn't slide or bob
between frames. Only the jump and hop frames leave the ground.

### Row layout

Cells are numbered left to right, top to bottom, starting at 0.

| Rows | Animation | First cell | Frames | Loops | Used when |
|---|---|---|---|---|---|
| 1 | **idle** | 0 | 5 | yes | standing, waiting |
| 2 | **walk** | 9 | 9 | yes | patrolling and chasing |
| 3 | **attack** | 18 | 9 | no | melee swing; frame 5 is the hit |
| 4 | **jump** | 27 | 4 | no | crouch, rise, fall, land |
| 5–7 | **death** | 36 | 27 | no | killed: collapses, then dissolves to nothing |
| 8 | **injured** | 63 | 9 | no | flinch after being hit |
| 9 | wounded | 72 | 9 | yes | limping walk on its last hit point (optional) |
| 10–13 | burn | 81 | 36 | no | burnt by the duck's fire, ends as ash (optional) |

Cells after the last frame of a row stay empty. The four bold rows are required.
Frame times are in the JSON (`durationMs`) and come from Grimcap's sheet; the game
times attack, injured, death and burn with its own timings so all enemies stay fair.

## 2. Register it in the game

Put the sheet in its own folder, `assets/enemies/<name>/<name>.png`, then add a line
to `ENEMY_TYPES` near the top of `index.html`:

```js
const ENEMY_TYPES=[
  {name:'thornling',sheet:'assets/enemies/thornling/thornling.png',enabled:true,from:2,chance:.4,hp:6,speed:12,scale:1.2},
];
```

| Field | Meaning |
|---|---|
| `name` | any unique id |
| `sheet` | path to the standard-layout PNG |
| `enabled` | `false` keeps the line without using it |
| `from` | first area it can appear in (0 is the first) |
| `chance` | share of the regular enemies in each area that are this type (0–1) |
| `hp` | hits to kill with normal attacks (Grimcap has 4); a charged slam always kills |
| `speed` | walk speed (Grimcap is about 16) |
| `scale` | size, 1 is Grimcap's size |
| `tint` | optional CSS filter to recolour the sheet, e.g. `'hue-rotate(90deg)'` |
| `wounded:false`, `burn:false` | the sheet leaves those rows empty: it limps with the walk row and burns with the death row |

The first entry in the file is a working example: Grimcap's standard sheet with a grey
tint. Set its `enabled` to `true` to see it in the game.

## 3. Check or build the sheet with the tool

`tools/cut_sheet.py` needs Python 3 and Pillow (`pip install pillow`).

```bash
python3 tools/cut_sheet.py check assets/enemies/thornling/thornling.png
```

It checks the size, finds empty or cut-off frames, and flags frames whose feet are off
the pivot. It also writes `thornling-preview.png`, the sheet enlarged with the ground
line marked in red in every cell. Don't commit the preview.

If your frames are loose PNGs, put them in one folder per animation, named so they
sort in play order:

```
frames/idle/01.png 02.png ...
frames/walk/01.png ...
frames/attack/ ...  jump/  death/  injured/  wounded/  burn/
```

then build the sheet. Each frame is trimmed and placed with its feet on the pivot:

```bash
python3 tools/cut_sheet.py build frames assets/enemies/thornling/thornling.png
```

If you have a generated sheet with the character laid out in rows on a plain
background (like `source-sheets/enemies/grimcap/grimcap-sheet.webp`), cut it into
loose frames first, then rename the `row01`, `row02`, ... folders to animation names:

```bash
python3 tools/cut_sheet.py cut my-sheet.png frames
```

## 4. Tips for generating art that matches

- Give the image generator Grimcap's standard sheet and the knight's sheet
  (`source-sheets/knight/knight-standard.png`) as style references, and ask for
  "the same pixel-art style, palette depth, outline and lighting".
- Ask for **one animation per row**, **facing left**, **on a flat single-colour
  background**, and the **same size in every frame**. Then use `cut` and `build`.
- Keep the silhouette readable at about 35 px: big head or weapon, clear legs.
- The death animation should end with the body breaking up into particles and fading
  out completely, so the last frames are almost empty. Burn should end as ash.
- Put the impact of the attack in **frame 5** and make the reach about one body width.
- Check the result in the game next to Grimcap and the knight. If it looks too big or
  small, change `scale` rather than resizing the art.

## Enemies with their own moves

The standard layout covers enemies that walk, swing, jump, flinch and die. An enemy that
does something new needs a little code of its own. The **Milltoad** (`assets/enemies/milltoad/`)
is the example: it hops instead of walking, has a tongue attack with a tongue-tip position per
frame, and a fan guard that blocks the duck's fire. Its three source sheets are combined into one,
each clip starting on a new row, with the layout and frame times in `milltoad.json` (the sources
are in `source-sheets/enemies/milltoad/`). Its code is the `TOAD` block in `index.html`: `updToad()`
for behaviour, `drawToad()` for drawing, `fireCut()` for where its wind stops the flame. The **Kettleslug**
(`assets/enemies/kettleslug/`) follows the same pattern with its three sheets used as they are
(`updKettle()`, `drawKettle()`, and `kettleBoom()` for the explosion that hurts everything in
its ring). A new
kind of enemy can follow the same pattern: a sheet, a table of frame times from its JSON, and
an update and a draw function.

## How the game uses the rows

`stdFrame()` in `index.html` picks the cell for each moment:

- standing still: idle
- moving: walk, or wounded on its last hit point
- attack: attack frames 2–8, timed by `MATK`
- jumping: jump 1 crouch, 2 rising, 3 falling, 4 landing
- hit: injured, over `HURT_T` seconds
- killed: death, timed by `dieFrame()`; burnt by the duck: burn, timed by `DUCK.burnMs`

The shadow, the white hit flash and the mirroring are done by the game, so leave them
out of the art.
