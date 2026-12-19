# 3D Desk Calculator (v2.0)

Interactive 3D standard calculator built with Three.js and Tailwind CSS. The calculator rests flat on a desk surface viewed from a top-down sky perspective, surrounded by an animated miniature study scene.

## What's New in v2.0

- Top-down sky perspective with downward gravity onto a flat desk surface
- Miniature 3D desk environment with stacked books, characters, pencil, plant, mug, and gliding paper planes
- Locked camera axis with a spring bounce animation on final calculation (`=`)
- Modular project layout styled with Tailwind CSS and a minimal bottom HUD for copying results and toggling key audio

## Project Structure

```
3d-desk-calculator-v2/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── LICENSE
├── README.md
└── src/
    ├── styles/
    │   └── input.css
    └── js/
        ├── sound.js
        ├── calculator.js
        ├── scene.js
        └── main.js
```

## Quick Start

Open `index.html` directly in a browser, or run locally:

```bash
npm install
npm run dev
```

To compile Tailwind CSS for production:

```bash
npm run build:css
```

## Controls

- Click or tap any 3D keycap directly on the canvas.
- Keyboard input: `0-9`, `.`, `+`, `-`, `*`, `/`, `Enter` or `=`, `Backspace`, and `Esc` / `C` to clear.

## Tech Stack

- Three.js (r128)
- Tailwind CSS (v3.4)
- Web Audio API

## Author

Created by **Karan**.
