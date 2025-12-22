# PLAN6: Polish + Persistence

## Goal

Add quality-of-life improvements: theme toggle, layout persistence, and keybindings.

## Start

- Layout is functional but static.
- No persistence or theming controls.

## End

- Theme can be toggled and stored in `localStorage`.
- Panel visibility and last active doc persist across reloads.
- Keyboard shortcuts available for key actions (palette, panels).

## Discrete Steps

1) Add a theme toggle button and store preference in `localStorage`.
2) Persist panel open/closed states and active document.
3) Restore persisted state on load before render.
4) Add keybindings (palette, toggle panels, next/prev tab).
5) Validate that preferences survive reloads.
