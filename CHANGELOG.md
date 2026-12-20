# Changelog

All notable changes to **3D Desk Calculator** are documented here.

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
