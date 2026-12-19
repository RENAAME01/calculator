# Changelog

All notable changes to **3D Desk Calculator** are documented here.

## [2.0.0] - 2026-12-20

### Added
- **Now also available for Android**: Full Android Studio project (`android/`) built with Kotlin, hardware-accelerated WebView (`WebViewAssetLoader`), custom adaptive launcher icon, and automatic GitHub Actions APK build workflow.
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
