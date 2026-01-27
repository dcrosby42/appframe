import { bindSurface, genSurfaceId } from "./surface-binding.js";
import { boundMethod, stifleEvent as handled } from "./utils.js";
import { escapeHtml, escapeAttr } from "./template_utils.js";

export default class ActivityBase {
  id = "_base_activity";
  label = "BaseActivity";
  placeholderLetter = "A";
  keyboardMeta = null;
  surfaceId = null;

  constructor(store) {
    this.store = store;
    this.surfaceId = this.surfaceId || genSurfaceId();
    this.setupBindings();
  }

  spec() {
    return {
      id: this.id,
      surfaceId: this.surfaceId,
      label: this.label,
      placeholderLetter: this.placeholderLetter,
      keyboardMeta: this.keyboardMeta,
    };
  }

  setupBindings({ surfaceId, template, store, signals, handlers } = {}) {
    store = store || this.store;
    bindSurface({
      surfaceId: surfaceId || this.surfaceId,
      template: template || boundMethod(this, "template"),
      signals: signals || (store && [store.value.signalName]) || null,
      handlers: handlers || this.scanForHandlers(),
    });
  }

  scanForHandlers() {
    const handlers = {};

    // Scan prototype methods for on_{TYPE}
    const proto = Object.getPrototypeOf(this);
    Object.getOwnPropertyNames(proto).forEach((name) => {
      if (typeof this[name] !== "function") return;
      if (!name.startsWith("on_")) return;

      const type = name.slice(3); // after "on_"
      if (!type) return;

      handlers[type] = boundMethod(this, name);
      // console.log("scanForHandlers: adding handler for " + name);
    });

    return handlers;
  }
}
