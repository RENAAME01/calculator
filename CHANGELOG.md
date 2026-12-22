# Changelog

All notable changes to **GOD CALCULATOR** are documented here.

## [3.0.0] - 2026-12-23

### Added
- **3D Birthday & Age Calculator (`Starlight Birthday Lounge`):** Added a dedicated third vertical Y-axis 3D world (`+Z`) with a royal indigo & rose-gold console, 3D birthday cakes with flickering candles, floating party balloons, gift boxes, party hats, a full-size high-legibility 3D display (exact age in years/months/days, born weekday, zodiac sign, next birthday countdown, and total days/weeks/months/hours lived), a single wide 3D `COPY AGE` button, and a clear `Select Date of Birth` picker.
- **Custom 3D Currency Converter Terminal:** Replaced the standard 4×5 calculator grid in Currency Mode with a bespoke emerald-and-gold 3D banking terminal featuring a dual-card 3D Forex LCD (`FROM`, live rate + status divider, `TO`), a slim 3D quick-amount preset bar (`100`, `500`, `1K`, `5K`), and a clean 4×4 converter keypad (`⇄`, `⌫`, `C`, double-wide `0`, `COPY`).
- **Responsive "Download for Android" Button:** Added a theme-matched top-right APK download button (`Download for Android` on desktop, compact `APK` on mobile, hidden inside Android WebView).
- **Custom Web & Android App Icons:** Added matching SVG/PNG favicons (`16px`, `32px`, `180px`, `512px`) and Android adaptive + mipmap launcher icons across all densities (`mdpi`–`xxxhdpi`).

### Changed
- **Rebranded to GOD CALCULATOR:** Updated project name, titles, metadata, Android app label, workflows, and documentation everywhere.
- **Seamless 3D Transitions:** Replaced per-station floor planes with a single continuous `sharedGround` that smoothly interpolates floor color, roughness, metalness, and lighting across all 7 horizontal themes and both vertical Y-axis worlds (zero hard seam/cut).
- **Offline Asset Bundling & Stability:** Bundled Three.js `r128` locally (`src/vendor/three.min.js`) and compiled Tailwind CSS (`dist/output.css`), added `AbortController` timeouts + rate validation in `currency.js`, repeat-equals & `1e13` scientific notation in `calculator.js`, and throttled `pointermove` raycasting in `main.js`.
- Synced all updated web assets into `android/app/src/main/assets/www/` and bumped version to `v3.0.0` (`versionCode 14`).

## [2.5.1] - 2026-12-21

### Changed
- Removed the manual Refresh icon button next to the `Live` badge in Currency Mode for a cleaner top rate pill.
- Updated Currency Mode startup (`main.js`) to automatically fetch fresh live exchange rates on every page load while retaining cached/offline fallback rates when offline.
- Synced updated Web assets into `android/app/src/main/assets/www/` and bumped version to `v2.5.1` (`versionCode 13`).

## [2.5.0] - 2026-12-21

### Added
- **Top Mode Switcher (`Calculator` | `Currency`):** Added a floating segmented mode toggle at the top of the screen (plus `ArrowUp` / `ArrowDown` keyboard shortcuts) to switch cleanly between Standard Calculator mode and Live Currency Converter mode.
- **Vertical Y-Axis 3D World Transition — Global Mint Vault:** Placed a dedicated Currency Converter 3D environment perpendicular to the 7 horizontal calculator themes (along the screen Y-axis / world `-Z`), so switching modes glides the camera smoothly upward/downward with cubic ease-in-out and blended emerald-gold lighting.
- **Global Mint Vault 3D Diorama:** Built a bespoke dark emerald-and-gold banking terminal surrounded on all 4 sides by 3D gold bullion bars, coin stacks, cash bundles, a rotating 3D forex globe, a steel bank vault door with spinning wheel, and floating spinning gold coins.
- **Free Live Exchange Rate Engine (`src/js/currency.js`):** Fetches live rates with zero API key required from `open.er-api.com` (with `api.frankfurter.app` fallback), caches rates in `localStorage` for 6 hours, and includes built-in offline fallback rates for 12 major currencies (`USD`, `INR`, `EUR`, `GBP`, `AED`, `JPY`, `CAD`, `AUD`, `SGD`, `CHF`, `CNY`, `SAR`).
- **Dedicated Currency Mode UI:** Shows a clean currency pair control bar (`From` / `Swap ⇄` / `To` + live rate, status badge, and manual refresh) and swaps the bottom HUD to `Copy Converted` and `Swap Pair` actions while rendering live dual-line conversion readouts directly on the 3D LCD.

### Changed
- Synced updated `index.html` and all 5 JS modules (including `src/js/currency.js`) into `android/app/src/main/assets/www/` and bumped Android version to `v2.5.0` (`versionCode 12`).

## [2.4.0] - 2026-12-21

### Added
- **Full 4-Side Perimeter 3D Dioramas:** Expanded every theme's miniature environment to surround the calculator on all 4 sides (Left, Right, Top, and Bottom) so both desktop and portrait mobile screens are framed with rich themed props — including a ruler, sticky notes & notebook (Classic), Lunar Rover buggy & mission flag (Lunar), stone lantern, Zen stones & 4 swimming Koi fish (Zen Koi Pond), twin synthwave speakers & retro gamepad (Arcade Neon), brick train & scattered blocks (Toy Brick World), hovering steampunk airship & brass compass (Clockwork Brass), and flickering campfire & wrapped gift boxes (Alpine Cabin).

### Changed
- Slightly widened vertical camera framing (`fitCamera`) so top and bottom perimeter props stay clearly visible on both mobile and desktop screens.
- Synced updated assets into `android/app/src/main/assets/www/` and bumped version to `v2.4.0` (`versionCode 11`).

