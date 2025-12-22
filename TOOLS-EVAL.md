# Tools Evaluation Notes

## UI + Project/Code Considerations

- Zero-build setup (plain HTML/CSS/JS) favors CDN-friendly libraries with no bundling or transpilation requirements.
- Layout needs (activity bar, collapsible sidebars, tabs, bottom panel, command palette) imply custom CSS and lightweight JS for state and rendering.
- Dark/light theme support should be CSS-first, with a small JS toggle that respects `prefers-color-scheme`.
- Keep DOM updates predictable and minimal since the app targets document editing and list/tree navigation.

## Required Dependencies

### reef.js

- Homepage: https://reefjs.com
- Docs: https://reefjs.com
- CDN (example): https://unpkg.com/reefjs/dist/reef.min.js

- Fits the no-build constraint and supports simple reactive rendering without a framework build step.
- Small footprint and simple component model for tabbed views, panels, and command palette state.
- Works with plain modules and keeps the app root in `index.html` with `js/` for logic.

### navigo.js

- Homepage: https://github.com/krasimir/navigo
- Docs:https://github.com/krasimir/navigo/blob/master/DOCUMENTATION.md
- CDN (example): https://unpkg.com/navigo/lib/navigo.min.js

- Hash-based SPA navigation aligns with zero-build and static hosting via a simple web server.
- Good fit for view-level routing (e.g., `/editor/:id`, `/search`) while keeping DOM updates minimal.

## CSS Framework Decision (Pico vs Bulma)

### Pico.css (recommended)

- Homepage: https://picocss.com
- Docs: https://picocss.com/docs/
- CDN (example): https://unpkg.com/@picocss/pico/css/pico.min.css

- Minimal, class-light, and mostly semantic; better for a custom IDE-like layout without heavy component styling.
- Lighter visual footprint, easier to keep the “workspace-efficient” aesthetic.
- Simpler to theme for dark/light and integrate with custom panels and tab strip.

### Bulma

- Homepage: https://bulma.io
- Docs: https://bulma.io/documentation/
- CDN (example): https://unpkg.com/bulma/css/bulma.min.css

- Heavier component surface and more class-heavy markup; may fight custom layout.
- Better if we want prebuilt components (tabs, panels), but risks “rounded/elevated” UI that the design wants to avoid.

## Optional/Desired Tools

### tinykeys

- Homepage: https://github.com/jamiebuilds/tinykeys
- Docs: https://github.com/jamiebuilds/tinykeys#readme
- CDN (example): https://unpkg.com/tinykeys/dist/tinykeys.umd.js

- Strong fit for command palette shortcuts, editor keybindings, and panel toggles.
- No build step required; can be loaded via CDN and wired to app state.

### State + Events

- See `STATE-EVENTS.md` for event bus and store options (mitt, storeon, Redux, etc.).

### flexsearch

- Homepage: https://github.com/nextapps-de/flexsearch
- Docs: https://github.com/nextapps-de/flexsearch#readme
- CDN (example): https://unpkg.com/flexsearch/dist/flexsearch.bundle.js

- Useful for fast in-memory search across text docs for the Search activity.
- Lightweight and can index the `data/text-docs.json` on load.

### marked.js

- Homepage: https://marked.js.org
- Docs: https://marked.js.org
- CDN (example): https://unpkg.com/marked/marked.min.js

- Useful if documents are stored in markdown and need rendering in a preview pane.
- Works without a build step and can be wired to tab content rendering.

### split.js

- Homepage: https://split.js.org
- Docs: https://split.js.org
- CDN (example): https://unpkg.com/split.js/dist/split.min.js

- Lightweight resizable split panes for sidebars and bottom panel.
- Helps keep the IDE-like layout flexible without heavy UI dependencies.

### lodash

- Homepage: https://lodash.com
- Docs: https://lodash.com/docs/
- CDN (example): https://unpkg.com/lodash/lodash.min.js

- Helpful for utilities (debounce, deep clone), but optional to avoid unnecessary weight.
- Consider only if utility needs grow beyond simple helpers.

### UUID generator

- Homepage: https://github.com/uuidjs/uuid
- Docs: https://github.com/uuidjs/uuid#readme
- CDN (example): https://unpkg.com/uuid/dist/umd/uuid.min.js

- Only needed if we generate new doc IDs beyond filename keys.
- Can be deferred unless “new document” creation requires durable IDs.

## Codex Commentary

Your plan is solid for a zero-build, IDE-style SPA. The main gaps to consider are app state organization and persistence (even if in-memory today). A lightweight state module (plain objects + event bus) will keep panels, tabs, and editor state consistent without adding a heavy framework. For persistence, consider `localStorage` for last-opened tabs and UI layout; it improves usability without adding dependencies.

Additional tools worth considering (still zero-build friendly):

- `marked` or `micromark` if you plan to render markdown notes.
- `split.js` if you want resizable panels with minimal code.
- A small debounce helper if you skip lodash, especially for search indexing.

Approach recommendation: start with static HTML/CSS for layout, wire a tiny state store, then progressively add reef components for tabs, panes, and the command palette. Keep routing minimal—hash routes for views, but use in-app state for file selection and tab focus.
