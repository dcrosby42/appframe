(function (global) {
  function mitt() {
    const all = Object.create(null);
    return {
      on(type, handler) {
        (all[type] || (all[type] = [])).push(handler);
      },
      off(type, handler) {
        if (!all[type]) return;
        all[type] = all[type].filter((listener) => listener !== handler);
      },
      emit(type, event) {
        (all[type] || []).slice().forEach((handler) => handler(event));
      },
    };
  }

  global.mitt = mitt;
})(window);
