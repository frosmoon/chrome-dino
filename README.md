# Chrome Dino, Standalone

A small, locally runnable extraction of Chromium's offline Dino game. It uses the original Chromium game code and bundled resources, with a Vite setup so the page can run in a regular browser instead of inside Chrome's `chrome://dino/` page.

This is an unofficial community project, not an official Google or Chromium release. The upstream code and its original copyright notices are retained; this repository does not claim authorship of Chromium's game or assets.

## Requirements

- Node.js 20.19 or newer, or 22.12 or newer
- npm (included with Node.js)
- A modern web browser

You do not need a global Vite install, `npx`, a build step, or a backend server. The first install needs an internet connection to download Vite; after that the dev server runs locally.

## Clone and run

Clone the repository and move into the app directory:

```sh
git clone https://github.com/frosmoon/chrome-dino.git
cd chrome-dino/resources
```

Install the dependencies and start the local development server:

```sh
npm ci
npm run dev
```

Open the URL Vite prints and add `/play.html` (for example, `http://127.0.0.1:5173/play.html`). Stop the server with `Ctrl+C`.

To choose a different port:

```sh
npm run dev -- --port 8080
```

## Controls

- `Space` or `Up Arrow`: start or jump
- `Down Arrow`: duck
- `Enter`: restart after game over
- Touch: tap to play on touch-enabled devices

## Reuse and license

The Chromium-derived portions are distributed under the BSD 3-Clause License in [`LICENSE`](LICENSE). You may use, copy, modify, and redistribute them, including in commercial projects, as long as you follow its notice and disclaimer requirements. Keep the existing copyright and license notices in source files and include the license when redistributing source or binaries. The license does not grant permission to imply endorsement by Google or Chromium contributors.

Chromium source and its bundled resources are preserved from the upstream project; this standalone packaging and Vite setup are the local adaptation. If a file or bundled asset contains its own third-party notice or license, follow that notice for that material. Vite and its dependencies are separate development tools under their own licenses.

## Project files

- `play.html`: runnable game page and its offline resources
- `dino_game/`: game logic and sprite definitions
- `images/` and `sounds/`: bundled game resources
- `vite.config.js`: local module aliases and CSS configuration
- `stub_assert.js` and `stub_load_time_data.js`: browser-side replacements for Chromium-only imports

## Upstream

The game is derived from the [Chromium source repository](https://chromium.googlesource.com/chromium/src/). Chromium's source license and attribution details are available in its [LICENSE file](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).