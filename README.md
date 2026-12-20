# 3D Desk Calculator (v2.1.1)

Interactive 3D standard calculator built with Three.js and Tailwind CSS — **now also available for Android**.

- **Live Demo:** [Add your live demo URL here](https://your-demo-link.netlify.app)
- **Android APK:** Download `3D-Desk-Calculator-v2.1.1.apk` from the **Releases** section on the right sidebar.

## Features

- Top-down sky perspective with downward gravity onto a flat desk surface
- Procedural 3D Braun-inspired calculator with sculpted keycaps, solar strip, and dynamic CanvasTexture LCD
- Animated miniature desk environment (stacked books, characters, pencil, potted plant, coffee mug, gliding paper planes)
- Locked camera axis with a subtle spring bounce animation and character cheer on `=`
- Dark mode toggle with dark-OLED LCD, moody desk lighting, and saved preference
- Synthesized Web Audio mechanical key clicks with mute toggle and one-click result copy
- Full desktop keyboard support (`0-9`, operators, `Enter`/`=`, `Backspace`, `Esc`/`C`)
- Native Android Kotlin WebView wrapper (`android/`) with automated GitHub Releases APK builds

## Project Structure

```
3d-desk-calculator-v2.1.1/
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

- **Direct Download:** Open **Releases** on the right side of this repository and download `3D-Desk-Calculator-v2.1.1.apk`.
- **GitHub Actions:** Pushing to `main` or `master` automatically compiles and publishes the latest APK to **Releases**.
- **Android Studio:** Open `android/`, sync Gradle, and run **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Author

Created by **Karan**.