## [2.3.1] - 2026-12-21

### Fixed
- Eliminated keycap Z-fighting and corner overhang glitches on **Zen Koi Pond** (3/7) and **Alpine Cabin** (7/7) pebble/pillow buttons by elevating the label plane cleanly above the beveled top surface, switching pebble faces to circular geometry, and enabling `polygonOffset` for mobile GPU stability.
- Synced fixed `scene.js` to Android WebView assets and bumped version to `v2.3.1` (`versionCode 10`).

## [2.3.0] - 2026-12-21

### Added
- **7 Distinct 3D Calculator Worlds:** Expanded the continuous 3D scene to 7 architecturally unique side-by-side workstations — **Classic Studio**, **Lunar Mission** (solar wings, round keys, lander, astronaut, radar), **Zen Koi Pond** (pebble keys, wooden pier, Torii gate, swimming Koi fish), **Arcade Neon** (neon rails, cabinet, neon palms, holo-crystals), **Toy Brick World** (studded chassis, brick castle, toy car, balloon), **Clockwork Brass** (brass rivets, typewriter keys, spinning interlocking gears, telescope, Edison tube), and **Alpine Cabin** (wood frame, cabin, hopping snowman, snowy pines, snowflakes).

### Changed
- Removed Left/Right side arrow buttons and consolidated theme switching into a single clickable **Theme** button (`Copy` + `Theme`) in the bottom HUD with smooth cubic ease-in-out camera gliding.
- Synced updated 7-world assets to Android (`android/app/src/main/assets/www/`) and bumped version to `v2.3.0` (`versionCode 9`).

## [2.2.0] - 2026-12-21

### Added
- **Multi-Theme 3D Desk World:** Built 4 distinct side-by-side 3D calculator workstations (**Classic Studio**, **Midnight Cyber**, **Matcha Botanical**, and **Retro Sunset**), each with its own custom calculator colorway, LCD palette, desk surface, and unique miniature 3D environment props.
- **Smooth Ease-In-Out Camera Panning:** Added Left (`‹`) and Right (`›`) side arrow buttons, bottom theme dot indicators, and `ArrowLeft`/`ArrowRight` keyboard shortcuts that glide the camera smoothly between adjacent 3D workstations using cubic ease-in-out with blended scene lighting.

### Changed
- Removed the Sound mute toggle button from the bottom HUD for a cleaner layout.
- Synced updated multi-theme Web assets into `android/app/src/main/assets/www/` and bumped Android `versionCode` to `8` (`2.2.0`).

## [2.1.2] - 2026-12-20

### Added
- Dedicated **Live Demo** section in `README.md` linking directly to `https://calculator.karannegi.com/`.
- Side-by-side **Screenshots** showcase section in `README.md` with a `screenshots/` folder prepared for Light Mode and Dark Mode captures.

### Changed
- Updated Project Structure and release version references in `README.md`, `package.json`, and Android metadata (`versionCode 7`, `2.1.2`).

## [2.1.1] - 2026-12-20

### Changed
- Split the combined bottom HUD pill into three separate floating Tailwind buttons for **Copy**, **Dark/Light mode**, and **Sound/Muted**.
- Synced updated UI into Android WebView assets and bumped version to `v2.1.1` (`versionCode 6`).

## [2.1.0] - 2026-12-20

### Added
- Dark mode toggle button in the bottom HUD that switches desk surface, lighting, and LCD display to a dark-OLED style with `localStorage` persistence.
- Dynamic version detection in `.github/workflows/build-apk.yml` using `package.json` so every version bump publishes its own versioned `.apk` release automatically.

### Changed
- Removed the version badge label from the bottom UI HUD for a cleaner look.
- Synced updated Web assets into `android/app/src/main/assets/www/` and bumped Android `versionCode` to `5` (`2.1.0`).

## [2.0.3] - 2026-12-20

### Added
- Concise inline documentation comments across `src/js/sound.js`, `src/js/calculator.js`, `src/js/scene.js`, and `src/js/main.js`.
- Live Demo link placeholder and dedicated Features section in `README.md`.

### Changed
- Synced updated JavaScript modules into `android/app/src/main/assets/www/src/js/`.
- Bumped Web, Android (`versionCode 4`), and GitHub Release workflow metadata to `v2.0.3`.

## [2.0.2] - 2026-12-20

### Added
- Automated **GitHub Releases** publishing in `build-apk.yml` so `3D-Desk-Calculator-v2.0.2.apk` is attached directly to the latest release for one-click download without signing in.
- Top-level **Download Android APK** section in `README.md`.

### Changed
- Bumped Web, Android (`versionCode 3`), and release metadata to `v2.0.2`.

## [2.0.0] - 2026-12-20

### Added
- **Now also available for Android**: Full Android Studio project (`android/`) built with Kotlin, hardware-accelerated WebView (`WebViewAssetLoader`), and custom adaptive launcher icon.
- Top-down sky perspective with downward gravity onto a flat desk surface.
- Miniature 3D desk environment around the calculator (stacked books, characters, pencil, potted plant, coffee mug, and gliding paper planes).
- Tailwind CSS v3 project setup (`package.json`, `tailwind.config.js`, `postcss.config.js`, `src/styles/input.css`) with a minimal bottom HUD for copy and sound mute.
- Locked camera axis with a subtle spring bounce animation on final calculation (`=`).

### Changed
- Refactored into modular JavaScript files (`sound.js`, `calculator.js`, `scene.js`, `main.js`).
- Simplified to a clean Standard 3D desk calculator layout.

## [1.0.0] - 2026-12-19

### Added
- Initial Three.js interactive 3D calculator release with physical keycap press animations, dynamic LCD canvas texture, keyboard support, and Web Audio mechanical click sounds.
