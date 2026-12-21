#!/usr/bin/env python3
"""Make and check enemy sheets in the standard layout the game reads.

The standard layout (see docs/ENEMY-GUIDE.md):
  576 x 832 PNG, 64 x 64 cells, 9 columns, 13 rows, transparent background.
  Every frame stands with its feet on the pivot (37, 58) of its cell and faces LEFT.

Three commands:

  check SHEET.png
      Reports size problems, empty or overflowing frames, and frames whose
      feet drift away from the pivot. Also writes SHEET-preview.png, the
      sheet scaled up with the pivot marked in each cell.

  build FRAMES_DIR OUT.png
      Builds a sheet from loose frames. FRAMES_DIR holds one folder per
      animation (idle, walk, attack, jump, death, injured, wounded, burn),
      each with PNG frames that sort in play order (01.png, 02.png, ...).
      Frames can be any size: each is trimmed to its pixels and placed with
      the bottom of its feet on the pivot, centred on the body.
      Also writes OUT.json with the frame list and default timings.

  cut SHEET.png OUT_DIR [--bg auto|none] [--min-gap 6]
      Cuts a free-layout sheet (characters on a plain background, one
      animation per row, like a generated sprite sheet) into loose frames:
      OUT_DIR/row01/01.png, ... Rename the row folders to animation names
      and run build.

Needs Pillow:  pip install pillow
"""
import json, os, sys
from PIL import Image

CELL, COLS, ROWS = 64, 9, 13
PIVOT = (37, 58)
# animation -> (first cell, frame count), the order rows are laid out in
LAYOUT = {
    'idle': (0, 5), 'walk': (9, 9), 'attack': (18, 9), 'jump': (27, 4),
    'death': (36, 27), 'injured': (63, 9), 'wounded': (72, 9), 'burn': (81, 36),
}
LOOP = {'idle', 'walk', 'wounded'}
# default frame times (ms), taken from Grimcap's sheet
TIMES = {
    'idle': [210, 155, 195, 95, 180],
    'walk': [80, 90, 90, 90, 80, 90, 90, 90, 90],
    'attack': [90, 80, 90, 120, 80, 60, 130, 100, 100],
    'jump': [120, 130, 160, 130],
    'death': [100, 100, 100, 140, 180] + [90] * 12 + [120] * 4 + [100] * 6,
    'injured': [60, 80, 70, 110, 150, 180, 140, 110, 100],
    'wounded': [140, 140, 140, 170, 160, 120, 70, 70, 140],
    'burn': [70] * 16 + [85] * 9 + [100] * 11,
}
REQUIRED = ('idle', 'walk', 'attack', 'jump', 'death', 'injured')


