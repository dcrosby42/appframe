// import { getType } from './reef_utilities.js';
import { isPlainObject, isArray, boundMethod, getType } from './my_utilities.js';
const render = reef.render;

/**
 * SComponent activates automatic re-rendering of a template into an element based on signal changes.
 * It also adds event-handling convenience.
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
class SComponent {

  /**
   * New SComponent instance.  
   * 
   * @param  {String}       selector        The element selector
   * @param  {Function}     template        The template function to run when the data updates
   * @param  {Array}        opts.signals    The names of the signals to listen for
   * @param  {Object|Array} opts.handlers   Dynamically-bound element event handlers keyed by type
   */
  constructor(selector, template, { signals, handlers }) {
    // Create instance properties
    if (getType(selector) !== "string") {
      throw new Exception("SComponent elem arg MUST be a selector string");
    }
    this.selector = selector;
    // this._elem = document.querySelector(this.selector); // MIGHT BE NULL at this time
    this.template = template;
    this.signals = signals ? signals.map(s => `reef:signal-${s}`) : ['reef:signal'];
    this._eventListeners = [];
    this.addEventListeners(handlers);
    this._signalHandler = boundMethod(this, "render");
    this._elementConnectedHandler = boundMethod(this, "_elementConnected");
    this._elementDisconnectedHandler = boundMethod(this, "_elementDisconnected");
    this._surfaceId = null;
    this._debounce = null;

    this.start();
  }

  start() {
    const self = this;
    for (let signal of this.signals) {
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
    return document.querySelector(this.selector);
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
        if (!listenerInfo.attached) {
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
        el.removeEventListener(type, func);
        // (it's safe to remove listener funcs that weren't actually added)
      }
      listenerInfo.attached = false;
    });
  }

  // Callback: if the target element is an appframe-surface, 
  // we get notification when the element is added to the DOM.
  _elementConnected(event) {
    const elem = this.getElement();
    if (elem && elem === event.target) {
      if (event.detail && event.detail.surfaceId !== null) {
        this._surfaceId = event.detail.surfaceId;
      } else {
        this._surfaceId = null;
      }
      this._attachElementListeners(elem);
      this.render();
    }
  }

  // Callback: if the target element was an appframe-surface, 
  // we get notification when the element has been removed from the DOM.
  _elementDisconnected(event) {
    if (this._surfaceId !== null && event.detail && event.detail.surfaceId === this._surfaceId) {
      this._detachElementListeners();
    }
    // else: (if we can't match all that, we don't know this event is actually for us)
  }

  /**
   * Render the UI
   */
  render() {

    // Cache instance
    let self = this;

    // If there's a pending render, cancel it
    if (self._debounce) {
      window.cancelAnimationFrame(self._debounce);
    }

    // Setup the new render to run at the next animation frame
    self._debounce = window.requestAnimationFrame(function () {
      const elem = self.getElement();
      if (elem) {
        render(elem, self.template(), self.events);
      }
    });
  }

}

/**
 * Create a new listener
 * @param  {String}      id       The element id
 * @param  {Function}    template The template function to run when the data updates
 * @param  {Object}      options  Additional options
 */
function scomponent(elemId, template, options = {}) {
  return new SComponent(elemId, template, options);
}


export default scomponent;
