# 3D Desk Calculator (v2.5.1)

Interactive 7-world 3D standard calculator & live **Currency Converter** built with Three.js and Tailwind CSS — **available on Web and Android**.

- **Live Demo:** [calculator.karannegi.com](https://calculator.karannegi.com/)
- **Android APK:** Download `3D-Desk-Calculator-v2.5.1.apk` from the **Releases** section on the right sidebar.

## Live Demo

Try the interactive 3D calculator and live currency converter directly in your browser (desktop & mobile):

**https://calculator.karannegi.com/**

- Click or tap the 3D keycaps, or type directly using your keyboard (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Esc`).
- Use the top **Mode Switcher** (`Calculator` | `Currency`) — or press `ArrowUp` / `ArrowDown` — to glide the camera smoothly along the **Y-axis** into the dedicated **Global Mint Vault** 3D currency converter world.
- In Calculator mode, click the bottom **Theme** button (or press `ArrowLeft` / `ArrowRight`) to glide horizontally with cubic ease-in-out across 7 distinct side-by-side 3D worlds.

## Screenshots

| Classic Studio | Midnight / Lunar Worlds |
| :---: | :---: |
| ![3D Desk Calculator - Light Mode](screenshots/light-mode.png) | ![3D Desk Calculator - Dark Mode](screenshots/dark-mode.png) |

## Features

- **Top Mode Switcher & Dedicated Currency Converter UI (`v2.5.0`):**
  - **Vertical Y-Axis Camera Glide:** Switching between `Calculator` and `Currency` glides the camera smoothly along the screen Y-axis (world `-Z`, perpendicular to the 7 horizontal calculator worlds) with cubic ease-in-out and blended lighting.
  - **Global Mint Vault 3D World:** Dedicated emerald-and-gold banking terminal surrounded on all 4 sides by 3D gold bullion bars, coin stacks, cash bundles, a rotating 3D forex globe, a steel vault door with spinning wheel, and floating gold coins.
  - **Free Live Exchange Rates (No API Key):** Fetches live FX rates automatically from `open.er-api.com` with `frankfurter.app` fallback, 6-hour `localStorage` caching, and built-in offline fallback rates across 12 major currencies (`USD`, `INR`, `EUR`, `GBP`, `AED`, `JPY`, `CAD`, `AUD`, `SGD`, `CHF`, `CNY`, `SAR`).
  - **Dedicated Currency Controls:** Floating `From` / `To` currency pair selectors, quick Swap (`⇄`), live rate & sync status badge (auto-reloads fresh live rates on every page load), and `Copy Converted` + `Swap Pair` bottom actions.
- **7 Creative Side-by-Side 3D Calculator Worlds** pre-built in one continuous 3D scene with full 4-side perimeter props:
  1. **Classic Studio:** Braun-inspired square keycap calculator, sage LCD, stacked books, waving characters, pencil, plant, coffee mug, ruler, sticky notes, and paper planes
  2. **Lunar Mission:** Aerospace calculator with deployable solar wings and round pushbuttons, cratered moon surface, Apollo lander, Lunar Rover, bouncing astronaut, spinning radar dish, and floating Earth
  3. **Zen Koi Pond:** Bamboo calculator with pebble-rounded keycaps on a wooden dock, red Torii gate, stone lantern, bonsai, lotus lily pads, and 4 animated swimming 3D Koi fish
  4. **Arcade Neon:** Matte arcade deck with glowing cyan/magenta side rails, upright arcade cabinet, neon palm trees, twin speakers, retro gamepad, cyber bot, and spinning holo-crystals
  5. **Toy Brick World:** Glossy studded brick calculator, brick castle tower, brick train, toy racing car, stacked blocks, and floating hot-air balloon
  6. **Clockwork Brass:** Mahogany & brass riveted calculator with gold-rimmed typewriter keys, interlocking animated desk gears, hovering airship, brass compass, telescope, and glowing Edison tube
  7. **Alpine Cabin:** Pine-wood framed calculator with pillow keycaps, snowy alpine cabin, flickering campfire, snow-capped pines, hopping snowman, gift boxes, hot cocoa, and drifting snowflakes
- Synchronized calculation state across all 3D stations with spring bounce and scene cheer on `=`
- Native Android Kotlin WebView wrapper (`android/`) with `INTERNET` permission for live FX rates and automated GitHub Releases APK builds

## Project Structure

```
3d-desk-calculator-v2.5.1/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── CHANGELOG.md
├── LICENSE
├── README.md
├── .gitignore
├── screenshots/
│   ├── light-mode.png
│   └── dark-mode.png
├── .github/
│   └── workflows/
│       └── build-apk.yml
├── src/
│   ├── styles/
│   │   └── input.css
│   └── js/
│       ├── sound.js
│       ├── calculator.js
│       ├── currency.js
│       ├── scene.js
│       └── main.js
└── android/
    ├── build.gradle.kts
    ├── settings.gradle.kts
    ├── gradle.properties
    └── app/
```

## Setup (Web)

Open `index.html` directly in a browser, or run locally:

```bash
npm install
npm run dev
```

Build minified Tailwind CSS for production:

```bash
npm run build:css
```

## Download or Build Android APK

- **Direct Download:** Open **Releases** on the right side of this repository and download `3D-Desk-Calculator-v2.5.1.apk`.
- **GitHub Actions:** Pushing to `main` or `master` automatically compiles and publishes the latest APK to **Releases**.
- **Android Studio:** Open `android/`, sync Gradle, and run **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Author

Created by **Karan**.
