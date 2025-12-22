2025-12-22

# Phase 1: Sketch the plan and make some preliminary choices

* Codex CLI - /init -> AGENTS.md (useless at this point, the proj was empty)
* I wrote PLAN1.md and told Codex to read it, then write TOOLS-EVAL.md and STATE-EVENTS.md
   * Basically a structured doc flying over what I want this project to be and do, constraints, soliciting some advice.
* (markdown-editor-alternatives.md is a copy of my own notes on Markdown tools, copied this in after the fact (Codex didn't read it yet.))

# Codex's summary of phase 1:

`codex resume 019b468b-4e93-7c81-9cf6-7e352cd9cbaf`

## Requests & Actions

- Created AGENTS.md as a concise contributor guide for an empty repo.
- Read PLAN1.md and confirmed readiness to start from it.
- Drafted TOOLS-EVAL.md evaluating UI/code constraints and tools.
- Added homepage/docs/CDN links for all dependencies in TOOLS-EVAL.md.
- Added a “Codex Commentary” section with recommendations and approach guidance.
- Added marked.js and split.js subsections with links and notes.
- Discussed lightweight state/event options; recommended starting with mitt.
- Created STATE-EVENTS.md listing event bus and store options (including Redux/RTK without React).
- Added a cross‑reference to STATE-EVENTS.md in TOOLS-EVAL.md.
- Updated PLAN1.md to require mitt and choose Pico.css over Bulma.

## Key Decisions

- CSS framework: Pico.css
- State/event: Start with mitt, defer fuller store decision
- Optional tools acknowledged: tinykeys, flexsearch, marked.js, split.js, lodash, uuid

## Files Touched

- AGENTS.md (new)
- TOOLS-EVAL.md (new, then updated)
- STATE-EVENTS.md (new)
- PLAN1.md (updated: added mitt, chose Pico.css)  

## Play-by-play 

```
Q: Generate a file named AGENTS.md that serves as a contributor guide for this repository.
  A: Created AGENTS.md as a concise guide tailored to an empty repo and offered to refine once tooling exists.

  Q: call it good. the repo's blank for goodness sakjes
  A: Acknowledged and left it as-is.

  Q: can you tell that you're in a vs code terminal
  A: No, I can only see the working directory and environment details you shared.

  Q: Please read PLAN1.md ... this is where I want our collaboration to begin
  A: Read PLAN1.md and confirmed readiness to start.

  Q: Write TOOLS-EVAL.md by considering UI and Project / code aspects, then have a look at the tools / dependencies sections
  A: Created TOOLS-EVAL.md with evaluation and recommendations.

  Q: Update that .md file with links to homepage, doco and if possible, CDN url for each dep
  A: Added homepage/docs/CDN links for each tool.

  Q: aside: can you tell me what to do to make it so shift-enter adds a newline in this prompt? And if there's special consideration for being inside the vscode terminal
  A: Gave terminal-friendly multiline tips; noted VS Code terminal has no special behavior beyond the CLI.

  Q: Given my overall plan and preferences and ideas for tools, am I missing anything? Any recommendations on approach or specific tools? Add a Codex Commentary section to
  the bottom of TOOLS-EVAL.md
  A: Added a commentary section with gaps, suggestions, and approach guidance.

  Q: Per your comments, update the .md file with two new tool subsections: marked.js and split.js
  A: Added marked.js and split.js sections with links and notes.

  Q: Wrt lightweight state module plain objects + event bus, aside from writing our own … any lightweight tools?
  A: Recommended event bus and tiny store options; offered to add links if desired.

  Q: Add to that list redux and rtk … and add a new markdown doc … STATE-EVENTS.md
  A: Created STATE-EVENTS.md including Redux/RTK (no React) with links and CDNs.

  Q: Yes plz
  A: Added a cross-reference to STATE-EVENTS.md in TOOLS-EVAL.md.

  Q: Given our context so far, recommendation on which state/event tool?
  A: Recommended starting with mitt + plain object state; defer fuller store choice.

  Q: Please update the required tools list in PLAN1.md, and also edit the YOU DECIDE line for pico vs. bulma
  A: Updated PLAN1.md to require mitt and chose Pico.css.

  Q: Nice, I like.
  A: Acknowledged.

  Q: Can I get a markdown friendly transcript of our session so far?
  A: Provided a condensed markdown summary and asked if you wanted verbatim.

  Q: Let's look at plain q/a
  A: (this response)
  ```
