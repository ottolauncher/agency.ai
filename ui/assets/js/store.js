function createStore(initialState) {
  let state = { ...initialState };
  const listeners = {};

  return {
    get(key) {
      return state[key];
    },

    set(key, value) {
      state[key] = value;
      // notify all listeners for this key
      if (listeners[key]) {
        listeners[key].forEach((cb) => cb(value));
      }
    },

    subscribe(key, callback) {
      if (!listeners[key]) listeners[key] = [];
      listeners[key].push(callback);

      // return unsubscribe function
      return () => {
        listeners[key] = listeners[key].filter((cb) => cb !== callback);
      };
    },

    getState() {
      return { ...state };
    },
  };
}

const store = createStore({
  theme: "light",
  sidebarOpen: false,
});

export default store;
