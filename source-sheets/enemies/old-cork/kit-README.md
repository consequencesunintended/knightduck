# Old Cork

Open Old-Cork.html offline to select a clip, pause it or scrub through its frames. Use Oak only for the raw enemy animation. The GIF shows three staged encounters with Bonk. The demo crops the action to a small clearing and scales the duck's fire to the spacing between characters. The game’s existing attack assets are unchanged.

## Import

The enemy faces left and stands 53 native pixels tall at rest. Use nearest-neighbour filtering and integer positions. The combined sheet Old-Cork.png uses nine columns and fourteen rows of 128 × 64 transparent cells. Its root anchor is (92, 60) from the upper left. The JSON gives source rectangles via each frame’s x and y and the global cell dimensions. Individual frames are also available in frames/.

| Master rows | Separate PNG | Frames | Separate cell | Pivot | Duration |
| --- | --- | --- | --- | --- | --- |
| 1 | Cork-idle.png | 9 | 64 × 64 | 32, 60 | 1.26 s |
| 2 | Cork-walk.png | 9 | 64 × 64 | 32, 60 | 0.81 s |
| 3 | Cork-hurt.png | 9 | 64 × 64 | 32, 60 | 0.76 s |
| 4–5 | Cork-whip.png | 18 | 128 × 64 | 92, 60 | 1.545 s |
| 6–9 | Cork-rebirth.png | 36 | 64 × 64 | 32, 60 | 3.31 s |
| 10–14 | Cork-death.png | 45 | 64 × 64 | 32, 60 | 4.84 s |

Read left to right, then down. Master rows above start at one. Metadata uses zero-based frame indices. The walk cycle plays in place so your engine controls travel speed.

## Combat

Use Cork.js with Old-Cork.json for optional JavaScript playback. Construct one CorkOak per enemy with the parsed JSON. Pass monotonic milliseconds to play(name, now) and update(now, rootX, rootY, target). The optional target is a rectangle with x, y, w and h in world pixels. Use the returned frame for drawing.

- The branch winds up for 750 ms. Frames 9–11 are active, and the tip reaches 85 px left of the roots on frame 10. Each hit circle is [dx, dy, radius]. Apply damage only on the single hit event. Flip horizontal offsets when facing right.
- Trigger rebirth on fire contact. Keep the roots stationary while rooted is true. The canopy burns away and buds return. This clip blocks ordinary stagger and returns to idle. Ignore further ticks of the same fire attack. Your engine controls health and damage.
- Trigger hurt on a normal nonfatal hit. Use death when health is exhausted. Disable collisions, let the leaves fall and bark scatter, then remove the oak when gone is true. The last frame is completely transparent.
