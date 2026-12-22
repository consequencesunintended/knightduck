Knight animation set
knight.png is the original unchanged 8 x 4 sheet. Its first frame uses a local foot anchor of (67,121).
Both replacement PNGs use 9 columns and 3 rows of 256 x 192. Set their origin to (128,176) and keep the same pixels per world unit as knight.png. Padding allows for the hammer, duck and sweat. Indices below are zero-based, read left to right.
knight-power.png — 0–8 windup, 9–17 looping charge, 18–26 rising strike and recovery. The GIF shows two rotations. The JSON timings are for one pass.
duck-special.png — 0–8 poke and bounce, 9–23 breathe fire, 24–26 recover. For independent flame control draw duck-fire.png on top only during 9–23. Use a 5 x 3 grid of 256 x 64 frames. For j = special frame minus 9, place flame j at special.mouth[j] minus (4,32), relative to the special cell top left.
The scenery in the previews is separate. Use nearest-neighbour sampling.
Whole-pose revision. Both actions have individual full-character key poses. The duck breath cycles through four bracing poses as the separate flame sequence advances. The first and last cells use the original idle pose.
