# Changelog

## [3.9.0] - 2026-12-30
- feat: add `Finance` sub-category under `Tools` with 7 dedicated 3D worlds (`+374Z` to `+506Z`): Loan / EMI Vault, GST Tax Studio (Indian `5/12/18/28%` slabs + Exclusive/Inclusive), Discount Price Lab, SIP & Compound Wealth Lab, Simple Interest & Quarterly FD Desk, Bill / Tip Splitter Cafe, and Profit Margin & Markup Lab
- feat: add `src/js/finance.js`, custom 3D finance props (coin stacks, gold bars, growth charts, cards), adaptive floating `#finance-bar`, PNG share cards for all 7 finance tools, and Node unit tests (`tests/finance.test.mjs`)
- chore: expand `sharedGround` for `+506Z`, check off all 7 Finance & Shopping Hub items in `UPCOMING.md`, bump `?v=3.9.0` and `sw.js` cache, and sync Android WebView assets (`versionCode 27`)

## [3.8.1] - 2026-12-30
- fix: update `.github/workflows/build-apk.yml` to commit the freshly built `GOD-CALCULATOR-v<version>.apk` to the repo root (removing older APKs, guarded by `paths-ignore` + `[skip ci]`) so the website download button serves the real APK binary instead of falling back to `index.html` (`.apk.html`)
- fix: bypass `.apk` requests in `sw.js` so the Service Worker never intercepts APK downloads
- chore: bump `?v=3.8.1` cache-busting query strings, `sw.js` cache, and sync Android WebView assets (`versionCode 26`)

## [3.8.0] - 2026-12-29
- feat: add `Health & Fitness` sub-category under `Tools` with 3 dedicated 3D worlds: BMI (`+308Z`, Body Metrics Lab with gauge bar & ideal weight range), BMR & Daily Calories (`+330Z`, Metabolism Studio with Mifflin-St Jeor TDEE/Cut/Bulk), and Water & Body Fat (`+352Z`, Hydration & Fat Lab with US Navy / BMI fallback)
- feat: add `src/js/health.js`, custom 3D wellness props (dumbbells, kettlebells, water bottles), floating `#health-bar`, PNG share cards for all 3 health tools, and Node unit tests (`tests/health.test.mjs`)
- chore: expand `sharedGround` for `+352Z`, update `UPCOMING.md` and `package.json` description, bump `?v=3.8.0` and `sw.js` cache, and sync Android WebView assets (`versionCode 25`)

## [3.7.0] - 2026-12-26
- feat: add final 4 dedicated 3D unit worlds under `Tools → Units` (12 total): Pressure (`+220Z`, Gauge Chamber Lab), Power & Energy (`+242Z`, Dynamo Core Lab with 1 hr cross-bridge), Fuel Efficiency (`+264Z`, Fuel Telemetry Bay with inverse `L/100km` math), and Angle (`+286Z`, Geometry Studio)
- chore: expand `sharedGround` for extended `+Z` worlds, mark all Unit converters complete in `UPCOMING.md`, bump `?v=3.7.0` cache-busting links and `sw.js` cache, and sync Android WebView assets (`versionCode 24`)

## [3.6.1] - 2026-12-25
- ui: remove sound mute, switch profile, and vibration toggle buttons from the bottom dock while keeping `Copy`, `Card` (`Share Card`), and `Theme`
- chore: bump `?v=3.6.1` cache-busting links and `sw.js` cache, and sync Android WebView assets (`versionCode 23`)

## [3.6.0] - 2026-12-25
- feat: add Sound Mute toggle, 3 mechanical key switch profiles (`Thock`, `Clicky`, `Soft`), and persistent audio/haptic preferences (`src/js/sound.js`)
- feat: add Android haptic vibration feedback on key presses with `VIBRATE` permission (`AndroidManifest.xml`) and bottom dock toggle
- feat: add PWA support with `manifest.json`, offline Service Worker (`sw.js`), and `theme-color` meta tag
- feat: add mobile swipe gestures on canvas (left/right to switch calculator themes, up/down to move across vertical 3D worlds) without accidental key presses
- feat: add shareable `1080x1080` PNG result cards (`src/js/share-card.js`) for Calculator, Currency, Birthday Age, and all 8 Unit converters (Web Share API + PNG download fallback)
- chore: bump `?v=3.6.0` cache-busting links, mark all App & 3D Polish items shipped in `UPCOMING.md`, and sync Android WebView assets (`versionCode 22`)

## [3.5.0] - 2026-12-25
- feat: add 3 new dedicated 3D unit worlds under `Tools → Units`: Time (`+154Z`, Chronometer Studio), Speed (`+176Z`, Aero Velocity Lab), and Data (`+198Z`, Cyber Server Vault), each with its own custom console theme and 3D props
- chore: expand `sharedGround` for extended `+Z` worlds, mark Time/Speed/Data shipped in `UPCOMING.md`, bump `?v=3.5.0` cache-busting links, and sync Android WebView assets (`versionCode 21`)

