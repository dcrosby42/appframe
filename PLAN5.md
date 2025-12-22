# PLAN5: State + Events Wiring

## Goal

Introduce a small, explicit state layer and event bus (mitt) to centralize UI state (active tab, panels, palette) and reduce ad-hoc DOM updates.

## Start

- State is implicit in DOM and local variables.
- No event bus or centralized state updates.

## End

- `mitt` is loaded and used as a simple bus.
- State object becomes the source of truth for UI.
- UI updates happen via predictable render functions triggered by state changes.

## Discrete Steps

1) Add `mitt` via CDN or local vendor file in `index.html`.
2) Create a `state` object for `activeId`, `docs`, panel visibility, and palette visibility.
3) Create `emit` helpers to update state and notify renders.
4) Refactor toggles and tab switching to update state, then render.
5) Ensure command palette open/close uses the same state flow.
6) Populate the File Explorer list from `state.docs` and highlight the active doc.
7) Wire File Explorer clicks to set `activeId` and focus the corresponding tab.
