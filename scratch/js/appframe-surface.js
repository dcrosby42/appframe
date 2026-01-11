// Custom HTML element intended for coordinating dynamic rendering via scomponent.
// Emits events notify DOM arrival/departure:
// - appframe:element-connected
// - appframe:element-disconnected
// 
export class AppFrameSurface extends HTMLElement {
  constructor() {
    super();
    this.surfaceId = null;
  }

  connectedCallback() {
    this.surfaceId = this.surfaceId || this.dataset.id || crypto.randomUUID();
    this._emit("appframe:element-connected", { surfaceId: this.surfaceId });
  }

  disconnectedCallback() {
    this._emit("appframe:element-disconnected", { surfaceId: this.surfaceId });
  }

  _emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, {
      bubbles: true,
      cancelable: true,
      detail,
    }));
  }
}

// Register appframe-surface WebComponent 
export function defineAppFrameSurface(tagName = "appframe-surface") {
  customElements.define(tagName, AppFrameSurface);
}
