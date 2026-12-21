# Cork Elder

Open Moss-Oak.html offline to inspect the animations. Select slow motion or frame study, or use the slider. Oak only hides the staged encounter with Bonk. Moss-Whip.gif shows the revised attack.

## Import settings

The redesigned oak stands 74 pixels tall at rest. Use the new dimensions to keep the canopy and branch tip inside the frame. All sheets have nine columns with no gaps. Use nearest-neighbour filtering and a top-left origin.

Cork-Elder.png uses **160 × 96** cells across 16 rows. Its pivot is **(114, 90)** for every animation. Position this point where the roots meet the ground. Cork-Elder.json provides source coordinates, millisecond timings, attachment points and hit circles. The individual sheets and loose frames use the sizes below.

| Rows in master | Separate file | Cell | Pivot | Frames |
| --- | --- | --- | --- | --- |
| 1 | Elder-idle.png | 96 × 96 | 50, 90 | 9 |
| 2 | Elder-walk.png | 96 × 96 | 50, 90 | 9 |
| 3 | Elder-hurt.png | 96 × 96 | 50, 90 | 9 |
| 4–7 | Elder-whip.png | 160 × 96 | 114, 90 | 36 |
| 8–11 | Elder-rebirth.png | 96 × 96 | 50, 90 | 36 |
| 12–16 | Elder-death.png | 96 × 96 | 50, 90 | 45 |

## Behaviour

- The same left branch coils, releases, overshoots and returns. The first and final whip poses match idle. The tip reaches 96 px from the roots. The full swing takes 1,922 ms. Zero-based frames 19–21 are active. Frame 20 starts at 1,092 ms.
- Each entry in whip.tracking lists the base and tip in local whip-cell pixels. Each segment in whip.active is an x offset, y offset and radius relative to the root pivot, facing left. Mirror x offsets when facing right.
- Fire triggers rebirth. The roots stay fixed and the crown returns in 3.31 seconds. A lethal hit triggers death. The final frame is transparent.
- For JavaScript, create a CorkOak from the parsed JSON. Call play(name, now) and update(now, rootX, rootY, target) with monotonic milliseconds. The optional target has x, y, w and h in world pixels. Apply damage only when hit is true. The controller handles one hit per swing. Keep position fixed while rooted is true and remove the enemy when gone is true.
