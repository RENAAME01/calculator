# 3D Desk Calculator (v2.4.0)

Interactive 7-world 3D standard calculator built with Three.js and Tailwind CSS — **available on Web and Android**.

- **Live Demo:** [calculator.karannegi.com](https://calculator.karannegi.com/)
- **Android APK:** Download `3D-Desk-Calculator-v2.4.0.apk` from the **Releases** section on the right sidebar.

## Live Demo

Try the interactive 3D calculator directly in your browser (desktop & mobile):

**https://calculator.karannegi.com/**

- Click or tap the 3D keycaps, or type directly using your keyboard (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Esc`).
- Click the bottom **Theme** button (or press `ArrowLeft` / `ArrowRight`) to glide the camera smoothly with cubic ease-in-out across 7 distinct side-by-side 3D worlds.

## Screenshots

| Classic Studio | Midnight / Lunar Worlds |
| :---: | :---: |
| ![3D Desk Calculator - Light Mode](screenshots/light-mode.png) | ![3D Desk Calculator - Dark Mode](screenshots/dark-mode.png) |

## Features

- **7 Creative Side-by-Side 3D Worlds** pre-built in one continuous 3D scene with smooth cubic ease-in-out camera gliding and blended lighting:
  1. **Classic Studio:** Braun-inspired square keycap calculator, sage LCD, stacked books, waving characters, pencil, plant, coffee mug, and paper planes
  2. **Lunar Mission:** Aerospace calculator with deployable solar wings and round pushbuttons, cratered moon surface, Apollo lander, bouncing astronaut, spinning radar dish, and floating Earth
  3. **Zen Koi Pond:** Bamboo calculator with pebble-rounded keycaps resting on a wooden dock over water, red Torii gate, bonsai, lotus lily pads, and animated swimming 3D Koi fish
  4. **Arcade Neon:** Matte arcade deck with glowing cyan/magenta side rails and round microswitch buttons, upright arcade cabinet, neon palm trees, cyber bot, and spinning holo-crystals
  5. **Toy Brick World:** Glossy studded brick calculator with primary-color keys, brick castle tower, toy racing car, stacked blocks, and floating hot-air balloon
  6. **Clockwork Brass:** Mahogany & brass riveted calculator with gold-rimmed typewriter keys, spinning side gear, interlocking animated desk gears, brass telescope, and glowing Edison tube
  7. **Alpine Cabin:** Pine-wood framed calculator with snow-dusted pillow keycaps, snowy alpine cabin with glowing window, snow-capped pines, hopping snowman, hot cocoa, and drifting snowflakes
- Minimal bottom HUD with only **Copy** and **Theme** buttons (sound toggle and side arrows removed)
- Synchronized calculation state across all 7 calculators with spring bounce and scene cheer on `=`
- Native Android Kotlin WebView wrapper (`android/`) with automated GitHub Releases APK builds

## Project Structure

```
3d-desk-calculator-v2.4.0/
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

- **Direct Download:** Open **Releases** on the right side of this repository and download `3D-Desk-Calculator-v2.4.0.apk`.
- **GitHub Actions:** Pushing to `main` or `master` automatically compiles and publishes the latest APK to **Releases**.
- **Android Studio:** Open `android/`, sync Gradle, and run **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Author

Created by **Karan**.
