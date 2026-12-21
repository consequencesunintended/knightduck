# Desktop builds and Steam

The desktop game is the same `index.html` wrapped in [Electron](https://www.electronjs.org/)
(a bundled Chromium). The files for it are in `desktop/` and `package.json`. In the
desktop build the game:

- fills the screen, starts fullscreen and renders at the screen's own resolution
- remembers windowed or fullscreen: toggle with **F11** or **Alt+Enter**
- plays with a controller: stick or d-pad move, **A** jump, **X** smash (hold to charge),
  **Y** duck fire, **Start** pause, **Back** quit. Steam Input maps any controller to this.
- pauses with **Esc** or **Start**, and when the window loses focus (Alt+Tab, the Steam overlay)
- quits from the title screen with **Esc** or **Back**
- works offline: the font is bundled in `assets/fonts` (SIL Open Font License, fine for commercial use)
- keeps the best score between runs

You can preview the desktop view in a browser by adding `?desktop` to the URL.

## Run and build

You need [Node.js](https://nodejs.org/) 22 or later.

```bash
npm install
```

```bash
npm start
```

runs the game in a window. Builds go to `dist/`:

| Command | Output | Builds on |
|---|---|---|
| `npm run dist:win` | `dist/win-unpacked/KnightDuck.exe` | Windows, macOS or Linux |
| `npm run dist:linux` | `dist/linux-unpacked/KnightDuck` | Linux or macOS |
| `npm run dist:mac` | the `.app` in `dist/mac-universal/` (Intel and Apple Silicon) | macOS only |

Or let GitHub build all three: open the repo's **Actions** tab, pick **Desktop builds**,
click **Run workflow**, and download the three zips from the finished run. Pushing a tag
such as `v0.1.0` runs it too.
GitHub's Mac machines are sometimes all busy; if the Mac job is cancelled with "not acquired",
run the workflow again later.

The builds are plain folders, which is what Steam wants; Steam is the installer and the updater.

## Before you release

- **Name and ID.** `productName`, `executableName` and `appId` in `package.json` are
  placeholders ("Knight & Duck", `KnightDuck`, `com.knightduck.game`). Change them before
  the first upload; the save data folder is named after `productName`.
- **Version.** Bump `version` in `package.json` for each release.
- **Icon.** `build/icon.png` (512 × 512) is made from the knight's idle frame. Replace it if you like.
- **Code signing** is optional for Steam. Unsigned Windows builds launched from Steam run
  without SmartScreen warnings, and Steam doesn't quarantine Mac apps. You only need a
  certificate if you also sell the game outside Steam.

## Putting it on Steam

1. **Join Steamworks.** Sign up at [partner.steamgames.com](https://partner.steamgames.com),
   fill in the tax and bank forms, and pay the Steam Direct fee for one app (US$100, earned
   back after US$1,000 in sales). You then get an **App ID**.
2. **Make depots.** In Steamworks, open your app, then *SteamPipe > Depots*. Add one depot per
   platform: Windows, Linux and macOS. Set each depot's operating system so players only
   download their own build.
3. **Set launch options.** In *Installation > General*, add one launch option per platform:

   | OS | Executable |
   |---|---|
   | Windows | `KnightDuck.exe` |
   | Linux + SteamOS | `KnightDuck` |
   | macOS | the `.app` name from `dist/mac-universal/` |

4. **Upload.** Download the Steamworks SDK. Put the three build folders in `dist/`
   (`win-unpacked`, `linux-unpacked`, `mac-universal`), fill your App ID and depot IDs into
   `steam/app_build.vdf`, then run SteamCMD from the SDK's `tools/ContentBuilder/builder` folder:

   ```bash
   steamcmd +login <your-steam-build-account> +run_app_build /path/to/knightduck/steam/app_build.vdf +quit
   ```

   The upload appears under *SteamPipe > Builds*. Set it live on the `default` branch there
   (or on a private beta branch first, to test it through Steam).
5. **Controller support.** In *Application > Steam Input*, mark the game as supporting
   gamepads, with "Xbox controller" as the default configuration. That makes PlayStation,
   Switch and Deck controls work the same way.
6. **Steam Deck.** The Linux build runs natively on the Deck. The game is 16:9, so it shows
   letterboxed on the Deck's 16:10 screen, which Valve accepts. Its smallest text is about
   25 px tall on the Deck, well above Valve's 9 px minimum. Valve tests the game for the *Deck Verified* badge after release, or earlier
   on request.
7. **Store page.** Fill in the store page (description, capsule images in the required sizes,
   at least 5 screenshots, a trailer is recommended) and submit it for review. The store page
   and the build are each reviewed, which takes a few business days. The store page must be
   public as "Coming soon" for at least two weeks before launch.

## Later: Steam features

Achievements, cloud saves and leaderboards need the Steamworks API inside the game,
for example through the [steamworks.js](https://github.com/ceifa/steamworks.js) Node module,
called from `desktop/main.js` and passed to the page through `desktop/preload.js`. None of
these are required to release.
