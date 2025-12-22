# Repository Guidelines

## Project Structure & Module Organization
- `index.html` is the single-page app shell and mounts the UI layout.
- `css/app.css` holds all styles, themes, and layout rules.
- `js/app.js` contains application state, rendering, and UI behavior.
- `js/mitt.js` provides the lightweight event bus used by the app.
- `js/vendor/` and `css/vendor/` hold vendored dependency files (see `scripts/fetch-deps-and-docs.sh`).
- `docs/{dep}/` contains locally cached dependency homepages and docs for reference.
- `data/text-docs.json` is the sample in-memory document store.
- `scripts/` contains helper utilities (optional; not required to run the app).

## Build, Test, and Development Commands
- `python3 -m http.server` runs a simple local server from the repo root. Open `http://localhost:8000` to use the app.
- Any static server works (e.g., `npx serve`), but there is no build step or bundler.
- There are no automated tests or build scripts in this repository.
- `scripts/fetch-deps-and-docs.sh` downloads vendor JS/CSS plus docs into `js/vendor/`, `css/vendor/`, and `docs/`.

## Coding Style & Naming Conventions
- Indentation: 2 spaces in HTML/CSS/JS.
- Keep markup semantic and minimal; prefer data attributes for hooks (e.g., `data-role`, `data-panel`).
- CSS uses custom properties in `:root` and theme overrides in `[data-theme="light"]` / `[data-theme="dark"]`.
- JS favors small, pure render functions and explicit state updates via `setState`.

## Testing Guidelines
- No test framework is currently configured.
- If you add tests, keep them lightweight and document how to run them in this file.

## Commit & Pull Request Guidelines
- Recent commits use short, sentence-style summaries (e.g., "PLAN5 and PLAN6 executed").
- Use clear, imperative summaries and keep commits focused on one change.
- PRs should include a brief description, screenshots for UI changes, and links to relevant plans or issues.

## Configuration & Data Notes
- The demo data lives in `data/text-docs.json`; keep it small and human-readable.
- State persistence is stored in `localStorage` under `appframe:ui`.
- `PLAN*.md` files capture the implementation roadmap and decisions; agents should read them for core context.
