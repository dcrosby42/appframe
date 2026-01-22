
// Custom HTML element intended for coordinating dynamic rendering via scomponent.
// Emits events notify DOM arrival/departure:
// - appframe:element-connected
// - appframe:element-disconnected
// 
export class AppFrameSurface extends HTMLElement {
  constructor() {
    super();
    this.surfaceId = this.id;
    // console.log("appframe-surface constructed", this.surfaceId);
  }

  connectedCallback() {
    // console.log("appframe-surface connected", this.surfaceId);
    dispatch("appframe:element-connected", { surfaceId: this.surfaceId });
  }

  disconnectedCallback() {
    // console.log("appframe-surface DISconnected", this.surfaceId);
    dispatch("appframe:element-disconnected", { surfaceId: this.surfaceId });
  }

}

// Register custome WebComponent.  By default, tag name is "appframe-surface"
export function registerComponent(tagName = "appframe-surface") {
  customElements.define(tagName, AppFrameSurface);
}

function dispatch(type, detail) {
  document.dispatchEvent(new CustomEvent(type, {
    bubbles: true,
    cancelable: true,
    detail,
  }));
}
