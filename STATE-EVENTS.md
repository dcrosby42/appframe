# State + Events Tooling Notes

## Goals and Constraints

- Plain HTML/CSS/JS with no build step.
- Favor small, composable pieces: a simple store, an event bus, or both.
- Must work from CDN or local vendor files.

## Event Bus Only

### mitt

- Homepage: https://github.com/developit/mitt
- Docs: https://github.com/developit/mitt#readme
- CDN (example): https://unpkg.com/mitt/dist/mitt.umd.js

- Tiny, simple pub/sub; pairs well with a plain object state.

### nanoevents

- Homepage: https://github.com/ai/nanoevents
- Docs: https://github.com/ai/nanoevents#readme
- CDN (example): https://unpkg.com/nanoevents/index.js

- Minimal emitter with a small API; use for simple app-wide signals.

### tiny-emitter

- Homepage: https://github.com/scottcorgan/tiny-emitter
- Docs: https://github.com/scottcorgan/tiny-emitter#readme
- CDN (example): https://unpkg.com/tiny-emitter/dist/tinyemitter.js

- Lightweight and familiar `on/emit/off` API.

### eventemitter3

- Homepage: https://github.com/primus/eventemitter3
- Docs: https://github.com/primus/eventemitter3#readme
- CDN (example): https://unpkg.com/eventemitter3/umd/eventemitter3.min.js

- Slightly larger but robust and fast.

## Store + Events (Framework-Agnostic)

### storeon

- Homepage: https://github.com/storeon/storeon
- Docs: https://github.com/storeon/storeon#readme
- CDN (example): https://unpkg.com/storeon/index.js

- Small store with event-based updates; good balance of structure and flexibility.

### Redux (no React)

- Homepage: https://redux.js.org
- Docs: https://redux.js.org/introduction/getting-started
- CDN (example): https://unpkg.com/redux/dist/redux.min.js

- Works fine without React; use `Redux.createStore` and subscribe to render updates.
- Adds more structure but still compatible with plain DOM rendering.

### Redux Toolkit (no React)

- Homepage: https://redux-toolkit.js.org
- Docs: https://redux-toolkit.js.org/introduction/getting-started
- CDN (example): https://unpkg.com/@reduxjs/toolkit/dist/redux-toolkit.umd.min.js

- Includes `configureStore` and helpers; reduces boilerplate.
- Still framework-agnostic; you handle subscriptions and DOM updates yourself.

## Suggested Starting Point

- If you want maximum simplicity: `mitt` + a plain object state + a single render function.
- If you want a bit more structure: `storeon` or Redux Toolkit without any framework bindings.