## [3.4.1] - 2026-12-24
- feat: group Length, Weight, Temperature, Area, and Volume under a dedicated `Units` sub-category inside the `Tools` drawer (with `← Tools` back navigation and auto-open into `Units` when a unit world is active)
- chore: bump `?v=3.4.1` cache-busting query strings and sync Android WebView assets (`versionCode 20`)

## [3.4.0] - 2026-12-24
- feat: split Length, Weight, Temperature, Area, and Volume into 5 separate 3D worlds (`+44Z` to `+132Z`), each with its own custom console theme, taller dual-card LCD, and 3D props (tapes/rulers, brass balance scale, thermometer/ice/sun + live thermal bar, survey plot grid, glass beakers)
- feat: remove cramped category buttons from the 3D console body and list each converter as its own tool inside the `Tools` switcher drawer (8-tile grid)
- chore: expand `sharedGround` for extended Z-axis worlds, bump `?v=3.4.0` cache-busting links, and sync Android WebView assets (`versionCode 19`)

## [3.3.0] - 2026-12-24
- feat: expand 3D Unit Converter with Temperature (`°C`, `°F`, `K`), Area (including Indian `gaj` & `bigha`), and Volume (`ml` to `gal`)
- feat: upgrade 3D Workshop console with 5-key category bar (`LEN | WT | TEMP | AREA | VOL`), `±` sign toggle key, and temperature formula strip
- chore: bump versioned asset query strings (`?v=3.3.0`), mark Temperature/Area/Volume shipped in `UPCOMING.md`, and sync Android WebView assets (`versionCode 18`)

## [3.2.1] - 2026-12-24
- fix: add version query strings (`?v=3.2.1`) to CSS and JS script tags in `index.html` so mobile/in-app browsers do not load stale cached `main.js` against updated HTML (`versionCode 17`)

## [3.2.0] - 2026-12-24
- feat: replace crowded top mode tabs with compact `Calculator` + `Tools` switcher drawer (2-column grid popover)
- fix: populate unit `<select>` dropdowns using `u.code` instead of undefined `u.id`/`u.symbol` and add dropdown chevrons (`versionCode 16`)

## [3.1.0] - 2026-12-24
- feat: add 3D Length & Weight Unit Converter on lower Y-axis (`+44Z`) with Workshop Measure Lab props, 3D `LENGTH`/`WEIGHT` toggle bar, dual-card LCD, and 4x4 keypad
- docs: add `UPCOMING.md` roadmap checklist with Length & Weight marked shipped
- chore: rebuild Tailwind CSS and sync Android WebView assets (`versionCode 15`)

## [3.0.0] - 2026-12-23
- feat: add 3D Birthday & Age calculator on lower Y-axis (`+Z`) with full-size display, `COPY AGE` button, and DOB picker
- feat: replace Currency Mode keypad with custom 3D terminal (dual-card LCD, preset bar, 4x4 keypad)
- feat: add responsive Download for Android APK button (hidden inside Android WebView)
- feat: add custom web favicons and Android adaptive/mipmap launcher icons
- refactor: rebrand project to GOD CALCULATOR across web, Android, and workflows
- fix: replace per-station floor planes with one continuous `sharedGround` to remove transition seams
- chore: bundle Three.js r128 and Tailwind CSS offline, add fetch timeout/validation in `currency.js`, throttle hover raycasting, sync Android assets (`versionCode 14`)

## [2.5.1] - 2026-12-21
- fix: fetch fresh exchange rates on load and drop manual refresh button (`versionCode 13`)

## [2.5.0] - 2026-12-21
- feat: add Currency Converter mode on vertical Y-axis (`-Z`) with Global Mint Vault 3D props and live FX API fallback (`versionCode 12`)

## [2.4.0] - 2026-12-21
- feat: add 4-side perimeter props to all 7 calculator scenes and widen mobile camera framing (`versionCode 11`)

## [2.3.1] - 2026-12-21
- fix: eliminate Z-fighting on pebble/pillow keycap labels using `polygonOffset` (`versionCode 10`)

## [2.3.0] - 2026-12-21
- feat: expand to 7 side-by-side 3D themes and replace arrow buttons with bottom Theme switcher (`versionCode 9`)

## [2.2.0] - 2026-12-21
- feat: add 4 side-by-side 3D desk themes with eased camera panning (`versionCode 8`)

## [2.1.2] - 2026-12-20
- docs: add live demo URL and screenshots section (`versionCode 7`)

## [2.1.1] - 2026-12-20
- style: split bottom HUD into separate Copy, Theme, and Sound buttons (`versionCode 6`)

## [2.1.0] - 2026-12-20
- feat: add dark mode toggle with `localStorage` persistence and dynamic APK version tag in CI (`versionCode 5`)

## [2.0.3] - 2026-12-20
- docs: add README sections and sync JS modules to Android assets (`versionCode 4`)

## [2.0.2] - 2026-12-20
- ci: publish versioned APK to GitHub Releases automatically (`versionCode 3`)

## [2.0.0] - 2026-12-20
- feat: add Android Kotlin WebView app (`android/`), top-down desk diorama, Tailwind setup, and modular JS split

## [1.0.0] - 2026-12-19
- feat: initial Three.js 3D calculator with animated keycaps, canvas LCD, keyboard input, and Web Audio clicks
