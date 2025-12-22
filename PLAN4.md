# PLAN4: Search + Command Palette

## Goal

Add a basic in-app search and a functional command palette that can open documents and trigger common actions.

## Start

- Tabs and editor are data-driven.
- Command palette UI exists but is static.
- No search index or commands.

## End

- Command palette opens with a list of commands and filtered results.
- Basic search queries the in-memory docs and shows matches.
- Selecting a result opens the matching document.

## Discrete Steps

1) Define a command list in `js/app.js` (open doc, toggle panels, switch theme stub).
2) Wire command palette input to filter command list and doc titles.
3) Implement a simple text search over doc contents (string contains).
4) Render palette results dynamically from commands + search hits.
5) Allow keyboard selection (up/down + enter) and mouse clicks to execute.
6) Ensure palette closes after executing a command or opening a doc.
