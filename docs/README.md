# Tentris website

A responsive, static product website and browser-playable demo for Tentris, based on the supplied Chrome extension project and the supplied Pemintos website reference.

## Preview locally

Open `index.html` in a modern browser, or serve this folder with a static web server. There is no build step and no third-party runtime dependency.

## Contents

| Path | Purpose |
|---|---|
| `index.html` | Product overview, playable game, feature descriptions, controls, installation guide, privacy notes, FAQ, and footer. |
| `styles.css` | Responsive editorial layout, reference-inspired monochrome palette, theme tokens, game layout, and reduced-motion behavior. |
| `script.js` | Copy-to-clipboard action, toast, current year, and reveal-on-scroll behavior. |
| `game.js` | The supplied Tentris game engine; uses `localStorage` for the best score when outside the extension. |
| `theme.js` | The supplied System / Light / Dark theme switch; uses `localStorage` for the website preview. |
| `assets/` | The Tentris SVG mark and PNG icon from the supplied extension. |
| `LICENSE.txt`, `SECURITY.md`, `CHANGELOG.md` | Project license, security notes, and release history copied from the supplied extension. |

## Notes

- The browser-playable demo uses the game engine from the supplied extension. In the installed extension, the score and theme use `chrome.storage.local`; in this website preview, the scripts use their `localStorage` fallback.
- The installation instructions point to the repository URL documented in the supplied project README: `https://github.com/darshseraphic/Titris`.
- The extension manifest requires Chrome 116 or newer and declares the `sidePanel` and `storage` permissions.
- The project license is proprietary source-available. Read `LICENSE.txt` for the permitted personal use and restrictions.
