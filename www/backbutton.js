(function () {
  'use strict';

  var listeners = [];

  function _handleBack(e) {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }

    var top = listeners.length ? listeners[listeners.length - 1] : null;

    if (typeof top === 'function') {
      try {
        top();
      } catch (err) {
        console.error('BackButton handler error:', err);
      }
    } else {
      // comportamiento por defecto: salir de la app si es posible
      if (navigator && navigator.app && typeof navigator.app.exitApp === 'function') {
        navigator.app.exitApp();
      } else {
        console.log('BackButton: no handler registered and exitApp() not available.');
      }
    }
  }

  var BackButton = {
    /**
     * push(handler) => devuelve una función remove() para eliminar ese handler
     * handler: function sin parámetros
     */
    push: function (handler) {
      if (typeof handler !== 'function') {
        throw new Error('BackButton.push expects a function');
      }
      listeners.push(handler);
      // devuelve función para eliminar ese handler fácilmente
      return function remove() {
        var i = listeners.indexOf(handler);
        if (i > -1) listeners.splice(i, 1);
      };
    },

    /** pop() => elimina y devuelve el handler superior */
    pop: function () {
      return listeners.pop();
    },

    /** clear() => limpia todos los handlers */
    clear: function () {
      listeners.length = 0;
    },

    /** exitApp() => fuerza salida */
    exitApp: function () {
      if (navigator && navigator.app && typeof navigator.app.exitApp === 'function') {
        navigator.app.exitApp();
      }
    },

    /** internal init */
    _init: function () {
      document.addEventListener('deviceready', function () {
        document.addEventListener('backbutton', _handleBack, false);
      }, false);
    }
  };

  BackButton._init();
  module.exports = BackButton;
})();
