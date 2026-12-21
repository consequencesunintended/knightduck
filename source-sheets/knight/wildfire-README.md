# Duck Inferno • Wildfire edition

Open Duck-Inferno.html offline. Tap Space or the Hammer button for a smash. Hold until the bar turns gold and release for the spinning uppercut. Land either attack and wait for Grimcap to settle. Press X or the Duck Inferno button once. New encounter resets the demo.

## Import

All sheets are transparent PNGs, read left to right then down. Use nearest-neighbour sampling with no cell padding. Coordinates are measured from the top left. All new sequences play once.

| Sheet | Cell | Columns | Frames | Pivot |
| --- | --- | --- | --- | --- |
| Duck-Combined.png | 192 × 64 | 9 | 27 | 27, 58 |
| Duck-Special.png | 64 × 64 | 9 | 27 | 27, 58 |
| Duck-Fire.png | 128 × 64 | 5 | 15 | 0, 32 |
| Grimcap-Burn.png | 64 × 64 | 9 | 36 | 37, 58 |

Choose Duck-Combined for a single animation, or use Duck-Special with Duck-Fire to control range. Special.json contains the timing arrays in milliseconds and the beak coordinates relative to each knight frame. At 1,045 ms, start the fire layer at 60 ms per frame. Align the fire pivot to the corresponding mouth position. At 1,225 ms, check targets in the flame path and start the burn clip on a hit. Disable defeated targets' collisions. The ash disperses over 2,985 ms. Keep the final blank cell.

Bonk-Duck.png and Grimcap-Ash.png extend the existing sheets by three and four rows respectively, without moving the old cells. Both use nine columns of 64 × 64 cells. Each has a matching JSON file. The knight's extended atlas expects the separate fire layer. Loose frames are in frames/. The standard soil death is still available for other attacks.

## Special button

Create one DuckSpecial with the contents of Special.json per encounter. Call grant() at your chosen reward event. The demo grants it on the first hammer hit. Call activate(now) on button down and update(now) each tick using monotonic milliseconds. The state rejects more grants and activations once used. The returned hit flag is true for one update only. Indices of −1 mean the corresponding layer is inactive. The demo uses a fixed sparring target, a short step back, warm lighting and a camera kick.
The HTML preview adds dynamic lighting and drifting sparks around the sprites. The PNG files retain transparent edges for use on different backgrounds.
