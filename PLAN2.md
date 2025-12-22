# PLAN2: Phase Roadmap

## High-Level Chunks

1) Skeleton UI + layout shell (activity bar, sidebars, tabs, bottom panel, command palette stub). See `PLAN2.md`.
2) State + events wiring (mitt bus + plain state, panel toggles, active tab). See `PLAN3.md`.
3) Data loading (load `data/text-docs.json`, populate tabs, basic editor view). See `PLAN4.md`.
4) Search + command palette (index docs, open files, quick actions). See `PLAN5.md`.
5) Polish + persistence (theme toggle, layout persistence, keybindings). See `PLAN6.md`.

## Next Chunk: Skeleton UI + Layout Shell

### Start

No UI beyond a blank `index.html`. No CSS layout or JS state.

### End

A visible, styled IDE-like layout loads in the browser with static placeholders:

- Left activity bar with “E” and “S”.
- Collapsible left sidebar with accordion placeholders.
- Tab strip with a few static tabs.
- Main editor area with placeholder content.
- Collapsible bottom panel stub.
- Command palette hidden by default (no behavior yet).

## Discrete Steps (for review and execution)

1) Define base file structure (`index.html`, `css/app.css`, `js/app.js`, `data/text-docs.json`).
2) Add layout markup in `index.html` with semantic regions and placeholder content.
3) Create CSS variables, light/dark themes, and primary layout grid in `css/app.css`.
4) Style activity bar, left sidebar, tab strip, editor area, and bottom panel.
5) Add minimal JS to toggle left and bottom panels (no state store yet).
6) Add a command palette container (hidden), with basic show/hide wiring.
7) Smoke-test layout in browser to confirm structure and spacing.
