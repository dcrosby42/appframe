# Reef Port Plan

## Goal
Port the current hand-rendered DOM + mitt state updates in `js/app.js` to Reef components and stores, keeping the same UI/behavior and minimizing HTML/CSS churn.

## Source of Truth
- State lives in a Reef `store` (docs, ui, palette state).
- Reef components render the UI from state and re-render on `reef:signal` events.

## Proposed Steps
1. **Add Reef to the page**
   - Include `js/vendor/reef.min.js` in `index.html` before `js/app.js`.
   - Remove the mitt script tag if no longer needed.

2. **Define store + actions**
   - Create a Reef store with the current state shape:
     - `docs`, `activeId`, `error`, `leftOpen`, `bottomOpen`, `paletteOpen`, `theme`, `activeActivity`, `searchQuery`.
     - Palette sub-state: `paletteItems`, `paletteQuery`, `paletteSelectedIndex` (or compute items on render).
   - Implement store actions for:
     - `toggleLeft`, `toggleBottom`, `showPalette`, `hidePalette`, `setActiveDoc`, `setActiveActivity`, `setSearchQuery`, `toggleTheme`.
     - `setPaletteQuery`, `movePaletteSelection`, `executePaletteSelection`.
     - `setDocs` + `setError` for fetch results.

3. **Rework renderers into Reef templates**
   - Convert the existing render functions into template functions that return HTML strings:
     - Tabs (`tabList`), Explorer list (`fileList`), Editor content (`editorContent`), Search results, Palette list, panel/toolbar state.
   - Prefer small template helpers (e.g., `tabItemTemplate(docId)`), but keep the overall render tree simple to avoid over-fragmentation.

4. **Component boundaries**
   - Option A (least markup change): build **three components** sharing the same store:
     - `.app` (sidebar + tabs + editor)
     - `[data-panel="bottom"]`
     - `[data-panel="palette"]`
   - Option B (more invasive): wrap all UI under a single root and render everything from one template.
   - Use Option A unless a single template simplifies keyboard focus or stacking concerns.

5. **Wire events via Reef**
   - Replace document-level click/input listeners with Reef event handlers:
     - Use `@onclick="handler"` / `@oninput="handler"` in templates.
     - Provide an `events` object when creating components so handlers can call store actions.
   - Use `data-*` attributes on buttons to pass doc ids / activity ids to handlers.

6. **Keep keyboard shortcuts**
   - Keep a single `document.addEventListener('keydown', ...)` to handle global shortcuts.
   - Call store actions for panel toggles, palette open/close, activity switching, and palette navigation.

7. **Focus management**
   - When opening the palette, call `reef.focus('[data-role="palette-input"]')` so focus happens after render.

8. **Persist UI state**
   - Replace the `mitt` listener with either:
     - a `document.addEventListener('reef:signal', persistState)` listener, or
     - explicit `persistState()` calls inside actions that mutate persisted fields.
   - Keep the same `localStorage` payload shape.

9. **Async data load**
   - Keep `loadDocs()` that fetches `data/text-docs.json` and calls `store` actions (`setDocs`/`setError`).
   - Run it on `DOMContentLoaded` after `restoreState()`.

10. **Remove unused code**
   - Delete `js/mitt.js` usage and any render functions replaced by Reef templates.
   - Ensure all old DOM query references are removed or used only for component roots.

## Minimal File Touch List
- `index.html` (add Reef script, remove mitt).
- `js/app.js` (rewrite to Reef store/components/templates).
- `js/mitt.js` (optional: remove if unused).

## Notes / Risks
- Reef template handlers use `@on*` attributes; ensure they map to handler names in the `events` object.
- Avoid direct state mutation outside store actions to ensure `reef:signal` fires.
- If palette/search result lists get large, consider memoizing `buildPaletteItems()` per query.
