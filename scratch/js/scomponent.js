import { getType } from './reef_utilities.js';
import { isPlainObject } from './my_utilities.js';
const render = reef.render;

/**
 * SComponent Class
 */
class SComponent {

  /**
   * The constructor object
   * @param  {String}      selector          The element id
   * @param  {Function}    template        The template function to run when the data updates
   * @param  {Object}      options         Additional options
   * @param  {Array}       options.signals The names of the signals to listen for
   * @param  {Object}      options.events  The allowed event functions
   * @param  {Object}      options.domEvents  DOM event listeners
   */
  constructor(selector, template, options) {
    // Create instance properties
    if (getType(selector) !== "string") {
      throw new Exception("SComponent elem arg MUST be a selector string");
    }
    this.selector = selector;
    this.template = template;
    this.signals = options.signals ? options.signals.map((signal) => `reef:signal-${signal}`) : ['reef:signal'];
    this.events = options.events;
    this._captureEventHandlers(options.domEvents);
    this.surfaceAvailable = false;
    this.debounce = null;
    this.availHandler = this._surfaceAvailableHandler.bind(this);
    this.signalHandler = this.render.bind(this);

    // Init
    this.start();
  }

  addEventListener(type, handlerFn) {
    this.domEvents.push([type, handlerFn]);
    this._maintainEventBindings();
  }

  _captureEventHandlers(handlers) {
    this.domEvents = [];
    const addFromObj = (obj) => {
      for (const [type, handlerFn] of Object.entries(obj)) {
        this.addEventListener(type, handlerFn);
      }
    };
    if (isPlainObject(handlers)) {
      addFromObj(handlers);
    } else if (Array.isArray(handlers)) {
      handlers.forEach(pair => {
        if (isPlainObject(pair)) {
          addFromObj(pair);
        } else if (Array.isArray(pair)) {
          this.addEventListener(pair[0], pair[1]);
        }
      });
    }
  }

  /**
   * Start reactive data rendering
   */
  start() {
    const self = this;
    for (let signal of this.signals) {
      document.addEventListener(signal, self.signalHandler);
    }
    document.addEventListener("appframe:surface-available", this.availHandler);
  }

  /**
   * Stop reactive data rendering
   */
  stop() {
    for (let signal of this.signals) {
      document.removeEventListener(signal, this.signalHandler);
    }
    document.removeEventListener(this.availHandler);
  }

  _surfaceAvailableHandler(e) {
    console.log(`_surfaceAvailableHandler`, e);
    if (e && e.detail && e.detail.selector === this.selector) {
      const avail = e.detail && e.detail.available;
      if (avail) {
        const elem = document.querySelector(this.selector);
        if (!!elem) {
          console.log(`scomponent[${this.selector}]: element AVAILABLE`);
          this.surfaceAvailable = true;
          this.elem = elem;
          this._maintainEventBindings();
          this.render();
        } else {
          console.error(`scomponent[${this.selector}]: surface-available event received, but no element found?`, e);
        }
      } else {
        console.log(`scomponent[${this.selector}]: element UNAVAILABLE`);
        this.surfaceAvailable = false;
        this._maintainEventBindings();
        this.elem = null;
      }
    }
  }

  _maintainEventBindings() {
    if (this.surfaceAvailable && this.elem) {
      console.log(`scomponent[${this.selector}] _maintainEventBindings: adding handlers`);
      this.domEvents.forEach((tup) => {
        const [type, handlerFn] = tup;
        this.elem.addEventListener(type, handlerFn);
      });
    } else if (!!this.elem) {
      console.log(`scomponent[${this.selector}] _maintainEventBindings: removing handlers`);
      this.domEvents.forEach((tup) => {
        const [type, handlerFn] = tup;
        this.elem.removeEventListener(type, handlerFn);
      });
    }
    if (!this.elem) {
      console.log(`scomponent[${this.selector}] _maintainEventBindings: NO ELEM`);
    }
  }

  /**
   * Render the UI
   */
  render() {

    // Cache instance
    let self = this;

    // If there's a pending render, cancel it
    if (self.debounce) {
      window.cancelAnimationFrame(self.debounce);
    }

    // Setup the new render to run at the next animation frame
    self.debounce = window.requestAnimationFrame(function () {
      if (self.surfaceAvailable) {
        const elem = document.querySelector(self.selector);
        if (elem) {
          const content = self.template();
          console.log(`SComponent[${self.selector}].render`);
          render(elem, content, self.events);
        } else {
          console.log(`SComponent[${self.selector}].render SKIPPED: MISSING element`);
        }
      } else {
        console.log(`SComponent[${self.selector}].render SKIPPED: surface unavailable`);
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
