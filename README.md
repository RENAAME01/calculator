# GOD CALCULATOR (v3.9.0)

3D desk calculator with dedicated 3D worlds for Currency, Birthday/Age, 12 unit converters, Health & Fitness (3 labs), and Finance & Shopping Hub (7 tools), built with Three.js and Tailwind CSS. Installable PWA in the browser and Android WebView APK.

- **Live:** [calculator.karannegi.com](https://calculator.karannegi.com/)
- **Android APK:** Download `GOD-CALCULATOR-v3.9.0.apk` from **Releases** (or via the top-right button on the web page).

## Controls

- Click/tap 3D keys or type with your keyboard (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Esc`).
- Switch modes using the top **Calculator** / **Tools** switcher drawer, `ArrowUp` / `ArrowDown`, or swipe up/down on mobile.
- In Calculator mode, click the bottom **Theme** button, press `ArrowLeft` / `ArrowRight`, or swipe left/right to switch between the 7 3D scenes.
- Bottom dock keeps **Copy**, **Share Card** (PNG export/share), and **Theme** switcher (in Calculator mode).

## What's Inside

- **Calculator (7 3D scenes along the X-axis):** Classic Studio, Lunar Mission, Zen Koi Pond, Arcade Neon, Toy Brick World, Clockwork Brass, and Alpine Cabin.
- **Currency Converter (`-22Z`):** Global Mint Vault 3D banking terminal with dual-card LCD, `100 / 500 / 1K / 5K` preset keys, live FX API with 6h cache, and offline fallback for 12 currencies.
- **Birthday Calculator (`+22Z`):** Starlight Birthday Lounge with full-size 3D display, native DOB picker, and 3D `COPY AGE` button.
- **12 Dedicated 3D Unit Worlds (`Tools ▾ → Units`, `+44Z` to `+286Z`):**
  - **Length (`+44Z`, Drafting Studio):** Blueprint console (`mm` to `nmi`), measuring tapes & rulers.
  - **Weight (`+66Z`, Brass Scale Lab):** Brass console (`mg` to `st`), animated balance scale & weights.
  - **Temperature (`+88Z`, Thermal Climate Lab):** Dual-rail ice/heat console (`°C`, `°F`, `K`), live thermal LCD gauge bar, `±` sign key, thermometer/ice/sun props.
  - **Area (`+110Z`, Land Survey Desk):** Emerald console (`mm²` to `ha`, plus Indian `gaj` & `bigha`), survey plot grids.
  - **Volume (`+132Z`, Liquid Chemistry Lab):** Cobalt-teal console (`ml` to `gal`), translucent glass beakers.
  - **Time (`+154Z`, Chronometer Studio):** Indigo-gold console (`ms` to `yr`), 3D hourglasses, stopwatch dials & floating time rings.
  - **Speed (`+176Z`, Aero Velocity Lab):** Carbon-crimson console (`m/s`, `km/h`, `mph`, `kn`, `Ma`), 3D speedometers & aero cones.
  - **Data (`+198Z`, Cyber Server Vault):** Obsidian-lime console (`b`, `B`, `KB` to `PB`), 3D server racks, microchips & glowing data cubes.
  - **Pressure (`+220Z`, Gauge Chamber Lab):** Steel-cyan console (`Pa`, `kPa`, `bar`, `psi`, `atm`), 3D pressure tanks & gauge dials.
  - **Power & Energy (`+242Z`, Dynamo Core Lab):** Obsidian-amber console (`W`, `kW`, `HP`, `J`, `kJ`, `kcal`, `kWh`), 3D dynamo coils & glowing cores.
  - **Fuel Efficiency (`+264Z`, Fuel Telemetry Bay):** Slate-emerald console (`km/L`, `L/100km`, `mpg`), 3D fuel canisters & gauges.
  - **Angle (`+286Z`, Geometry Studio):** Navy-magenta console (`deg`, `rad`, `grad`), 3D protractor arcs & rotating geometric prisms.
- **Offline-ready:** Bundles Three.js r128 and compiled Tailwind CSS locally.

## Project Structure

```
calculator/
├── index.html
├── package.json
├── CHANGELOG.md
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

- **Download:** Grab `GOD-CALCULATOR-v3.4.0.apk` from **Releases**.
- **CI:** Pushing to `main` triggers `.github/workflows/build-apk.yml` to build and publish the APK.
- **Local build:** Open `android/` in Android Studio and run **Build > Build APK(s)**.

## Author

Karan
