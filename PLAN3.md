# PLAN3: Data Loading

## Goal

Load document data from `data/text-docs.json` and render it into the UI (tabs + editor area) with a minimal, deterministic flow.

## Start

- Static placeholders in `index.html` and no dynamic data wiring.
- `data/text-docs.json` exists but is unused.

## End

- App fetches `data/text-docs.json` on load.
- Tabs and editor content are driven from the loaded data.
- Initial active document renders in the editor area.
- Basic error handling displays a fallback message if data fails to load.

## Discrete Steps

1) Define a simple in-memory data shape in `js/app.js` (map of filename -> content, plus active doc id).
2) Fetch `data/text-docs.json` on `DOMContentLoaded` and populate the data map.
3) Render the tab strip from the data keys (first item active by default).
4) Render editor content based on the active tab.
5) Wire tab clicks to update the active doc and rerender.
6) Add a basic error state if the fetch fails (message in editor area).
7) Verify data-driven rendering with the provided sample docs.
