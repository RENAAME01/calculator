# 3D Desk Calculator (v2.1.2)

Interactive 3D standard calculator built with Three.js and Tailwind CSS — **available on Web and Android**.

- **Live Demo:** [calculator.karannegi.com](https://calculator.karannegi.com/)
- **Android APK:** Download `3D-Desk-Calculator-v2.1.2.apk` from the **Releases** section on the right sidebar.

## Live Demo

Try the interactive 3D calculator directly in your browser (desktop & mobile):

**https://calculator.karannegi.com/**

- Click or tap the 3D keycaps, or type directly using your keyboard (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Esc`).
- Use the floating bottom buttons to **Copy** the current result, switch between **Dark / Light** mode, or toggle **Sound**.

## Screenshots

| Light Mode | Dark Mode |
| :---: | :---: |
| ![3D Desk Calculator - Light Mode](screenshots/light-mode.png) | ![3D Desk Calculator - Dark Mode](screenshots/dark-mode.png) |

## Features

- Top-down sky perspective with downward gravity onto a flat desk surface
- Procedural 3D Braun-inspired calculator with sculpted keycaps, solar strip, and dynamic CanvasTexture LCD
- Animated miniature desk environment (stacked books, characters, pencil, potted plant, coffee mug, gliding paper planes)
- Locked camera axis with a subtle spring bounce animation and character cheer on `=`
- Dark mode toggle with dark-OLED LCD, moody desk lighting, and saved preference
- Separate floating HUD buttons for **Copy**, **Dark / Light**, and **Sound / Muted**
- Synthesized Web Audio mechanical key clicks with mute toggle and one-click result copy
- Full desktop keyboard support (`0-9`, operators, `Enter`/`=`, `Backspace`, `Esc`/`C`)
- Native Android Kotlin WebView wrapper (`android/`) with automated GitHub Releases APK builds

## Project Structure

```
3d-desk-calculator-v2.1.2/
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

- **Direct Download:** Open **Releases** on the right side of this repository and download `3D-Desk-Calculator-v2.1.2.apk`.
- **GitHub Actions:** Pushing to `main` or `master` automatically compiles and publishes the latest APK to **Releases**.
- **Android Studio:** Open `android/`, sync Gradle, and run **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Author

Created by **Karan**.
