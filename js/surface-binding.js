import { isPlainObject, isArray, boundMethod, getType } from './utils.js';

/**
 * SurfaceBinding activates automatic re-rendering of a template into an element based on signal changes.
 * It also adds dynamic event-handling convenience.
 * Of key importance: The target element binding is dynamic, and can withstand having the target element arrive late, disappear, reappear in the DOM etc.
 * 
 * Similar to Reef's Component, but with some key differences:
 * - Quietly ignores render() if target element doesn't exist (yet).
 * - Seamlessly handles late addition / removal / re-addition of target element IF 
 * - Supports event handling only via dom events on the target element (no @on* attr support; it's buggy in reef wrt transient elements.)
 * target element is appframe-surface (which emits appframe:element-connected events)
 * - Works ok on non-appframe-surface elements, as long as they pre-exist and don't come and go.
 * - NOT an actual subclass or of reef's component() feature.
 * - NOT 100% api compatible with reef's component() feature.
 */
class SurfaceBinding {

  /**
   * New SurfaceBinding instance.  
   * 
   * @param  {String}       opts.selector   The element selector
   * @param  {Function}     opts.template   The template function to run when the data updates
   * @param  {Array}        opts.signals    The names of the signals to listen for
   * @param  {Object|Array} opts.handlers   Dynamically-bound element event handlers keyed by type
   */
  constructor({ surfaceId, template, signals, handlers }) {
    // Create instance properties
    if (getType(surfaceId) !== "string") {
      throw new Error(`SurfaceBinding surfaceId MUST be a string; got: ${surfaceId}`);
    }
    this.surfaceId = surfaceId;
    this.template = template;
    this.signals = signals ? signals.map(s => `reef:signal-${s}`) : ['reef:signal'];
    this._eventListeners = [];
    if (handlers) {
      this.addEventListeners(handlers);
    }
    this._signalHandler = boundMethod(this, "render");
    this._elementConnectedHandler = boundMethod(this, "_elementConnected");
    this._elementDisconnectedHandler = boundMethod(this, "_elementDisconnected");
    this._debounce = null;

    this.start();
  }

  start() {
    const self = this;
    for (let signal of this.signals) {
      document.addEventListener(signal, self._signalHandler);
      document.addEventListener(signal, self._signalHandler);
    }
    document.addEventListener("appframe:element-connected", this._elementConnectedHandler);
    document.addEventListener("appframe:element-disconnected", this._elementDisconnectedHandler);
    this._attachElementListeners();
    this.render();
  }

  stop() {
    for (let signal of this.signals) {
      document.removeEventListener(signal, this._signalHandler);
    }
    document.removeEventListener("appframe:element-connected", this._elementConnectedHandler);
    document.removeEventListener("appframe:element-disconnected", this._elementDisconnectedHandler);
    this._detachElementListeners();
  }

  getElement() {
    return document.getElementById(this.surfaceId);
  }

  addEventListener(type, func) {
    const listenerInfo = { type, func, attached: false };
    this._eventListeners.push(listenerInfo);
    this._attachElementListeners();
  }

  // Accepts handlers either as object (funcs keyed by event type)
  // or an array of such, OR an array of [type,func] tuples.
  addEventListeners(handlers) {
    const addObj = (obj) => {
      for (const [type, handlerFn] of Object.entries(obj)) {
        this.addEventListener(type, handlerFn);
      }
    };
    if (isPlainObject(handlers)) {
      addObj(handlers);
    } else if (isArray(handlers)) {
      handlers.forEach(pair => {
        if (isPlainObject(pair)) {
          addObj(pair);
        } else if (isArray(pair)) {
          this.addEventListener(pair[0], pair[1]);
        }
      });
    }
  }

  // Ensure all our added element event listeners are subscribed on the element.
  _attachElementListeners(elem) {
    const el = elem || this.getElement();
    if (el) {
      this._eventListeners.forEach(listenerInfo => {
        const { type, func, attached } = listenerInfo;
        if (!attached) {
          el.addEventListener(type, func);
          listenerInfo.attached = true;
        }
      });
    }
  }

  // Ensure all our added element event listeners are UNsubscribed from the element.
  _detachElementListeners(elem) {
    const el = elem || this.getElement();
    this._eventListeners.forEach(listenerInfo => {
      if (el) {
        // (it's safe to remove listener funcs that weren't actually added)
        el.removeEventListener(type, func);
      }
      listenerInfo.attached = false;
    });
  }

  // Callback: if the target element is an appframe-surface, 
  // we get notification when the element is added to the DOM.
  _elementConnected(event) {
    if (event.detail && event.detail.surfaceId === this.surfaceId) {
      // console.log("SurfaceBinding: el connected", this.surfaceId);
      this._attachElementListeners();
      this.render();
    }
  }

  // Callback: if the target element was an appframe-surface, 
  // we get notification when the element has been removed from the DOM.
  _elementDisconnected(event) {
    if (event.detail && event.detail.surfaceId === this.surfaceId) {
      // console.log("SurfaceBinding: el DISconnected", this.surfaceId);
      this._detachElementListeners();
    }
  }

  /**
   * Render the UI
   */
  render() {
    let self = this;

    // If there's a pending render, cancel it
    if (self._debounce) {
      window.cancelAnimationFrame(self._debounce);
    }

    // Setup the new render to run at the next animation frame
    self._debounce = window.requestAnimationFrame(function () {
      const elem = self.getElement();
      if (elem) {
        reef.render(elem, self.template(), self.events);
      }
    });
  }

}

/**
 * Create a reactiving render binding to an AppFrameSurface
 * @param  {String}       opts.selector   The element selector
 * @param  {Function}     opts.template   The template function to run when the data updates
 * @param  {Array}        opts.signals    The names of the signals to listen for
 * @param  {Object|Array} opts.handlers   Dynamically-bound element event handlers keyed by type
 */
export function bindSurface({ surfaceId, template, signals, handlers }) {
  return new SurfaceBinding({ surfaceId, template, signals, handlers });
}

export function genSurfaceId() {
  return "S-" + crypto.randomUUID().split("-").pop();
}
