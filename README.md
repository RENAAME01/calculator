# GOD CALCULATOR (v3.3.0)

3D desk calculator with a live currency converter, birthday/age calculator, and 5-category unit converter, built with Three.js and Tailwind CSS. Runs in the browser and as an Android WebView APK.

- **Live:** [calculator.karannegi.com](https://calculator.karannegi.com/)
- **Android APK:** Download `GOD-CALCULATOR-v3.3.0.apk` from **Releases** (or via the top-right button on the web page).
- **Roadmap:** See [`UPCOMING.md`](UPCOMING.md) for planned converter modules.

## Controls

- Click/tap 3D keys or type with your keyboard (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Esc`; `L`/`W`/`T`/`A`/`V` and `-` in Units mode).
- Switch modes using the top **Calculator** / **Tools** switcher drawer or `ArrowUp` / `ArrowDown`.
- In Calculator mode, click the bottom **Theme** button or press `ArrowLeft` / `ArrowRight` to switch between the 7 3D scenes.

## What's Inside

- **Calculator (7 3D scenes along the X-axis):** Classic Studio, Lunar Mission, Zen Koi Pond, Arcade Neon, Toy Brick World, Clockwork Brass, and Alpine Cabin.
- **Currency Converter (upper Y-axis / `-Z`):** 3D banking terminal with a dual-card LCD, `100 / 500 / 1K / 5K` preset keys, and a 4x4 numeric keypad. Fetches live rates from `open.er-api.com` (with `frankfurter.app` fallback), caches in `localStorage` for 6 hours, and falls back to built-in offline rates for 12 currencies.
- **Birthday Calculator (lower Y-axis / `+22Z`):** Full-size 3D display showing exact age (`Y / M / D`), weekday born, zodiac sign, next birthday countdown, and total days/weeks/months/hours lived, with a native DOB picker and a 3D `COPY AGE` button.
- **Universal Unit Converter (lower Y-axis / `+44Z`):** Blueprint 3D console with a 5-key category bar (`LEN | WT | TEMP | AREA | VOL`), dual-card LCD, `±` sign toggle for negative temperatures, unit pickers, and a 4x4 keypad supporting Length, Weight, Temperature (`°C`, `°F`, `K`), Area (including `gaj` & `bigha`), and Volume.
- **Offline-ready:** Bundles Three.js r128 and compiled Tailwind CSS locally.

## Project Structure

```
calculator/
├── index.html
├── package.json
├── CHANGELOG.md
├── UPCOMING.md
├── README.md
├── assets/                 # Favicons and app icons
├── dist/output.css         # Compiled Tailwind CSS
├── src/
│   ├── vendor/three.min.js
│   ├── styles/input.css
│   └── js/
│       ├── sound.js
│       ├── calculator.js
│       ├── currency.js
│       ├── birthday.js
│       ├── units.js
│       ├── scene.js
│       └── main.js
└── android/                # Kotlin WebView wrapper + Gradle build
```

## Local Setup

Open `index.html` directly, or serve locally:

```bash
npm install
npm run dev
```

Rebuild Tailwind CSS after editing classes:

```bash
npm run build:css
```

## Android APK

- **Download:** Grab `GOD-CALCULATOR-v3.3.0.apk` from **Releases**.
- **CI:** Pushing to `main` triggers `.github/workflows/build-apk.yml` to build and publish the APK.
- **Local build:** Open `android/` in Android Studio and run **Build > Build APK(s)**.

## Author

Karan
