# Appframe - low-profile, low-dep editor UI template using reef.js and pico.css

# Vibe'n

* Phase 1: Codex vibe-coding to build a simple app UI framework/template that gives you a sidenav, bottom panel and tabbed workbench area... and a command palette!
* Phase 2: Refactor the vibe'd code into a reusable pluggable app framework
* Phase 3: Replace the note-taking/editor UI in https://github.com/dcrosby42/notingham

## Vue Variant

- A Vue 3 browser-only variant lives at `appv.html` and uses `js/appv.js`.
- Vue is vendored locally as `js/vendor/vue.global.prod.js`.
- The default `index.html` can be toggled to Vue with `?ui=vue`.

See PLAN*.md and other .md files in the project root for a walk-through of how I guided Codex to plan out the development phases of getting the working prototype into shape.

An unexpected/interesting side trip: To help Codex become an expert on Reef.js and Pico (and other deps), I needed to not only get the source code for these dependencies, I wanted to load their docs into Codex's input context as neatly as I could manage.  So I had Codex build up a script for downloading and vendoring the dep JS libs, AS WELL AS scraping docs from the web and github (i did a little recon first to pick some target urls)... then convert them using `pandoc` from html into markdown for neater inclusing in the Context.
