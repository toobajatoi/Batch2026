# Grad Game — UI Kit

A pixel-art graduation clicker game for Batch of 2026.

## Components
- `Button.jsx` — Pixel-art button (image-based, 3 sizes)
- `Character.jsx` — Pixel character sprite with state
- `GameScreen.jsx` — Full game screen with background, character, button
- `index.html` — Interactive full game prototype

## Game Flow
1. **Intro** — campus exterior bg, "Press to graduate" button
2. **Pressing** — grade advances D+ → C → B → B+ → A- each press
3. **Mid-game** — background shifts to library interior
4. **Late-game** — graduation photo bg, characters in robes
5. **End** — celebrating characters, cap-toss, restart

## Canvas
Fixed 1440×1024px, scaled to viewport via CSS transform.
