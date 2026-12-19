# 3D Desk Calculator (v2.0)

Interactive 3D standard calculator built with Three.js and Tailwind CSS — **now also available for Android**.

The calculator rests flat on a desk surface viewed from a top-down sky perspective, surrounded by an animated miniature study scene. Pressing `=` triggers a subtle surface bounce along with a tiny celebration from the surrounding characters.

## Platforms

- **Web** — Runs directly in any modern desktop or mobile browser.
- **Android** — Native Kotlin WebView wrapper in `android/` with hardware acceleration, custom adaptive icon, and automated APK builds via GitHub Actions.

## Project Structure

```
3d-desk-calculator-v2/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── CHANGELOG.md
├── LICENSE
├── README.md
├── .gitignore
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

## Quick Start (Web)

Open `index.html` directly in a browser, or run locally:

```bash
npm install
npm run dev
```

Compile Tailwind CSS for production:

```bash
npm run build:css
```

## Build Android APK

### Option 1: GitHub Actions (No Android Studio required)
1. Push this repository to GitHub on `main`.
2. Open the **Actions** tab and wait for **Build Android APK** to finish.
3. Download `3d-desk-calculator-v2-apk` (`app-debug.apk`) from the run artifacts.

### Option 2: Android Studio
1. Open the `android/` folder in Android Studio.
2. Sync Gradle and select **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Controls

- Click or tap any 3D keycap directly on the canvas.
- Keyboard shortcuts: `0-9`, `.`, `+`, `-`, `*`, `/`, `Enter` or `=`, `Backspace`, and `Esc` / `C` to clear.

## Tech Stack

- Three.js (r128)
- Tailwind CSS (v3.4)
- Web Audio API
- Kotlin + AndroidX WebKit (`WebViewAssetLoader`)

## Author

Created by **Karan**.