def cell_box(i):
    return (i % COLS) * CELL, (i // COLS) * CELL


def body_x(img, bbox):
    """Horizontal centre of the solid body: the median of opaque columns,
    weighted by pixel count, ignoring thin weapon or effect pixels."""
    a = img.getchannel('A')
    l, t, r, b = bbox
    cols = []
    for x in range(l, r):
        n = sum(1 for y in range(t, b) if a.getpixel((x, y)) > 128)
        cols.append(n)
    peak = max(cols) or 1
    weights = [c if c >= peak * .35 else 0 for c in cols]
    total = sum(weights) or 1
    acc = 0
    for i, w in enumerate(weights):
        acc += w
        if acc >= total / 2:
            return l + i
    return (l + r) // 2


def feet_y(img, bbox):
    """Lowest row that has a real run of pixels (not a stray speck)."""
    a = img.getchannel('A')
    l, t, r, b = bbox
    for y in range(b - 1, t - 1, -1):
        if sum(1 for x in range(l, r) if a.getpixel((x, y)) > 128) >= 3:
            return y + 1
    return b


def check(path):
    img = Image.open(path).convert('RGBA')
    problems = []
    if img.size != (COLS * CELL, ROWS * CELL):
        problems.append(f'size is {img.size[0]}x{img.size[1]}, expected {COLS*CELL}x{ROWS*CELL}')
    feet, notes = [], []
    for name, (start, count) in LAYOUT.items():
        if name not in REQUIRED:
            cells = [cell_box(start + k) for k in range(count)]
            if all(y0 + CELL > img.size[1] or not img.crop((x0, y0, x0 + CELL, y0 + CELL)).getchannel('A').getbbox()
                   for x0, y0 in cells):
                notes.append(f'no {name} animation: register the enemy with {name}:false')
                continue
        for k in range(count):
            x0, y0 = cell_box(start + k)
            if y0 + CELL > img.size[1]:
                problems.append(f'{name} {k+1}: outside the sheet')
                continue
            c = img.crop((x0, y0, x0 + CELL, y0 + CELL))
            bb = c.getchannel('A').point(lambda v: 255 if v > 16 else 0).getbbox()
            dissolving = name in ('death', 'burn') and k >= 3  # may fade to nothing
            if not bb:
                if not dissolving:
                    problems.append(f'{name} {k+1}: empty frame')
                continue
            l, t, r, b = bb
            if name != 'burn' and (l == 0 or t == 0 or r == CELL or b == CELL):
                problems.append(f'{name} {k+1}: touches the cell edge, probably cut off')
            if name in ('idle', 'walk', 'wounded'):  # grounded poses; attack, injured may hop
                fy, bx = feet_y(c, bb), body_x(c, bb)
                feet.append((name, k, fy, bx))
                if abs(fy - PIVOT[1]) > 2:
                    problems.append(f'{name} {k+1}: feet at y={fy}, expected {PIVOT[1]}')
                if abs(bx - PIVOT[0]) > 5:
                    problems.append(f'{name} {k+1}: body centred at x={bx}, expected about {PIVOT[0]}')
    # unused cells should be empty
    used = {s + k for s, n in LAYOUT.values() for k in range(n)}
    for i in range(COLS * ROWS):
        if i in used:
            continue
        x0, y0 = cell_box(i)
        if y0 + CELL <= img.size[1] and img.crop((x0, y0, x0 + CELL, y0 + CELL)).getchannel('A').getbbox():
            problems.append(f'cell {i} (row {i//COLS+1}, column {i%COLS+1}) is not used by any animation but has pixels')
    if feet:
        hs = []
        for name, k, fy, bx in feet:
            if name == 'idle':
                x0, y0 = cell_box(LAYOUT['idle'][0] + k)
                bb = img.crop((x0, y0, x0 + CELL, y0 + CELL)).getchannel('A').getbbox()
                hs.append(bb[3] - bb[1])
        if hs:
            print(f'idle height: {min(hs)}-{max(hs)} px (Grimcap is 33-37)')
    preview(img, os.path.splitext(path)[0] + '-preview.png')
    for n in notes:
        print('note:', n)
    if problems:
        print(f'{len(problems)} problem(s):')
        for p in problems:
            print('  -', p)
    else:
        print('OK: the sheet matches the standard layout')
    return not problems


def preview(img, out, scale=3):
    big = img.resize((img.size[0] * scale, img.size[1] * scale), Image.NEAREST)
    bg = Image.new('RGBA', big.size, (40, 52, 46, 255))
    px = bg.load()
    for i in range(COLS * ROWS):
        x0, y0 = cell_box(i)
        x0 *= scale; y0 *= scale
        for d in range(CELL * scale):  # cell border
            for (x, y) in ((x0 + d, y0), (x0, y0 + d)):
                if x < bg.size[0] and y < bg.size[1]:
                    px[x, y] = (70, 90, 80, 255)
        gx, gy = x0 + PIVOT[0] * scale, y0 + PIVOT[1] * scale
        for d in range(-6, 7):  # ground line and pivot
            if 0 <= gx + d < bg.size[0] and gy < bg.size[1]:
                px[gx + d, gy] = (255, 80, 80, 255)
    bg.alpha_composite(big)
    bg.save(out)
    print('preview:', out)


def place(frame):
    """Put one loose frame into a 64x64 cell, feet on the pivot."""
    frame = frame.convert('RGBA')
    bb = frame.getchannel('A').point(lambda v: 255 if v > 16 else 0).getbbox()
    cell = Image.new('RGBA', (CELL, CELL))
    if not bb:
        return cell
    fy, bx = feet_y(frame, bb), body_x(frame, bb)
    cell.paste(frame, (PIVOT[0] - bx, PIVOT[1] - fy), frame)  # offsets may be negative
    return cell


def build(src, out):
    sheet = Image.new('RGBA', (COLS * CELL, ROWS * CELL))
    meta = {'image': os.path.basename(out), 'frameWidth': CELL, 'frameHeight': CELL,
            'anchor': list(PIVOT), 'columns': COLS, 'rows': ROWS, 'animations': {}}
    for name, (start, count) in LAYOUT.items():
        d = os.path.join(src, name)
        files = sorted(f for f in os.listdir(d) if f.lower().endswith('.png')) if os.path.isdir(d) else []
        if not files:
            print(f'{name}: no frames ' + ('(needed)' if name in REQUIRED else f'(optional: register the enemy with {name}:false)'))
            continue
        if len(files) != count:
            print(f'{name}: {len(files)} frames, the layout has {count}; ' +
                  ('extra frames dropped' if len(files) > count else 'the rest stay empty'))
        files = files[:count]
        for k, f in enumerate(files):
            x0, y0 = cell_box(start + k)
            sheet.alpha_composite(place(Image.open(os.path.join(d, f))), (x0, y0))
        ms = TIMES[name][:len(files)]
        meta['animations'][name] = {'start': start, 'count': len(files), 'loop': name in LOOP, 'durationMs': ms}
    sheet.save(out)
    with open(os.path.splitext(out)[0] + '.json', 'w') as fp:
        json.dump(meta, fp, indent=1)
    print('wrote', out)
    check(out)


def cut(path, outdir, bg='auto', min_gap=6):
    img = Image.open(path).convert('RGBA')
    w, h = img.size
    px = img.load()
    if bg == 'auto' and img.getchannel('A').getextrema()[0] == 255:
        key = px[0, 0][:3]  # opaque sheet: treat the corner colour as background
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if abs(r - key[0]) + abs(g - key[1]) + abs(b - key[2]) < 40:
                    px[x, y] = (0, 0, 0, 0)
    a = img.getchannel('A').point(lambda v: 255 if v > 16 else 0)
    ap = a.load()

    def bands(counts, gap):
        out, start, empty = [], None, 0
        for i, n in enumerate(counts + [0] * (gap + 1)):
            if n:
                if start is None:
                    start = i
                empty = 0
            elif start is not None:
                empty += 1
                if empty > gap:
                    out.append((start, i - empty + 1))
                    start, empty = None, 0
        return out

    rows = bands([sum(1 for x in range(w) if ap[x, y]) for y in range(h)], min_gap)
    n = 0
    for ri, (t, b) in enumerate(rows, 1):
        cols = bands([sum(1 for y in range(t, b) if ap[x, y]) for x in range(w)], min_gap)
        d = os.path.join(outdir, f'row{ri:02d}')
        os.makedirs(d, exist_ok=True)
        for ci, (l, r) in enumerate(cols, 1):
            img.crop((l, t, r, b)).save(os.path.join(d, f'{ci:02d}.png'))
            n += 1
        print(f'row{ri:02d}: {len(cols)} frames')
    print(f'{n} frames in {outdir}. Rename the row folders to animation names '
          f'({", ".join(LAYOUT)}), scale them so the character is about 33-37 px tall when idle, then run build.')


if __name__ == '__main__':
    args = sys.argv[1:]
    if len(args) >= 2 and args[0] == 'check':
        sys.exit(0 if check(args[1]) else 1)
    elif len(args) >= 3 and args[0] == 'build':
        build(args[1], args[2])
    elif len(args) >= 3 and args[0] == 'cut':
        opts = dict(zip(args[3::2], args[4::2]))
        cut(args[1], args[2], opts.get('--bg', 'auto'), int(opts.get('--min-gap', 6)))
    else:
        print(__doc__)
        sys.exit(2)
