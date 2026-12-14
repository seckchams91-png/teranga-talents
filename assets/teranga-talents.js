var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t), t.exports),
  s = (e, i, o, s) => {
    if (i && typeof i == `object` || typeof i == `function`) for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
      get: (e => i[e]).bind(null, d),
      enumerable: !(s = n(i, d)) || s.enumerable
    });
    return e;
  },
  c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, `default`, {
    value: n,
    enumerable: !0
  }) : a, n));
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver(e => {
    for (let t of e) if (t.type === `childList`) for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, {
    childList: !0,
    subtree: !0
  });
  function t(e) {
    let t = {};
    return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), e.crossOrigin === `use-credentials` ? t.credentials = `include` : e.crossOrigin === `anonymous` ? t.credentials = `omit` : t.credentials = `same-origin`, t;
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var l = o(e => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.iterator;
    function m(e) {
      return typeof e != `object` || !e ? null : (e = p && e[p] || e[`@@iterator`], typeof e == `function` ? e : null);
    }
    var h = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {}
      },
      g = Object.assign,
      _ = {};
    function v(e, t, n) {
      this.props = e, this.context = t, this.refs = _, this.updater = n || h;
    }
    v.prototype.isReactComponent = {}, v.prototype.setState = function (e, t) {
      if (typeof e != `object` && typeof e != `function` && e != null) throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
      this.updater.enqueueSetState(this, e, t, `setState`);
    }, v.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
    };
    function y() {}
    y.prototype = v.prototype;
    function b(e, t, n) {
      this.props = e, this.context = t, this.refs = _, this.updater = n || h;
    }
    var x = b.prototype = new y();
    x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
    var S = Array.isArray;
    function C() {}
    var w = {
        H: null,
        A: null,
        T: null,
        S: null
      },
      T = Object.prototype.hasOwnProperty;
    function ee(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r
      };
    }
    function E(e, t) {
      return ee(e.type, t, e.props);
    }
    function D(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function te(e) {
      var t = {
        "=": `=0`,
        ":": `=2`
      };
      return `$` + e.replace(/[=:]/g, function (e) {
        return t[e];
      });
    }
    var O = /\/+/g;
    function k(e, t) {
      return typeof e == `object` && e && e.key != null ? te(`` + e.key) : t.toString(36);
    }
    function A(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (typeof e.status == `string` ? e.then(C, C) : (e.status = `pending`, e.then(function (t) {
            e.status === `pending` && (e.status = `fulfilled`, e.value = t);
          }, function (t) {
            e.status === `pending` && (e.status = `rejected`, e.reason = t);
          })), e.status) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function ne(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;else switch (s) {
        case `bigint`:
        case `string`:
        case `number`:
          c = !0;
          break;
        case `object`:
          switch (e.$$typeof) {
            case t:
            case n:
              c = !0;
              break;
            case d:
              return c = e._init, ne(c(e._payload), r, i, a, o);
          }
      }
      if (c) return o = o(e), c = a === `` ? `.` + k(e, 0) : a, S(o) ? (i = ``, c != null && (i = c.replace(O, `$&/`) + `/`), ne(o, r, i, ``, function (e) {
        return e;
      })) : o != null && (D(o) && (o = E(o, i + (o.key == null || e && e.key === o.key ? `` : (`` + o.key).replace(O, `$&/`) + `/`) + c)), r.push(o)), 1;
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + k(a, u), c += ne(a, r, i, s, o);else if (u = m(e), typeof u == `function`) for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + k(a, u++), c += ne(a, r, i, s, o);else if (s === `object`) {
        if (typeof e.then == `function`) return ne(A(e), r, i, a, o);
        throw r = String(e), Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`);
      }
      return c;
    }
    function j(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return ne(e, r, ``, ``, function (e) {
        return t.call(n, e, i++);
      }), r;
    }
    function re(e) {
      if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function (t) {
          (e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
        }, function (t) {
          (e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
        }), e._status === -1 && (e._status = 0, e._result = t);
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var M = typeof reportError == `function` ? reportError : function (e) {
        if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
          var t = new window.ErrorEvent(`error`, {
            bubbles: !0,
            cancelable: !0,
            message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
            error: e
          });
          if (!window.dispatchEvent(t)) return;
        } else if (typeof process == `object` && typeof process.emit == `function`) {
          process.emit(`uncaughtException`, e);
          return;
        }
        console.error(e);
      },
      N = {
        map: j,
        forEach: function (e, t, n) {
          j(e, function () {
            t.apply(this, arguments);
          }, n);
        },
        count: function (e) {
          var t = 0;
          return j(e, function () {
            t++;
          }), t;
        },
        toArray: function (e) {
          return j(e, function (e) {
            return e;
          }) || [];
        },
        only: function (e) {
          if (!D(e)) throw Error(`React.Children.only expected to receive a single React element child.`);
          return e;
        }
      };
    e.Activity = f, e.Children = N, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (e) {
        return w.H.useMemoCache(e);
      }
    }, e.cache = function (e) {
      return function () {
        return e.apply(null, arguments);
      };
    }, e.cacheSignal = function () {
      return null;
    }, e.cloneElement = function (e, t, n) {
      if (e == null) throw Error(`The argument must be a React element, but you passed ` + e + `.`);
      var r = g({}, e.props),
        i = e.key;
      if (t != null) for (a in t.key !== void 0 && (i = `` + t.key), t) !T.call(t, a) || a === `key` || a === `__self` || a === `__source` || a === `ref` && t.ref === void 0 || (r[a] = t[a]);
      var a = arguments.length - 2;
      if (a === 1) r.children = n;else if (1 < a) {
        for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
        r.children = o;
      }
      return ee(e.type, i, r);
    }, e.createContext = function (e) {
      return e = {
        $$typeof: s,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: o,
        _context: e
      }, e;
    }, e.createElement = function (e, t, n) {
      var r,
        i = {},
        a = null;
      if (t != null) for (r in t.key !== void 0 && (a = `` + t.key), t) T.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]);
      var o = arguments.length - 2;
      if (o === 1) i.children = n;else if (1 < o) {
        for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
        i.children = s;
      }
      if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
      return ee(e, a, i);
    }, e.createRef = function () {
      return {
        current: null
      };
    }, e.forwardRef = function (e) {
      return {
        $$typeof: c,
        render: e
      };
    }, e.isValidElement = D, e.lazy = function (e) {
      return {
        $$typeof: d,
        _payload: {
          _status: -1,
          _result: e
        },
        _init: re
      };
    }, e.memo = function (e, t) {
      return {
        $$typeof: u,
        type: e,
        compare: t === void 0 ? null : t
      };
    }, e.startTransition = function (e) {
      var t = w.T,
        n = {};
      w.T = n;
      try {
        var r = e(),
          i = w.S;
        i !== null && i(n, r), typeof r == `object` && r && typeof r.then == `function` && r.then(C, M);
      } catch (e) {
        M(e);
      } finally {
        t !== null && n.types !== null && (t.types = n.types), w.T = t;
      }
    }, e.unstable_useCacheRefresh = function () {
      return w.H.useCacheRefresh();
    }, e.use = function (e) {
      return w.H.use(e);
    }, e.useActionState = function (e, t, n) {
      return w.H.useActionState(e, t, n);
    }, e.useCallback = function (e, t) {
      return w.H.useCallback(e, t);
    }, e.useContext = function (e) {
      return w.H.useContext(e);
    }, e.useDebugValue = function () {}, e.useDeferredValue = function (e, t) {
      return w.H.useDeferredValue(e, t);
    }, e.useEffect = function (e, t) {
      return w.H.useEffect(e, t);
    }, e.useEffectEvent = function (e) {
      return w.H.useEffectEvent(e);
    }, e.useId = function () {
      return w.H.useId();
    }, e.useImperativeHandle = function (e, t, n) {
      return w.H.useImperativeHandle(e, t, n);
    }, e.useInsertionEffect = function (e, t) {
      return w.H.useInsertionEffect(e, t);
    }, e.useLayoutEffect = function (e, t) {
      return w.H.useLayoutEffect(e, t);
    }, e.useMemo = function (e, t) {
      return w.H.useMemo(e, t);
    }, e.useOptimistic = function (e, t) {
      return w.H.useOptimistic(e, t);
    }, e.useReducer = function (e, t, n) {
      return w.H.useReducer(e, t, n);
    }, e.useRef = function (e) {
      return w.H.useRef(e);
    }, e.useState = function (e) {
      return w.H.useState(e);
    }, e.useSyncExternalStore = function (e, t, n) {
      return w.H.useSyncExternalStore(e, t, n);
    }, e.useTransition = function () {
      return w.H.useTransition();
    }, e.version = `19.2.4`;
  }),
  u = o((e, t) => {
    t.exports = l();
  }),
  d = o(e => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n;) {
        var r = n - 1 >>> 1,
          a = e[r];
        if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (e.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null;) {
        if (i.callback === null) r(l);else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);else break;
        i = n(l);
      }
    }
    function x(e) {
      if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, D());else {
        var t = n(l);
        t !== null && k(x, t.startTime - e);
      }
    }
    var S = !1,
      C = -1,
      w = 5,
      T = -1;
    function ee() {
      return g ? !0 : !(e.unstable_now() - T < w);
    }
    function E() {
      if (g = !1, S) {
        var t = e.unstable_now();
        T = t;
        var i = !0;
        try {
          a: {
            m = !1, h && (h = !1, v(C), C = -1), p = !0;
            var a = f;
            try {
              b: {
                for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ee());) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    d.callback = null, f = d.priorityLevel;
                    var s = o(d.expirationTime <= t);
                    if (t = e.unstable_now(), typeof s == `function`) {
                      d.callback = s, b(t), i = !0;
                      break b;
                    }
                    d === n(c) && r(c), b(t);
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;else {
                  var u = n(l);
                  u !== null && k(x, u.startTime - t), i = !1;
                }
              }
              break a;
            } finally {
              d = null, f = a, p = !1;
            }
            i = void 0;
          }
        } finally {
          i ? D() : S = !1;
        }
      }
    }
    var D;
    if (typeof y == `function`) D = function () {
      y(E);
    };else if (typeof MessageChannel < `u`) {
      var te = new MessageChannel(),
        O = te.port2;
      te.port1.onmessage = E, D = function () {
        O.postMessage(null);
      };
    } else D = function () {
      _(E, 0);
    };
    function k(t, n) {
      C = _(function () {
        t(e.unstable_now());
      }, n);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function (e) {
      e.callback = null;
    }, e.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : w = 0 < e ? Math.floor(1e3 / e) : 5;
    }, e.unstable_getCurrentPriorityLevel = function () {
      return f;
    }, e.unstable_next = function (e) {
      switch (f) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = f;
      }
      var n = f;
      f = t;
      try {
        return e();
      } finally {
        f = n;
      }
    }, e.unstable_requestPaint = function () {
      g = !0;
    }, e.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var n = f;
      f = e;
      try {
        return t();
      } finally {
        f = n;
      }
    }, e.unstable_scheduleCallback = function (r, i, a) {
      var o = e.unstable_now();
      switch (typeof a == `object` && a ? (a = a.delay, a = typeof a == `number` && 0 < a ? o + a : o) : a = o, r) {
        case 1:
          var s = -1;
          break;
        case 2:
          s = 250;
          break;
        case 5:
          s = 1073741823;
          break;
        case 4:
          s = 1e4;
          break;
        default:
          s = 5e3;
      }
      return s = a + s, r = {
        id: u++,
        callback: i,
        priorityLevel: r,
        startTime: a,
        expirationTime: s,
        sortIndex: -1
      }, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, k(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, D()))), r;
    }, e.unstable_shouldYield = ee, e.unstable_wrapCallback = function (e) {
      var t = f;
      return function () {
        var n = f;
        f = t;
        try {
          return e.apply(this, arguments);
        } finally {
          f = n;
        }
      };
    };
  }),
  f = o((e, t) => {
    t.exports = d();
  }),
  p = o(e => {
    var t = u();
    function n(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
    }
    function r() {}
    var i = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r
        },
        p: 0,
        findDOMNode: null
      },
      a = Symbol.for(`react.portal`);
    function o(e, t, n) {
      var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: a,
        key: r == null ? null : `` + r,
        children: e,
        containerInfo: t,
        implementation: n
      };
    }
    var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function c(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function (e, t) {
      var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
      return o(e, t, null, r);
    }, e.flushSync = function (e) {
      var t = s.T,
        n = i.p;
      try {
        if (s.T = null, i.p = 2, e) return e();
      } finally {
        s.T = t, i.p = n, i.d.f();
      }
    }, e.preconnect = function (e, t) {
      typeof e == `string` && (t ? (t = t.crossOrigin, t = typeof t == `string` ? t === `use-credentials` ? t : `` : void 0) : t = null, i.d.C(e, t));
    }, e.prefetchDNS = function (e) {
      typeof e == `string` && i.d.D(e);
    }, e.preinit = function (e, t) {
      if (typeof e == `string` && t && typeof t.as == `string`) {
        var n = t.as,
          r = c(n, t.crossOrigin),
          a = typeof t.integrity == `string` ? t.integrity : void 0,
          o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
        n === `style` ? i.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, {
          crossOrigin: r,
          integrity: a,
          fetchPriority: o
        }) : n === `script` && i.d.X(e, {
          crossOrigin: r,
          integrity: a,
          fetchPriority: o,
          nonce: typeof t.nonce == `string` ? t.nonce : void 0
        });
      }
    }, e.preinitModule = function (e, t) {
      if (typeof e == `string`) if (typeof t == `object` && t) {
        if (t.as == null || t.as === `script`) {
          var n = c(t.as, t.crossOrigin);
          i.d.M(e, {
            crossOrigin: n,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0
          });
        }
      } else t ?? i.d.M(e);
    }, e.preload = function (e, t) {
      if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
        var n = t.as,
          r = c(n, t.crossOrigin);
        i.d.L(e, n, {
          crossOrigin: r,
          integrity: typeof t.integrity == `string` ? t.integrity : void 0,
          nonce: typeof t.nonce == `string` ? t.nonce : void 0,
          type: typeof t.type == `string` ? t.type : void 0,
          fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
          referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
          imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
          imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
          media: typeof t.media == `string` ? t.media : void 0
        });
      }
    }, e.preloadModule = function (e, t) {
      if (typeof e == `string`) if (t) {
        var n = c(t.as, t.crossOrigin);
        i.d.m(e, {
          as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
          crossOrigin: n,
          integrity: typeof t.integrity == `string` ? t.integrity : void 0
        });
      } else i.d.m(e);
    }, e.requestFormReset = function (e) {
      i.d.r(e);
    }, e.unstable_batchedUpdates = function (e, t) {
      return e(t);
    }, e.useFormState = function (e, t, n) {
      return s.H.useFormState(e, t, n);
    }, e.useFormStatus = function () {
      return s.H.useHostTransitionStatus();
    }, e.version = `19.2.4`;
  }),
  m = o((e, t) => {
    function n() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (e) {
        console.error(e);
      }
    }
    n(), t.exports = p();
  }),
  h = o(e => {
    var t = f(),
      n = u(),
      r = m();
    function i(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
    }
    function a(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function o(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return;) t = t.return;else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function s(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function c(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (o(e) !== e) throw Error(i(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (t = o(e), t === null) throw Error(i(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t;;) {
        var a = n.return;
        if (a === null) break;
        var s = a.alternate;
        if (s === null) {
          if (r = a.return, r !== null) {
            n = r;
            continue;
          }
          break;
        }
        if (a.child === s.child) {
          for (s = a.child; s;) {
            if (s === n) return l(a), e;
            if (s === r) return l(a), t;
            s = s.sibling;
          }
          throw Error(i(188));
        }
        if (n.return !== r.return) n = a, r = s;else {
          for (var c = !1, u = a.child; u;) {
            if (u === n) {
              c = !0, n = a, r = s;
              break;
            }
            if (u === r) {
              c = !0, r = a, n = s;
              break;
            }
            u = u.sibling;
          }
          if (!c) {
            for (u = s.child; u;) {
              if (u === n) {
                c = !0, n = s, r = a;
                break;
              }
              if (u === r) {
                c = !0, r = s, n = a;
                break;
              }
              u = u.sibling;
            }
            if (!c) throw Error(i(189));
          }
        }
        if (n.alternate !== r) throw Error(i(190));
      }
      if (n.tag !== 3) throw Error(i(188));
      return n.stateNode.current === n ? e : t;
    }
    function p(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null;) {
        if (t = p(e), t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    var h = Object.assign,
      g = Symbol.for(`react.element`),
      _ = Symbol.for(`react.transitional.element`),
      v = Symbol.for(`react.portal`),
      y = Symbol.for(`react.fragment`),
      b = Symbol.for(`react.strict_mode`),
      x = Symbol.for(`react.profiler`),
      S = Symbol.for(`react.consumer`),
      C = Symbol.for(`react.context`),
      w = Symbol.for(`react.forward_ref`),
      T = Symbol.for(`react.suspense`),
      ee = Symbol.for(`react.suspense_list`),
      E = Symbol.for(`react.memo`),
      D = Symbol.for(`react.lazy`),
      te = Symbol.for(`react.activity`),
      O = Symbol.for(`react.memo_cache_sentinel`),
      k = Symbol.iterator;
    function A(e) {
      return typeof e != `object` || !e ? null : (e = k && e[k] || e[`@@iterator`], typeof e == `function` ? e : null);
    }
    var ne = Symbol.for(`react.client.reference`);
    function j(e) {
      if (e == null) return null;
      if (typeof e == `function`) return e.$$typeof === ne ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case y:
          return `Fragment`;
        case x:
          return `Profiler`;
        case b:
          return `StrictMode`;
        case T:
          return `Suspense`;
        case ee:
          return `SuspenseList`;
        case te:
          return `Activity`;
      }
      if (typeof e == `object`) switch (e.$$typeof) {
        case v:
          return `Portal`;
        case C:
          return e.displayName || `Context`;
        case S:
          return (e._context.displayName || `Context`) + `.Consumer`;
        case w:
          var t = e.render;
          return e = e.displayName, e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`), e;
        case E:
          return t = e.displayName || null, t === null ? j(e.type) || `Memo` : t;
        case D:
          t = e._payload, e = e._init;
          try {
            return j(e(t));
          } catch {}
      }
      return null;
    }
    var re = Array.isArray,
      M = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      N = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ie = {
        pending: !1,
        data: null,
        method: null,
        action: null
      },
      ae = [],
      oe = -1;
    function se(e) {
      return {
        current: e
      };
    }
    function P(e) {
      0 > oe || (e.current = ae[oe], ae[oe] = null, oe--);
    }
    function F(e, t) {
      oe++, ae[oe] = e.current, e.current = t;
    }
    var ce = se(null),
      le = se(null),
      I = se(null),
      L = se(null);
    function R(e, t) {
      switch (F(I, t), F(le, e), F(ce, null), t.nodeType) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
          break;
        default:
          if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);else switch (e) {
            case `svg`:
              e = 1;
              break;
            case `math`:
              e = 2;
              break;
            default:
              e = 0;
          }
      }
      P(ce), F(ce, e);
    }
    function ue() {
      P(ce), P(le), P(I);
    }
    function de(e) {
      e.memoizedState !== null && F(L, e);
      var t = ce.current,
        n = Hd(t, e.type);
      t !== n && (F(le, e), F(ce, n));
    }
    function fe(e) {
      le.current === e && (P(ce), P(le)), L.current === e && (P(L), Qf._currentValue = ie);
    }
    var pe, me;
    function he(e) {
      if (pe === void 0) try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        pe = t && t[1] || ``, me = -1 < e.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
      }
      return `
` + pe + e + me;
    }
    var ge = !1;
    function _e(e, t) {
      if (!e || ge) return ``;
      ge = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (Object.defineProperty(n.prototype, `props`, {
                  set: function () {
                    throw Error();
                  }
                }), typeof Reflect == `object` && Reflect.construct) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  e.call(n.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) && typeof n.catch == `function` && n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`) return [e.stack, r.stack];
            }
            return [null, null];
          }
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
        i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, `name`, {
          value: `DetermineComponentFrameRoot`
        });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);) r++;
          for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);) i++;
          if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
          for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
            if (r !== 1 || i !== 1) do if (r--, i--, 0 > i || c[r] !== l[i]) {
              var u = `
` + c[r].replace(` at new `, ` at `);
              return e.displayName && u.includes(`<anonymous>`) && (u = u.replace(`<anonymous>`, e.displayName)), u;
            } while (1 <= r && 0 <= i);
            break;
          }
        }
      } finally {
        ge = !1, Error.prepareStackTrace = n;
      }
      return (n = e ? e.displayName || e.name : ``) ? he(n) : ``;
    }
    function ve(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return he(e.type);
        case 16:
          return he(`Lazy`);
        case 13:
          return e.child !== t && t !== null ? he(`Suspense Fallback`) : he(`Suspense`);
        case 19:
          return he(`SuspenseList`);
        case 0:
        case 15:
          return _e(e.type, !1);
        case 11:
          return _e(e.type.render, !1);
        case 1:
          return _e(e.type, !0);
        case 31:
          return he(`Activity`);
        default:
          return ``;
      }
    }
    function ye(e) {
      try {
        var t = ``,
          n = null;
        do t += ve(e, n), n = e, e = e.return; while (e);
        return t;
      } catch (e) {
        return `
Error generating stack: ` + e.message + `
` + e.stack;
      }
    }
    var be = Object.prototype.hasOwnProperty,
      xe = t.unstable_scheduleCallback,
      Se = t.unstable_cancelCallback,
      Ce = t.unstable_shouldYield,
      we = t.unstable_requestPaint,
      Te = t.unstable_now,
      Ee = t.unstable_getCurrentPriorityLevel,
      De = t.unstable_ImmediatePriority,
      Oe = t.unstable_UserBlockingPriority,
      ke = t.unstable_NormalPriority,
      Ae = t.unstable_LowPriority,
      je = t.unstable_IdlePriority,
      Me = t.log,
      Ne = t.unstable_setDisableYieldValue,
      Pe = null,
      Fe = null;
    function Ie(e) {
      if (typeof Me == `function` && Ne(e), Fe && typeof Fe.setStrictMode == `function`) try {
        Fe.setStrictMode(Pe, e);
      } catch {}
    }
    var Le = Math.clz32 ? Math.clz32 : Be,
      Re = Math.log,
      ze = Math.LN2;
    function Be(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (Re(e) / ze | 0) | 0;
    }
    var Ve = 256,
      He = 262144,
      Ue = 4194304;
    function We(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function Ge(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = We(n))) : i = We(o) : i = We(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = We(n))) : i = We(o)) : i = We(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
    }
    function Ke(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function qe(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function Je() {
      var e = Ue;
      return Ue <<= 1, !(Ue & 62914560) && (Ue = 4194304), e;
    }
    function Ye(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function Xe(e, t) {
      e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function Ze(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n;) {
        var u = 31 - Le(n),
          d = 1 << u;
        s[u] = 0, c[u] = -1;
        var f = l[u];
        if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
          var p = f[u];
          p !== null && (p.lane &= -536870913);
        }
        n &= ~d;
      }
      r !== 0 && Qe(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
    }
    function Qe(e, t, n) {
      e.pendingLanes |= t, e.suspendedLanes &= ~t;
      var r = 31 - Le(t);
      e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
    }
    function $e(e, t) {
      var n = e.entangledLanes |= t;
      for (e = e.entanglements; n;) {
        var r = 31 - Le(n),
          i = 1 << r;
        i & t | e[r] & t && (e[r] |= t), n &= ~i;
      }
    }
    function et(e, t) {
      var n = t & -t;
      return n = n & 42 ? 1 : tt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
    }
    function tt(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function nt(e) {
      return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
    }
    function rt() {
      var e = N.p;
      return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
    }
    function it(e, t) {
      var n = N.p;
      try {
        return N.p = e, t();
      } finally {
        N.p = n;
      }
    }
    var at = Math.random().toString(36).slice(2),
      ot = `__reactFiber$` + at,
      st = `__reactProps$` + at,
      ct = `__reactContainer$` + at,
      lt = `__reactEvents$` + at,
      ut = `__reactListeners$` + at,
      dt = `__reactHandles$` + at,
      ft = `__reactResources$` + at,
      pt = `__reactMarker$` + at;
    function mt(e) {
      delete e[ot], delete e[st], delete e[lt], delete e[ut], delete e[dt];
    }
    function ht(e) {
      var t = e[ot];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if (t = n[ct] || n[ot]) {
          if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
            if (n = e[ot]) return n;
            e = df(e);
          }
          return t;
        }
        e = n, n = e.parentNode;
      }
      return null;
    }
    function gt(e) {
      if (e = e[ot] || e[ct]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
      }
      return null;
    }
    function _t(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(i(33));
    }
    function vt(e) {
      var t = e[ft];
      return t ||= e[ft] = {
        hoistableStyles: new Map(),
        hoistableScripts: new Map()
      }, t;
    }
    function yt(e) {
      e[pt] = !0;
    }
    var bt = new Set(),
      xt = {};
    function St(e, t) {
      Ct(e, t), Ct(e + `Capture`, t);
    }
    function Ct(e, t) {
      for (xt[e] = t, e = 0; e < t.length; e++) bt.add(t[e]);
    }
    var wt = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),
      Tt = {},
      Et = {};
    function Dt(e) {
      return be.call(Et, e) ? !0 : be.call(Tt, e) ? !1 : wt.test(e) ? Et[e] = !0 : (Tt[e] = !0, !1);
    }
    function Ot(e, t, n) {
      if (Dt(t)) if (n === null) e.removeAttribute(t);else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
            e.removeAttribute(t);
            return;
          case `boolean`:
            var r = t.toLowerCase().slice(0, 5);
            if (r !== `data-` && r !== `aria-`) {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, `` + n);
      }
    }
    function kt(e, t, n) {
      if (n === null) e.removeAttribute(t);else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, `` + n);
      }
    }
    function At(e, t, n, r) {
      if (r === null) e.removeAttribute(n);else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, `` + r);
      }
    }
    function jt(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function Mt(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`);
    }
    function Nt(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == `function` && typeof r.set == `function`) {
        var i = r.get,
          a = r.set;
        return Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return i.call(this);
          },
          set: function (e) {
            n = `` + e, a.call(this, e);
          }
        }), Object.defineProperty(e, t, {
          enumerable: r.enumerable
        }), {
          getValue: function () {
            return n;
          },
          setValue: function (e) {
            n = `` + e;
          },
          stopTracking: function () {
            e._valueTracker = null, delete e[t];
          }
        };
      }
    }
    function Pt(e) {
      if (!e._valueTracker) {
        var t = Mt(e) ? `checked` : `value`;
        e._valueTracker = Nt(e, t, `` + e[t]);
      }
    }
    function Ft(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return e && (r = Mt(e) ? e.checked ? `true` : `false` : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
    }
    function It(e) {
      if (e ||= typeof document < `u` ? document : void 0, e === void 0) return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Lt = /[\n"\\]/g;
    function Rt(e) {
      return e.replace(Lt, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function zt(e, t, n, r, i, a, o, s) {
      e.name = ``, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` ? e.type = o : e.removeAttribute(`type`), t == null ? o !== `submit` && o !== `reset` || e.removeAttribute(`value`) : o === `number` ? (t === 0 && e.value === `` || e.value != t) && (e.value = `` + jt(t)) : e.value !== `` + jt(t) && (e.value = `` + jt(t)), t == null ? n == null ? r != null && e.removeAttribute(`value`) : Vt(e, o, jt(n)) : Vt(e, o, jt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != `function` && typeof i != `symbol`), s != null && typeof s != `function` && typeof s != `symbol` && typeof s != `boolean` ? e.name = `` + jt(s) : e.removeAttribute(`name`);
    }
    function Bt(e, t, n, r, i, a, o, s) {
      if (a != null && typeof a != `function` && typeof a != `symbol` && typeof a != `boolean` && (e.type = a), t != null || n != null) {
        if (!(a !== `submit` && a !== `reset` || t != null)) {
          Pt(e);
          return;
        }
        n = n == null ? `` : `` + jt(n), t = t == null ? n : `` + jt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
      }
      r ??= i, r = typeof r != `function` && typeof r != `symbol` && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` && (e.name = o), Pt(e);
    }
    function Vt(e, t, n) {
      t === `number` && It(e.ownerDocument) === e || e.defaultValue === `` + n || (e.defaultValue = `` + n);
    }
    function Ht(e, t, n, r) {
      if (e = e.options, t) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++) i = t.hasOwnProperty(`$` + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
      } else {
        for (n = `` + jt(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            e[i].selected = !0, r && (e[i].defaultSelected = !0);
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Ut(e, t, n) {
      if (t != null && (t = `` + jt(t), t !== e.value && (e.value = t), n == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = n == null ? `` : `` + jt(n);
    }
    function Wt(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(i(92));
          if (re(r)) {
            if (1 < r.length) throw Error(i(93));
            r = r[0];
          }
          n = r;
        }
        n ??= ``, t = n;
      }
      n = jt(t), e.defaultValue = n, r = e.textContent, r === n && r !== `` && r !== null && (e.value = r), Pt(e);
    }
    function Gt(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var Kt = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
    function qt(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === `` ? r ? e.setProperty(t, ``) : t === `float` ? e.cssFloat = `` : e[t] = `` : r ? e.setProperty(t, n) : typeof n != `number` || n === 0 || Kt.has(t) ? t === `float` ? e.cssFloat = n : e[t] = (`` + n).trim() : e[t] = n + `px`;
    }
    function Jt(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(i(62));
      if (e = e.style, n != null) {
        for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf(`--`) === 0 ? e.setProperty(r, ``) : r === `float` ? e.cssFloat = `` : e[r] = ``);
        for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && qt(e, a, r);
      } else for (var o in t) t.hasOwnProperty(o) && qt(e, o, t[o]);
    }
    function Yt(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var Xt = new Map([[`acceptCharset`, `accept-charset`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`], [`crossOrigin`, `crossorigin`], [`accentHeight`, `accent-height`], [`alignmentBaseline`, `alignment-baseline`], [`arabicForm`, `arabic-form`], [`baselineShift`, `baseline-shift`], [`capHeight`, `cap-height`], [`clipPath`, `clip-path`], [`clipRule`, `clip-rule`], [`colorInterpolation`, `color-interpolation`], [`colorInterpolationFilters`, `color-interpolation-filters`], [`colorProfile`, `color-profile`], [`colorRendering`, `color-rendering`], [`dominantBaseline`, `dominant-baseline`], [`enableBackground`, `enable-background`], [`fillOpacity`, `fill-opacity`], [`fillRule`, `fill-rule`], [`floodColor`, `flood-color`], [`floodOpacity`, `flood-opacity`], [`fontFamily`, `font-family`], [`fontSize`, `font-size`], [`fontSizeAdjust`, `font-size-adjust`], [`fontStretch`, `font-stretch`], [`fontStyle`, `font-style`], [`fontVariant`, `font-variant`], [`fontWeight`, `font-weight`], [`glyphName`, `glyph-name`], [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`], [`glyphOrientationVertical`, `glyph-orientation-vertical`], [`horizAdvX`, `horiz-adv-x`], [`horizOriginX`, `horiz-origin-x`], [`imageRendering`, `image-rendering`], [`letterSpacing`, `letter-spacing`], [`lightingColor`, `lighting-color`], [`markerEnd`, `marker-end`], [`markerMid`, `marker-mid`], [`markerStart`, `marker-start`], [`overlinePosition`, `overline-position`], [`overlineThickness`, `overline-thickness`], [`paintOrder`, `paint-order`], [`panose-1`, `panose-1`], [`pointerEvents`, `pointer-events`], [`renderingIntent`, `rendering-intent`], [`shapeRendering`, `shape-rendering`], [`stopColor`, `stop-color`], [`stopOpacity`, `stop-opacity`], [`strikethroughPosition`, `strikethrough-position`], [`strikethroughThickness`, `strikethrough-thickness`], [`strokeDasharray`, `stroke-dasharray`], [`strokeDashoffset`, `stroke-dashoffset`], [`strokeLinecap`, `stroke-linecap`], [`strokeLinejoin`, `stroke-linejoin`], [`strokeMiterlimit`, `stroke-miterlimit`], [`strokeOpacity`, `stroke-opacity`], [`strokeWidth`, `stroke-width`], [`textAnchor`, `text-anchor`], [`textDecoration`, `text-decoration`], [`textRendering`, `text-rendering`], [`transformOrigin`, `transform-origin`], [`underlinePosition`, `underline-position`], [`underlineThickness`, `underline-thickness`], [`unicodeBidi`, `unicode-bidi`], [`unicodeRange`, `unicode-range`], [`unitsPerEm`, `units-per-em`], [`vAlphabetic`, `v-alphabetic`], [`vHanging`, `v-hanging`], [`vIdeographic`, `v-ideographic`], [`vMathematical`, `v-mathematical`], [`vectorEffect`, `vector-effect`], [`vertAdvY`, `vert-adv-y`], [`vertOriginX`, `vert-origin-x`], [`vertOriginY`, `vert-origin-y`], [`wordSpacing`, `word-spacing`], [`writingMode`, `writing-mode`], [`xmlnsXlink`, `xmlns:xlink`], [`xHeight`, `x-height`]]),
      Zt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Qt(e) {
      return Zt.test(`` + e) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e;
    }
    function $t() {}
    var en = null;
    function tn(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var nn = null,
      rn = null;
    function an(e) {
      var t = gt(e);
      if (t && (e = t.stateNode)) {
        var n = e[st] || null;
        a: switch (e = t.stateNode, t.type) {
          case `input`:
            if (zt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === `radio` && t != null) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (n = n.querySelectorAll(`input[name="` + Rt(`` + t) + `"][type="radio"]`), t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var a = r[st] || null;
                  if (!a) throw Error(i(90));
                  zt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
                }
              }
              for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Ft(r);
            }
            break a;
          case `textarea`:
            Ut(e, n.value, n.defaultValue);
            break a;
          case `select`:
            t = n.value, t != null && Ht(e, !!n.multiple, t, !1);
        }
      }
    }
    var on = !1;
    function sn(e, t, n) {
      if (on) return e(t, n);
      on = !0;
      try {
        return e(t);
      } finally {
        if (on = !1, (nn !== null || rn !== null) && (bu(), nn && (t = nn, e = rn, rn = nn = null, an(t), e))) for (t = 0; t < e.length; t++) an(e[t]);
      }
    }
    function cn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[st] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          (r = !r.disabled) || (e = e.type, r = !(e === `button` || e === `input` || e === `select` || e === `textarea`)), e = !r;
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(i(231, t, typeof n));
      return n;
    }
    var ln = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0),
      un = !1;
    if (ln) try {
      var dn = {};
      Object.defineProperty(dn, `passive`, {
        get: function () {
          un = !0;
        }
      }), window.addEventListener(`test`, dn, dn), window.removeEventListener(`test`, dn, dn);
    } catch {
      un = !1;
    }
    var fn = null,
      pn = null,
      mn = null;
    function hn() {
      if (mn) return mn;
      var e,
        t = pn,
        n = t.length,
        r,
        i = `value` in fn ? fn.value : fn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return mn = i.slice(e, 1 < r ? 1 - r : void 0);
    }
    function gn(e) {
      var t = e.keyCode;
      return `charCode` in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function _n() {
      return !0;
    }
    function vn() {
      return !1;
    }
    function yn(e) {
      function t(t, n, r, i, a) {
        for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
        return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? _n : vn, this.isPropagationStopped = vn, this;
      }
      return h(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var e = this.nativeEvent;
          e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1), this.isDefaultPrevented = _n);
        },
        stopPropagation: function () {
          var e = this.nativeEvent;
          e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0), this.isPropagationStopped = _n);
        },
        persist: function () {},
        isPersistent: _n
      }), t;
    }
    var bn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0
      },
      xn = yn(bn),
      Sn = h({}, bn, {
        view: 0,
        detail: 0
      }),
      Cn = yn(Sn),
      wn,
      Tn,
      En,
      Dn = h({}, Sn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Rn,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e ? e.movementX : (e !== En && (En && e.type === `mousemove` ? (wn = e.screenX - En.screenX, Tn = e.screenY - En.screenY) : Tn = wn = 0, En = e), wn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : Tn;
        }
      }),
      On = yn(Dn),
      kn = yn(h({}, Dn, {
        dataTransfer: 0
      })),
      An = yn(h({}, Sn, {
        relatedTarget: 0
      })),
      jn = yn(h({}, bn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      })),
      Mn = yn(h({}, bn, {
        clipboardData: function (e) {
          return `clipboardData` in e ? e.clipboardData : window.clipboardData;
        }
      })),
      Nn = yn(h({}, bn, {
        data: 0
      })),
      Pn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`
      },
      Fn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`
      },
      In = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`
      };
    function Ln(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = In[e]) ? !!t[e] : !1;
    }
    function Rn() {
      return Ln;
    }
    var zn = yn(h({}, Sn, {
        key: function (e) {
          if (e.key) {
            var t = Pn[e.key] || e.key;
            if (t !== `Unidentified`) return t;
          }
          return e.type === `keypress` ? (e = gn(e), e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? Fn[e.keyCode] || `Unidentified` : ``;
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Rn,
        charCode: function (e) {
          return e.type === `keypress` ? gn(e) : 0;
        },
        keyCode: function (e) {
          return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === `keypress` ? gn(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
        }
      })),
      Bn = yn(h({}, Dn, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
      })),
      Vn = yn(h({}, Sn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Rn
      })),
      Hn = yn(h({}, bn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      })),
      Un = yn(h({}, Dn, {
        deltaX: function (e) {
          return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0;
        },
        deltaY: function (e) {
          return `deltaY` in e ? e.deltaY : `wheelDeltaY` in e ? -e.wheelDeltaY : `wheelDelta` in e ? -e.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      })),
      Wn = yn(h({}, bn, {
        newState: 0,
        oldState: 0
      })),
      Gn = [9, 13, 27, 32],
      Kn = ln && `CompositionEvent` in window,
      qn = null;
    ln && `documentMode` in document && (qn = document.documentMode);
    var Jn = ln && `TextEvent` in window && !qn,
      Yn = ln && (!Kn || qn && 8 < qn && 11 >= qn),
      Xn = ` `,
      Zn = !1;
    function Qn(e, t) {
      switch (e) {
        case `keyup`:
          return Gn.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function $n(e) {
      return e = e.detail, typeof e == `object` && `data` in e ? e.data : null;
    }
    var er = !1;
    function tr(e, t) {
      switch (e) {
        case `compositionend`:
          return $n(t);
        case `keypress`:
          return t.which === 32 ? (Zn = !0, Xn) : null;
        case `textInput`:
          return e = t.data, e === Xn && Zn ? null : e;
        default:
          return null;
      }
    }
    function nr(e, t) {
      if (er) return e === `compositionend` || !Kn && Qn(e, t) ? (e = hn(), mn = pn = fn = null, er = !1, e) : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return Yn && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var rr = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    };
    function ir(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!rr[e.type] : t === `textarea`;
    }
    function ar(e, t, n, r) {
      nn ? rn ? rn.push(r) : rn = [r] : nn = r, t = Ed(t, `onChange`), 0 < t.length && (n = new xn(`onChange`, `change`, null, n, r), e.push({
        event: n,
        listeners: t
      }));
    }
    var or = null,
      sr = null;
    function cr(e) {
      yd(e, 0);
    }
    function lr(e) {
      if (Ft(_t(e))) return e;
    }
    function ur(e, t) {
      if (e === `change`) return t;
    }
    var dr = !1;
    if (ln) {
      var fr;
      if (ln) {
        var pr = `oninput` in document;
        if (!pr) {
          var mr = document.createElement(`div`);
          mr.setAttribute(`oninput`, `return;`), pr = typeof mr.oninput == `function`;
        }
        fr = pr;
      } else fr = !1;
      dr = fr && (!document.documentMode || 9 < document.documentMode);
    }
    function hr() {
      or && (or.detachEvent(`onpropertychange`, gr), sr = or = null);
    }
    function gr(e) {
      if (e.propertyName === `value` && lr(sr)) {
        var t = [];
        ar(t, sr, e, tn(e)), sn(cr, t);
      }
    }
    function _r(e, t, n) {
      e === `focusin` ? (hr(), or = t, sr = n, or.attachEvent(`onpropertychange`, gr)) : e === `focusout` && hr();
    }
    function vr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`) return lr(sr);
    }
    function yr(e, t) {
      if (e === `click`) return lr(t);
    }
    function br(e, t) {
      if (e === `input` || e === `change`) return lr(t);
    }
    function xr(e, t) {
      return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
    }
    var Sr = typeof Object.is == `function` ? Object.is : xr;
    function Cr(e, t) {
      if (Sr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!be.call(t, i) || !Sr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function wr(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function Tr(e, t) {
      var n = wr(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (r = e + n.textContent.length, e <= t && r >= t) return {
            node: n,
            offset: t - e
          };
          e = r;
        }
        a: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = wr(n);
      }
    }
    function Er(e, t) {
      return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Er(e, t.parentNode) : `contains` in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
    }
    function Dr(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var t = It(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;else break;
        t = It(e.document);
      }
      return t;
    }
    function Or(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`);
    }
    var kr = ln && `documentMode` in document && 11 >= document.documentMode,
      Ar = null,
      jr = null,
      Mr = null,
      Nr = !1;
    function Pr(e, t, n) {
      var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Nr || Ar == null || Ar !== It(r) || (r = Ar, `selectionStart` in r && Or(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
      } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
      }), Mr && Cr(Mr, r) || (Mr = r, r = Ed(jr, `onSelect`), 0 < r.length && (t = new xn(`onSelect`, `select`, null, t, n), e.push({
        event: t,
        listeners: r
      }), t.target = Ar)));
    }
    function Fr(e, t) {
      var n = {};
      return n[e.toLowerCase()] = t.toLowerCase(), n[`Webkit` + e] = `webkit` + t, n[`Moz` + e] = `moz` + t, n;
    }
    var Ir = {
        animationend: Fr(`Animation`, `AnimationEnd`),
        animationiteration: Fr(`Animation`, `AnimationIteration`),
        animationstart: Fr(`Animation`, `AnimationStart`),
        transitionrun: Fr(`Transition`, `TransitionRun`),
        transitionstart: Fr(`Transition`, `TransitionStart`),
        transitioncancel: Fr(`Transition`, `TransitionCancel`),
        transitionend: Fr(`Transition`, `TransitionEnd`)
      },
      Lr = {},
      Rr = {};
    ln && (Rr = document.createElement(`div`).style, `AnimationEvent` in window || (delete Ir.animationend.animation, delete Ir.animationiteration.animation, delete Ir.animationstart.animation), `TransitionEvent` in window || delete Ir.transitionend.transition);
    function zr(e) {
      if (Lr[e]) return Lr[e];
      if (!Ir[e]) return e;
      var t = Ir[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in Rr) return Lr[e] = t[n];
      return e;
    }
    var Br = zr(`animationend`),
      Vr = zr(`animationiteration`),
      Hr = zr(`animationstart`),
      Ur = zr(`transitionrun`),
      Wr = zr(`transitionstart`),
      Gr = zr(`transitioncancel`),
      Kr = zr(`transitionend`),
      qr = new Map(),
      Jr = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
    Jr.push(`scrollEnd`);
    function Yr(e, t) {
      qr.set(e, t), St(t, [e]);
    }
    var Xr = typeof reportError == `function` ? reportError : function (e) {
        if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
          var t = new window.ErrorEvent(`error`, {
            bubbles: !0,
            cancelable: !0,
            message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
            error: e
          });
          if (!window.dispatchEvent(t)) return;
        } else if (typeof process == `object` && typeof process.emit == `function`) {
          process.emit(`uncaughtException`, e);
          return;
        }
        console.error(e);
      },
      Zr = [],
      Qr = 0,
      $r = 0;
    function ei() {
      for (var e = Qr, t = $r = Qr = 0; t < e;) {
        var n = Zr[t];
        Zr[t++] = null;
        var r = Zr[t];
        Zr[t++] = null;
        var i = Zr[t];
        Zr[t++] = null;
        var a = Zr[t];
        if (Zr[t++] = null, r !== null && i !== null) {
          var o = r.pending;
          o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
        }
        a !== 0 && ii(n, i, a);
      }
    }
    function ti(e, t, n, r) {
      Zr[Qr++] = e, Zr[Qr++] = t, Zr[Qr++] = n, Zr[Qr++] = r, $r |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
    }
    function ni(e, t, n, r) {
      return ti(e, t, n, r), ai(e);
    }
    function ri(e, t) {
      return ti(e, null, null, t), ai(e);
    }
    function ii(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
      return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Le(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
    }
    function ai(e) {
      if (50 < du) throw du = 0, fu = null, Error(i(185));
      for (var t = e.return; t !== null;) e = t, t = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var oi = {};
    function si(e, t, n, r) {
      this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function ci(e, t, n, r) {
      return new si(e, t, n, r);
    }
    function li(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function ui(e, t) {
      var n = e.alternate;
      return n === null ? (n = ci(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
      }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
    }
    function di(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
      }), e;
    }
    function fi(e, t, n, r, a, o) {
      var s = 0;
      if (r = e, typeof e == `function`) li(e) && (s = 1);else if (typeof e == `string`) s = Uf(e, n, ce.current) ? 26 : e === `html` || e === `head` || e === `body` ? 27 : 5;else a: switch (e) {
        case te:
          return e = ci(31, n, t, a), e.elementType = te, e.lanes = o, e;
        case y:
          return pi(n.children, a, o, t);
        case b:
          s = 8, a |= 24;
          break;
        case x:
          return e = ci(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
        case T:
          return e = ci(13, n, t, a), e.elementType = T, e.lanes = o, e;
        case ee:
          return e = ci(19, n, t, a), e.elementType = ee, e.lanes = o, e;
        default:
          if (typeof e == `object` && e) switch (e.$$typeof) {
            case C:
              s = 10;
              break a;
            case S:
              s = 9;
              break a;
            case w:
              s = 11;
              break a;
            case E:
              s = 14;
              break a;
            case D:
              s = 16, r = null;
              break a;
          }
          s = 29, n = Error(i(130, e === null ? `null` : typeof e, ``)), r = null;
      }
      return t = ci(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
    }
    function pi(e, t, n, r) {
      return e = ci(7, e, r, t), e.lanes = n, e;
    }
    function mi(e, t, n) {
      return e = ci(6, e, null, t), e.lanes = n, e;
    }
    function hi(e) {
      var t = ci(18, null, null, 0);
      return t.stateNode = e, t;
    }
    function gi(e, t, n) {
      return t = ci(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }, t;
    }
    var _i = new WeakMap();
    function vi(e, t) {
      if (typeof e == `object` && e) {
        var n = _i.get(e);
        return n === void 0 ? (t = {
          value: e,
          source: t,
          stack: ye(t)
        }, _i.set(e, t), t) : n;
      }
      return {
        value: e,
        source: t,
        stack: ye(t)
      };
    }
    var yi = [],
      bi = 0,
      xi = null,
      Si = 0,
      Ci = [],
      wi = 0,
      Ti = null,
      Ei = 1,
      Di = ``;
    function Oi(e, t) {
      yi[bi++] = Si, yi[bi++] = xi, xi = e, Si = t;
    }
    function ki(e, t, n) {
      Ci[wi++] = Ei, Ci[wi++] = Di, Ci[wi++] = Ti, Ti = e;
      var r = Ei;
      e = Di;
      var i = 32 - Le(r) - 1;
      r &= ~(1 << i), n += 1;
      var a = 32 - Le(t) + i;
      if (30 < a) {
        var o = i - i % 5;
        a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Ei = 1 << 32 - Le(t) + i | n << i | r, Di = a + e;
      } else Ei = 1 << a | n << i | r, Di = e;
    }
    function Ai(e) {
      e.return !== null && (Oi(e, 1), ki(e, 1, 0));
    }
    function ji(e) {
      for (; e === xi;) xi = yi[--bi], yi[bi] = null, Si = yi[--bi], yi[bi] = null;
      for (; e === Ti;) Ti = Ci[--wi], Ci[wi] = null, Di = Ci[--wi], Ci[wi] = null, Ei = Ci[--wi], Ci[wi] = null;
    }
    function Mi(e, t) {
      Ci[wi++] = Ei, Ci[wi++] = Di, Ci[wi++] = Ti, Ei = t.id, Di = t.overflow, Ti = e;
    }
    var Ni = null,
      z = null,
      B = !1,
      Pi = null,
      Fi = !1,
      Ii = Error(i(519));
    function Li(e) {
      throw Ui(vi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e)), Ii;
    }
    function Ri(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (t[ot] = e, t[st] = r, n) {
        case `dialog`:
          Q(`cancel`, t), Q(`close`, t);
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Q(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < _d.length; n++) Q(_d[n], t);
          break;
        case `source`:
          Q(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          Q(`error`, t), Q(`load`, t);
          break;
        case `details`:
          Q(`toggle`, t);
          break;
        case `input`:
          Q(`invalid`, t), Bt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
          break;
        case `select`:
          Q(`invalid`, t);
          break;
        case `textarea`:
          Q(`invalid`, t), Wt(t, r.value, r.defaultValue, r.children);
      }
      n = r.children, typeof n != `string` && typeof n != `number` && typeof n != `bigint` || t.textContent === `` + n || !0 === r.suppressHydrationWarning || Md(t.textContent, n) ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)), r.onScroll != null && Q(`scroll`, t), r.onScrollEnd != null && Q(`scrollend`, t), r.onClick != null && (t.onclick = $t), t = !0) : t = !1, t || Li(e, !0);
    }
    function zi(e) {
      for (Ni = e.return; Ni;) switch (Ni.tag) {
        case 5:
        case 31:
        case 13:
          Fi = !1;
          return;
        case 27:
        case 3:
          Fi = !0;
          return;
        default:
          Ni = Ni.return;
      }
    }
    function Bi(e) {
      if (e !== Ni) return !1;
      if (!B) return zi(e), B = !0, !1;
      var t = e.tag,
        n;
      if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== `form` && n !== `button`) || Ud(e.type, e.memoizedProps)), n = !n), n && z && Li(e), zi(e), t === 13) {
        if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
        z = uf(e);
      } else if (t === 31) {
        if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
        z = uf(e);
      } else t === 27 ? (t = z, Zd(e.type) ? (e = lf, lf = null, z = e) : z = t) : z = Ni ? cf(e.stateNode.nextSibling) : null;
      return !0;
    }
    function Vi() {
      z = Ni = null, B = !1;
    }
    function Hi() {
      var e = Pi;
      return e !== null && (Zl === null ? Zl = e : Zl.push.apply(Zl, e), Pi = null), e;
    }
    function Ui(e) {
      Pi === null ? Pi = [e] : Pi.push(e);
    }
    var Wi = se(null),
      Gi = null,
      Ki = null;
    function qi(e, t, n) {
      F(Wi, t._currentValue), t._currentValue = n;
    }
    function Ji(e) {
      e._currentValue = Wi.current, P(Wi);
    }
    function Yi(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
        e = e.return;
      }
    }
    function Xi(e, t, n, r) {
      var a = e.child;
      for (a !== null && (a.return = e); a !== null;) {
        var o = a.dependencies;
        if (o !== null) {
          var s = a.child;
          o = o.firstContext;
          a: for (; o !== null;) {
            var c = o;
            o = a;
            for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
              o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Yi(o.return, n, e), r || (s = null);
              break a;
            }
            o = c.next;
          }
        } else if (a.tag === 18) {
          if (s = a.return, s === null) throw Error(i(341));
          s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Yi(s, n, e), s = null;
        } else s = a.child;
        if (s !== null) s.return = a;else for (s = a; s !== null;) {
          if (s === e) {
            s = null;
            break;
          }
          if (a = s.sibling, a !== null) {
            a.return = s.return, s = a;
            break;
          }
          s = s.return;
        }
        a = s;
      }
    }
    function Zi(e, t, n, r) {
      e = null;
      for (var a = t, o = !1; a !== null;) {
        if (!o) {
          if (a.flags & 524288) o = !0;else if (a.flags & 262144) break;
        }
        if (a.tag === 10) {
          var s = a.alternate;
          if (s === null) throw Error(i(387));
          if (s = s.memoizedProps, s !== null) {
            var c = a.type;
            Sr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
          }
        } else if (a === L.current) {
          if (s = a.alternate, s === null) throw Error(i(387));
          s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
        }
        a = a.return;
      }
      e !== null && Xi(t, e, n, r), t.flags |= 262144;
    }
    function Qi(e) {
      for (e = e.firstContext; e !== null;) {
        if (!Sr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function $i(e) {
      Gi = e, Ki = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function ea(e) {
      return na(Gi, e);
    }
    function ta(e, t) {
      return Gi === null && $i(e), na(e, t);
    }
    function na(e, t) {
      var n = t._currentValue;
      if (t = {
        context: t,
        memoizedValue: n,
        next: null
      }, Ki === null) {
        if (e === null) throw Error(i(308));
        Ki = t, e.dependencies = {
          lanes: 0,
          firstContext: t
        }, e.flags |= 524288;
      } else Ki = Ki.next = t;
      return n;
    }
    var ra = typeof AbortController < `u` ? AbortController : function () {
        var e = [],
          t = this.signal = {
            aborted: !1,
            addEventListener: function (t, n) {
              e.push(n);
            }
          };
        this.abort = function () {
          t.aborted = !0, e.forEach(function (e) {
            return e();
          });
        };
      },
      ia = t.unstable_scheduleCallback,
      aa = t.unstable_NormalPriority,
      oa = {
        $$typeof: C,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
      };
    function sa() {
      return {
        controller: new ra(),
        data: new Map(),
        refCount: 0
      };
    }
    function ca(e) {
      e.refCount--, e.refCount === 0 && ia(aa, function () {
        e.controller.abort();
      });
    }
    var la = null,
      ua = 0,
      da = 0,
      fa = null;
    function pa(e, t) {
      if (la === null) {
        var n = la = [];
        ua = 0, da = dd(), fa = {
          status: `pending`,
          value: void 0,
          then: function (e) {
            n.push(e);
          }
        };
      }
      return ua++, t.then(ma, ma), t;
    }
    function ma() {
      if (--ua === 0 && la !== null) {
        fa !== null && (fa.status = `fulfilled`);
        var e = la;
        la = null, da = 0, fa = null;
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function ha(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          }
        };
      return e.then(function () {
        r.status = `fulfilled`, r.value = t;
        for (var e = 0; e < n.length; e++) (0, n[e])(t);
      }, function (e) {
        for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
      }), r;
    }
    var ga = M.S;
    M.S = function (e, t) {
      eu = Te(), typeof t == `object` && t && typeof t.then == `function` && pa(e, t), ga !== null && ga(e, t);
    };
    var _a = se(null);
    function va() {
      var e = _a.current;
      return e === null ? K.pooledCache : e;
    }
    function ya(e, t) {
      t === null ? F(_a, _a.current) : F(_a, t.pool);
    }
    function ba() {
      var e = va();
      return e === null ? null : {
        parent: oa._currentValue,
        pool: e
      };
    }
    var xa = Error(i(460)),
      Sa = Error(i(474)),
      Ca = Error(i(542)),
      wa = {
        then: function () {}
      };
    function Ta(e) {
      return e = e.status, e === `fulfilled` || e === `rejected`;
    }
    function Ea(e, t, n) {
      switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then($t, $t), t = n), t.status) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw e = t.reason, Aa(e), e;
        default:
          if (typeof t.status == `string`) t.then($t, $t);else {
            if (e = K, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
            e = t, e.status = `pending`, e.then(function (e) {
              if (t.status === `pending`) {
                var n = t;
                n.status = `fulfilled`, n.value = e;
              }
            }, function (e) {
              if (t.status === `pending`) {
                var n = t;
                n.status = `rejected`, n.reason = e;
              }
            });
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw e = t.reason, Aa(e), e;
          }
          throw Oa = t, xa;
      }
    }
    function Da(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function` ? (Oa = e, xa) : e;
      }
    }
    var Oa = null;
    function ka() {
      if (Oa === null) throw Error(i(459));
      var e = Oa;
      return Oa = null, e;
    }
    function Aa(e) {
      if (e === xa || e === Ca) throw Error(i(483));
    }
    var ja = null,
      Ma = 0;
    function Na(e) {
      var t = Ma;
      return Ma += 1, ja === null && (ja = []), Ea(ja, e, t);
    }
    function Pa(e, t) {
      t = t.props.ref, e.ref = t === void 0 ? null : t;
    }
    function Fa(e, t) {
      throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e)));
    }
    function Ia(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null;) t(n, r), r = r.sibling;
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
        return t;
      }
      function a(e, t) {
        return e = ui(e, t), e.index = 0, e.sibling = null, e;
      }
      function o(t, n, r) {
        return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
      }
      function s(t) {
        return e && t.alternate === null && (t.flags |= 67108866), t;
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6 ? (t = mi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
      }
      function l(e, t, n, r) {
        var i = n.type;
        return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == `object` && i && i.$$typeof === D && Da(i) === t.type) ? (t = a(t, n.props), Pa(t, n), t.return = e, t) : (t = fi(n.type, n.key, n.props, null, e.mode, r), Pa(t, n), t.return = e, t);
      }
      function u(e, t, n, r) {
        return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = gi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
      }
      function d(e, t, n, r, i) {
        return t === null || t.tag !== 7 ? (t = pi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
      }
      function f(e, t, n) {
        if (typeof t == `string` && t !== `` || typeof t == `number` || typeof t == `bigint`) return t = mi(`` + t, e.mode, n), t.return = e, t;
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case _:
              return n = fi(t.type, t.key, t.props, null, e.mode, n), Pa(n, t), n.return = e, n;
            case v:
              return t = gi(t, e.mode, n), t.return = e, t;
            case D:
              return t = Da(t), f(e, t, n);
          }
          if (re(t) || A(t)) return t = pi(t, e.mode, n, null), t.return = e, t;
          if (typeof t.then == `function`) return f(e, Na(t), n);
          if (t.$$typeof === C) return f(e, ta(e, t), n);
          Fa(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (typeof n == `string` && n !== `` || typeof n == `number` || typeof n == `bigint`) return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case _:
              return n.key === i ? l(e, t, n, r) : null;
            case v:
              return n.key === i ? u(e, t, n, r) : null;
            case D:
              return n = Da(n), p(e, t, n, r);
          }
          if (re(n) || A(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, Na(n), r);
          if (n.$$typeof === C) return p(e, t, ta(e, n), r);
          Fa(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (typeof r == `string` && r !== `` || typeof r == `number` || typeof r == `bigint`) return e = e.get(n) || null, c(t, e, `` + r, i);
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case _:
              return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
            case v:
              return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
            case D:
              return r = Da(r), m(e, t, n, r, i);
          }
          if (re(r) || A(r)) return e = e.get(n) || null, d(t, e, r, i, null);
          if (typeof r.then == `function`) return m(e, t, n, Na(r), i);
          if (r.$$typeof === C) return m(e, t, n, ta(t, r), i);
          Fa(t, r);
        }
        return null;
      }
      function h(i, a, s, c) {
        for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
          d.index > h ? (g = d, d = null) : g = d.sibling;
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
        }
        if (h === s.length) return n(i, d), B && Oi(i, h), l;
        if (d === null) {
          for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
          return B && Oi(i, h), l;
        }
        for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
        return e && d.forEach(function (e) {
          return t(i, e);
        }), B && Oi(i, h), l;
      }
      function g(a, s, c, l) {
        if (c == null) throw Error(i(151));
        for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
          h.index > g ? (_ = h, h = null) : _ = h.sibling;
          var y = p(a, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
        }
        if (v.done) return n(a, h), B && Oi(a, g), u;
        if (h === null) {
          for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
          return B && Oi(a, g), u;
        }
        for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
        return e && h.forEach(function (e) {
          return t(a, e);
        }), B && Oi(a, g), u;
      }
      function b(e, r, o, c) {
        if (typeof o == `object` && o && o.type === y && o.key === null && (o = o.props.children), typeof o == `object` && o) {
          switch (o.$$typeof) {
            case _:
              a: {
                for (var l = o.key; r !== null;) {
                  if (r.key === l) {
                    if (l = o.type, l === y) {
                      if (r.tag === 7) {
                        n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
                        break a;
                      }
                    } else if (r.elementType === l || typeof l == `object` && l && l.$$typeof === D && Da(l) === r.type) {
                      n(e, r.sibling), c = a(r, o.props), Pa(c, o), c.return = e, e = c;
                      break a;
                    }
                    n(e, r);
                    break;
                  } else t(e, r);
                  r = r.sibling;
                }
                o.type === y ? (c = pi(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = fi(o.type, o.key, o.props, null, e.mode, c), Pa(c, o), c.return = e, e = c);
              }
              return s(e);
            case v:
              a: {
                for (l = o.key; r !== null;) {
                  if (r.key === l) {
                    if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
                      n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
                      break a;
                    } else {
                      n(e, r);
                      break;
                    }
                  } else t(e, r);
                  r = r.sibling;
                }
                c = gi(o, e.mode, c), c.return = e, e = c;
              }
              return s(e);
            case D:
              return o = Da(o), b(e, r, o, c);
          }
          if (re(o)) return h(e, r, o, c);
          if (A(o)) {
            if (l = A(o), typeof l != `function`) throw Error(i(150));
            return o = l.call(o), g(e, r, o, c);
          }
          if (typeof o.then == `function`) return b(e, r, Na(o), c);
          if (o.$$typeof === C) return b(e, r, ta(e, o), c);
          Fa(e, o);
        }
        return typeof o == `string` && o !== `` || typeof o == `number` || typeof o == `bigint` ? (o = `` + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = mi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          Ma = 0;
          var i = b(e, t, n, r);
          return ja = null, i;
        } catch (t) {
          if (t === xa || t === Ca) throw t;
          var a = ci(29, t, null, e.mode);
          return a.lanes = r, a.return = e, a;
        }
      };
    }
    var La = Ia(!0),
      Ra = Ia(!1),
      za = !1;
    function Ba(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          lanes: 0,
          hiddenCallbacks: null
        },
        callbacks: null
      };
    }
    function Va(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function Ha(e) {
      return {
        lane: e,
        tag: 0,
        payload: null,
        callback: null,
        next: null
      };
    }
    function Ua(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (r = r.shared, G & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ai(e), ii(e, null, n), t;
      }
      return ti(e, r, t, n), ai(e);
    }
    function Wa(e, t, n) {
      if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, $e(e, n);
      }
    }
    function Ga(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && (r = r.updateQueue, n === r)) {
        var i = null,
          a = null;
        if (n = n.firstBaseUpdate, n !== null) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null
            };
            a === null ? i = a = o : a = a.next = o, n = n.next;
          } while (n !== null);
          a === null ? i = a = t : a = a.next = t;
        } else i = a = t;
        n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks
        }, e.updateQueue = n;
        return;
      }
      e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
    }
    var Ka = !1;
    function qa() {
      if (Ka) {
        var e = fa;
        if (e !== null) throw e;
      }
    }
    function Ja(e, t, n, r) {
      Ka = !1;
      var i = e.updateQueue;
      za = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        c.next = null, o === null ? a = l : o.next = l, o = c;
        var u = e.alternate;
        u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
      }
      if (a !== null) {
        var d = i.baseState;
        o = 0, u = l = c = null, s = a;
        do {
          var f = s.lane & -536870913,
            p = f !== s.lane;
          if (p ? (J & f) === f : (r & f) === f) {
            f !== 0 && f === da && (Ka = !0), u !== null && (u = u.next = {
              lane: 0,
              tag: s.tag,
              payload: s.payload,
              callback: null,
              next: null
            });
            a: {
              var m = e,
                g = s;
              f = t;
              var _ = n;
              switch (g.tag) {
                case 1:
                  if (m = g.payload, typeof m == `function`) {
                    d = m.call(_, d, f);
                    break a;
                  }
                  d = m;
                  break a;
                case 3:
                  m.flags = m.flags & -65537 | 128;
                case 0:
                  if (m = g.payload, f = typeof m == `function` ? m.call(_, d, f) : m, f == null) break a;
                  d = h({}, d, f);
                  break a;
                case 2:
                  za = !0;
              }
            }
            f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
          } else p = {
            lane: f,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
          if (s = s.next, s === null) {
            if (s = i.shared.pending, s === null) break;
            p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
          }
        } while (1);
        u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Gl |= o, e.lanes = o, e.memoizedState = d;
      }
    }
    function Ya(e, t) {
      if (typeof e != `function`) throw Error(i(191, e));
      e.call(t);
    }
    function Xa(e, t) {
      var n = e.callbacks;
      if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ya(n[e], t);
    }
    var Za = se(null),
      Qa = se(0);
    function $a(e, t) {
      e = Wl, F(Qa, e), F(Za, t), Wl = e | t.baseLanes;
    }
    function eo() {
      F(Qa, Wl), F(Za, Za.current);
    }
    function to() {
      Wl = Qa.current, P(Za), P(Qa);
    }
    var no = se(null),
      ro = null;
    function io(e) {
      var t = e.alternate;
      F(lo, lo.current & 1), F(no, e), ro === null && (t === null || Za.current !== null || t.memoizedState !== null) && (ro = e);
    }
    function ao(e) {
      F(lo, lo.current), F(no, e), ro === null && (ro = e);
    }
    function oo(e) {
      e.tag === 22 ? (F(lo, lo.current), F(no, e), ro === null && (ro = e)) : so(e);
    }
    function so() {
      F(lo, lo.current), F(no, no.current);
    }
    function co(e) {
      P(no), ro === e && (ro = null), P(lo);
    }
    var lo = se(0);
    function uo(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
        } else if (t.tag === 19 && (t.memoizedProps.revealOrder === `forwards` || t.memoizedProps.revealOrder === `backwards` || t.memoizedProps.revealOrder === `unstable_legacy-backwards` || t.memoizedProps.revealOrder === `together`)) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    var fo = 0,
      V = null,
      H = null,
      po = null,
      mo = !1,
      ho = !1,
      go = !1,
      _o = 0,
      vo = 0,
      yo = null,
      bo = 0;
    function xo() {
      throw Error(i(321));
    }
    function So(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++) if (!Sr(e[n], t[n])) return !1;
      return !0;
    }
    function Co(e, t, n, r, i, a) {
      return fo = a, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, M.H = e === null || e.memoizedState === null ? Bs : Vs, go = !1, a = n(r, i), go = !1, ho && (a = To(t, n, r, i)), wo(e), a;
    }
    function wo(e) {
      M.H = zs;
      var t = H !== null && H.next !== null;
      if (fo = 0, po = H = V = null, mo = !1, vo = 0, yo = null, t) throw Error(i(300));
      e === null || ic || (e = e.dependencies, e !== null && Qi(e) && (ic = !0));
    }
    function To(e, t, n, r) {
      V = e;
      var a = 0;
      do {
        if (ho && (yo = null), vo = 0, ho = !1, 25 <= a) throw Error(i(301));
        if (a += 1, po = H = null, e.updateQueue != null) {
          var o = e.updateQueue;
          o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
        }
        M.H = Hs, o = t(n, r);
      } while (ho);
      return o;
    }
    function Eo() {
      var e = M.H,
        t = e.useState()[0];
      return t = typeof t.then == `function` ? No(t) : t, e = e.useState()[0], (H === null ? null : H.memoizedState) !== e && (V.flags |= 1024), t;
    }
    function Do() {
      var e = _o !== 0;
      return _o = 0, e;
    }
    function Oo(e, t, n) {
      t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
    }
    function ko(e) {
      if (mo) {
        for (e = e.memoizedState; e !== null;) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        mo = !1;
      }
      fo = 0, po = H = V = null, ho = !1, vo = _o = 0, yo = null;
    }
    function Ao() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return po === null ? V.memoizedState = po = e : po = po.next = e, po;
    }
    function jo() {
      if (H === null) {
        var e = V.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = H.next;
      var t = po === null ? V.memoizedState : po.next;
      if (t !== null) po = t, H = e;else {
        if (e === null) throw V.alternate === null ? Error(i(467)) : Error(i(310));
        H = e, e = {
          memoizedState: H.memoizedState,
          baseState: H.baseState,
          baseQueue: H.baseQueue,
          queue: H.queue,
          next: null
        }, po === null ? V.memoizedState = po = e : po = po.next = e;
      }
      return po;
    }
    function Mo() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null
      };
    }
    function No(e) {
      var t = vo;
      return vo += 1, yo === null && (yo = []), e = Ea(yo, e, t), t = V, (po === null ? t.memoizedState : po.next) === null && (t = t.alternate, M.H = t === null || t.memoizedState === null ? Bs : Vs), e;
    }
    function Po(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return No(e);
        if (e.$$typeof === C) return ea(e);
      }
      throw Error(i(438, String(e)));
    }
    function Fo(e) {
      var t = null,
        n = V.updateQueue;
      if (n !== null && (t = n.memoCache), t == null) {
        var r = V.alternate;
        r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
          data: r.data.map(function (e) {
            return e.slice();
          }),
          index: 0
        })));
      }
      if (t ??= {
        data: [],
        index: 0
      }, n === null && (n = Mo(), V.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = O;
      return t.index++, n;
    }
    function Io(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function Lo(e) {
      return Ro(jo(), H, e);
    }
    function Ro(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(i(311));
      r.lastRenderedReducer = n;
      var a = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (a !== null) {
          var s = a.next;
          a.next = o.next, o.next = s;
        }
        t.baseQueue = a = o, r.pending = null;
      }
      if (o = e.baseState, a === null) e.memoizedState = o;else {
        t = a.next;
        var c = s = null,
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (fo & f) === f : (J & f) === f) {
            var p = u.revertLane;
            if (p === 0) l !== null && (l = l.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null
            }), f === da && (d = !0);else if ((fo & p) === p) {
              u = u.next, p === da && (d = !0);
              continue;
            } else f = {
              lane: 0,
              revertLane: u.revertLane,
              gesture: null,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null
            }, l === null ? (c = l = f, s = o) : l = l.next = f, V.lanes |= p, Gl |= p;
            f = u.action, go && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
          } else p = {
            lane: f,
            revertLane: u.revertLane,
            gesture: u.gesture,
            action: u.action,
            hasEagerState: u.hasEagerState,
            eagerState: u.eagerState,
            next: null
          }, l === null ? (c = l = p, s = o) : l = l.next = p, V.lanes |= f, Gl |= f;
          u = u.next;
        } while (u !== null && u !== t);
        if (l === null ? s = o : l.next = c, !Sr(o, e.memoizedState) && (ic = !0, d && (n = fa, n !== null))) throw n;
        e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
      }
      return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
    }
    function zo(e) {
      var t = jo(),
        n = t.queue;
      if (n === null) throw Error(i(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        a = n.pending,
        o = t.memoizedState;
      if (a !== null) {
        n.pending = null;
        var s = a = a.next;
        do o = e(o, s.action), s = s.next; while (s !== a);
        Sr(o, t.memoizedState) || (ic = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
      }
      return [o, r];
    }
    function Bo(e, t, n) {
      var r = V,
        a = jo(),
        o = B;
      if (o) {
        if (n === void 0) throw Error(i(407));
        n = n();
      } else n = t();
      var s = !Sr((H || a).memoizedState, n);
      if (s && (a.memoizedState = n, ic = !0), a = a.queue, ds(Uo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || po !== null && po.memoizedState.tag & 1) {
        if (r.flags |= 2048, os(9, {
          destroy: void 0
        }, Ho.bind(null, r, a, n, t), null), K === null) throw Error(i(349));
        o || fo & 127 || Vo(r, t, n);
      }
      return n;
    }
    function Vo(e, t, n) {
      e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
      }, t = V.updateQueue, t === null ? (t = Mo(), V.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
    }
    function Ho(e, t, n, r) {
      t.value = n, t.getSnapshot = r, Wo(t) && Go(e);
    }
    function Uo(e, t, n) {
      return n(function () {
        Wo(t) && Go(e);
      });
    }
    function Wo(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Sr(e, n);
      } catch {
        return !0;
      }
    }
    function Go(e) {
      var t = ri(e, 2);
      t !== null && hu(t, e, 2);
    }
    function Ko(e) {
      var t = Ao();
      if (typeof e == `function`) {
        var n = e;
        if (e = n(), go) {
          Ie(!0);
          try {
            n();
          } finally {
            Ie(!1);
          }
        }
      }
      return t.memoizedState = t.baseState = e, t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Io,
        lastRenderedState: e
      }, t;
    }
    function qo(e, t, n, r) {
      return e.baseState = n, Ro(e, H, typeof r == `function` ? r : Io);
    }
    function Jo(e, t, n, r, a) {
      if (Is(e)) throw Error(i(485));
      if (e = t.action, e !== null) {
        var o = {
          payload: a,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          }
        };
        M.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Yo(t, o)) : (o.next = n.next, t.pending = n.next = o);
      }
    }
    function Yo(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = M.T,
          o = {};
        M.T = o;
        try {
          var s = n(i, r),
            c = M.S;
          c !== null && c(o, s), Xo(e, t, s);
        } catch (n) {
          Qo(e, t, n);
        } finally {
          a !== null && o.types !== null && (a.types = o.types), M.T = a;
        }
      } else try {
        a = n(i, r), Xo(e, t, a);
      } catch (n) {
        Qo(e, t, n);
      }
    }
    function Xo(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function` ? n.then(function (n) {
        Zo(e, t, n);
      }, function (n) {
        return Qo(e, t, n);
      }) : Zo(e, t, n);
    }
    function Zo(e, t, n) {
      t.status = `fulfilled`, t.value = n, $o(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Yo(e, n)));
    }
    function Qo(e, t, n) {
      var r = e.pending;
      if (e.pending = null, r !== null) {
        r = r.next;
        do t.status = `rejected`, t.reason = n, $o(t), t = t.next; while (t !== r);
      }
      e.action = null;
    }
    function $o(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function es(e, t) {
      return t;
    }
    function ts(e, t) {
      if (B) {
        var n = K.formState;
        if (n !== null) {
          a: {
            var r = V;
            if (B) {
              if (z) {
                b: {
                  for (var i = z, a = Fi; i.nodeType !== 8;) {
                    if (!a) {
                      i = null;
                      break b;
                    }
                    if (i = cf(i.nextSibling), i === null) {
                      i = null;
                      break b;
                    }
                  }
                  a = i.data, i = a === `F!` || a === `F` ? i : null;
                }
                if (i) {
                  z = cf(i.nextSibling), r = i.data === `F!`;
                  break a;
                }
              }
              Li(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return n = Ao(), n.memoizedState = n.baseState = t, r = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: es,
        lastRenderedState: t
      }, n.queue = r, n = Ns.bind(null, V, r), r.dispatch = n, r = Ko(!1), a = Fs.bind(null, V, !1, r.queue), r = Ao(), i = {
        state: t,
        dispatch: null,
        action: e,
        pending: null
      }, r.queue = i, n = Jo.bind(null, V, i, a, n), i.dispatch = n, r.memoizedState = e, [t, n, !1];
    }
    function ns(e) {
      return rs(jo(), H, e);
    }
    function rs(e, t, n) {
      if (t = Ro(e, t, es)[0], e = Lo(Io)[0], typeof t == `object` && t && typeof t.then == `function`) try {
        var r = No(t);
      } catch (e) {
        throw e === xa ? Ca : e;
      } else r = t;
      t = jo();
      var i = t.queue,
        a = i.dispatch;
      return n !== t.memoizedState && (V.flags |= 2048, os(9, {
        destroy: void 0
      }, is.bind(null, i, n), null)), [r, a, e];
    }
    function is(e, t) {
      e.action = t;
    }
    function as(e) {
      var t = jo(),
        n = H;
      if (n !== null) return rs(t, n, e);
      jo(), t = t.memoizedState, n = jo();
      var r = n.queue.dispatch;
      return n.memoizedState = e, [t, r, !1];
    }
    function os(e, t, n, r) {
      return e = {
        tag: e,
        create: n,
        deps: r,
        inst: t,
        next: null
      }, t = V.updateQueue, t === null && (t = Mo(), V.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
    }
    function ss() {
      return jo().memoizedState;
    }
    function cs(e, t, n, r) {
      var i = Ao();
      V.flags |= e, i.memoizedState = os(1 | t, {
        destroy: void 0
      }, n, r === void 0 ? null : r);
    }
    function ls(e, t, n, r) {
      var i = jo();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      H !== null && r !== null && So(r, H.memoizedState.deps) ? i.memoizedState = os(t, a, n, r) : (V.flags |= e, i.memoizedState = os(1 | t, a, n, r));
    }
    function us(e, t) {
      cs(8390656, 8, e, t);
    }
    function ds(e, t) {
      ls(2048, 8, e, t);
    }
    function fs(e) {
      V.flags |= 4;
      var t = V.updateQueue;
      if (t === null) t = Mo(), V.updateQueue = t, t.events = [e];else {
        var n = t.events;
        n === null ? t.events = [e] : n.push(e);
      }
    }
    function ps(e) {
      var t = jo().memoizedState;
      return fs({
        ref: t,
        nextImpl: e
      }), function () {
        if (G & 2) throw Error(i(440));
        return t.impl.apply(void 0, arguments);
      };
    }
    function ms(e, t) {
      return ls(4, 2, e, t);
    }
    function hs(e, t) {
      return ls(4, 4, e, t);
    }
    function gs(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null) return e = e(), t.current = e, function () {
        t.current = null;
      };
    }
    function _s(e, t, n) {
      n = n == null ? null : n.concat([e]), ls(4, 4, gs.bind(null, t, e), n);
    }
    function vs() {}
    function ys(e, t) {
      var n = jo();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && So(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
    }
    function bs(e, t) {
      var n = jo();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && So(t, r[1])) return r[0];
      if (r = e(), go) {
        Ie(!0);
        try {
          e();
        } finally {
          Ie(!1);
        }
      }
      return n.memoizedState = [r, t], r;
    }
    function xs(e, t, n) {
      return n === void 0 || fo & 1073741824 && !(J & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = mu(), V.lanes |= e, Gl |= e, n);
    }
    function Ss(e, t, n, r) {
      return Sr(n, t) ? n : Za.current === null ? !(fo & 42) || fo & 1073741824 && !(J & 261930) ? (ic = !0, e.memoizedState = n) : (e = mu(), V.lanes |= e, Gl |= e, t) : (e = xs(e, n, r), Sr(e, t) || (ic = !0), e);
    }
    function Cs(e, t, n, r, i) {
      var a = N.p;
      N.p = a !== 0 && 8 > a ? a : 8;
      var o = M.T,
        s = {};
      M.T = s, Fs(e, !1, t, n);
      try {
        var c = i(),
          l = M.S;
        l !== null && l(s, c), typeof c == `object` && c && typeof c.then == `function` ? Ps(e, t, ha(c, r), pu(e)) : Ps(e, t, r, pu(e));
      } catch (n) {
        Ps(e, t, {
          then: function () {},
          status: `rejected`,
          reason: n
        }, pu());
      } finally {
        N.p = a, o !== null && s.types !== null && (o.types = s.types), M.T = o;
      }
    }
    function ws() {}
    function Ts(e, t, n, r) {
      if (e.tag !== 5) throw Error(i(476));
      var a = Es(e).queue;
      Cs(e, a, t, ie, n === null ? ws : function () {
        return Ds(e), n(r);
      });
    }
    function Es(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ie,
        baseState: ie,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Io,
          lastRenderedState: ie
        },
        next: null
      };
      var n = {};
      return t.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Io,
          lastRenderedState: n
        },
        next: null
      }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
    }
    function Ds(e) {
      var t = Es(e);
      t.next === null && (t = e.alternate.memoizedState), Ps(e, t.next.queue, {}, pu());
    }
    function Os() {
      return ea(Qf);
    }
    function ks() {
      return jo().memoizedState;
    }
    function As() {
      return jo().memoizedState;
    }
    function js(e) {
      for (var t = e.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = pu();
            e = Ha(n);
            var r = Ua(t, e, n);
            r !== null && (hu(r, t, n), Wa(r, t, n)), t = {
              cache: sa()
            }, e.payload = t;
            return;
        }
        t = t.return;
      }
    }
    function Ms(e, t, n) {
      var r = pu();
      n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Is(e) ? Ls(t, n) : (n = ni(e, t, n, r), n !== null && (hu(n, e, r), Rs(n, t, r)));
    }
    function Ns(e, t, n) {
      Ps(e, t, n, pu());
    }
    function Ps(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Is(e)) Ls(t, i);else {
        var a = e.alternate;
        if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
          var o = t.lastRenderedState,
            s = a(o, n);
          if (i.hasEagerState = !0, i.eagerState = s, Sr(s, o)) return ti(e, t, i, 0), K === null && ei(), !1;
        } catch {}
        if (n = ni(e, t, i, r), n !== null) return hu(n, e, r), Rs(n, t, r), !0;
      }
      return !1;
    }
    function Fs(e, t, n, r) {
      if (r = {
        lane: 2,
        revertLane: dd(),
        gesture: null,
        action: r,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Is(e)) {
        if (t) throw Error(i(479));
      } else t = ni(e, n, r, 2), t !== null && hu(t, e, 2);
    }
    function Is(e) {
      var t = e.alternate;
      return e === V || t !== null && t === V;
    }
    function Ls(e, t) {
      ho = mo = !0;
      var n = e.pending;
      n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
    }
    function Rs(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, $e(e, n);
      }
    }
    var zs = {
      readContext: ea,
      use: Po,
      useCallback: xo,
      useContext: xo,
      useEffect: xo,
      useImperativeHandle: xo,
      useLayoutEffect: xo,
      useInsertionEffect: xo,
      useMemo: xo,
      useReducer: xo,
      useRef: xo,
      useState: xo,
      useDebugValue: xo,
      useDeferredValue: xo,
      useTransition: xo,
      useSyncExternalStore: xo,
      useId: xo,
      useHostTransitionStatus: xo,
      useFormState: xo,
      useActionState: xo,
      useOptimistic: xo,
      useMemoCache: xo,
      useCacheRefresh: xo
    };
    zs.useEffectEvent = xo;
    var Bs = {
        readContext: ea,
        use: Po,
        useCallback: function (e, t) {
          return Ao().memoizedState = [e, t === void 0 ? null : t], e;
        },
        useContext: ea,
        useEffect: us,
        useImperativeHandle: function (e, t, n) {
          n = n == null ? null : n.concat([e]), cs(4194308, 4, gs.bind(null, t, e), n);
        },
        useLayoutEffect: function (e, t) {
          return cs(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          cs(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = Ao();
          t = t === void 0 ? null : t;
          var r = e();
          if (go) {
            Ie(!0);
            try {
              e();
            } finally {
              Ie(!1);
            }
          }
          return n.memoizedState = [r, t], r;
        },
        useReducer: function (e, t, n) {
          var r = Ao();
          if (n !== void 0) {
            var i = n(t);
            if (go) {
              Ie(!0);
              try {
                n(t);
              } finally {
                Ie(!1);
              }
            }
          } else i = t;
          return r.memoizedState = r.baseState = i, e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: i
          }, r.queue = e, e = e.dispatch = Ms.bind(null, V, e), [r.memoizedState, e];
        },
        useRef: function (e) {
          var t = Ao();
          return e = {
            current: e
          }, t.memoizedState = e;
        },
        useState: function (e) {
          e = Ko(e);
          var t = e.queue,
            n = Ns.bind(null, V, t);
          return t.dispatch = n, [e.memoizedState, n];
        },
        useDebugValue: vs,
        useDeferredValue: function (e, t) {
          return xs(Ao(), e, t);
        },
        useTransition: function () {
          var e = Ko(!1);
          return e = Cs.bind(null, V, e.queue, !0, !1), Ao().memoizedState = e, [!1, e];
        },
        useSyncExternalStore: function (e, t, n) {
          var r = V,
            a = Ao();
          if (B) {
            if (n === void 0) throw Error(i(407));
            n = n();
          } else {
            if (n = t(), K === null) throw Error(i(349));
            J & 127 || Vo(r, t, n);
          }
          a.memoizedState = n;
          var o = {
            value: n,
            getSnapshot: t
          };
          return a.queue = o, us(Uo.bind(null, r, o, e), [e]), r.flags |= 2048, os(9, {
            destroy: void 0
          }, Ho.bind(null, r, o, n, t), null), n;
        },
        useId: function () {
          var e = Ao(),
            t = K.identifierPrefix;
          if (B) {
            var n = Di,
              r = Ei;
            n = (r & ~(1 << 32 - Le(r) - 1)).toString(32) + n, t = `_` + t + `R_` + n, n = _o++, 0 < n && (t += `H` + n.toString(32)), t += `_`;
          } else n = bo++, t = `_` + t + `r_` + n.toString(32) + `_`;
          return e.memoizedState = t;
        },
        useHostTransitionStatus: Os,
        useFormState: ts,
        useActionState: ts,
        useOptimistic: function (e) {
          var t = Ao();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null
          };
          return t.queue = n, t = Fs.bind(null, V, !0, n), n.dispatch = t, [e, t];
        },
        useMemoCache: Fo,
        useCacheRefresh: function () {
          return Ao().memoizedState = js.bind(null, V);
        },
        useEffectEvent: function (e) {
          var t = Ao(),
            n = {
              impl: e
            };
          return t.memoizedState = n, function () {
            if (G & 2) throw Error(i(440));
            return n.impl.apply(void 0, arguments);
          };
        }
      },
      Vs = {
        readContext: ea,
        use: Po,
        useCallback: ys,
        useContext: ea,
        useEffect: ds,
        useImperativeHandle: _s,
        useInsertionEffect: ms,
        useLayoutEffect: hs,
        useMemo: bs,
        useReducer: Lo,
        useRef: ss,
        useState: function () {
          return Lo(Io);
        },
        useDebugValue: vs,
        useDeferredValue: function (e, t) {
          return Ss(jo(), H.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Lo(Io)[0],
            t = jo().memoizedState;
          return [typeof e == `boolean` ? e : No(e), t];
        },
        useSyncExternalStore: Bo,
        useId: ks,
        useHostTransitionStatus: Os,
        useFormState: ns,
        useActionState: ns,
        useOptimistic: function (e, t) {
          return qo(jo(), H, e, t);
        },
        useMemoCache: Fo,
        useCacheRefresh: As
      };
    Vs.useEffectEvent = ps;
    var Hs = {
      readContext: ea,
      use: Po,
      useCallback: ys,
      useContext: ea,
      useEffect: ds,
      useImperativeHandle: _s,
      useInsertionEffect: ms,
      useLayoutEffect: hs,
      useMemo: bs,
      useReducer: zo,
      useRef: ss,
      useState: function () {
        return zo(Io);
      },
      useDebugValue: vs,
      useDeferredValue: function (e, t) {
        var n = jo();
        return H === null ? xs(n, e, t) : Ss(n, H.memoizedState, e, t);
      },
      useTransition: function () {
        var e = zo(Io)[0],
          t = jo().memoizedState;
        return [typeof e == `boolean` ? e : No(e), t];
      },
      useSyncExternalStore: Bo,
      useId: ks,
      useHostTransitionStatus: Os,
      useFormState: as,
      useActionState: as,
      useOptimistic: function (e, t) {
        var n = jo();
        return H === null ? (n.baseState = e, [e, n.queue.dispatch]) : qo(n, H, e, t);
      },
      useMemoCache: Fo,
      useCacheRefresh: As
    };
    Hs.useEffectEvent = ps;
    function Us(e, t, n, r) {
      t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
    }
    var Ws = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = pu(),
          i = Ha(r);
        i.payload = t, n != null && (i.callback = n), t = Ua(e, i, r), t !== null && (hu(t, e, r), Wa(t, e, r));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = pu(),
          i = Ha(r);
        i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Ua(e, i, r), t !== null && (hu(t, e, r), Wa(t, e, r));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = pu(),
          r = Ha(n);
        r.tag = 2, t != null && (r.callback = t), t = Ua(e, r, n), t !== null && (hu(t, e, n), Wa(t, e, n));
      }
    };
    function Gs(e, t, n, r, i, a, o) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Cr(n, r) || !Cr(i, a) : !0;
    }
    function Ks(e, t, n, r) {
      e = t.state, typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ws.enqueueReplaceState(t, t.state, null);
    }
    function qs(e, t) {
      var n = t;
      if (`ref` in t) for (var r in n = {}, t) r !== `ref` && (n[r] = t[r]);
      if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Js(e) {
      Xr(e);
    }
    function Ys(e) {
      console.error(e);
    }
    function Xs(e) {
      Xr(e);
    }
    function Zs(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, {
          componentStack: t.stack
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Qs(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function $s(e, t, n) {
      return n = Ha(n), n.tag = 3, n.payload = {
        element: null
      }, n.callback = function () {
        Zs(e, t);
      }, n;
    }
    function ec(e) {
      return e = Ha(e), e.tag = 3, e;
    }
    function tc(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        e.payload = function () {
          return i(a);
        }, e.callback = function () {
          Qs(t, n, r);
        };
      }
      var o = n.stateNode;
      o !== null && typeof o.componentDidCatch == `function` && (e.callback = function () {
        Qs(t, n, r), typeof i != `function` && (ru === null ? ru = new Set([this]) : ru.add(this));
        var e = r.stack;
        this.componentDidCatch(r.value, {
          componentStack: e === null ? `` : e
        });
      });
    }
    function nc(e, t, n, r, a) {
      if (n.flags |= 32768, typeof r == `object` && r && typeof r.then == `function`) {
        if (t = n.alternate, t !== null && Zi(t, n, a, !0), n = no.current, n !== null) {
          switch (n.tag) {
            case 31:
            case 13:
              return ro === null ? Du() : n.alternate === null && X === 0 && (X = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === wa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Gu(e, r, a)), !1;
            case 22:
              return n.flags |= 65536, r === wa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
                transitions: null,
                markerInstances: null,
                retryQueue: new Set([r])
              }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Gu(e, r, a)), !1;
          }
          throw Error(i(435, n.tag));
        }
        return Gu(e, r, a), Du(), !1;
      }
      if (B) return t = no.current, t === null ? (r !== Ii && (t = Error(i(423), {
        cause: r
      }), Ui(vi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = vi(r, n), a = $s(e.stateNode, r, a), Ga(e, a), X !== 4 && (X = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Ii && (e = Error(i(422), {
        cause: r
      }), Ui(vi(e, n)))), !1;
      var o = Error(i(520), {
        cause: r
      });
      if (o = vi(o, n), Xl === null ? Xl = [o] : Xl.push(o), X !== 4 && (X = 2), t === null) return !0;
      r = vi(r, n), n = t;
      do {
        switch (n.tag) {
          case 3:
            return n.flags |= 65536, e = a & -a, n.lanes |= e, e = $s(n.stateNode, r, e), Ga(n, e), !1;
          case 1:
            if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == `function` || o !== null && typeof o.componentDidCatch == `function` && (ru === null || !ru.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = ec(a), tc(a, e, n, r), Ga(n, a), !1;
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var rc = Error(i(461)),
      ic = !1;
    function ac(e, t, n, r) {
      t.child = e === null ? Ra(t, null, n, r) : La(t, e.child, n, r);
    }
    function oc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return $i(t), r = Co(e, t, n, o, a, i), s = Do(), e !== null && !ic ? (Oo(e, t, i), Ac(e, t, i)) : (B && s && Ai(t), t.flags |= 1, ac(e, t, r, i), t.child);
    }
    function sc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` && !li(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, cc(e, t, a, r, i)) : (e = fi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
      }
      if (a = e.child, !jc(e, i)) {
        var o = a.memoizedProps;
        if (n = n.compare, n = n === null ? Cr : n, n(o, r) && e.ref === t.ref) return Ac(e, t, i);
      }
      return t.flags |= 1, e = ui(a, r), e.ref = t.ref, e.return = t, t.child = e;
    }
    function cc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Cr(a, r) && e.ref === t.ref) if (ic = !1, t.pendingProps = r = a, jc(e, i)) e.flags & 131072 && (ic = !0);else return t.lanes = e.lanes, Ac(e, t, i);
      }
      return gc(e, t, n, r, i);
    }
    function lc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (e === null && t.stateNode === null && (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), r.mode === `hidden`) {
        if (t.flags & 128) {
          if (a = a === null ? n : a.baseLanes | n, e !== null) {
            for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
            r = i & ~a;
          } else r = 0, t.child = null;
          return dc(e, t, a, n, r);
        }
        if (n & 536870912) t.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, e !== null && ya(t, a === null ? null : a.cachePool), a === null ? eo() : $a(t, a), oo(t);else return r = t.lanes = 536870912, dc(e, t, a === null ? n : a.baseLanes | n, n, r);
      } else a === null ? (e !== null && ya(t, null), eo(), so(t)) : (ya(t, a.cachePool), $a(t, a), so(t), t.memoizedState = null);
      return ac(e, t, i, n), t.child;
    }
    function uc(e, t) {
      return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), t.sibling;
    }
    function dc(e, t, n, r, i) {
      var a = va();
      return a = a === null ? null : {
        parent: oa._currentValue,
        pool: a
      }, t.memoizedState = {
        baseLanes: n,
        cachePool: a
      }, e !== null && ya(t, null), eo(), oo(t), e !== null && Zi(e, t, r, !0), t.childLanes = i, null;
    }
    function fc(e, t) {
      return t = Tc({
        mode: t.mode,
        children: t.children
      }, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
    }
    function pc(e, t, n) {
      return La(t, e.child, null, n), e = fc(t, t.pendingProps), e.flags |= 2, co(t), t.memoizedState = null, e;
    }
    function mc(e, t, n) {
      var r = t.pendingProps,
        a = (t.flags & 128) != 0;
      if (t.flags &= -129, e === null) {
        if (B) {
          if (r.mode === `hidden`) return e = fc(t, r), t.lanes = 536870912, uc(null, e);
          if (ao(t), (e = z) ? (e = rf(e, Fi), e = e !== null && e.data === `&` ? e : null, e !== null && (t.memoizedState = {
            dehydrated: e,
            treeContext: Ti === null ? null : {
              id: Ei,
              overflow: Di
            },
            retryLane: 536870912,
            hydrationErrors: null
          }, n = hi(e), n.return = t, t.child = n, Ni = t, z = null)) : e = null, e === null) throw Li(t);
          return t.lanes = 536870912, null;
        }
        return fc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if (ao(t), a) {
          if (t.flags & 256) t.flags &= -257, t = pc(e, t, n);else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;else throw Error(i(558));
        } else if (ic || Zi(e, t, n, !1), a = (n & e.childLanes) !== 0, ic || a) {
          if (r = K, r !== null && (s = et(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, ri(e, s), hu(r, e, s), rc;
          Du(), t = pc(e, t, n);
        } else e = o.treeContext, z = cf(s.nextSibling), Ni = t, B = !0, Pi = null, Fi = !1, e !== null && Mi(t, e), t = fc(t, r), t.flags |= 4096;
        return t;
      }
      return e = ui(e.child, {
        mode: r.mode,
        children: r.children
      }), e.ref = t.ref, t.child = e, e.return = t, e;
    }
    function hc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);else {
        if (typeof n != `function` && typeof n != `object`) throw Error(i(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function gc(e, t, n, r, i) {
      return $i(t), n = Co(e, t, n, r, void 0, i), r = Do(), e !== null && !ic ? (Oo(e, t, i), Ac(e, t, i)) : (B && r && Ai(t), t.flags |= 1, ac(e, t, n, i), t.child);
    }
    function _c(e, t, n, r, i, a) {
      return $i(t), t.updateQueue = null, n = To(t, r, n, i), wo(e), r = Do(), e !== null && !ic ? (Oo(e, t, a), Ac(e, t, a)) : (B && r && Ai(t), t.flags |= 1, ac(e, t, n, a), t.child);
    }
    function vc(e, t, n, r, i) {
      if ($i(t), t.stateNode === null) {
        var a = oi,
          o = n.contextType;
        typeof o == `object` && o && (a = ea(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ws, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ba(t), o = n.contextType, a.context = typeof o == `object` && o ? ea(o) : oi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == `function` && (Us(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == `function` || typeof a.getSnapshotBeforeUpdate == `function` || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (o = a.state, typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(), o !== a.state && Ws.enqueueReplaceState(a, a.state, null), Ja(t, r, a, i), qa(), a.state = t.memoizedState), typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !0;
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = qs(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        o = oi, typeof u == `object` && u && (o = ea(u));
        var d = n.getDerivedStateFromProps;
        u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`, s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (s || l !== o) && Ks(t, a, r, o), za = !1;
        var f = t.memoizedState;
        a.state = f, Ja(t, r, a, i), qa(), l = t.memoizedState, s || f !== l || za ? (typeof d == `function` && (Us(t, n, d, r), l = t.memoizedState), (c = za || Gs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !1);
      } else {
        a = t.stateNode, Va(e, t), o = t.memoizedProps, u = qs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = oi, typeof l == `object` && l && (c = ea(l)), s = n.getDerivedStateFromProps, (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (o !== d || f !== c) && Ks(t, a, r, c), za = !1, f = t.memoizedState, a.state = f, Ja(t, r, a, i), qa();
        var p = t.memoizedState;
        o !== d || f !== p || za || e !== null && e.dependencies !== null && Qi(e.dependencies) ? (typeof s == `function` && (Us(t, n, s, r), p = t.memoizedState), (u = za || Gs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Qi(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != `function` && typeof a.componentWillUpdate != `function` || (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == `function` && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == `function` && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
      }
      return a = r, hc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = La(t, e.child, null, i), t.child = La(t, null, n, i)) : ac(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ac(e, t, i), e;
    }
    function yc(e, t, n, r) {
      return Vi(), t.flags |= 256, ac(e, t, n, r), t.child;
    }
    var bc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function xc(e) {
      return {
        baseLanes: e,
        cachePool: ba()
      };
    }
    function Sc(e, t, n) {
      return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Jl), e;
    }
    function Cc(e, t, n) {
      var r = t.pendingProps,
        a = !1,
        o = (t.flags & 128) != 0,
        s;
      if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (lo.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
        if (B) {
          if (a ? io(t) : so(t), (e = z) ? (e = rf(e, Fi), e = e !== null && e.data !== `&` ? e : null, e !== null && (t.memoizedState = {
            dehydrated: e,
            treeContext: Ti === null ? null : {
              id: Ei,
              overflow: Di
            },
            retryLane: 536870912,
            hydrationErrors: null
          }, n = hi(e), n.return = t, t.child = n, Ni = t, z = null)) : e = null, e === null) throw Li(t);
          return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
        }
        var c = r.children;
        return r = r.fallback, a ? (so(t), a = t.mode, c = Tc({
          mode: `hidden`,
          children: c
        }, a), r = pi(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, uc(null, r)) : (io(t), wc(t, c));
      }
      var l = e.memoizedState;
      if (l !== null && (c = l.dehydrated, c !== null)) {
        if (o) t.flags & 256 ? (io(t), t.flags &= -257, t = Ec(e, t, n)) : t.memoizedState === null ? (so(t), c = r.fallback, a = t.mode, r = Tc({
          mode: `visible`,
          children: r.children
        }, a), c = pi(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, La(t, e.child, null, n), r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, t = uc(null, r)) : (so(t), t.child = e.child, t.flags |= 128, t = null);else if (io(t), of(c)) {
          if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
          s = u, r = Error(i(419)), r.stack = ``, r.digest = s, Ui({
            value: r,
            source: null,
            stack: null
          }), t = Ec(e, t, n);
        } else if (ic || Zi(e, t, n, !1), s = (n & e.childLanes) !== 0, ic || s) {
          if (s = K, s !== null && (r = et(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ri(e, r), hu(s, e, r), rc;
          af(c) || Du(), t = Ec(e, t, n);
        } else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, z = cf(c.nextSibling), Ni = t, B = !0, Pi = null, Fi = !1, e !== null && Mi(t, e), t = wc(t, r.children), t.flags |= 4096);
        return t;
      }
      return a ? (so(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ui(l, {
        mode: `hidden`,
        children: r.children
      }), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = pi(c, a, n, null), c.flags |= 2) : c = ui(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, uc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = xc(n) : (a = c.cachePool, a === null ? a = ba() : (l = oa._currentValue, a = a.parent === l ? a : {
        parent: l,
        pool: l
      }), c = {
        baseLanes: c.baseLanes | n,
        cachePool: a
      }), r.memoizedState = c, r.childLanes = Sc(e, s, n), t.memoizedState = bc, uc(e.child, r)) : (io(t), n = e.child, e = n.sibling, n = ui(n, {
        mode: `visible`,
        children: r.children
      }), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
    }
    function wc(e, t) {
      return t = Tc({
        mode: `visible`,
        children: t
      }, e.mode), t.return = e, e.child = t;
    }
    function Tc(e, t) {
      return e = ci(22, e, null, t), e.lanes = 0, e;
    }
    function Ec(e, t, n) {
      return La(t, e.child, null, n), e = wc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
    }
    function Dc(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      r !== null && (r.lanes |= t), Yi(e.return, t, n);
    }
    function Oc(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
        treeForkCount: a
      } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
    }
    function kc(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = lo.current,
        s = (o & 2) != 0;
      if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, F(lo, o), ac(e, t, r, n), r = B ? Si : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && Dc(e, n, t);else if (e.tag === 19) Dc(e, n, t);else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break a;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break a;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      switch (i) {
        case `forwards`:
          for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && uo(e) === null && (i = n), n = n.sibling;
          n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Oc(t, !1, i, n, a, r);
          break;
        case `backwards`:
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null;) {
            if (e = i.alternate, e !== null && uo(e) === null) {
              t.child = i;
              break;
            }
            e = i.sibling, i.sibling = n, n = i, i = e;
          }
          Oc(t, !0, n, null, a, r);
          break;
        case `together`:
          Oc(t, !1, null, null, void 0, r);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Ac(e, t, n) {
      if (e !== null && (t.dependencies = e.dependencies), Gl |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
        if (Zi(e, t, n, !1), (n & t.childLanes) === 0) return null;
      } else return null;
      if (e !== null && t.child !== e.child) throw Error(i(153));
      if (t.child !== null) {
        for (e = t.child, n = ui(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ui(e, e.pendingProps), n.return = t;
        n.sibling = null;
      }
      return t.child;
    }
    function jc(e, t) {
      return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Qi(e))) : !0;
    }
    function Mc(e, t, n) {
      switch (t.tag) {
        case 3:
          R(t, t.stateNode.containerInfo), qi(t, oa, e.memoizedState.cache), Vi();
          break;
        case 27:
        case 5:
          de(t);
          break;
        case 4:
          R(t, t.stateNode.containerInfo);
          break;
        case 10:
          qi(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return t.flags |= 128, ao(t), null;
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (io(t), e = Ac(e, t, n), e === null ? null : e.sibling) : Cc(e, t, n) : (io(t), t.flags |= 128, null);
          io(t);
          break;
        case 19:
          var i = (e.flags & 128) != 0;
          if (r = (n & t.childLanes) !== 0, r ||= (Zi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
            if (r) return kc(e, t, n);
            t.flags |= 128;
          }
          if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), F(lo, lo.current), r) break;
          return null;
        case 22:
          return t.lanes = 0, lc(e, t, n, t.pendingProps);
        case 24:
          qi(t, oa, e.memoizedState.cache);
      }
      return Ac(e, t, n);
    }
    function Nc(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) ic = !0;else {
          if (!jc(e, n) && !(t.flags & 128)) return ic = !1, Mc(e, t, n);
          ic = !!(e.flags & 131072);
        }
      } else ic = !1, B && t.flags & 1048576 && ki(t, Si, t.index);
      switch (t.lanes = 0, t.tag) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (e = Da(t.elementType), t.type = e, typeof e == `function`) li(e) ? (r = qs(e, r), t.tag = 1, t = vc(null, t, e, r, n)) : (t.tag = 0, t = gc(null, t, e, r, n));else {
              if (e != null) {
                var a = e.$$typeof;
                if (a === w) {
                  t.tag = 11, t = oc(null, t, e, r, n);
                  break a;
                } else if (a === E) {
                  t.tag = 14, t = sc(null, t, e, r, n);
                  break a;
                }
              }
              throw t = j(e) || e, Error(i(306, t, ``));
            }
          }
          return t;
        case 0:
          return gc(e, t, t.type, t.pendingProps, n);
        case 1:
          return r = t.type, a = qs(r, t.pendingProps), vc(e, t, r, a, n);
        case 3:
          a: {
            if (R(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            a = o.element, Va(e, t), Ja(t, r, null, n);
            var s = t.memoizedState;
            if (r = s.cache, qi(t, oa, r), r !== o.cache && Xi(t, [oa], n, !0), qa(), r = s.element, o.isDehydrated) {
              if (o = {
                element: r,
                isDehydrated: !1,
                cache: s.cache
              }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                t = yc(e, t, r, n);
                break a;
              } else if (r !== a) {
                a = vi(Error(i(424)), t), Ui(a), t = yc(e, t, r, n);
                break a;
              } else {
                switch (e = t.stateNode.containerInfo, e.nodeType) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
                }
                for (z = cf(e.firstChild), Ni = t, B = !0, Pi = null, Fi = !0, n = Ra(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
              }
            } else {
              if (Vi(), r === a) {
                t = Ac(e, t, n);
                break a;
              }
              ac(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return hc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : B || (n = t.type, e = t.pendingProps, r = Bd(I.current).createElement(n), r[ot] = t, r[st] = e, Pd(r, n, e), yt(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
        case 27:
          return de(t), e === null && B && (r = t.stateNode = ff(t.type, t.pendingProps, I.current), Ni = t, Fi = !0, a = z, Zd(t.type) ? (lf = a, z = cf(r.firstChild)) : z = a), ac(e, t, t.pendingProps.children, n), hc(e, t), e === null && (t.flags |= 4194304), t.child;
        case 5:
          return e === null && B && ((a = r = z) && (r = tf(r, t.type, t.pendingProps, Fi), r === null ? a = !1 : (t.stateNode = r, Ni = t, z = cf(r.firstChild), Fi = !1, a = !0)), a || Li(t)), de(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Ud(a, o) ? r = null : s !== null && Ud(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Co(e, t, Eo, null, null, n), Qf._currentValue = a), hc(e, t), ac(e, t, r, n), t.child;
        case 6:
          return e === null && B && ((e = n = z) && (n = nf(n, t.pendingProps, Fi), n === null ? e = !1 : (t.stateNode = n, Ni = t, z = null, e = !0)), e || Li(t)), null;
        case 13:
          return Cc(e, t, n);
        case 4:
          return R(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = La(t, null, r, n) : ac(e, t, r, n), t.child;
        case 11:
          return oc(e, t, t.type, t.pendingProps, n);
        case 7:
          return ac(e, t, t.pendingProps, n), t.child;
        case 8:
          return ac(e, t, t.pendingProps.children, n), t.child;
        case 12:
          return ac(e, t, t.pendingProps.children, n), t.child;
        case 10:
          return r = t.pendingProps, qi(t, t.type, r.value), ac(e, t, r.children, n), t.child;
        case 9:
          return a = t.type._context, r = t.pendingProps.children, $i(t), a = ea(a), r = r(a), t.flags |= 1, ac(e, t, r, n), t.child;
        case 14:
          return sc(e, t, t.type, t.pendingProps, n);
        case 15:
          return cc(e, t, t.type, t.pendingProps, n);
        case 19:
          return kc(e, t, n);
        case 31:
          return mc(e, t, n);
        case 22:
          return lc(e, t, n, t.pendingProps);
        case 24:
          return $i(t), r = ea(oa), e === null ? (a = va(), a === null && (a = K, o = sa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
            parent: r,
            cache: a
          }, Ba(t), qi(t, oa, a)) : ((e.lanes & n) !== 0 && (Va(e, t), Ja(t, null, null, n), qa()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, qi(t, oa, r), r !== a.cache && Xi(t, [oa], n, !0)) : (a = {
            parent: r,
            cache: r
          }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), qi(t, oa, r))), ac(e, t, t.pendingProps.children, n), t.child;
        case 29:
          throw t.pendingProps;
      }
      throw Error(i(156, t.tag));
    }
    function Pc(e) {
      e.flags |= 4;
    }
    function Fc(e, t, n, r, i) {
      if ((t = (e.mode & 32) != 0) && (t = !1), t) {
        if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;else if (wu()) e.flags |= 8192;else throw Oa = wa, Sa;
      } else e.flags &= -16777217;
    }
    function Ic(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;else if (e.flags |= 16777216, !Wf(t)) if (wu()) e.flags |= 8192;else throw Oa = wa, Sa;
    }
    function Lc(e, t) {
      t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Je(), e.lanes |= t, Yl |= t);
    }
    function Rc(e, t) {
      if (!B) switch (e.tailMode) {
        case `hidden`:
          t = e.tail;
          for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
          break;
        case `collapsed`:
          n = e.tail;
          for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
          r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
      }
    }
    function U(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
      return e.subtreeFlags |= r, e.childLanes = n, t;
    }
    function zc(e, t, n) {
      var r = t.pendingProps;
      switch (ji(t), t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return U(t), null;
        case 1:
          return U(t), null;
        case 3:
          return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Ji(oa), ue(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Bi(t) ? Pc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Hi())), U(t), null;
        case 26:
          var a = t.type,
            o = t.memoizedState;
          return e === null ? (Pc(t), o === null ? (U(t), Fc(t, a, null, r, n)) : (U(t), Ic(t, o))) : o ? o === e.memoizedState ? (U(t), t.flags &= -16777217) : (Pc(t), U(t), Ic(t, o)) : (e = e.memoizedProps, e !== r && Pc(t), U(t), Fc(t, a, e, r, n)), null;
        case 27:
          if (fe(t), n = I.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Pc(t);else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return U(t), null;
            }
            e = ce.current, Bi(t) ? Ri(t, e) : (e = ff(a, r, n), t.stateNode = e, Pc(t));
          }
          return U(t), null;
        case 5:
          if (fe(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Pc(t);else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return U(t), null;
            }
            if (o = ce.current, Bi(t)) Ri(t, o);else {
              var s = Bd(I.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                  break;
                case 2:
                  o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, a);
                  break;
                default:
                  switch (a) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                      break;
                    case `math`:
                      o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, a);
                      break;
                    case `script`:
                      o = s.createElement(`div`), o.innerHTML = `<script><\/script>`, o = o.removeChild(o.firstChild);
                      break;
                    case `select`:
                      o = typeof r.is == `string` ? s.createElement(`select`, {
                        is: r.is
                      }) : s.createElement(`select`), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
                      break;
                    default:
                      o = typeof r.is == `string` ? s.createElement(a, {
                        is: r.is
                      }) : s.createElement(a);
                  }
              }
              o[ot] = t, o[st] = r;
              a: for (s = t.child; s !== null;) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  s.child.return = s, s = s.child;
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null;) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                s.sibling.return = s.return, s = s.sibling;
              }
              t.stateNode = o;
              a: switch (Pd(o, a, r), a) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && Pc(t);
            }
          }
          return U(t), Fc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && Pc(t);else {
            if (typeof r != `string` && t.stateNode === null) throw Error(i(166));
            if (e = I.current, Bi(t)) {
              if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ni, a !== null) switch (a.tag) {
                case 27:
                case 5:
                  r = a.memoizedProps;
              }
              e[ot] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Md(e.nodeValue, n)), e || Li(t, !0);
            } else e = Bd(e).createTextNode(r), e[ot] = t, t.stateNode = e;
          }
          return U(t), null;
        case 31:
          if (n = t.memoizedState, e === null || e.memoizedState !== null) {
            if (r = Bi(t), n !== null) {
              if (e === null) {
                if (!r) throw Error(i(318));
                if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
                e[ot] = t;
              } else Vi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
              U(t), e = !1;
            } else n = Hi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
            if (!e) return t.flags & 256 ? (co(t), t) : (co(t), null);
            if (t.flags & 128) throw Error(i(558));
          }
          return U(t), null;
        case 13:
          if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (a = Bi(t), r !== null && r.dehydrated !== null) {
              if (e === null) {
                if (!a) throw Error(i(318));
                if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
                a[ot] = t;
              } else Vi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
              U(t), a = !1;
            } else a = Hi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
            if (!a) return t.flags & 256 ? (co(t), t) : (co(t), null);
          }
          return co(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Lc(t, t.updateQueue), U(t), null);
        case 4:
          return ue(), e === null && Sd(t.stateNode.containerInfo), U(t), null;
        case 10:
          return Ji(t.type), U(t), null;
        case 19:
          if (P(lo), r = t.memoizedState, r === null) return U(t), null;
          if (a = (t.flags & 128) != 0, o = r.rendering, o === null) {
            if (a) Rc(r, !1);else {
              if (X !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
                if (o = uo(e), o !== null) {
                  for (t.flags |= 128, Rc(r, !1), e = o.updateQueue, t.updateQueue = e, Lc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) di(n, e), n = n.sibling;
                  return F(lo, lo.current & 1 | 2), B && Oi(t, r.treeForkCount), t.child;
                }
                e = e.sibling;
              }
              r.tail !== null && Te() > tu && (t.flags |= 128, a = !0, Rc(r, !1), t.lanes = 4194304);
            }
          } else {
            if (!a) if (e = uo(o), e !== null) {
              if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Lc(t, e), Rc(r, !0), r.tail === null && r.tailMode === `hidden` && !o.alternate && !B) return U(t), null;
            } else 2 * Te() - r.renderingStartTime > tu && n !== 536870912 && (t.flags |= 128, a = !0, Rc(r, !1), t.lanes = 4194304);
            r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
          }
          return r.tail === null ? (U(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Te(), e.sibling = null, n = lo.current, F(lo, a ? n & 1 | 2 : n & 1), B && Oi(t, r.treeForkCount), e);
        case 22:
        case 23:
          return co(t), to(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (U(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : U(t), n = t.updateQueue, n !== null && Lc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && P(_a), null;
        case 24:
          return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ji(oa), U(t), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(i(156, t.tag));
    }
    function Bc(e, t) {
      switch (ji(t), t.tag) {
        case 1:
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
          return Ji(oa), ue(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5:
          return fe(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if (co(t), t.alternate === null) throw Error(i(340));
            Vi();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 13:
          if (co(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
            if (t.alternate === null) throw Error(i(340));
            Vi();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
          return P(lo), null;
        case 4:
          return ue(), null;
        case 10:
          return Ji(t.type), null;
        case 22:
        case 23:
          return co(t), to(), e !== null && P(_a), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 24:
          return Ji(oa), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Vc(e, t) {
      switch (ji(t), t.tag) {
        case 3:
          Ji(oa), ue();
          break;
        case 26:
        case 27:
        case 5:
          fe(t);
          break;
        case 4:
          ue();
          break;
        case 31:
          t.memoizedState !== null && co(t);
          break;
        case 13:
          co(t);
          break;
        case 19:
          P(lo);
          break;
        case 10:
          Ji(t.type);
          break;
        case 22:
        case 23:
          co(t), to(), e !== null && P(_a);
          break;
        case 24:
          Ji(oa);
      }
    }
    function Hc(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              r = a(), o.destroy = r;
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Uc(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                o.destroy = void 0, i = t;
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  Z(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Wc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          Xa(t, n);
        } catch (t) {
          Z(e, e.return, t);
        }
      }
    }
    function Gc(e, t, n) {
      n.props = qs(e.type, e.memoizedProps), n.state = e.memoizedState;
      try {
        n.componentWillUnmount();
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Kc(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? e.refCleanup = n(r) : n.current = r;
        }
      } catch (n) {
        Z(e, t, n);
      }
    }
    function qc(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null) if (typeof r == `function`) try {
        r();
      } catch (n) {
        Z(e, t, n);
      } finally {
        e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
      } else if (typeof n == `function`) try {
        n(null);
      } catch (n) {
        Z(e, t, n);
      } else n.current = null;
    }
    function Jc(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Yc(e, t, n) {
      try {
        var r = e.stateNode;
        Fd(r, e.type, n, t), r[st] = t;
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Xc(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
    }
    function Zc(e) {
      a: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || Xc(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
          if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Qc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = $t));else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Qc(e, t, n), e = e.sibling; e !== null;) Qc(e, t, n), e = e.sibling;
    }
    function $c(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for ($c(e, t, n), e = e.sibling; e !== null;) $c(e, t, n), e = e.sibling;
    }
    function el(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
        Pd(t, r, n), t[ot] = e, t[st] = n;
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    var tl = !1,
      nl = !1,
      rl = !1,
      il = typeof WeakSet == `function` ? WeakSet : Set,
      al = null;
    function ol(e, t) {
      if (e = e.containerInfo, Rd = sp, e = Dr(e), Or(e)) {
        if (`selectionStart` in e) var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };else a: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var a = r.anchorOffset,
              o = r.focusNode;
            r = r.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break a;
            }
            var s = 0,
              c = -1,
              l = -1,
              u = 0,
              d = 0,
              f = e,
              p = null;
            b: for (;;) {
              for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
              for (;;) {
                if (f === e) break b;
                if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
                f = p, p = f.parentNode;
              }
              f = m;
            }
            n = c === -1 || l === -1 ? null : {
              start: c,
              end: l
            };
          } else n = null;
        }
        n ||= {
          start: 0,
          end: 0
        };
      } else n = null;
      for (zd = {
        focusedElem: e,
        selectionRange: n
      }, sp = !1, al = t; al !== null;) if (t = al, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, al = e;else for (; al !== null;) {
        switch (t = al, o = t.alternate, e = t.flags, t.tag) {
          case 0:
            if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
            break;
          case 11:
          case 15:
            break;
          case 1:
            if (e & 1024 && o !== null) {
              e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
              try {
                var h = qs(n.type, a);
                e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
              } catch (e) {
                Z(n, n.return, e);
              }
            }
            break;
          case 3:
            if (e & 1024) {
              if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);else if (n === 1) switch (e.nodeName) {
                case `HEAD`:
                case `HTML`:
                case `BODY`:
                  ef(e);
                  break;
                default:
                  e.textContent = ``;
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          default:
            if (e & 1024) throw Error(i(163));
        }
        if (e = t.sibling, e !== null) {
          e.return = t.return, al = e;
          break;
        }
        al = t.return;
      }
    }
    function sl(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          xl(e, n), r & 4 && Hc(5, n);
          break;
        case 1:
          if (xl(e, n), r & 4) if (e = n.stateNode, t === null) try {
            e.componentDidMount();
          } catch (e) {
            Z(n, n.return, e);
          } else {
            var i = qs(n.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          r & 64 && Wc(n), r & 512 && Kc(n, n.return);
          break;
        case 3:
          if (xl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
            if (t = null, n.child !== null) switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
            try {
              Xa(e, t);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && el(n);
        case 26:
        case 5:
          xl(e, n), t === null && r & 4 && Jc(n), r & 512 && Kc(n, n.return);
          break;
        case 12:
          xl(e, n);
          break;
        case 31:
          xl(e, n), r & 4 && fl(e, n);
          break;
        case 13:
          xl(e, n), r & 4 && pl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ju.bind(null, n), sf(e, n))));
          break;
        case 22:
          if (r = n.memoizedState !== null || tl, !r) {
            t = t !== null && t.memoizedState !== null || nl, i = tl;
            var a = nl;
            tl = r, (nl = t) && !a ? Cl(e, n, (n.subtreeFlags & 8772) != 0) : xl(e, n), tl = i, nl = a;
          }
          break;
        case 30:
          break;
        default:
          xl(e, n);
      }
    }
    function cl(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, cl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && mt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var W = null,
      ll = !1;
    function ul(e, t, n) {
      for (n = n.child; n !== null;) dl(e, t, n), n = n.sibling;
    }
    function dl(e, t, n) {
      if (Fe && typeof Fe.onCommitFiberUnmount == `function`) try {
        Fe.onCommitFiberUnmount(Pe, n);
      } catch {}
      switch (n.tag) {
        case 26:
          nl || qc(n, t), ul(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
          break;
        case 27:
          nl || qc(n, t);
          var r = W,
            i = ll;
          Zd(n.type) && (W = n.stateNode, ll = !1), ul(e, t, n), pf(n.stateNode), W = r, ll = i;
          break;
        case 5:
          nl || qc(n, t);
        case 6:
          if (r = W, i = ll, W = null, ul(e, t, n), W = r, ll = i, W !== null) if (ll) try {
            (W.nodeType === 9 ? W.body : W.nodeName === `HTML` ? W.ownerDocument.body : W).removeChild(n.stateNode);
          } catch (e) {
            Z(n, t, e);
          } else try {
            W.removeChild(n.stateNode);
          } catch (e) {
            Z(n, t, e);
          }
          break;
        case 18:
          W !== null && (ll ? (e = W, Qd(e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(W, n.stateNode));
          break;
        case 4:
          r = W, i = ll, W = n.stateNode.containerInfo, ll = !0, ul(e, t, n), W = r, ll = i;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Uc(2, n, t), nl || Uc(4, n, t), ul(e, t, n);
          break;
        case 1:
          nl || (qc(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function` && Gc(n, t, r)), ul(e, t, n);
          break;
        case 21:
          ul(e, t, n);
          break;
        case 22:
          nl = (r = nl) || n.memoizedState !== null, ul(e, t, n), nl = r;
          break;
        default:
          ul(e, t, n);
      }
    }
    function fl(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Np(e);
        } catch (e) {
          Z(t, t.return, e);
        }
      }
    }
    function pl(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
        Np(e);
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function ml(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new il()), t;
        case 22:
          return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new il()), t;
        default:
          throw Error(i(435, e.tag));
      }
    }
    function hl(e, t) {
      var n = ml(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = Yu.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function gl(e, t) {
      var n = t.deletions;
      if (n !== null) for (var r = 0; r < n.length; r++) {
        var a = n[r],
          o = e,
          s = t,
          c = s;
        a: for (; c !== null;) {
          switch (c.tag) {
            case 27:
              if (Zd(c.type)) {
                W = c.stateNode, ll = !1;
                break a;
              }
              break;
            case 5:
              W = c.stateNode, ll = !1;
              break a;
            case 3:
            case 4:
              W = c.stateNode.containerInfo, ll = !0;
              break a;
          }
          c = c.return;
        }
        if (W === null) throw Error(i(160));
        dl(o, s, a), W = null, ll = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
      }
      if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) vl(t, e), t = t.sibling;
    }
    var _l = null;
    function vl(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          gl(t, e), yl(e), r & 4 && (Uc(3, e, e.return), Hc(3, e), Uc(5, e, e.return));
          break;
        case 1:
          gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), r & 64 && tl && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
          break;
        case 26:
          var a = _l;
          if (gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), r & 4) {
            var o = n === null ? null : n.memoizedState;
            if (r = e.memoizedState, n === null) {
              if (r === null) {
                if (e.stateNode === null) {
                  a: {
                    r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
                    b: switch (r) {
                      case `title`:
                        o = a.getElementsByTagName(`title`)[0], (!o || o[pt] || o[ot] || o.namespaceURI === `http://www.w3.org/2000/svg` || o.hasAttribute(`itemprop`)) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector(`head > title`))), Pd(o, r, n), o[ot] = e, yt(o), r = o;
                        break a;
                      case `link`:
                        var s = Vf(`link`, `href`, a).get(r + (n.href || ``));
                        if (s) {
                          for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute(`href`) === (n.href == null || n.href === `` ? null : n.href) && o.getAttribute(`rel`) === (n.rel == null ? null : n.rel) && o.getAttribute(`title`) === (n.title == null ? null : n.title) && o.getAttribute(`crossorigin`) === (n.crossOrigin == null ? null : n.crossOrigin)) {
                            s.splice(c, 1);
                            break b;
                          }
                        }
                        o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
                        break;
                      case `meta`:
                        if (s = Vf(`meta`, `content`, a).get(r + (n.content || ``))) {
                          for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute(`content`) === (n.content == null ? null : `` + n.content) && o.getAttribute(`name`) === (n.name == null ? null : n.name) && o.getAttribute(`property`) === (n.property == null ? null : n.property) && o.getAttribute(`http-equiv`) === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute(`charset`) === (n.charSet == null ? null : n.charSet)) {
                            s.splice(c, 1);
                            break b;
                          }
                        }
                        o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
                        break;
                      default:
                        throw Error(i(468, r));
                    }
                    o[ot] = e, yt(o), r = o;
                  }
                  e.stateNode = r;
                } else Hf(a, e.type, e.stateNode);
              } else e.stateNode = If(a, r, e.memoizedProps);
            } else o === r ? r === null && e.stateNode !== null && Yc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
          }
          break;
        case 27:
          gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), n !== null && r & 4 && Yc(e, e.memoizedProps, n.memoizedProps);
          break;
        case 5:
          if (gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), e.flags & 32) {
            a = e.stateNode;
            try {
              Gt(a, ``);
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          r & 4 && e.stateNode != null && (a = e.memoizedProps, Yc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (rl = !0);
          break;
        case 6:
          if (gl(t, e), yl(e), r & 4) {
            if (e.stateNode === null) throw Error(i(162));
            r = e.memoizedProps, n = e.stateNode;
            try {
              n.nodeValue = r;
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          break;
        case 3:
          if (Bf = null, a = _l, _l = gf(t.containerInfo), gl(t, e), _l = a, yl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
            Np(t.containerInfo);
          } catch (t) {
            Z(e, e.return, t);
          }
          rl && (rl = !1, bl(e));
          break;
        case 4:
          r = _l, _l = gf(e.stateNode.containerInfo), gl(t, e), yl(e), _l = r;
          break;
        case 12:
          gl(t, e), yl(e);
          break;
        case 31:
          gl(t, e), yl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
          break;
        case 13:
          gl(t, e), yl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && ($l = Te()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
          break;
        case 22:
          a = e.memoizedState !== null;
          var l = n !== null && n.memoizedState !== null,
            u = tl,
            d = nl;
          if (tl = u || a, nl = d || l, gl(t, e), nl = d, tl = u, yl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || tl || nl || Sl(e)), n = null, t = e;;) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                l = n = t;
                try {
                  if (o = l.stateNode, a) s = o.style, typeof s.setProperty == `function` ? s.setProperty(`display`, `none`, `important`) : s.display = `none`;else {
                    c = l.stateNode;
                    var f = l.memoizedProps.style,
                      p = f != null && f.hasOwnProperty(`display`) ? f.display : null;
                    c.style.display = p == null || typeof p == `boolean` ? `` : (`` + p).trim();
                  }
                } catch (e) {
                  Z(l, l.return, e);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                l = t;
                try {
                  l.stateNode.nodeValue = a ? `` : l.memoizedProps;
                } catch (e) {
                  Z(l, l.return, e);
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                l = t;
                try {
                  var m = l.stateNode;
                  a ? $d(m, !0) : $d(l.stateNode, !1);
                } catch (e) {
                  Z(l, l.return, e);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break a;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break a;
              n === t && (n = null), t = t.return;
            }
            n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
          }
          r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, hl(e, n))));
          break;
        case 19:
          gl(t, e), yl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          gl(t, e), yl(e);
      }
    }
    function yl(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null;) {
            if (Xc(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          if (n == null) throw Error(i(160));
          switch (n.tag) {
            case 27:
              var a = n.stateNode;
              $c(e, Zc(e), a);
              break;
            case 5:
              var o = n.stateNode;
              n.flags & 32 && (Gt(o, ``), n.flags &= -33), $c(e, Zc(e), o);
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo;
              Qc(e, Zc(e), s);
              break;
            default:
              throw Error(i(161));
          }
        } catch (t) {
          Z(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function bl(e) {
      if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
        var t = e;
        bl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
    }
    function xl(e, t) {
      if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) sl(e, t.alternate, t), t = t.sibling;
    }
    function Sl(e) {
      for (e = e.child; e !== null;) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Uc(4, t, t.return), Sl(t);
            break;
          case 1:
            qc(t, t.return);
            var n = t.stateNode;
            typeof n.componentWillUnmount == `function` && Gc(t, t.return, n), Sl(t);
            break;
          case 27:
            pf(t.stateNode);
          case 26:
          case 5:
            qc(t, t.return), Sl(t);
            break;
          case 22:
            t.memoizedState === null && Sl(t);
            break;
          case 30:
            Sl(t);
            break;
          default:
            Sl(t);
        }
        e = e.sibling;
      }
    }
    function Cl(e, t, n) {
      for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            Cl(i, a, n), Hc(4, a);
            break;
          case 1:
            if (Cl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == `function`) try {
              i.componentDidMount();
            } catch (e) {
              Z(r, r.return, e);
            }
            if (r = a, i = r.updateQueue, i !== null) {
              var s = r.stateNode;
              try {
                var c = i.shared.hiddenCallbacks;
                if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ya(c[i], s);
              } catch (e) {
                Z(r, r.return, e);
              }
            }
            n && o & 64 && Wc(a), Kc(a, a.return);
            break;
          case 27:
            el(a);
          case 26:
          case 5:
            Cl(i, a, n), n && r === null && o & 4 && Jc(a), Kc(a, a.return);
            break;
          case 12:
            Cl(i, a, n);
            break;
          case 31:
            Cl(i, a, n), n && o & 4 && fl(i, a);
            break;
          case 13:
            Cl(i, a, n), n && o & 4 && pl(i, a);
            break;
          case 22:
            a.memoizedState === null && Cl(i, a, n), Kc(a, a.return);
            break;
          case 30:
            break;
          default:
            Cl(i, a, n);
        }
        t = t.sibling;
      }
    }
    function wl(e, t) {
      var n = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ca(n));
    }
    function Tl(e, t) {
      e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ca(e));
    }
    function El(e, t, n, r) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Dl(e, t, n, r), t = t.sibling;
    }
    function Dl(e, t, n, r) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          El(e, t, n, r), i & 2048 && Hc(9, t);
          break;
        case 1:
          El(e, t, n, r);
          break;
        case 3:
          El(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ca(e)));
          break;
        case 12:
          if (i & 2048) {
            El(e, t, n, r), e = t.stateNode;
            try {
              var a = t.memoizedProps,
                o = a.id,
                s = a.onPostCommit;
              typeof s == `function` && s(o, t.alternate === null ? `mount` : `update`, e.passiveEffectDuration, -0);
            } catch (e) {
              Z(t, t.return, e);
            }
          } else El(e, t, n, r);
          break;
        case 31:
          El(e, t, n, r);
          break;
        case 13:
          El(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? El(e, t, n, r) : (a._visibility |= 2, Ol(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? El(e, t, n, r) : kl(e, t), i & 2048 && wl(o, t);
          break;
        case 24:
          El(e, t, n, r), i & 2048 && Tl(t.alternate, t);
          break;
        default:
          El(e, t, n, r);
      }
    }
    function Ol(e, t, n, r, i) {
      for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            Ol(a, o, s, c, i), Hc(8, o);
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            o.memoizedState === null ? (u._visibility |= 2, Ol(a, o, s, c, i)) : u._visibility & 2 ? Ol(a, o, s, c, i) : kl(a, o), i && l & 2048 && wl(o.alternate, o);
            break;
          case 24:
            Ol(a, o, s, c, i), i && l & 2048 && Tl(o.alternate, o);
            break;
          default:
            Ol(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function kl(e, t) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
        var n = e,
          r = t,
          i = r.flags;
        switch (r.tag) {
          case 22:
            kl(n, r), i & 2048 && wl(r.alternate, r);
            break;
          case 24:
            kl(n, r), i & 2048 && Tl(r.alternate, r);
            break;
          default:
            kl(n, r);
        }
        t = t.sibling;
      }
    }
    var Al = 8192;
    function jl(e, t, n) {
      if (e.subtreeFlags & Al) for (e = e.child; e !== null;) Ml(e, t, n), e = e.sibling;
    }
    function Ml(e, t, n) {
      switch (e.tag) {
        case 26:
          jl(e, t, n), e.flags & Al && e.memoizedState !== null && Gf(n, _l, e.memoizedState, e.memoizedProps);
          break;
        case 5:
          jl(e, t, n);
          break;
        case 3:
        case 4:
          var r = _l;
          _l = gf(e.stateNode.containerInfo), jl(e, t, n), _l = r;
          break;
        case 22:
          e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Al, Al = 16777216, jl(e, t, n), Al = r) : jl(e, t, n));
          break;
        default:
          jl(e, t, n);
      }
    }
    function Nl(e) {
      var t = e.alternate;
      if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do t = e.sibling, e.sibling = null, e = t; while (e !== null);
      }
    }
    function Pl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null) for (var n = 0; n < t.length; n++) {
          var r = t[n];
          al = r, Ll(r, e);
        }
        Nl(e);
      }
      if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Fl(e), e = e.sibling;
    }
    function Fl(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Pl(e), e.flags & 2048 && Uc(9, e, e.return);
          break;
        case 3:
          Pl(e);
          break;
        case 12:
          Pl(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Il(e)) : Pl(e);
          break;
        default:
          Pl(e);
      }
    }
    function Il(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null) for (var n = 0; n < t.length; n++) {
          var r = t[n];
          al = r, Ll(r, e);
        }
        Nl(e);
      }
      for (e = e.child; e !== null;) {
        switch (t = e, t.tag) {
          case 0:
          case 11:
          case 15:
            Uc(8, t, t.return), Il(t);
            break;
          case 22:
            n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Il(t));
            break;
          default:
            Il(t);
        }
        e = e.sibling;
      }
    }
    function Ll(e, t) {
      for (; al !== null;) {
        var n = al;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Uc(8, n, t);
            break;
          case 23:
          case 22:
            if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            ca(n.memoizedState.cache);
        }
        if (r = n.child, r !== null) r.return = n, al = r;else a: for (n = e; al !== null;) {
          r = al;
          var i = r.sibling,
            a = r.return;
          if (cl(r), r === n) {
            al = null;
            break a;
          }
          if (i !== null) {
            i.return = a, al = i;
            break a;
          }
          al = a;
        }
      }
    }
    var Rl = {
        getCacheForType: function (e) {
          var t = ea(oa),
            n = t.data.get(e);
          return n === void 0 && (n = e(), t.data.set(e, n)), n;
        },
        cacheSignal: function () {
          return ea(oa).controller.signal;
        }
      },
      zl = typeof WeakMap == `function` ? WeakMap : Map,
      G = 0,
      K = null,
      q = null,
      J = 0,
      Y = 0,
      Bl = null,
      Vl = !1,
      Hl = !1,
      Ul = !1,
      Wl = 0,
      X = 0,
      Gl = 0,
      Kl = 0,
      ql = 0,
      Jl = 0,
      Yl = 0,
      Xl = null,
      Zl = null,
      Ql = !1,
      $l = 0,
      eu = 0,
      tu = 1 / 0,
      nu = null,
      ru = null,
      iu = 0,
      au = null,
      ou = null,
      su = 0,
      cu = 0,
      lu = null,
      uu = null,
      du = 0,
      fu = null;
    function pu() {
      return G & 2 && J !== 0 ? J & -J : M.T === null ? rt() : dd();
    }
    function mu() {
      if (Jl === 0) if (!(J & 536870912) || B) {
        var e = He;
        He <<= 1, !(He & 3932160) && (He = 262144), Jl = e;
      } else Jl = 536870912;
      return e = no.current, e !== null && (e.flags |= 32), Jl;
    }
    function hu(e, t, n) {
      (e === K && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (Su(e, 0), yu(e, J, Jl, !1)), Xe(e, n), (!(G & 2) || e !== K) && (e === K && (!(G & 2) && (Kl |= n), X === 4 && yu(e, J, Jl, !1)), rd(e));
    }
    function gu(e, t, n) {
      if (G & 6) throw Error(i(327));
      var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Ke(e, t),
        a = r ? Au(e, t) : Ou(e, t, !0),
        o = r;
      do {
        if (a === 0) {
          Hl && !r && yu(e, t, 0, !1);
          break;
        } else {
          if (n = e.current.alternate, o && !vu(n)) {
            a = Ou(e, t, !1), o = !1;
            continue;
          }
          if (a === 2) {
            if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                a = Xl;
                var l = c.current.memoizedState.isDehydrated;
                if (l && (Su(c, s).flags |= 256), s = Ou(c, s, !1), s !== 2) {
                  if (Ul && !l) {
                    c.errorRecoveryDisabledLanes |= o, Kl |= o, a = 4;
                    break a;
                  }
                  o = Zl, Zl = a, o !== null && (Zl === null ? Zl = o : Zl.push.apply(Zl, o));
                }
                a = s;
              }
              if (o = !1, a !== 2) continue;
            }
          }
          if (a === 1) {
            Su(e, 0), yu(e, t, 0, !0);
            break;
          }
          a: {
            switch (r = e, o = a, o) {
              case 0:
              case 1:
                throw Error(i(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                yu(r, t, Jl, !Vl);
                break a;
              case 2:
                Zl = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(i(329));
            }
            if ((t & 62914560) === t && (a = $l + 300 - Te(), 10 < a)) {
              if (yu(r, t, Jl, !Vl), Ge(r, 0, !0) !== 0) break a;
              su = t, r.timeoutHandle = Kd(_u.bind(null, r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Vl, o, `Throttled`, -0, 0), a);
              break a;
            }
            _u(r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Vl, o, null, -0, 0);
          }
        }
        break;
      } while (1);
      rd(e);
    }
    function _u(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
        d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: $t
        }, Ml(t, a, d);
        var m = (a & 62914560) === a ? $l - Te() : (a & 4194048) === a ? eu - Te() : 0;
        if (m = qf(d, m), m !== null) {
          su = a, e.cancelPendingCommit = m(Lu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), yu(e, a, o, !l);
          return;
        }
      }
      Lu(e, t, a, n, r, i, o, s, c);
    }
    function vu(e) {
      for (var t = e;;) {
        var n = t.tag;
        if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
          var i = n[r],
            a = i.getSnapshot;
          i = i.value;
          try {
            if (!Sr(a(), i)) return !1;
          } catch {
            return !1;
          }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      }
      return !0;
    }
    function yu(e, t, n, r) {
      t &= ~ql, t &= ~Kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
      for (var i = t; 0 < i;) {
        var a = 31 - Le(i),
          o = 1 << a;
        r[a] = -1, i &= ~o;
      }
      n !== 0 && Qe(e, n, t);
    }
    function bu() {
      return G & 6 ? !0 : (id(0, !1), !1);
    }
    function xu() {
      if (q !== null) {
        if (Y === 0) var e = q.return;else e = q, Ki = Gi = null, ko(e), ja = null, Ma = 0, e = q;
        for (; e !== null;) Vc(e.alternate, e), e = e.return;
        q = null;
      }
    }
    function Su(e, t) {
      var n = e.timeoutHandle;
      n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), su = 0, xu(), K = e, q = n = ui(e.current, null), J = t, Y = 0, Bl = null, Vl = !1, Hl = Ke(e, t), Ul = !1, Yl = Jl = ql = Kl = Gl = X = 0, Zl = Xl = null, Ql = !1, t & 8 && (t |= t & 32);
      var r = e.entangledLanes;
      if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
        var i = 31 - Le(r),
          a = 1 << i;
        t |= e[i], r &= ~a;
      }
      return Wl = t, ei(), n;
    }
    function Cu(e, t) {
      V = null, M.H = zs, t === xa || t === Ca ? (t = ka(), Y = 3) : t === Sa ? (t = ka(), Y = 4) : Y = t === rc ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1, Bl = t, q === null && (X = 1, Zs(e, vi(t, e.current)));
    }
    function wu() {
      var e = no.current;
      return e === null ? !0 : (J & 4194048) === J ? ro === null : (J & 62914560) === J || J & 536870912 ? e === ro : !1;
    }
    function Tu() {
      var e = M.H;
      return M.H = zs, e === null ? zs : e;
    }
    function Eu() {
      var e = M.A;
      return M.A = Rl, e;
    }
    function Du() {
      X = 4, Vl || (J & 4194048) !== J && no.current !== null || (Hl = !0), !(Gl & 134217727) && !(Kl & 134217727) || K === null || yu(K, J, Jl, !1);
    }
    function Ou(e, t, n) {
      var r = G;
      G |= 2;
      var i = Tu(),
        a = Eu();
      (K !== e || J !== t) && (nu = null, Su(e, t)), t = !1;
      var o = X;
      a: do try {
        if (Y !== 0 && q !== null) {
          var s = q,
            c = Bl;
          switch (Y) {
            case 8:
              xu(), o = 6;
              break a;
            case 3:
            case 2:
            case 9:
            case 6:
              no.current === null && (t = !0);
              var l = Y;
              if (Y = 0, Bl = null, Pu(e, s, c, l), n && Hl) {
                o = 0;
                break a;
              }
              break;
            default:
              l = Y, Y = 0, Bl = null, Pu(e, s, c, l);
          }
        }
        ku(), o = X;
        break;
      } catch (t) {
        Cu(e, t);
      } while (1);
      return t && e.shellSuspendCounter++, Ki = Gi = null, G = r, M.H = i, M.A = a, q === null && (K = null, J = 0, ei()), o;
    }
    function ku() {
      for (; q !== null;) Mu(q);
    }
    function Au(e, t) {
      var n = G;
      G |= 2;
      var r = Tu(),
        a = Eu();
      K !== e || J !== t ? (nu = null, tu = Te() + 500, Su(e, t)) : Hl = Ke(e, t);
      a: do try {
        if (Y !== 0 && q !== null) {
          t = q;
          var o = Bl;
          b: switch (Y) {
            case 1:
              Y = 0, Bl = null, Pu(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (Ta(o)) {
                Y = 0, Bl = null, Nu(t);
                break;
              }
              t = function () {
                Y !== 2 && Y !== 9 || K !== e || (Y = 7), rd(e);
              }, o.then(t, t);
              break a;
            case 3:
              Y = 7;
              break a;
            case 4:
              Y = 5;
              break a;
            case 7:
              Ta(o) ? (Y = 0, Bl = null, Nu(t)) : (Y = 0, Bl = null, Pu(e, t, o, 7));
              break;
            case 5:
              var s = null;
              switch (q.tag) {
                case 26:
                  s = q.memoizedState;
                case 5:
                case 27:
                  var c = q;
                  if (s ? Wf(s) : c.stateNode.complete) {
                    Y = 0, Bl = null;
                    var l = c.sibling;
                    if (l !== null) q = l;else {
                      var u = c.return;
                      u === null ? q = null : (q = u, Fu(u));
                    }
                    break b;
                  }
              }
              Y = 0, Bl = null, Pu(e, t, o, 5);
              break;
            case 6:
              Y = 0, Bl = null, Pu(e, t, o, 6);
              break;
            case 8:
              xu(), X = 6;
              break a;
            default:
              throw Error(i(462));
          }
        }
        ju();
        break;
      } catch (t) {
        Cu(e, t);
      } while (1);
      return Ki = Gi = null, M.H = r, M.A = a, G = n, q === null ? (K = null, J = 0, ei(), X) : 0;
    }
    function ju() {
      for (; q !== null && !Ce();) Mu(q);
    }
    function Mu(e) {
      var t = Nc(e.alternate, e, Wl);
      e.memoizedProps = e.pendingProps, t === null ? Fu(e) : q = t;
    }
    function Nu(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = _c(n, t, t.pendingProps, t.type, void 0, J);
          break;
        case 11:
          t = _c(n, t, t.pendingProps, t.type.render, t.ref, J);
          break;
        case 5:
          ko(t);
        default:
          Vc(n, t), t = q = di(t, Wl), t = Nc(n, t, Wl);
      }
      e.memoizedProps = e.pendingProps, t === null ? Fu(e) : q = t;
    }
    function Pu(e, t, n, r) {
      Ki = Gi = null, ko(t), ja = null, Ma = 0;
      var i = t.return;
      try {
        if (nc(e, i, t, n, J)) {
          X = 1, Zs(e, vi(n, e.current)), q = null;
          return;
        }
      } catch (t) {
        if (i !== null) throw q = i, t;
        X = 1, Zs(e, vi(n, e.current)), q = null;
        return;
      }
      t.flags & 32768 ? (B || r === 1 ? e = !0 : Hl || J & 536870912 ? e = !1 : (Vl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = no.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Iu(t, e)) : Fu(t);
    }
    function Fu(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          Iu(t, Vl);
          return;
        }
        e = t.return;
        var n = zc(t.alternate, t, Wl);
        if (n !== null) {
          q = n;
          return;
        }
        if (t = t.sibling, t !== null) {
          q = t;
          return;
        }
        q = t = e;
      } while (t !== null);
      X === 0 && (X = 5);
    }
    function Iu(e, t) {
      do {
        var n = Bc(e.alternate, e);
        if (n !== null) {
          n.flags &= 32767, q = n;
          return;
        }
        if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
          q = e;
          return;
        }
        q = e = n;
      } while (e !== null);
      X = 6, q = null;
    }
    function Lu(e, t, n, r, a, o, s, c, l) {
      e.cancelPendingCommit = null;
      do Hu(); while (iu !== 0);
      if (G & 6) throw Error(i(327));
      if (t !== null) {
        if (t === e.current) throw Error(i(177));
        if (o = t.lanes | t.childLanes, o |= $r, Ze(e, n, o, s, c, l), e === K && (q = K = null, J = 0), ou = t, au = e, su = n, cu = o, lu = a, uu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Xu(ke, function () {
          return Uu(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
          r = M.T, M.T = null, a = N.p, N.p = 2, s = G, G |= 4;
          try {
            ol(e, t, n);
          } finally {
            G = s, N.p = a, M.T = r;
          }
        }
        iu = 1, Ru(), zu(), Bu();
      }
    }
    function Ru() {
      if (iu === 1) {
        iu = 0;
        var e = au,
          t = ou,
          n = (t.flags & 13878) != 0;
        if (t.subtreeFlags & 13878 || n) {
          n = M.T, M.T = null;
          var r = N.p;
          N.p = 2;
          var i = G;
          G |= 4;
          try {
            vl(t, e);
            var a = zd,
              o = Dr(e.containerInfo),
              s = a.focusedElem,
              c = a.selectionRange;
            if (o !== s && s && s.ownerDocument && Er(s.ownerDocument.documentElement, s)) {
              if (c !== null && Or(s)) {
                var l = c.start,
                  u = c.end;
                if (u === void 0 && (u = l), `selectionStart` in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);else {
                  var d = s.ownerDocument || document,
                    f = d && d.defaultView || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && (o = g, g = h, h = o);
                    var _ = Tr(s, h),
                      v = Tr(s, g);
                    if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
                      var y = d.createRange();
                      y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
                    }
                  }
                }
              }
              for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
                element: p,
                left: p.scrollLeft,
                top: p.scrollTop
              });
              for (typeof s.focus == `function` && s.focus(), s = 0; s < d.length; s++) {
                var b = d[s];
                b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
              }
            }
            sp = !!Rd, zd = Rd = null;
          } finally {
            G = i, N.p = r, M.T = n;
          }
        }
        e.current = t, iu = 2;
      }
    }
    function zu() {
      if (iu === 2) {
        iu = 0;
        var e = au,
          t = ou,
          n = (t.flags & 8772) != 0;
        if (t.subtreeFlags & 8772 || n) {
          n = M.T, M.T = null;
          var r = N.p;
          N.p = 2;
          var i = G;
          G |= 4;
          try {
            sl(e, t.alternate, t);
          } finally {
            G = i, N.p = r, M.T = n;
          }
        }
        iu = 3;
      }
    }
    function Bu() {
      if (iu === 4 || iu === 3) {
        iu = 0, we();
        var e = au,
          t = ou,
          n = su,
          r = uu;
        t.subtreeFlags & 10256 || t.flags & 10256 ? iu = 5 : (iu = 0, ou = au = null, Vu(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (i === 0 && (ru = null), nt(n), t = t.stateNode, Fe && typeof Fe.onCommitFiberRoot == `function`) try {
          Fe.onCommitFiberRoot(Pe, t, void 0, (t.current.flags & 128) == 128);
        } catch {}
        if (r !== null) {
          t = M.T, i = N.p, N.p = 2, M.T = null;
          try {
            for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
              var s = r[o];
              a(s.value, {
                componentStack: s.stack
              });
            }
          } finally {
            M.T = t, N.p = i;
          }
        }
        su & 3 && Hu(), rd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === fu ? du++ : (du = 0, fu = e) : du = 0, id(0, !1);
      }
    }
    function Vu(e, t) {
      (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ca(t)));
    }
    function Hu() {
      return Ru(), zu(), Bu(), Uu();
    }
    function Uu() {
      if (iu !== 5) return !1;
      var e = au,
        t = cu;
      cu = 0;
      var n = nt(su),
        r = M.T,
        a = N.p;
      try {
        N.p = 32 > n ? 32 : n, M.T = null, n = lu, lu = null;
        var o = au,
          s = su;
        if (iu = 0, ou = au = null, su = 0, G & 6) throw Error(i(331));
        var c = G;
        if (G |= 4, Fl(o.current), Dl(o, o.current, s, n), G = c, id(0, !1), Fe && typeof Fe.onPostCommitFiberRoot == `function`) try {
          Fe.onPostCommitFiberRoot(Pe, o);
        } catch {}
        return !0;
      } finally {
        N.p = a, M.T = r, Vu(e, t);
      }
    }
    function Wu(e, t, n) {
      t = vi(n, t), t = $s(e.stateNode, t, 2), e = Ua(e, t, 2), e !== null && (Xe(e, 2), rd(e));
    }
    function Z(e, t, n) {
      if (e.tag === 3) Wu(e, e, n);else for (; t !== null;) {
        if (t.tag === 3) {
          Wu(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (ru === null || !ru.has(r))) {
            e = vi(n, e), n = ec(2), r = Ua(t, n, 2), r !== null && (tc(n, r, t, e), Xe(r, 2), rd(r));
            break;
          }
        }
        t = t.return;
      }
    }
    function Gu(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new zl();
        var i = new Set();
        r.set(t, i);
      } else i = r.get(t), i === void 0 && (i = new Set(), r.set(t, i));
      i.has(n) || (Ul = !0, i.add(n), e = Ku.bind(null, e, t, n), t.then(e, e));
    }
    function Ku(e, t, n) {
      var r = e.pingCache;
      r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, K === e && (J & n) === n && (X === 4 || X === 3 && (J & 62914560) === J && 300 > Te() - $l ? !(G & 2) && Su(e, 0) : ql |= n, Yl === J && (Yl = 0)), rd(e);
    }
    function qu(e, t) {
      t === 0 && (t = Je()), e = ri(e, t), e !== null && (Xe(e, t), rd(e));
    }
    function Ju(e) {
      var t = e.memoizedState,
        n = 0;
      t !== null && (n = t.retryLane), qu(e, n);
    }
    function Yu(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            a = e.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(i(314));
      }
      r !== null && r.delete(t), qu(e, n);
    }
    function Xu(e, t) {
      return xe(e, t);
    }
    var Zu = null,
      Qu = null,
      $u = !1,
      ed = !1,
      td = !1,
      nd = 0;
    function rd(e) {
      e !== Qu && e.next === null && (Qu === null ? Zu = Qu = e : Qu = Qu.next = e), ed = !0, $u || ($u = !0, ud());
    }
    function id(e, t) {
      if (!td && ed) {
        td = !0;
        do for (var n = !1, r = Zu; r !== null;) {
          if (!t) if (e !== 0) {
            var i = r.pendingLanes;
            if (i === 0) var a = 0;else {
              var o = r.suspendedLanes,
                s = r.pingedLanes;
              a = (1 << 31 - Le(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
            }
            a !== 0 && (n = !0, ld(r, a));
          } else a = J, a = Ge(r, r === K ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Ke(r, a) || (n = !0, ld(r, a));
          r = r.next;
        } while (n);
        td = !1;
      }
    }
    function ad() {
      od();
    }
    function od() {
      ed = $u = !1;
      var e = 0;
      nd !== 0 && Gd() && (e = nd);
      for (var t = Te(), n = null, r = Zu; r !== null;) {
        var i = r.next,
          a = sd(r, t);
        a === 0 ? (r.next = null, n === null ? Zu = i : n.next = i, i === null && (Qu = n)) : (n = r, (e !== 0 || a & 3) && (ed = !0)), r = i;
      }
      iu !== 0 && iu !== 5 || id(e, !1), nd !== 0 && (nd = 0);
    }
    function sd(e, t) {
      for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
        var o = 31 - Le(a),
          s = 1 << o,
          c = i[o];
        c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = qe(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
      }
      if (t = K, n = J, n = Ge(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Se(r), e.callbackNode = null, e.callbackPriority = 0;
      if (!(n & 3) || Ke(e, n)) {
        if (t = n & -n, t === e.callbackPriority) return t;
        switch (r !== null && Se(r), nt(n)) {
          case 2:
          case 8:
            n = Oe;
            break;
          case 32:
            n = ke;
            break;
          case 268435456:
            n = je;
            break;
          default:
            n = ke;
        }
        return r = cd.bind(null, e), n = xe(n, r), e.callbackPriority = t, e.callbackNode = n, t;
      }
      return r !== null && r !== null && Se(r), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function cd(e, t) {
      if (iu !== 0 && iu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
      var n = e.callbackNode;
      if (Hu() && e.callbackNode !== n) return null;
      var r = J;
      return r = Ge(e, e === K ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (gu(e, r, t), sd(e, Te()), e.callbackNode != null && e.callbackNode === n ? cd.bind(null, e) : null);
    }
    function ld(e, t) {
      if (Hu()) return null;
      gu(e, t, !0);
    }
    function ud() {
      Yd(function () {
        G & 6 ? xe(De, ad) : od();
      });
    }
    function dd() {
      if (nd === 0) {
        var e = da;
        e === 0 && (e = Ve, Ve <<= 1, !(Ve & 261888) && (Ve = 256)), nd = e;
      }
      return nd;
    }
    function fd(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean` ? null : typeof e == `function` ? e : Qt(`` + e);
    }
    function pd(e, t) {
      var n = t.ownerDocument.createElement(`input`);
      return n.name = t.name, n.value = t.value, e.id && n.setAttribute(`form`, e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
    }
    function md(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = fd((i[st] || null).action),
          o = r.submitter;
        o && (t = (t = o[st] || null) ? fd(t.formAction) : o.getAttribute(`formAction`), t !== null && (a = t, o = null));
        var s = new xn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [{
            instance: null,
            listener: function () {
              if (r.defaultPrevented) {
                if (nd !== 0) {
                  var e = o ? pd(i, o) : new FormData(i);
                  Ts(n, {
                    pending: !0,
                    data: e,
                    method: i.method,
                    action: a
                  }, null, e);
                }
              } else typeof a == `function` && (s.preventDefault(), e = o ? pd(i, o) : new FormData(i), Ts(n, {
                pending: !0,
                data: e,
                method: i.method,
                action: a
              }, a, e));
            },
            currentTarget: i
          }]
        });
      }
    }
    for (var hd = 0; hd < Jr.length; hd++) {
      var gd = Jr[hd];
      Yr(gd.toLowerCase(), `on` + (gd[0].toUpperCase() + gd.slice(1)));
    }
    Yr(Br, `onAnimationEnd`), Yr(Vr, `onAnimationIteration`), Yr(Hr, `onAnimationStart`), Yr(`dblclick`, `onDoubleClick`), Yr(`focusin`, `onFocus`), Yr(`focusout`, `onBlur`), Yr(Ur, `onTransitionRun`), Yr(Wr, `onTransitionStart`), Yr(Gr, `onTransitionCancel`), Yr(Kr, `onTransitionEnd`), Ct(`onMouseEnter`, [`mouseout`, `mouseover`]), Ct(`onMouseLeave`, [`mouseout`, `mouseover`]), Ct(`onPointerEnter`, [`pointerout`, `pointerover`]), Ct(`onPointerLeave`, [`pointerout`, `pointerover`]), St(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), St(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), St(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), St(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), St(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), St(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
    var _d = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),
      vd = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));
    function yd(e, t) {
      t = (t & 4) != 0;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t) for (var o = r.length - 1; 0 <= o; o--) {
            var s = r[o],
              c = s.instance,
              l = s.currentTarget;
            if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
            a = s, i.currentTarget = l;
            try {
              a(i);
            } catch (e) {
              Xr(e);
            }
            i.currentTarget = null, a = c;
          } else for (o = 0; o < r.length; o++) {
            if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
            a = s, i.currentTarget = l;
            try {
              a(i);
            } catch (e) {
              Xr(e);
            }
            i.currentTarget = null, a = c;
          }
        }
      }
    }
    function Q(e, t) {
      var n = t[lt];
      n === void 0 && (n = t[lt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Cd(t, e, 2, !1), n.add(r));
    }
    function bd(e, t, n) {
      var r = 0;
      t && (r |= 4), Cd(n, e, r, t);
    }
    var xd = `_reactListening` + Math.random().toString(36).slice(2);
    function Sd(e) {
      if (!e[xd]) {
        e[xd] = !0, bt.forEach(function (t) {
          t !== `selectionchange` && (vd.has(t) || bd(t, !1, e), bd(t, !0, e));
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[xd] || (t[xd] = !0, bd(`selectionchange`, !1, t));
      }
    }
    function Cd(e, t, n, r) {
      switch (mp(t)) {
        case 2:
          var i = cp;
          break;
        case 8:
          i = lp;
          break;
        default:
          i = up;
      }
      n = i.bind(null, t, n, e), i = void 0, !un || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
        capture: !0,
        passive: i
      }) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, {
        passive: i
      });
    }
    function wd(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
        if (r === null) return;
        var s = r.tag;
        if (s === 3 || s === 4) {
          var c = r.stateNode.containerInfo;
          if (c === i) break;
          if (s === 4) for (s = r.return; s !== null;) {
            var l = s.tag;
            if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
            s = s.return;
          }
          for (; c !== null;) {
            if (s = ht(c), s === null) return;
            if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
              r = a = s;
              continue a;
            }
            c = c.parentNode;
          }
        }
        r = r.return;
      }
      sn(function () {
        var r = a,
          i = tn(n),
          s = [];
        a: {
          var c = qr.get(e);
          if (c !== void 0) {
            var l = xn,
              u = e;
            switch (e) {
              case `keypress`:
                if (gn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = zn;
                break;
              case `focusin`:
                u = `focus`, l = An;
                break;
              case `focusout`:
                u = `blur`, l = An;
                break;
              case `beforeblur`:
              case `afterblur`:
                l = An;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = On;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = kn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = Vn;
                break;
              case Br:
              case Vr:
              case Hr:
                l = jn;
                break;
              case Kr:
                l = Hn;
                break;
              case `scroll`:
              case `scrollend`:
                l = Cn;
                break;
              case `wheel`:
                l = Un;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = Mn;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = Bn;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = Wn;
            }
            var d = (t & 4) != 0,
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? c === null ? null : c + `Capture` : c;
            d = [];
            for (var m = r, h; m !== null;) {
              var g = m;
              if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = cn(m, p), g != null && d.push(Td(m, g, h))), f) break;
              m = m.return;
            }
            0 < d.length && (c = new l(c, u, null, n, i), s.push({
              event: c,
              listeners: d
            }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (c = e === `mouseover` || e === `pointerover`, l = e === `mouseout` || e === `pointerout`, c && n !== en && (u = n.relatedTarget || n.fromElement) && (ht(u) || u[ct])) break a;
            if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? ht(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
              if (d = On, g = `onMouseLeave`, p = `onMouseEnter`, m = `mouse`, (e === `pointerout` || e === `pointerover`) && (d = Bn, g = `onPointerLeave`, p = `onPointerEnter`, m = `pointer`), f = l == null ? c : _t(l), h = u == null ? c : _t(u), c = new d(g, m + `leave`, l, n, i), c.target = f, c.relatedTarget = h, g = null, ht(i) === r && (d = new d(p, m + `enter`, u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
                for (d = Dd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
                g = 0;
                for (var _ = m; _; _ = d(_)) g++;
                for (; 0 < h - g;) p = d(p), h--;
                for (; 0 < g - h;) m = d(m), g--;
                for (; h--;) {
                  if (p === m || m !== null && p === m.alternate) {
                    d = p;
                    break b;
                  }
                  p = d(p), m = d(m);
                }
                d = null;
              } else d = null;
              l !== null && Od(s, c, l, d, !1), u !== null && f !== null && Od(s, f, u, d, !0);
            }
          }
          a: {
            if (c = r ? _t(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === `select` || l === `input` && c.type === `file`) var v = ur;else if (ir(c)) {
              if (dr) v = br;else {
                v = vr;
                var y = _r;
              }
            } else l = c.nodeName, !l || l.toLowerCase() !== `input` || c.type !== `checkbox` && c.type !== `radio` ? r && Yt(r.elementType) && (v = ur) : v = yr;
            if (v &&= v(e, r)) {
              ar(s, v, n, i);
              break a;
            }
            y && y(e, c, r), e === `focusout` && r && c.type === `number` && r.memoizedProps.value != null && Vt(c, `number`, c.value);
          }
          switch (y = r ? _t(r) : window, e) {
            case `focusin`:
              (ir(y) || y.contentEditable === `true`) && (Ar = y, jr = r, Mr = null);
              break;
            case `focusout`:
              Mr = jr = Ar = null;
              break;
            case `mousedown`:
              Nr = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              Nr = !1, Pr(s, n, i);
              break;
            case `selectionchange`:
              if (kr) break;
            case `keydown`:
            case `keyup`:
              Pr(s, n, i);
          }
          var b;
          if (Kn) b: {
            switch (e) {
              case `compositionstart`:
                var x = `onCompositionStart`;
                break b;
              case `compositionend`:
                x = `onCompositionEnd`;
                break b;
              case `compositionupdate`:
                x = `onCompositionUpdate`;
                break b;
            }
            x = void 0;
          } else er ? Qn(e, n) && (x = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (x = `onCompositionStart`);
          x && (Yn && n.locale !== `ko` && (er || x !== `onCompositionStart` ? x === `onCompositionEnd` && er && (b = hn()) : (fn = i, pn = `value` in fn ? fn.value : fn.textContent, er = !0)), y = Ed(r, x), 0 < y.length && (x = new Nn(x, e, null, n, i), s.push({
            event: x,
            listeners: y
          }), b ? x.data = b : (b = $n(n), b !== null && (x.data = b)))), (b = Jn ? tr(e, n) : nr(e, n)) && (x = Ed(r, `onBeforeInput`), 0 < x.length && (y = new Nn(`onBeforeInput`, `beforeinput`, null, n, i), s.push({
            event: y,
            listeners: x
          }), y.data = b)), md(s, e, r, n, i);
        }
        yd(s, t);
      });
    }
    function Td(e, t, n) {
      return {
        instance: e,
        listener: t,
        currentTarget: n
      };
    }
    function Ed(e, t) {
      for (var n = t + `Capture`, r = []; e !== null;) {
        var i = e,
          a = i.stateNode;
        if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = cn(e, n), i != null && r.unshift(Td(e, i, a)), i = cn(e, t), i != null && r.push(Td(e, i, a))), e.tag === 3) return r;
        e = e.return;
      }
      return [];
    }
    function Dd(e) {
      if (e === null) return null;
      do e = e.return; while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Od(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r;) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (s = s.tag, c !== null && c === r) break;
        s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = cn(n, a), l != null && o.unshift(Td(n, l, c))) : i || (l = cn(n, a), l != null && o.push(Td(n, l, c)))), n = n.return;
      }
      o.length !== 0 && e.push({
        event: t,
        listeners: o
      });
    }
    var kd = /\r\n?/g,
      Ad = /\u0000|\uFFFD/g;
    function jd(e) {
      return (typeof e == `string` ? e : `` + e).replace(kd, `
`).replace(Ad, ``);
    }
    function Md(e, t) {
      return t = jd(t), jd(e) === t;
    }
    function $(e, t, n, r, a, o) {
      switch (n) {
        case `children`:
          typeof r == `string` ? t === `body` || t === `textarea` && r === `` || Gt(e, r) : (typeof r == `number` || typeof r == `bigint`) && t !== `body` && Gt(e, `` + r);
          break;
        case `className`:
          kt(e, `class`, r);
          break;
        case `tabIndex`:
          kt(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          kt(e, n, r);
          break;
        case `style`:
          Jt(e, r, o);
          break;
        case `data`:
          if (t !== `object`) {
            kt(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (r === `` && (t !== `a` || n !== `href`)) {
            e.removeAttribute(n);
            break;
          }
          if (r == null || typeof r == `function` || typeof r == `symbol` || typeof r == `boolean`) {
            e.removeAttribute(n);
            break;
          }
          r = Qt(`` + r), e.setAttribute(n, r);
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(n, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
            break;
          } else typeof o == `function` && (n === `formAction` ? (t !== `input` && $(e, t, `name`, a.name, a, null), $(e, t, `formEncType`, a.formEncType, a, null), $(e, t, `formMethod`, a.formMethod, a, null), $(e, t, `formTarget`, a.formTarget, a, null)) : ($(e, t, `encType`, a.encType, a, null), $(e, t, `method`, a.method, a, null), $(e, t, `target`, a.target, a, null)));
          if (r == null || typeof r == `symbol` || typeof r == `boolean`) {
            e.removeAttribute(n);
            break;
          }
          r = Qt(`` + r), e.setAttribute(n, r);
          break;
        case `onClick`:
          r != null && (e.onclick = $t);
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (n = r.__html, n != null) {
              if (a.children != null) throw Error(i(60));
              e.innerHTML = n;
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (r == null || typeof r == `function` || typeof r == `boolean` || typeof r == `symbol`) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          n = Qt(`` + r), e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, `` + r) : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, ``) : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r ? e.setAttribute(n, ``) : !1 !== r && r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null && typeof r != `function` && typeof r != `symbol` && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null || typeof r == `function` || typeof r == `symbol` || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
          break;
        case `popover`:
          Q(`beforetoggle`, e), Q(`toggle`, e), Ot(e, `popover`, r);
          break;
        case `xlinkActuate`:
          At(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          At(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          At(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          At(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          At(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          At(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          At(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          At(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          At(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          Ot(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          (!(2 < n.length) || n[0] !== `o` && n[0] !== `O` || n[1] !== `n` && n[1] !== `N`) && (n = Xt.get(n) || n, Ot(e, n, r));
      }
    }
    function Nd(e, t, n, r, a, o) {
      switch (n) {
        case `style`:
          Jt(e, r, o);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (n = r.__html, n != null) {
              if (a.children != null) throw Error(i(60));
              e.innerHTML = n;
            }
          }
          break;
        case `children`:
          typeof r == `string` ? Gt(e, r) : (typeof r == `number` || typeof r == `bigint`) && Gt(e, `` + r);
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          break;
        case `onClick`:
          r != null && (e.onclick = $t);
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          if (!xt.hasOwnProperty(n)) a: {
            if (n[0] === `o` && n[1] === `n` && (a = n.endsWith(`Capture`), t = n.slice(2, a ? n.length - 7 : void 0), o = e[st] || null, o = o == null ? null : o[n], typeof o == `function` && e.removeEventListener(t, o, a), typeof r == `function`)) {
              typeof o != `function` && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
              break a;
            }
            n in e ? e[n] = r : !0 === r ? e.setAttribute(n, ``) : Ot(e, n, r);
          }
      }
    }
    function Pd(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          Q(`error`, e), Q(`load`, e);
          var r = !1,
            a = !1,
            o;
          for (o in n) if (n.hasOwnProperty(o)) {
            var s = n[o];
            if (s != null) switch (o) {
              case `src`:
                r = !0;
                break;
              case `srcSet`:
                a = !0;
                break;
              case `children`:
              case `dangerouslySetInnerHTML`:
                throw Error(i(137, t));
              default:
                $(e, t, o, s, n, null);
            }
          }
          a && $(e, t, `srcSet`, n.srcSet, n, null), r && $(e, t, `src`, n.src, n, null);
          return;
        case `input`:
          Q(`invalid`, e);
          var c = o = s = a = null,
            l = null,
            u = null;
          for (r in n) if (n.hasOwnProperty(r)) {
            var d = n[r];
            if (d != null) switch (r) {
              case `name`:
                a = d;
                break;
              case `type`:
                s = d;
                break;
              case `checked`:
                l = d;
                break;
              case `defaultChecked`:
                u = d;
                break;
              case `value`:
                o = d;
                break;
              case `defaultValue`:
                c = d;
                break;
              case `children`:
              case `dangerouslySetInnerHTML`:
                if (d != null) throw Error(i(137, t));
                break;
              default:
                $(e, t, r, d, n, null);
            }
          }
          Bt(e, o, c, l, u, s, a, !1);
          return;
        case `select`:
          for (a in Q(`invalid`, e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
            case `value`:
              o = c;
              break;
            case `defaultValue`:
              s = c;
              break;
            case `multiple`:
              r = c;
            default:
              $(e, t, a, c, n, null);
          }
          t = o, n = s, e.multiple = !!r, t == null ? n != null && Ht(e, !!r, n, !0) : Ht(e, !!r, t, !1);
          return;
        case `textarea`:
          for (s in Q(`invalid`, e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
            case `value`:
              r = c;
              break;
            case `defaultValue`:
              a = c;
              break;
            case `children`:
              o = c;
              break;
            case `dangerouslySetInnerHTML`:
              if (c != null) throw Error(i(91));
              break;
            default:
              $(e, t, s, c, n, null);
          }
          Wt(e, r, a, o);
          return;
        case `option`:
          for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
            case `selected`:
              e.selected = r && typeof r != `function` && typeof r != `symbol`;
              break;
            default:
              $(e, t, l, r, n, null);
          }
          return;
        case `dialog`:
          Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e);
          break;
        case `iframe`:
        case `object`:
          Q(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < _d.length; r++) Q(_d[r], e);
          break;
        case `image`:
          Q(`error`, e), Q(`load`, e);
          break;
        case `details`:
          Q(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          Q(`error`, e), Q(`load`, e);
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
            case `children`:
            case `dangerouslySetInnerHTML`:
              throw Error(i(137, t));
            default:
              $(e, t, u, r, n, null);
          }
          return;
        default:
          if (Yt(t)) {
            for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
    }
    function Fd(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var a = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null) switch (m) {
              case `checked`:
                break;
              case `value`:
                break;
              case `defaultValue`:
                l = f;
              default:
                r.hasOwnProperty(m) || $(e, t, m, null, r, f);
            }
          }
          for (var p in r) {
            var m = r[p];
            if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
              case `type`:
                o = m;
                break;
              case `name`:
                a = m;
                break;
              case `checked`:
                u = m;
                break;
              case `defaultChecked`:
                d = m;
                break;
              case `value`:
                s = m;
                break;
              case `defaultValue`:
                c = m;
                break;
              case `children`:
              case `dangerouslySetInnerHTML`:
                if (m != null) throw Error(i(137, t));
                break;
              default:
                m !== f && $(e, t, p, m, r, f);
            }
          }
          zt(e, s, c, l, u, d, o, a);
          return;
        case `select`:
          for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
            case `value`:
              break;
            case `multiple`:
              m = l;
            default:
              r.hasOwnProperty(o) || $(e, t, o, null, r, l);
          }
          for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
            case `value`:
              p = o;
              break;
            case `defaultValue`:
              c = o;
              break;
            case `multiple`:
              s = o;
            default:
              o !== l && $(e, t, a, o, r, l);
          }
          t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Ht(e, !!n, n ? [] : ``, !1) : Ht(e, !!n, t, !0)) : Ht(e, !!n, p, !1);
          return;
        case `textarea`:
          for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
            case `value`:
              break;
            case `children`:
              break;
            default:
              $(e, t, c, null, r, a);
          }
          for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
            case `value`:
              p = a;
              break;
            case `defaultValue`:
              m = a;
              break;
            case `children`:
              break;
            case `dangerouslySetInnerHTML`:
              if (a != null) throw Error(i(91));
              break;
            default:
              a !== o && $(e, t, s, a, r, o);
          }
          Ut(e, p, m);
          return;
        case `option`:
          for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
            case `selected`:
              e.selected = !1;
              break;
            default:
              $(e, t, h, null, r, p);
          }
          for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
            case `selected`:
              e.selected = p && typeof p != `function` && typeof p != `symbol`;
              break;
            default:
              $(e, t, l, p, r, m);
          }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
          for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (p != null) throw Error(i(137, t));
              break;
            default:
              $(e, t, u, p, r, m);
          }
          return;
        default:
          if (Yt(t)) {
            for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
            for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
            return;
          }
      }
      for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
      for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
    }
    function Id(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function Ld() {
      if (typeof performance.getEntriesByType == `function`) {
        for (var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0; r < n.length; r++) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && Id(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u && Id(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
            }
            if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == `number`) ? e : 5;
    }
    var Rd = null,
      zd = null;
    function Bd(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Vd(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function Hd(e, t) {
      if (e === 0) switch (t) {
        case `svg`:
          return 1;
        case `math`:
          return 2;
        default:
          return 0;
      }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function Ud(e, t) {
      return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.children == `bigint` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    var Wd = null;
    function Gd() {
      var e = window.event;
      return e && e.type === `popstate` ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
    }
    var Kd = typeof setTimeout == `function` ? setTimeout : void 0,
      qd = typeof clearTimeout == `function` ? clearTimeout : void 0,
      Jd = typeof Promise == `function` ? Promise : void 0,
      Yd = typeof queueMicrotask == `function` ? queueMicrotask : Jd === void 0 ? Kd : function (e) {
        return Jd.resolve(null).then(e).catch(Xd);
      };
    function Xd(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Zd(e) {
      return e === `head`;
    }
    function Qd(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === `/$` || n === `/&`) {
          if (r === 0) {
            e.removeChild(i), Np(t);
            return;
          }
          r--;
        } else if (n === `$` || n === `$?` || n === `$~` || n === `$!` || n === `&`) r++;else if (n === `html`) pf(e.ownerDocument.documentElement);else if (n === `head`) {
          n = e.ownerDocument.head, pf(n);
          for (var a = n.firstChild; a;) {
            var o = a.nextSibling,
              s = a.nodeName;
            a[pt] || s === `SCRIPT` || s === `STYLE` || s === `LINK` && a.rel.toLowerCase() === `stylesheet` || n.removeChild(a), a = o;
          }
        } else n === `body` && pf(e.ownerDocument.body);
        n = i;
      } while (n);
      Np(t);
    }
    function $d(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = `none`) : (n.style.display = n._stashedDisplay || ``, n.getAttribute(`style`) === `` && n.removeAttribute(`style`)) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = ``) : n.nodeValue = n._stashedText || ``), r && r.nodeType === 8) if (n = r.data, n === `/$`) {
          if (e === 0) break;
          e--;
        } else n !== `$` && n !== `$?` && n !== `$~` && n !== `$!` || e++;
        n = r;
      } while (n);
    }
    function ef(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var n = t;
        switch (t = t.nextSibling, n.nodeName) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            ef(n), mt(n);
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function tf(e, t, n, r) {
      for (; e.nodeType === 1;) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r) {
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        } else if (!e[pt]) switch (t) {
          case `meta`:
            if (!e.hasAttribute(`itemprop`)) break;
            return e;
          case `link`:
            if (a = e.getAttribute(`rel`), a === `stylesheet` && e.hasAttribute(`data-precedence`) || a !== i.rel || e.getAttribute(`href`) !== (i.href == null || i.href === `` ? null : i.href) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute(`title`) !== (i.title == null ? null : i.title)) break;
            return e;
          case `style`:
            if (e.hasAttribute(`data-precedence`)) break;
            return e;
          case `script`:
            if (a = e.getAttribute(`src`), (a !== (i.src == null ? null : i.src) || e.getAttribute(`type`) !== (i.type == null ? null : i.type) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute(`async`) && !e.hasAttribute(`itemprop`)) break;
            return e;
          default:
            return e;
        }
        if (e = cf(e.nextSibling), e === null) break;
      }
      return null;
    }
    function nf(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !n || (e = cf(e.nextSibling), e === null)) return null;
      return e;
    }
    function rf(e, t) {
      for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !t || (e = cf(e.nextSibling), e === null)) return null;
      return e;
    }
    function af(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function of(e) {
      return e.data === `$!` || e.data === `$?` && e.ownerDocument.readyState !== `loading`;
    }
    function sf(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;else if (e.data !== `$?` || n.readyState !== `loading`) t();else {
        var r = function () {
          t(), n.removeEventListener(`DOMContentLoaded`, r);
        };
        n.addEventListener(`DOMContentLoaded`, r), e._reactRetry = r;
      }
    }
    function cf(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = e.data, t === `$` || t === `$!` || t === `$?` || t === `$~` || t === `&` || t === `F!` || t === `F`) break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var lf = null;
    function uf(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return cf(e.nextSibling);
            t--;
          } else n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&` || t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function df(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
            if (t === 0) return e;
            t--;
          } else n !== `/$` && n !== `/&` || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function ff(e, t, n) {
      switch (t = Bd(n), e) {
        case `html`:
          if (e = t.documentElement, !e) throw Error(i(452));
          return e;
        case `head`:
          if (e = t.head, !e) throw Error(i(453));
          return e;
        case `body`:
          if (e = t.body, !e) throw Error(i(454));
          return e;
        default:
          throw Error(i(451));
      }
    }
    function pf(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      mt(e);
    }
    var mf = new Map(),
      hf = new Set();
    function gf(e) {
      return typeof e.getRootNode == `function` ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var _f = N.d;
    N.d = {
      f: vf,
      r: yf,
      D: Sf,
      C: Cf,
      L: wf,
      m: Tf,
      X: Df,
      S: Ef,
      M: Of
    };
    function vf() {
      var e = _f.f(),
        t = bu();
      return e || t;
    }
    function yf(e) {
      var t = gt(e);
      t !== null && t.tag === 5 && t.type === `form` ? Ds(t) : _f.r(e);
    }
    var bf = typeof document > `u` ? null : document;
    function xf(e, t, n) {
      var r = bf;
      if (r && typeof t == `string` && t) {
        var i = Rt(t);
        i = `link[rel="` + e + `"][href="` + i + `"]`, typeof n == `string` && (i += `[crossorigin="` + n + `"]`), hf.has(i) || (hf.add(i), e = {
          rel: e,
          crossOrigin: n,
          href: t
        }, r.querySelector(i) === null && (t = r.createElement(`link`), Pd(t, `link`, e), yt(t), r.head.appendChild(t)));
      }
    }
    function Sf(e) {
      _f.D(e), xf(`dns-prefetch`, e, null);
    }
    function Cf(e, t) {
      _f.C(e, t), xf(`preconnect`, e, t);
    }
    function wf(e, t, n) {
      _f.L(e, t, n);
      var r = bf;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + Rt(t) + `"]`;
        t === `image` && n && n.imageSrcSet ? (i += `[imagesrcset="` + Rt(n.imageSrcSet) + `"]`, typeof n.imageSizes == `string` && (i += `[imagesizes="` + Rt(n.imageSizes) + `"]`)) : i += `[href="` + Rt(e) + `"]`;
        var a = i;
        switch (t) {
          case `style`:
            a = Af(e);
            break;
          case `script`:
            a = Pf(e);
        }
        mf.has(a) || (e = h({
          rel: `preload`,
          href: t === `image` && n && n.imageSrcSet ? void 0 : e,
          as: t
        }, n), mf.set(a, e), r.querySelector(i) !== null || t === `style` && r.querySelector(jf(a)) || t === `script` && r.querySelector(Ff(a)) || (t = r.createElement(`link`), Pd(t, `link`, e), yt(t), r.head.appendChild(t)));
      }
    }
    function Tf(e, t) {
      _f.m(e, t);
      var n = bf;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i = `link[rel="modulepreload"][as="` + Rt(r) + `"][href="` + Rt(e) + `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Pf(e);
        }
        if (!mf.has(a) && (e = h({
          rel: `modulepreload`,
          href: e
        }, t), mf.set(a, e), n.querySelector(i) === null)) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(Ff(a))) return;
          }
          r = n.createElement(`link`), Pd(r, `link`, e), yt(r), n.head.appendChild(r);
        }
      }
    }
    function Ef(e, t, n) {
      _f.S(e, t, n);
      var r = bf;
      if (r && e) {
        var i = vt(r).hoistableStyles,
          a = Af(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = {
            loading: 0,
            preload: null
          };
          if (o = r.querySelector(jf(a))) s.loading = 5;else {
            e = h({
              rel: `stylesheet`,
              href: e,
              "data-precedence": t
            }, n), (n = mf.get(a)) && Rf(e, n);
            var c = o = r.createElement(`link`);
            yt(c), Pd(c, `link`, e), c._p = new Promise(function (e, t) {
              c.onload = e, c.onerror = t;
            }), c.addEventListener(`load`, function () {
              s.loading |= 1;
            }), c.addEventListener(`error`, function () {
              s.loading |= 2;
            }), s.loading |= 4, Lf(o, t, r);
          }
          o = {
            type: `stylesheet`,
            instance: o,
            count: 1,
            state: s
          }, i.set(a, o);
        }
      }
    }
    function Df(e, t) {
      _f.X(e, t);
      var n = bf;
      if (n && e) {
        var r = vt(n).hoistableScripts,
          i = Pf(e),
          a = r.get(i);
        a || (a = n.querySelector(Ff(i)), a || (e = h({
          src: e,
          async: !0
        }, t), (t = mf.get(i)) && zf(e, t), a = n.createElement(`script`), yt(a), Pd(a, `link`, e), n.head.appendChild(a)), a = {
          type: `script`,
          instance: a,
          count: 1,
          state: null
        }, r.set(i, a));
      }
    }
    function Of(e, t) {
      _f.M(e, t);
      var n = bf;
      if (n && e) {
        var r = vt(n).hoistableScripts,
          i = Pf(e),
          a = r.get(i);
        a || (a = n.querySelector(Ff(i)), a || (e = h({
          src: e,
          async: !0,
          type: `module`
        }, t), (t = mf.get(i)) && zf(e, t), a = n.createElement(`script`), yt(a), Pd(a, `link`, e), n.head.appendChild(a)), a = {
          type: `script`,
          instance: a,
          count: 1,
          state: null
        }, r.set(i, a));
      }
    }
    function kf(e, t, n, r) {
      var a = (a = I.current) ? gf(a) : null;
      if (!a) throw Error(i(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string` ? (t = Af(n.href), n = vt(a).hoistableStyles, r = n.get(t), r || (r = {
            type: `style`,
            instance: null,
            count: 0,
            state: null
          }, n.set(t, r)), r) : {
            type: `void`,
            instance: null,
            count: 0,
            state: null
          };
        case `link`:
          if (n.rel === `stylesheet` && typeof n.href == `string` && typeof n.precedence == `string`) {
            e = Af(n.href);
            var o = vt(a).hoistableStyles,
              s = o.get(e);
            if (s || (a = a.ownerDocument || a, s = {
              type: `stylesheet`,
              instance: null,
              count: 0,
              state: {
                loading: 0,
                preload: null
              }
            }, o.set(e, s), (o = a.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), mf.has(e) || (n = {
              rel: `preload`,
              as: `style`,
              href: n.href,
              crossOrigin: n.crossOrigin,
              integrity: n.integrity,
              media: n.media,
              hrefLang: n.hrefLang,
              referrerPolicy: n.referrerPolicy
            }, mf.set(e, n), o || Nf(a, e, n, s.state))), t && r === null) throw Error(i(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(i(529, ``));
          return null;
        case `script`:
          return t = n.async, n = n.src, typeof n == `string` && t && typeof t != `function` && typeof t != `symbol` ? (t = Pf(n), n = vt(a).hoistableScripts, r = n.get(t), r || (r = {
            type: `script`,
            instance: null,
            count: 0,
            state: null
          }, n.set(t, r)), r) : {
            type: `void`,
            instance: null,
            count: 0,
            state: null
          };
        default:
          throw Error(i(444, e));
      }
    }
    function Af(e) {
      return `href="` + Rt(e) + `"`;
    }
    function jf(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Mf(e) {
      return h({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Nf(e, t, n, r) {
      e.querySelector(`link[rel="preload"][as="style"][` + t + `]`) ? r.loading = 1 : (t = e.createElement(`link`), r.preload = t, t.addEventListener(`load`, function () {
        return r.loading |= 1;
      }), t.addEventListener(`error`, function () {
        return r.loading |= 2;
      }), Pd(t, `link`, n), yt(t), e.head.appendChild(t));
    }
    function Pf(e) {
      return `[src="` + Rt(e) + `"]`;
    }
    function Ff(e) {
      return `script[async]` + e;
    }
    function If(e, t, n) {
      if (t.count++, t.instance === null) switch (t.type) {
        case `style`:
          var r = e.querySelector(`style[data-href~="` + Rt(n.href) + `"]`);
          if (r) return t.instance = r, yt(r), r;
          var a = h({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return r = (e.ownerDocument || e).createElement(`style`), yt(r), Pd(r, `style`, a), Lf(r, n.precedence, e), t.instance = r;
        case `stylesheet`:
          a = Af(n.href);
          var o = e.querySelector(jf(a));
          if (o) return t.state.loading |= 4, t.instance = o, yt(o), o;
          r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement(`link`), yt(o);
          var s = o;
          return s._p = new Promise(function (e, t) {
            s.onload = e, s.onerror = t;
          }), Pd(o, `link`, r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
        case `script`:
          return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, yt(a), a) : (r = n, (a = mf.get(o)) && (r = h({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement(`script`), yt(a), Pd(a, `link`, r), e.head.appendChild(a), t.instance = a);
        case `void`:
          return null;
        default:
          throw Error(i(443, t.type));
      } else t.type === `stylesheet` && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
      return t.instance;
    }
    function Lf(e, t, n) {
      for (var r = n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;else if (a !== i) break;
      }
      a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
    }
    function Rf(e, t) {
      e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
    }
    function zf(e, t) {
      e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
    }
    var Bf = null;
    function Vf(e, t, n) {
      if (Bf === null) {
        var r = new Map(),
          i = Bf = new Map();
        i.set(n, r);
      } else i = Bf, r = i.get(n), r || (r = new Map(), i.set(n, r));
      if (r.has(e)) return r;
      for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
        var a = n[i];
        if (!(a[pt] || a[ot] || e === `link` && a.getAttribute(`rel`) === `stylesheet`) && a.namespaceURI !== `http://www.w3.org/2000/svg`) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Hf(e, t, n) {
      e = e.ownerDocument || e, e.head.insertBefore(n, t === `title` ? e.querySelector(`head > title`) : null);
    }
    function Uf(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (typeof t.precedence != `string` || typeof t.href != `string` || t.href === ``) break;
          return !0;
        case `link`:
          if (typeof t.rel != `string` || typeof t.href != `string` || t.href === `` || t.onLoad || t.onError) break;
          switch (t.rel) {
            case `stylesheet`:
              return e = t.disabled, typeof t.precedence == `string` && e == null;
            default:
              return !0;
          }
        case `script`:
          if (t.async && typeof t.async != `function` && typeof t.async != `symbol` && !t.onLoad && !t.onError && t.src && typeof t.src == `string`) return !0;
      }
      return !1;
    }
    function Wf(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Gf(e, t, n, r) {
      if (n.type === `stylesheet` && (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
        if (n.instance === null) {
          var i = Af(r.href),
            a = t.querySelector(jf(i));
          if (a) {
            t = a._p, typeof t == `object` && t && typeof t.then == `function` && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, yt(a);
            return;
          }
          a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement(`link`), yt(a);
          var o = a;
          o._p = new Promise(function (e, t) {
            o.onload = e, o.onerror = t;
          }), Pd(a, `link`, r), n.instance = a;
        }
        e.stylesheets === null && (e.stylesheets = new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener(`load`, n), t.addEventListener(`error`, n));
      }
    }
    var Kf = 0;
    function qf(e, t) {
      return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function (n) {
        var r = setTimeout(function () {
          if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
            var t = e.unsuspend;
            e.unsuspend = null, t();
          }
        }, 6e4 + t);
        0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
        var i = setTimeout(function () {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
            var t = e.unsuspend;
            e.unsuspend = null, t();
          }
        }, (e.imgBytes > Kf ? 50 : 800) + t);
        return e.unsuspend = n, function () {
          e.unsuspend = null, clearTimeout(r), clearTimeout(i);
        };
      } : null;
    }
    function Jf() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) Xf(this, this.stylesheets);else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var Yf = null;
    function Xf(e, t) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
    }
    function Zf(e, t) {
      if (!(t.state.loading & 4)) {
        var n = Yf.get(e);
        if (n) var r = n.get(null);else {
          n = new Map(), Yf.set(e, n);
          for (var i = e.querySelectorAll(`link[data-precedence],style[data-precedence]`), a = 0; a < i.length; a++) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) && (n.set(o.dataset.precedence, o), r = o);
          }
          r && n.set(null, r);
        }
        i = t.instance, o = i.getAttribute(`data-precedence`), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener(`load`, r), i.addEventListener(`error`, r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
      }
    }
    var Qf = {
      $$typeof: C,
      Provider: null,
      Consumer: null,
      _currentValue: ie,
      _currentValue2: ie,
      _threadCount: 0
    };
    function $f(e, t, n, r, i, a, o, s, c) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ye(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ye(0), this.hiddenUpdates = Ye(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map();
    }
    function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
      return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ci(3, null, null, t), e.current = a, a.stateNode = e, t = sa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: t
      }, Ba(a), e;
    }
    function tp(e) {
      return e ? (e = oi, e) : oi;
    }
    function np(e, t, n, r, i, a) {
      i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ha(t), r.payload = {
        element: n
      }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Ua(e, r, t), n !== null && (hu(n, e, t), Wa(n, e, t));
    }
    function rp(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ip(e, t) {
      rp(e, t), (e = e.alternate) && rp(e, t);
    }
    function ap(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = ri(e, 67108864);
        t !== null && hu(t, e, 67108864), ip(e, 67108864);
      }
    }
    function op(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = pu();
        t = tt(t);
        var n = ri(e, t);
        n !== null && hu(n, e, t), ip(e, t);
      }
    }
    var sp = !0;
    function cp(e, t, n, r) {
      var i = M.T;
      M.T = null;
      var a = N.p;
      try {
        N.p = 2, up(e, t, n, r);
      } finally {
        N.p = a, M.T = i;
      }
    }
    function lp(e, t, n, r) {
      var i = M.T;
      M.T = null;
      var a = N.p;
      try {
        N.p = 8, up(e, t, n, r);
      } finally {
        N.p = a, M.T = i;
      }
    }
    function up(e, t, n, r) {
      if (sp) {
        var i = dp(r);
        if (i === null) wd(e, t, r, fp, n), Cp(e, r);else if (Tp(i, e, t, n, r)) r.stopPropagation();else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
          for (; i !== null;) {
            var a = gt(i);
            if (a !== null) switch (a.tag) {
              case 3:
                if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
                  var o = We(a.pendingLanes);
                  if (o !== 0) {
                    var s = a;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
                      var c = 1 << 31 - Le(o);
                      s.entanglements[1] |= c, o &= ~c;
                    }
                    rd(a), !(G & 6) && (tu = Te() + 500, id(0, !1));
                  }
                }
                break;
              case 31:
              case 13:
                s = ri(a, 2), s !== null && hu(s, a, 2), bu(), ip(a, 2);
            }
            if (a = dp(r), a === null && wd(e, t, r, fp, n), a === i) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else wd(e, t, r, null, n);
      }
    }
    function dp(e) {
      return e = tn(e), pp(e);
    }
    var fp = null;
    function pp(e) {
      if (fp = null, e = ht(e), e !== null) {
        var t = o(e);
        if (t === null) e = null;else {
          var n = t.tag;
          if (n === 13) {
            if (e = s(t), e !== null) return e;
            e = null;
          } else if (n === 31) {
            if (e = c(t), e !== null) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return fp = e, null;
    }
    function mp(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Ee()) {
            case De:
              return 2;
            case Oe:
              return 8;
            case ke:
            case Ae:
              return 32;
            case je:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var hp = !1,
      gp = null,
      _p = null,
      vp = null,
      yp = new Map(),
      bp = new Map(),
      xp = [],
      Sp = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
    function Cp(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          gp = null;
          break;
        case `dragenter`:
        case `dragleave`:
          _p = null;
          break;
        case `mouseover`:
        case `mouseout`:
          vp = null;
          break;
        case `pointerover`:
        case `pointerout`:
          yp.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          bp.delete(t.pointerId);
      }
    }
    function wp(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: a,
        targetContainers: [i]
      }, t !== null && (t = gt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
    }
    function Tp(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return gp = wp(gp, e, t, n, r, i), !0;
        case `dragenter`:
          return _p = wp(_p, e, t, n, r, i), !0;
        case `mouseover`:
          return vp = wp(vp, e, t, n, r, i), !0;
        case `pointerover`:
          var a = i.pointerId;
          return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
        case `gotpointercapture`:
          return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
      }
      return !1;
    }
    function Ep(e) {
      var t = ht(e.target);
      if (t !== null) {
        var n = o(t);
        if (n !== null) {
          if (t = n.tag, t === 13) {
            if (t = s(n), t !== null) {
              e.blockedOn = t, it(e.priority, function () {
                op(n);
              });
              return;
            }
          } else if (t === 31) {
            if (t = c(n), t !== null) {
              e.blockedOn = t, it(e.priority, function () {
                op(n);
              });
              return;
            }
          } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Dp(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = dp(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          en = r, n.target.dispatchEvent(r), en = null;
        } else return t = gt(n), t !== null && ap(t), e.blockedOn = n, !1;
        t.shift();
      }
      return !0;
    }
    function Op(e, t, n) {
      Dp(e) && n.delete(t);
    }
    function kp() {
      hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
    }
    function Ap(e, n) {
      e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
    }
    var jp = null;
    function Mp(e) {
      jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
        jp === e && (jp = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t],
            r = e[t + 1],
            i = e[t + 2];
          if (typeof r != `function`) {
            if (pp(r || n) === null) continue;
            break;
          }
          var a = gt(n);
          a !== null && (e.splice(t, 3), t -= 3, Ts(a, {
            pending: !0,
            data: i,
            method: n.method,
            action: r
          }, r, i));
        }
      }));
    }
    function Np(e) {
      function t(t) {
        return Ap(t, e);
      }
      gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
      for (var n = 0; n < xp.length; n++) {
        var r = xp[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
      if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
        var i = n[r],
          a = n[r + 1],
          o = i[st] || null;
        if (typeof a == `function`) o || Mp(n);else if (o) {
          var s = null;
          if (a && a.hasAttribute(`formAction`)) {
            if (i = a, o = a[st] || null) s = o.formAction;else if (pp(i) !== null) continue;
          } else s = o.action;
          typeof s == `function` ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
        }
      }
    }
    function Pp() {
      function e(e) {
        e.canIntercept && e.info === `react-transition` && e.intercept({
          handler: function () {
            return new Promise(function (e) {
              return i = e;
            });
          },
          focusReset: `manual`,
          scroll: `manual`
        });
      }
      function t() {
        i !== null && (i(), i = null), r || setTimeout(n, 20);
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e && e.url != null && navigation.navigate(e.url, {
            state: e.getState(),
            info: `react-transition`,
            history: `replace`
          });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return navigation.addEventListener(`navigate`, e), navigation.addEventListener(`navigatesuccess`, t), navigation.addEventListener(`navigateerror`, t), setTimeout(n, 100), function () {
          r = !0, navigation.removeEventListener(`navigate`, e), navigation.removeEventListener(`navigatesuccess`, t), navigation.removeEventListener(`navigateerror`, t), i !== null && (i(), i = null);
        };
      }
    }
    function Fp(e) {
      this._internalRoot = e;
    }
    Ip.prototype.render = Fp.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(i(409));
      var n = t.current;
      np(n, pu(), e, t, null, null);
    }, Ip.prototype.unmount = Fp.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        np(e.current, 2, null, e, null, null), bu(), t[ct] = null;
      }
    };
    function Ip(e) {
      this._internalRoot = e;
    }
    Ip.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = rt();
        e = {
          blockedOn: null,
          target: e,
          priority: t
        };
        for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
        xp.splice(n, 0, e), n === 0 && Ep(e);
      }
    };
    var Lp = n.version;
    if (Lp !== `19.2.4`) throw Error(i(527, Lp, `19.2.4`));
    N.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0) throw typeof e.render == `function` ? Error(i(188)) : (e = Object.keys(e).join(`,`), Error(i(268, e)));
      return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
    };
    var Rp = {
      bundleType: 0,
      version: `19.2.4`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: M,
      reconcilerVersion: `19.2.4`
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!zp.isDisabled && zp.supportsFiber) try {
        Pe = zp.inject(Rp), Fe = zp;
      } catch {}
    }
    e.createRoot = function (e, t) {
      if (!a(e)) throw Error(i(299));
      var n = !1,
        r = ``,
        o = Js,
        s = Ys,
        c = Xs;
      return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[ct] = t.current, Sd(e), new Fp(t);
    };
  }),
  g = o((e, t) => {
    function n() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (e) {
        console.error(e);
      }
    }
    n(), t.exports = h();
  }),
  _ = o(e => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (r !== void 0 && (i = `` + r), n.key !== void 0 && (i = `` + n.key), `key` in n) for (var a in r = {}, n) a !== `key` && (r[a] = n[a]);else r = n;
      return n = r.ref, {
        $$typeof: t,
        type: e,
        key: i,
        ref: n === void 0 ? null : n,
        props: r
      };
    }
    e.Fragment = n, e.jsx = r, e.jsxs = r;
  }),
  v = o((e, t) => {
    t.exports = _();
  }),
  y = c(g(), 1),
  b = c(u(), 1),
  x = v();
function S() {
  (0, b.useEffect)(() => {
    let e = new IntersectionObserver(e => e.forEach(e => {
      e.isIntersecting && e.target.classList.add(`visible`);
    }), {
      threshold: .1
    });
    return document.querySelectorAll(`.reveal`).forEach(t => e.observe(t)), () => e.disconnect();
  });
}
var C = `#005B32`,
  w = `#004020`,
  T = `#002D1B`,
  ee = `#001510`,
  E = `#59C749`,
  D = `#59C749`,
  te = `#FECB00`,
  O = `#FFFDF1`,
  k = `#E31B23`,
  A = `#071A11`,
  ne = `#092418`,
  j = `rgba(255,255,255,0.08)`,
  re = `rgba(254,203,0,0.35)`,
  M = (e, t) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect width="400" height="500" fill="#005228"/><rect width="400" height="500" fill="url(#g)"/><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></linearGradient></defs><text x="200" y="280" font-family="Arial" font-size="88" font-weight="900" fill="rgba(255,255,255,0.07)" text-anchor="middle">${e}</text></svg>`)}`,
  N = () => `data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221400%22%20height%3D%22900%22%20viewBox%3D%220%200%201400%20900%22%3E%3Crect%20width%3D%221400%22%20height%3D%22900%22%20fill%3D%22%23080c08%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22rg%22%20cx%3D%2260%25%22%20cy%3D%2240%25%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2359C749%22%20stop-opacity%3D%220.18%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23000%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22lg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%230B1A0E%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23050505%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221400%22%20height%3D%22900%22%20fill%3D%22url(%23lg)%22%2F%3E%3Crect%20width%3D%221400%22%20height%3D%22900%22%20fill%3D%22url(%23rg)%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22900%22%20x2%3D%22700%22%20y2%3D%220%22%20stroke%3D%22rgba(0%2C133%2C63%2C0.06)%22%20stroke-width%3D%221%22%2F%3E%3Cline%20x1%3D%22200%22%20y1%3D%22900%22%20x2%3D%22900%22%20y2%3D%220%22%20stroke%3D%22rgba(0%2C133%2C63%2C0.04)%22%20stroke-width%3D%221%22%2F%3E%3Cline%20x1%3D%221400%22%20y1%3D%22900%22%20x2%3D%22700%22%20y2%3D%220%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.04)%22%20stroke-width%3D%221%22%2F%3E%3Ccircle%20cx%3D%22680%22%20cy%3D%22420%22%20r%3D%22240%22%20fill%3D%22none%22%20stroke%3D%22rgba(0%2C133%2C63%2C0.06)%22%20stroke-width%3D%221%22%2F%3E%3Ccircle%20cx%3D%22680%22%20cy%3D%22420%22%20r%3D%22160%22%20fill%3D%22none%22%20stroke%3D%22rgba(0%2C133%2C63%2C0.04)%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E`,
  ie = (e, t, n) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380"><rect width="600" height="380" fill="#111"/><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e}" stop-opacity="0.2"/><stop offset="1" stop-color="#000" stop-opacity="0.7"/></linearGradient></defs><rect width="600" height="380" fill="url(#tg)"/><circle cx="300" cy="175" r="36" fill="rgba(255,255,255,0.14)"/><polygon points="292,158 292,192 324,175" fill="white"/><rect x="540" y="338" width="50" height="20" rx="4" fill="rgba(0,0,0,0.7)"/><text x="565" y="352" font-family="Arial" font-size="11" fill="white" text-anchor="middle">${n}</text><text x="300" y="240" font-family="Arial" font-size="13" fill="rgba(255,255,255,0.3)" text-anchor="middle">${t}</text></svg>`)}`,
  ae = (e, t) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><rect width="600" height="360" fill="#0e0e0e"/><defs><linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e}" stop-opacity="0.25"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect width="600" height="360" fill="url(#og)"/><text x="300" y="200" font-family="Arial" font-size="48" font-weight="900" fill="rgba(255,255,255,0.05)" text-anchor="middle">${t}</text></svg>`)}`,
  oe = [`Gardien`, `Défenseur central`, `Latéral droit`, `Latéral gauche`, `Milieu défensif`, `Milieu central`, `Milieu offensif`, `Ailier droit`, `Ailier gauche`, `Avant-centre`, `Attaquant`],
  se = [`Ligue 1 Sénégal`, `Ligue 2 Sénégal`, `Division Régionale`, `Navétanes`, `Amateur`, `Académie / Formation`, `Semi-pro`, `Pro étranger`],
  P = [`Dakar`, `Thiès`, `Saint-Louis`, `Kaolack`, `Ziguinchor`, `Diourbel`, `Fatick`, `Kaffrine`, `Kédougou`, `Kolda`, `Louga`, `Matam`, `Sédhiou`, `Tambacounda`],
  F = [`Sénégalaise`, `Française`, `Italienne`, `Espagnole`, `Portugaise`, `Belge`, `Néerlandaise`, `Guinéenne`, `Ivoirienne`, `Malienne`, `Camerounaise`, `Marocaine`, `Autre`],
  ce = [{
    id: 1,
    role: `joueur`,
    prenom: `Mamadou`,
    nom: `Diop`,
    age: 17,
    nationalite: `Sénégalaise`,
    ville: `Dakar`,
    taille: 178,
    poids: 72,
    pied: `Droit`,
    poste: `Avant-centre`,
    postes_secondaires: [`Ailier droit`],
    mineur: !0,
    club: `ASC Jaraaf`,
    division: `Ligue 1 Sénégal`,
    statut: `Recherche un agent`,
    discipline: `Football`,
    photo: M(`MD`, E),
    verified: !0,
    duree_video: `2:34`,
    stats: [{
      saison: `2024/25`,
      buts: 22,
      passes: 8,
      matchs: 34,
      club: `ASC Jaraaf`
    }],
    videos: [{
      id: 1,
      titre: `Buts de la saison`,
      url: `#`,
      thumb: ie(E, `ASC Jaraaf · Ligue 1`, `2:34`),
      vues: 4821,
      date: `2025-01-15`
    }],
    clubs_precedents: [{
      club: `Académie Diambars`,
      saisons: `2020-2023`,
      buts: 31,
      matchs: 62
    }]
  }, {
    id: 2,
    role: `joueur`,
    prenom: `Ousmane`,
    nom: `Sarr`,
    age: 16,
    nationalite: `Sénégalaise`,
    double_nat: `Française`,
    ville: `Thiès`,
    taille: 174,
    poids: 68,
    pied: `Gauche`,
    poste: `Milieu défensif`,
    postes_secondaires: [`Milieu central`],
    mineur: !0,
    club: `Génération Foot`,
    division: `Académie / Formation`,
    statut: `Sous contrat`,
    discipline: `Football`,
    photo: M(`OS`, `#1a3a8f`),
    verified: !0,
    duree_video: `3:18`,
    stats: [{
      saison: `2024/25`,
      buts: 4,
      passes: 17,
      matchs: 28,
      club: `Génération Foot`
    }],
    videos: [{
      id: 2,
      titre: `Finale régionale`,
      url: `#`,
      thumb: ie(`#1a3a8f`, `Génération Foot · Académie`, `3:18`),
      vues: 7340,
      date: `2024-12-02`
    }],
    clubs_precedents: []
  }, {
    id: 3,
    role: `joueur`,
    prenom: `Fatou`,
    nom: `Dieng`,
    age: 16,
    nationalite: `Sénégalaise`,
    ville: `Saint-Louis`,
    taille: 163,
    poids: 57,
    pied: `Gauche`,
    poste: `Ailier gauche`,
    postes_secondaires: [`Ailier droit`, `Milieu offensif`],
    mineur: !0,
    club: `AS Linguère`,
    division: `Division Régionale`,
    statut: `Recherche un agent`,
    discipline: `Football`,
    photo: M(`FD`, `#7c1a1a`),
    verified: !0,
    duree_video: `1:58`,
    stats: [{
      saison: `2024/25`,
      buts: 14,
      passes: 11,
      matchs: 24,
      club: `AS Linguère`
    }],
    videos: [{
      id: 3,
      titre: `Buts & passes décisives`,
      url: `#`,
      thumb: ie(`#7c1a1a`, `AS Linguère · Division Régionale`, `1:58`),
      vues: 5610,
      date: `2024-12-01`
    }],
    clubs_precedents: []
  }, {
    id: 4,
    role: `joueur`,
    prenom: `Cheikh`,
    nom: `Ba`,
    age: 21,
    nationalite: `Sénégalaise`,
    double_nat: `Belge`,
    ville: `Thiès`,
    taille: 181,
    poids: 75,
    pied: `Ambidextre`,
    poste: `Milieu offensif`,
    postes_secondaires: [`Ailier droit`, `Avant-centre`],
    mineur: !1,
    club: `Diambars FC`,
    division: `Ligue 1 Sénégal`,
    statut: `Sous contrat`,
    discipline: `Football`,
    photo: M(`CB`, `#2a5c2a`),
    verified: !0,
    duree_video: `4:02`,
    stats: [{
      saison: `2024/25`,
      buts: 9,
      passes: 21,
      matchs: 42,
      club: `Diambars FC`
    }],
    videos: [{
      id: 4,
      titre: `Vision de jeu — Highlights`,
      url: `#`,
      thumb: ie(`#1a3a1a`, `Diambars FC · Ligue 1`, `4:02`),
      vues: 3270,
      date: `2024-11-05`
    }],
    clubs_precedents: [{
      club: `Académie Diambars`,
      saisons: `2018-2022`,
      buts: 22,
      matchs: 80
    }]
  }, {
    id: 5,
    role: `joueur`,
    prenom: `Idrissa`,
    nom: `Faye`,
    age: 20,
    nationalite: `Sénégalaise`,
    ville: `Dakar`,
    taille: 192,
    poids: 88,
    pied: `Droit`,
    poste: `Gardien`,
    postes_secondaires: [],
    mineur: !1,
    club: `US Gorée`,
    division: `Ligue 1 Sénégal`,
    statut: `Agent libre`,
    discipline: `Football`,
    photo: M(`IF`, `#1a1a5c`),
    verified: !1,
    duree_video: `2:12`,
    stats: [{
      saison: `2024/25`,
      buts: 0,
      passes: 1,
      matchs: 19,
      club: `US Gorée`
    }],
    videos: [{
      id: 5,
      titre: `Arrêts décisifs 2024`,
      url: `#`,
      thumb: ie(`#1a1a5c`, `US Gorée · Ligue 1`, `2:12`),
      vues: 1892,
      date: `2024-11-20`
    }],
    clubs_precedents: [{
      club: `Casa Sports`,
      saisons: `2021-2023`,
      buts: 0,
      matchs: 38
    }]
  }, {
    id: 6,
    role: `joueur`,
    prenom: `Aliou`,
    nom: `Ndiaye`,
    age: 18,
    nationalite: `Sénégalaise`,
    ville: `Ziguinchor`,
    taille: 188,
    poids: 82,
    pied: `Droit`,
    poste: `Défenseur central`,
    postes_secondaires: [`Milieu défensif`],
    mineur: !1,
    club: `Casa Sports`,
    division: `Ligue 1 Sénégal`,
    statut: `Recherche un agent`,
    discipline: `Football`,
    photo: M(`AN`, `#5c2a1a`),
    verified: !1,
    duree_video: `3:45`,
    stats: [{
      saison: `2024/25`,
      buts: 3,
      passes: 2,
      matchs: 31,
      club: `Casa Sports`
    }],
    videos: [{
      id: 6,
      titre: `Duels & anticipations`,
      url: `#`,
      thumb: ie(`#5c2a1a`, `Casa Sports · Ligue 1`, `3:45`),
      vues: 980,
      date: `2024-10-10`
    }],
    clubs_precedents: []
  }],
  le = [{
    id: 1,
    joueurId: 1,
    type: `video`,
    titre: `Mon but en Ligue 1 — 3ème journée`,
    thumb: ie(E, `Ligue 1 J3`, `1:20`),
    vues: 1240,
    date: `2025-01-18`,
    commentaires: 14
  }, {
    id: 2,
    joueurId: 3,
    type: `video`,
    titre: `Entraînement — travail des appels`,
    thumb: ie(`#7c1a1a`, `Entraînement`, `0:58`),
    vues: 820,
    date: `2025-01-17`,
    commentaires: 7
  }, {
    id: 3,
    joueurId: 2,
    type: `stat`,
    titre: `4 passes décisives en 3 matchs`,
    thumb: ie(`#1a3a8f`, `Stats`, `—`),
    vues: 530,
    date: `2025-01-16`,
    commentaires: 3
  }],
  I = {
    background: `rgba(0,0,0,0.22)`,
    border: `1px solid rgba(255,255,255,0.12)`,
    fontFamily: `var(--font-body)`
  },
  L = `w-full px-4 py-3 rounded-xl text-white placeholder-white/20 outline-none text-sm`,
  R = `block text-[10px] text-white/35 mb-1.5 uppercase tracking-widest font-semibold`;
function ue() {
  return (0, x.jsx)(`span`, {
    className: `inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-sm uppercase tracking-wide`,
    style: {
      background: `rgba(89,199,73,0.2)`,
      color: E,
      border: `1px solid rgba(89,199,73,0.3)`,
      fontFamily: `var(--font-body)`
    },
    children: `✓ Vérifié`
  });
}
function de({
  statut: e
}) {
  let t = {
    "Sous contrat": {
      bg: `rgba(89,199,73,0.12)`,
      c: E
    },
    "Agent libre": {
      bg: `rgba(227,27,35,0.12)`,
      c: `#f87171`
    },
    "Recherche un agent": {
      bg: `rgba(89,199,73,0.1)`,
      c: te
    }
  }[e];
  return (0, x.jsx)(`span`, {
    className: `text-[10px] font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wide`,
    style: {
      background: t.bg,
      color: t.c,
      fontFamily: `var(--font-body)`
    },
    children: e
  });
}
function fe({
  label: e,
  title: t,
  titleAccent: n,
  subtitle: r
}) {
  return (0, x.jsxs)(`div`, {
    className: `reveal mb-12`,
    children: [(0, x.jsxs)(`div`, {
      className: `flex items-center gap-3 mb-4`,
      children: [(0, x.jsx)(`div`, {
        className: `w-6 h-px`,
        style: {
          background: E
        }
      }), (0, x.jsx)(`span`, {
        className: `text-[10px] font-semibold tracking-widest uppercase text-white/40`,
        style: {
          fontFamily: `var(--font-body)`
        },
        children: e
      })]
    }), (0, x.jsxs)(`h2`, {
      className: `uppercase text-white`,
      style: {
        fontFamily: `var(--font-display)`,
        fontSize: `clamp(28px,4vw,50px)`,
        fontWeight: 800,
        lineHeight: 1.05
      },
      children: [t, n && (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(`br`, {}), (0, x.jsx)(`span`, {
          style: {
            color: O
          },
          children: n
        })]
      })]
    }), r && (0, x.jsx)(`p`, {
      className: `text-white/40 text-sm mt-4 max-w-xl leading-relaxed`,
      style: {
        fontFamily: `var(--font-body)`
      },
      children: r
    })]
  });
}
function pe({
  children: e,
  onClick: t
}) {
  return (0, x.jsx)(`button`, {
    onClick: t,
    className: `inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-bold tracking-wide cursor-pointer transition-all hover:opacity-90 active:scale-95`,
    style: {
      background: E,
      color: `white`,
      fontFamily: `var(--font-body)`,
      letterSpacing: `0.04em`
    },
    children: e
  });
}
function me({
  children: e,
  onClick: t
}) {
  return (0, x.jsx)(`button`, {
    onClick: t,
    className: `inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-semibold tracking-wide cursor-pointer transition-all hover:bg-white/10`,
    style: {
      border: `1px solid rgba(255,255,255,0.2)`,
      color: `white`,
      fontFamily: `var(--font-body)`,
      letterSpacing: `0.04em`
    },
    children: e
  });
}
function he({
  onClick: e
}) {
  return (0, x.jsxs)(`button`, {
    onClick: e,
    className: `flex items-center gap-2.5 cursor-pointer group`,
    children: [(0, x.jsx)(`div`, {
      className: `w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0`,
      style: {
        background: E
      },
      children: (0, x.jsx)(`span`, {
        style: {
          fontFamily: `var(--font-display)`,
          fontSize: 15,
          fontWeight: 900,
          color: `white`,
          letterSpacing: `-0.02em`
        },
        children: `TT`
      })
    }), (0, x.jsxs)(`div`, {
      className: `flex flex-col leading-none`,
      children: [(0, x.jsx)(`span`, {
        style: {
          fontFamily: `var(--font-display)`,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: `0.12em`
        },
        className: `text-white`,
        children: `TERANGA`
      }), (0, x.jsx)(`span`, {
        style: {
          fontFamily: `var(--font-display)`,
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: `0.2em`
        },
        className: `text-white/45`,
        children: `TALENTS`
      })]
    })]
  });
}
function ge({
  view: e,
  setView: t,
  loggedIn: n
}) {
  let [r, i] = (0, b.useState)(!1),
    [a, o] = (0, b.useState)(!1);
  (0, b.useEffect)(() => {
    let e = () => i(window.scrollY > 50);
    return window.addEventListener(`scroll`, e), () => window.removeEventListener(`scroll`, e);
  }, []);
  let s = [[`home`, `Accueil`], [`search`, `Talents`], [`opportunities`, `Opportunités`], [null, `Académies & Clubs`], [`feed`, `Écosystème`]];
  return (0, x.jsxs)(`nav`, {
    className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300`,
    style: {
      height: r ? 56 : 72,
      background: r ? `rgba(0,32,16,0.97)` : `rgba(0,40,20,0.82)`,
      backdropFilter: `blur(16px)`,
      borderBottom: r ? `1px solid rgba(255,255,255,0.1)` : `1px solid rgba(255,255,255,0.06)`
    },
    children: [(0, x.jsxs)(`div`, {
      className: `max-w-7xl mx-auto px-6 h-full flex items-center justify-between`,
      children: [(0, x.jsx)(he, {
        onClick: () => t(`home`)
      }), (0, x.jsx)(`div`, {
        className: `hidden lg:flex items-center gap-8`,
        children: s.map(([n, r]) => (0, x.jsx)(`button`, {
          onClick: () => n && t(n),
          className: `text-xs font-medium tracking-widest uppercase cursor-pointer transition-colors ${e === n ? `text-white` : `text-white/40 hover:text-white/80`}`,
          style: {
            fontFamily: `var(--font-body)`,
            paddingBottom: 2,
            borderBottom: e === n ? `2px solid ${E}` : `2px solid transparent`
          },
          children: r
        }, r))
      }), (0, x.jsxs)(`div`, {
        className: `hidden lg:flex items-center gap-4`,
        children: [(0, x.jsx)(`button`, {
          className: `text-white/40 hover:text-white cursor-pointer transition-colors p-2`,
          title: `Rechercher`,
          children: (0, x.jsxs)(`svg`, {
            width: `16`,
            height: `16`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            children: [(0, x.jsx)(`circle`, {
              cx: `11`,
              cy: `11`,
              r: `8`
            }), (0, x.jsx)(`path`, {
              d: `m21 21-4.35-4.35`
            })]
          })
        }), n ? (0, x.jsx)(`button`, {
          onClick: () => t(`dashboard`),
          className: `text-xs font-semibold text-white/60 hover:text-white cursor-pointer transition-colors uppercase tracking-widest`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Mon espace`
        }) : (0, x.jsxs)(x.Fragment, {
          children: [(0, x.jsx)(`button`, {
            onClick: () => t(`login`),
            className: `text-xs font-semibold text-white/50 hover:text-white cursor-pointer transition-colors uppercase tracking-widest`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Connexion`
          }), (0, x.jsx)(`button`, {
            onClick: () => t(`register`),
            className: `px-4 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer transition-all hover:opacity-90`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: `Créer mon profil`
          })]
        })]
      }), (0, x.jsx)(`button`, {
        className: `lg:hidden text-white p-2 cursor-pointer`,
        onClick: () => o(!a),
        children: (0, x.jsx)(`svg`, {
          width: `20`,
          height: `20`,
          viewBox: `0 0 24 24`,
          fill: `none`,
          stroke: `currentColor`,
          strokeWidth: `2`,
          children: a ? (0, x.jsxs)(x.Fragment, {
            children: [(0, x.jsx)(`line`, {
              x1: `18`,
              y1: `6`,
              x2: `6`,
              y2: `18`
            }), (0, x.jsx)(`line`, {
              x1: `6`,
              y1: `6`,
              x2: `18`,
              y2: `18`
            })]
          }) : (0, x.jsxs)(x.Fragment, {
            children: [(0, x.jsx)(`line`, {
              x1: `3`,
              y1: `6`,
              x2: `21`,
              y2: `6`
            }), (0, x.jsx)(`line`, {
              x1: `3`,
              y1: `12`,
              x2: `21`,
              y2: `12`
            }), (0, x.jsx)(`line`, {
              x1: `3`,
              y1: `18`,
              x2: `21`,
              y2: `18`
            })]
          })
        })
      })]
    }), a && (0, x.jsxs)(`div`, {
      className: `lg:hidden px-6 py-6 flex flex-col gap-4`,
      style: {
        background: `rgba(0,32,16,0.97)`,
        borderTop: `1px solid ${j}`
      },
      onClick: () => o(!1),
      children: [s.map(([e, n]) => (0, x.jsx)(`button`, {
        onClick: () => e && t(e),
        className: `text-left text-sm text-white/60 hover:text-white uppercase tracking-widest cursor-pointer transition-colors`,
        style: {
          fontFamily: `var(--font-body)`
        },
        children: n
      }, n)), (0, x.jsxs)(`div`, {
        className: `flex gap-3 pt-3`,
        style: {
          borderTop: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`button`, {
          onClick: () => t(`login`),
          className: `flex-1 py-2.5 text-xs text-white/50 uppercase tracking-widest cursor-pointer`,
          style: {
            border: `1px solid ${j}`
          },
          children: `Connexion`
        }), (0, x.jsx)(`button`, {
          onClick: () => t(`register`),
          className: `flex-1 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer`,
          style: {
            background: E,
            color: `white`
          },
          children: `Créer mon profil`
        })]
      })]
    })]
  });
}
function _e({
  setView: e
}) {
  let t = [{
      label: `Football`,
      active: !0
    }, {
      label: `Basketball`,
      active: !1
    }, {
      label: `Lutte`,
      active: !1
    }, {
      label: `Athlétisme`,
      active: !1
    }],
    [n, r] = (0, b.useState)(0);
  return (0, x.jsxs)(`section`, {
    className: `relative flex items-end overflow-hidden`,
    style: {
      minHeight: `88vh`,
      background: `#FFFFFF`
    },
    children: [(0, x.jsx)(`div`, {
      className: `absolute inset-0 pointer-events-none`,
      style: {
        background: `radial-gradient(circle at 85% 20%, rgba(89,199,73,0.08) 0%, transparent 60%), radial-gradient(circle at 15% 80%, rgba(0,91,50,0.04) 0%, transparent 50%), #FFFFFF`
      }
    }), (0, x.jsx)(`div`, {
      className: `absolute top-0 left-0 bottom-0 w-0.5`,
      style: {
        background: `linear-gradient(to bottom, transparent, ${E}, transparent)`
      }
    }), (0, x.jsx)(`div`, {
      className: `absolute`,
      style: {
        top: `18%`,
        right: `12%`,
        width: 1,
        height: `38%`,
        background: `linear-gradient(to bottom, transparent, ${O}44, transparent)`
      }
    }), (0, x.jsxs)(`div`, {
      className: `relative max-w-7xl mx-auto px-6 pb-24 pt-40 w-full`,
      children: [(0, x.jsxs)(`div`, {
        className: `max-w-2xl`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-8`,
          children: [(0, x.jsx)(`div`, {
            className: `w-8 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`span`, {
            className: `text-[11px] font-bold tracking-widest uppercase`,
            style: {
              fontFamily: `var(--font-body)`,
              color: `#004020`
            },
            children: `La nouvelle génération du sport sénégalais`
          })]
        }), (0, x.jsxs)(`h1`, {
          className: `uppercase mb-7`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `clamp(52px,8.5vw,108px)`,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: `-0.01em`
          },
          children: [(0, x.jsx)(`span`, {
            className: `block`,
            style: {
              color: `#005B32`
            },
            children: `RÉVÈLE`
          }), (0, x.jsx)(`span`, {
            className: `block`,
            style: {
              color: `#001510`
            },
            children: `TON TALENT.`
          })]
        }), (0, x.jsx)(`p`, {
          className: `text-base leading-relaxed mb-10 max-w-md font-normal`,
          style: {
            fontFamily: `var(--font-body)`,
            color: `rgba(0,35,18,0.85)`
          },
          children: `Crée ton profil sportif, publie tes performances et ouvre-toi à de nouvelles opportunités au Sénégal et dans le monde.`
        }), (0, x.jsxs)(`div`, {
          className: `flex flex-wrap gap-3 mb-12`,
          children: [(0, x.jsx)(pe, {
            onClick: () => e(`register`),
            children: `Créer mon profil sportif`
          }), (0, x.jsx)(`button`, {
            onClick: () => e(`search`),
            className: `inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-bold tracking-wide cursor-pointer transition-all active:scale-95`,
            style: {
              border: `1px solid rgba(0,45,27,0.3)`,
              color: `#002D1B`,
              background: `transparent`,
              fontFamily: `var(--font-body)`,
              letterSpacing: `0.04em`
            },
            children: `Découvrir les talents`
          })]
        }), (0, x.jsx)(`div`, {
          className: `flex items-center gap-2 flex-wrap`,
          children: t.map((e, t) => (0, x.jsxs)(`button`, {
            onClick: () => r(t),
            className: `relative flex items-center gap-2 px-3 py-1.5 cursor-pointer transition-all`,
            style: {
              fontFamily: `var(--font-body)`,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: `0.08em`,
              color: n === t ? `#001510` : `rgba(0,45,27,0.45)`,
              borderBottom: n === t ? `1.5px solid ${E}` : `1.5px solid transparent`
            },
            children: [(0, x.jsx)(`span`, {
              className: `uppercase`,
              children: e.label
            }), !e.active && (0, x.jsx)(`span`, {
              className: `text-[8px] px-1.5 py-0.5 rounded-sm uppercase font-bold`,
              style: {
                background: `rgba(0,45,27,0.08)`,
                color: `#004020`,
                letterSpacing: `0.06em`
              },
              children: `Bientôt`
            })]
          }, e.label))
        })]
      }), (0, x.jsxs)(`div`, {
        className: `absolute right-8 bottom-10 flex flex-col items-center gap-2 hidden lg:flex`,
        children: [(0, x.jsx)(`div`, {
          className: `w-px h-16`,
          style: {
            background: `linear-gradient(to bottom, transparent, rgba(0,45,27,0.25))`
          }
        }), (0, x.jsx)(`span`, {
          className: `text-[#002D1B]/35 text-[9px] uppercase tracking-widest rotate-90 origin-center mt-6 font-semibold`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Scroll`
        })]
      })]
    })]
  });
}
function ve({
  j: e,
  setView: t,
  setSelectedPlayer: n
}) {
  let [r, i] = (0, b.useState)(!1);
  return (0, x.jsxs)(`div`, {
    className: `cursor-pointer flex-shrink-0 w-72 group`,
    onMouseEnter: () => i(!0),
    onMouseLeave: () => i(!1),
    onClick: () => {
      n(e), t(`player`);
    },
    children: [(0, x.jsxs)(`div`, {
      className: `relative rounded-sm overflow-hidden mb-3`,
      style: {
        height: 200,
        background: A
      },
      children: [(0, x.jsx)(`img`, {
        src: e.videos[0].thumb,
        alt: e.prenom,
        className: `w-full h-full object-cover transition-transform duration-500 group-hover:scale-105`
      }), (0, x.jsx)(`div`, {
        className: `absolute inset-0 flex items-center justify-center transition-opacity duration-300`,
        style: {
          background: `rgba(0,0,0,0.5)`,
          opacity: r ? 1 : 0
        },
        children: (0, x.jsx)(`div`, {
          className: `px-4 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer`,
          style: {
            background: E,
            color: `white`,
            fontFamily: `var(--font-body)`
          },
          children: `Voir le profil`
        })
      }), (0, x.jsx)(`div`, {
        className: `absolute bottom-2 right-2 text-[10px] px-1.5 py-0.5 font-semibold`,
        style: {
          background: `rgba(0,0,0,0.8)`,
          color: `white`,
          fontFamily: `var(--font-body)`
        },
        children: e.duree_video
      }), (0, x.jsx)(`div`, {
        className: `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300`,
        style: {
          opacity: r ? 0 : .8
        },
        children: (0, x.jsx)(`div`, {
          className: `w-10 h-10 rounded-full flex items-center justify-center`,
          style: {
            background: `rgba(255,255,255,0.18)`,
            backdropFilter: `blur(4px)`
          },
          children: (0, x.jsx)(`svg`, {
            width: `14`,
            height: `14`,
            viewBox: `0 0 24 24`,
            fill: `white`,
            children: (0, x.jsx)(`path`, {
              d: `M8 5v14l11-7z`
            })
          })
        })
      }), (0, x.jsx)(`div`, {
        className: `absolute top-2 left-2 flex gap-1`,
        children: e.mineur && (0, x.jsx)(`span`, {
          className: `text-[9px] px-1.5 py-0.5 font-bold uppercase`,
          style: {
            background: k,
            color: `white`
          },
          children: `-18`
        })
      }), (0, x.jsx)(`div`, {
        className: `absolute top-2 right-2`,
        children: e.verified && (0, x.jsx)(ue, {})
      })]
    }), (0, x.jsxs)(`div`, {
      className: `flex items-center gap-3`,
      children: [(0, x.jsx)(`div`, {
        className: `w-9 h-9 rounded-full overflow-hidden flex-shrink-0`,
        children: (0, x.jsx)(`img`, {
          src: e.photo,
          alt: e.prenom,
          className: `w-full h-full object-cover object-top`
        })
      }), (0, x.jsxs)(`div`, {
        className: `flex-1 min-w-0`,
        children: [(0, x.jsxs)(`div`, {
          className: `text-white font-semibold text-sm truncate`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 13
          },
          children: [e.prenom, ` `, e.nom]
        }), (0, x.jsxs)(`div`, {
          className: `text-white/35 text-xs flex items-center gap-1.5`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [(0, x.jsxs)(`span`, {
            children: [e.age, ` ans`]
          }), (0, x.jsx)(`span`, {
            style: {
              color: `rgba(255,255,255,0.15)`
            },
            children: `·`
          }), (0, x.jsx)(`span`, {
            children: e.poste
          }), (0, x.jsx)(`span`, {
            style: {
              color: `rgba(255,255,255,0.15)`
            },
            children: `·`
          }), (0, x.jsx)(`span`, {
            children: e.ville
          })]
        })]
      })]
    }), (0, x.jsxs)(`div`, {
      className: `mt-2 flex items-center gap-2`,
      children: [(0, x.jsx)(`span`, {
        className: `text-[10px] px-2 py-0.5`,
        style: {
          background: `rgba(89,199,73,0.12)`,
          color: E,
          fontFamily: `var(--font-body)`
        },
        children: e.discipline
      }), (0, x.jsxs)(`span`, {
        className: `text-[10px] text-white/25`,
        style: {
          fontFamily: `var(--font-body)`
        },
        children: [e.videos[0].vues.toLocaleString(`fr-FR`), ` vues`]
      })]
    })]
  });
}
function ye({
  setView: e,
  setSelectedPlayer: t
}) {
  return S(), (0, x.jsx)(`section`, {
    className: `py-24 overflow-hidden`,
    style: {
      background: C
    },
    children: (0, x.jsxs)(`div`, {
      className: `max-w-7xl mx-auto px-6`,
      children: [(0, x.jsxs)(`div`, {
        className: `flex items-end justify-between mb-12`,
        children: [(0, x.jsx)(fe, {
          label: `Sélection`,
          title: `TALENTS`,
          titleAccent: `DU MOMENT`,
          subtitle: `Ils montrent ce qu'ils savent faire. À vous de les découvrir.`
        }), (0, x.jsxs)(`button`, {
          onClick: () => e(`search`),
          className: `hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [`Voir tous les talents `, (0, x.jsx)(`span`, {
            className: `text-base`,
            children: `→`
          })]
        })]
      }), (0, x.jsx)(`div`, {
        className: `flex gap-6 overflow-x-auto pb-4`,
        style: {
          scrollbarWidth: `none`
        },
        children: ce.map(n => (0, x.jsx)(ve, {
          j: n,
          setView: e,
          setSelectedPlayer: t
        }, n.id))
      }), (0, x.jsx)(`div`, {
        className: `flex md:hidden justify-center mt-8`,
        children: (0, x.jsxs)(`button`, {
          onClick: () => e(`search`),
          className: `text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer flex items-center gap-2`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [`Voir tous les talents `, (0, x.jsx)(`span`, {
            children: `→`
          })]
        })
      })]
    })
  });
}
function be({
  setView: e
}) {
  return S(), (0, x.jsx)(`section`, {
    className: `py-24`,
    style: {
      background: T
    },
    children: (0, x.jsxs)(`div`, {
      className: `max-w-7xl mx-auto px-6`,
      children: [(0, x.jsx)(fe, {
        label: `Comment ça marche`,
        title: `UNE CHANCE PEUT COMMENCER`,
        titleAccent: `PAR UNE VIDÉO.`
      }), (0, x.jsx)(`div`, {
        className: `grid md:grid-cols-3 gap-8`,
        children: [{
          n: `01`,
          title: `CRÉE TON PROFIL`,
          desc: `Présente ton parcours, ton sport, ton poste et tes ambitions en quelques minutes.`
        }, {
          n: `02`,
          title: `MONTRE TES PERFORMANCES`,
          desc: `Publie tes meilleures vidéos de matchs, entraînements ou compétitions.`
        }, {
          n: `03`,
          title: `FAIS-TOI DÉCOUVRIR`,
          desc: `Ton profil devient accessible aux clubs, académies et professionnels du sport.`
        }].map((e, t) => (0, x.jsx)(`div`, {
          className: `reveal reveal-delay-${t + 1} group`,
          children: (0, x.jsxs)(`div`, {
            className: `relative p-8 h-full`,
            style: {
              border: `1px solid ${j}`,
              background: `rgba(0,0,0,0.12)`
            },
            onMouseEnter: e => {
              e.currentTarget.style.borderColor = re, e.currentTarget.style.background = `rgba(0,0,0,0.15)`;
            },
            onMouseLeave: e => {
              e.currentTarget.style.borderColor = j, e.currentTarget.style.background = `rgba(0,0,0,0.12)`;
            },
            children: [(0, x.jsx)(`div`, {
              className: `mb-8 leading-none font-black select-none`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 80,
                color: `rgba(255,255,255,0.04)`,
                letterSpacing: `-0.04em`
              },
              children: e.n
            }), (0, x.jsx)(`div`, {
              className: `mb-4 text-xs font-bold uppercase tracking-widest`,
              style: {
                color: E,
                fontFamily: `var(--font-body)`
              },
              children: e.n
            }), (0, x.jsx)(`h3`, {
              className: `text-white uppercase mb-4`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 20,
                fontWeight: 700
              },
              children: e.title
            }), (0, x.jsx)(`p`, {
              className: `text-white/40 text-sm leading-relaxed`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: e.desc
            }), (0, x.jsx)(`div`, {
              className: `absolute left-0 top-0 bottom-0 w-0.5 transition-all group-hover:opacity-100 opacity-0`,
              style: {
                background: E
              }
            })]
          })
        }, e.n))
      }), (0, x.jsx)(`div`, {
        className: `mt-12 text-center`,
        children: (0, x.jsx)(pe, {
          onClick: () => e(`register`),
          children: `Créer mon profil sportif`
        })
      })]
    })
  });
}
function xe() {
  return S(), (0, x.jsx)(`section`, {
    className: `py-24`,
    style: {
      background: w
    },
    children: (0, x.jsxs)(`div`, {
      className: `max-w-7xl mx-auto px-6`,
      children: [(0, x.jsxs)(`div`, {
        className: `flex items-end justify-between mb-12`,
        children: [(0, x.jsx)(fe, {
          label: `Agenda`,
          title: `OPPORTUNITÉS`,
          titleAccent: `À SAISIR`,
          subtitle: `Détections, tournois, stages et programmes sportifs.`
        }), (0, x.jsxs)(`button`, {
          className: `hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [`Voir toutes les opportunités `, (0, x.jsx)(`span`, {
            className: `text-base`,
            children: `→`
          })]
        })]
      }), (0, x.jsx)(`div`, {
        className: `grid sm:grid-cols-2 lg:grid-cols-4 gap-4`,
        children: [{
          type: `DÉTECTION`,
          sport: `Football`,
          titre: `Détection U17`,
          org: `Académie Dakar Performance`,
          lieu: `Dakar`,
          date: `12 oct. 2026`,
          age: `15–17 ans`,
          couleur: E
        }, {
          type: `TOURNOI`,
          sport: `Basketball`,
          titre: `Tournoi Espoirs U18`,
          org: `Fédération Basketball SN`,
          lieu: `Thiès`,
          date: `20 nov. 2026`,
          age: `16–18 ans`,
          couleur: `#1a4fa8`
        }, {
          type: `STAGE`,
          sport: `Football`,
          titre: `Stage intensif gardiens`,
          org: `Institut Sportif de Dakar`,
          lieu: `Dakar`,
          date: `5 déc. 2026`,
          age: `15–22 ans`,
          couleur: `#7c1a1a`
        }, {
          type: `PROGRAMME`,
          sport: `Athlétisme`,
          titre: `Sélection jeunes espoirs`,
          org: `ANAMO Sénégal`,
          lieu: `Saint-Louis`,
          date: `Inscriptions ouvertes`,
          age: `14–19 ans`,
          couleur: `#b8900a`
        }].map((e, t) => (0, x.jsx)(`div`, {
          className: `reveal reveal-delay-${t + 1} group cursor-pointer`,
          children: (0, x.jsxs)(`div`, {
            className: `p-6 h-full flex flex-col transition-all duration-300`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            onMouseEnter: t => {
              t.currentTarget.style.borderColor = e.couleur + `60`;
            },
            onMouseLeave: e => {
              e.currentTarget.style.borderColor = j;
            },
            children: [(0, x.jsxs)(`div`, {
              className: `flex items-center justify-between mb-5`,
              children: [(0, x.jsx)(`span`, {
                className: `text-[9px] font-bold uppercase tracking-widest px-2 py-1`,
                style: {
                  background: e.couleur + `22`,
                  color: e.couleur,
                  fontFamily: `var(--font-body)`
                },
                children: e.type
              }), (0, x.jsx)(`span`, {
                className: `text-[10px] text-white/30 font-medium`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: e.sport
              })]
            }), (0, x.jsx)(`h3`, {
              className: `text-white uppercase mb-1`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 16,
                fontWeight: 700
              },
              children: e.titre
            }), (0, x.jsx)(`div`, {
              className: `text-white/35 text-xs mb-4`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: e.org
            }), (0, x.jsxs)(`div`, {
              className: `mt-auto space-y-1.5`,
              children: [(0, x.jsxs)(`div`, {
                className: `flex items-center gap-2 text-[11px] text-white/40`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsxs)(`svg`, {
                  width: `10`,
                  height: `10`,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  children: [(0, x.jsx)(`path`, {
                    d: `M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z`
                  }), (0, x.jsx)(`circle`, {
                    cx: `12`,
                    cy: `10`,
                    r: `3`
                  })]
                }), e.lieu]
              }), (0, x.jsxs)(`div`, {
                className: `flex items-center gap-2 text-[11px] text-white/40`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsxs)(`svg`, {
                  width: `10`,
                  height: `10`,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  children: [(0, x.jsx)(`rect`, {
                    x: `3`,
                    y: `4`,
                    width: `18`,
                    height: `18`,
                    rx: `2`,
                    ry: `2`
                  }), (0, x.jsx)(`line`, {
                    x1: `16`,
                    y1: `2`,
                    x2: `16`,
                    y2: `6`
                  }), (0, x.jsx)(`line`, {
                    x1: `8`,
                    y1: `2`,
                    x2: `8`,
                    y2: `6`
                  }), (0, x.jsx)(`line`, {
                    x1: `3`,
                    y1: `10`,
                    x2: `21`,
                    y2: `10`
                  })]
                }), e.date]
              }), (0, x.jsx)(`div`, {
                className: `text-[11px] text-white/40`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: e.age
              })]
            }), (0, x.jsxs)(`div`, {
              className: `mt-5 pt-4 flex items-center justify-between`,
              style: {
                borderTop: `1px solid ${j}`
              },
              children: [(0, x.jsx)(`div`, {
                className: `text-[9px] text-white/20 uppercase tracking-wide`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: `Données de démonstration`
              }), (0, x.jsx)(`svg`, {
                width: `12`,
                height: `12`,
                viewBox: `0 0 24 24`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                className: `text-white/30`,
                children: (0, x.jsx)(`path`, {
                  d: `m9 18 6-6-6-6`
                })
              })]
            })]
          })
        }, e.titre))
      })]
    })
  });
}
function Se() {
  S();
  let e = [{
    titre: `Académies & Centres`,
    desc: `Centres de formation et académies de haut niveau au Sénégal.`,
    thumb: ae(E, `ACADÉMIES`)
  }, {
    titre: `Clubs`,
    desc: `Clubs professionnels, semi-pros et associatifs en recherche de talents.`,
    thumb: ae(`#1a4fa8`, `CLUBS`)
  }, {
    titre: `Coachs & Préparateurs`,
    desc: `Techniciens et préparateurs physiques certifiés.`,
    thumb: ae(`#7c1a1a`, `COACHS`)
  }, {
    titre: `Agents & Recruteurs`,
    desc: `Agents licenciés et scouts à la recherche de la prochaine étoile.`,
    thumb: ae(`#6a3a00`, `AGENTS`)
  }, {
    titre: `Complexes Sportifs`,
    desc: `Infrastructures sportives et terrains disponibles partout au pays.`,
    thumb: ae(`#1a5c5c`, `COMPLEXES`)
  }, {
    titre: `Tournois & Événements`,
    desc: `Navétanes, compétitions régionales et événements sportifs.`,
    thumb: ae(`#5c1a5c`, `TOURNOIS`)
  }];
  return (0, x.jsx)(`section`, {
    className: `py-24`,
    style: {
      background: w
    },
    children: (0, x.jsxs)(`div`, {
      className: `max-w-7xl mx-auto px-6`,
      children: [(0, x.jsx)(fe, {
        label: `L'écosystème`,
        title: `TOUT L'ÉCOSYSTÈME SPORTIF`,
        titleAccent: `AU MÊME ENDROIT.`
      }), (0, x.jsx)(`div`, {
        className: `grid sm:grid-cols-2 lg:grid-cols-3 gap-4`,
        children: e.map((e, t) => (0, x.jsxs)(`div`, {
          className: `reveal reveal-delay-${Math.min(t + 1, 5)} group cursor-pointer relative overflow-hidden`,
          style: {
            height: 200,
            background: A
          },
          children: [(0, x.jsx)(`img`, {
            src: e.thumb,
            alt: e.titre,
            className: `absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105`
          }), (0, x.jsx)(`div`, {
            className: `absolute inset-0 transition-all duration-300`,
            style: {
              background: `rgba(0,0,0,0.55)`
            },
            onMouseEnter: e => {
              e.currentTarget.style.background = `rgba(89,199,73,0.35)`;
            },
            onMouseLeave: e => {
              e.currentTarget.style.background = `rgba(0,0,0,0.55)`;
            }
          }), (0, x.jsxs)(`div`, {
            className: `absolute inset-0 p-6 flex flex-col justify-end`,
            children: [(0, x.jsx)(`h3`, {
              className: `text-white uppercase mb-1`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 15,
                fontWeight: 700
              },
              children: e.titre
            }), (0, x.jsx)(`p`, {
              className: `text-white/45 text-xs leading-relaxed mb-3`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: e.desc
            }), (0, x.jsxs)(`div`, {
              className: `flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest`,
              style: {
                color: E,
                fontFamily: `var(--font-body)`
              },
              children: [`Explorer `, (0, x.jsx)(`svg`, {
                width: `10`,
                height: `10`,
                viewBox: `0 0 24 24`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2.5`,
                children: (0, x.jsx)(`path`, {
                  d: `m9 18 6-6-6-6`
                })
              })]
            })]
          })]
        }, e.titre))
      })]
    })
  });
}
var Ce = [{
  name: `Dakar`,
  x: 58,
  y: 138,
  talents: 312
}, {
  name: `Thiès`,
  x: 95,
  y: 128,
  talents: 98
}, {
  name: `Diourbel`,
  x: 130,
  y: 118,
  talents: 54
}, {
  name: `Louga`,
  x: 135,
  y: 75,
  talents: 37
}, {
  name: `Saint-Louis`,
  x: 118,
  y: 28,
  talents: 61
}, {
  name: `Matam`,
  x: 240,
  y: 48,
  talents: 22
}, {
  name: `Tambacounda`,
  x: 278,
  y: 152,
  talents: 44
}, {
  name: `Kédougou`,
  x: 298,
  y: 210,
  talents: 18
}, {
  name: `Kaolack`,
  x: 160,
  y: 155,
  talents: 71
}, {
  name: `Fatick`,
  x: 138,
  y: 160,
  talents: 39
}, {
  name: `Kaffrine`,
  x: 190,
  y: 148,
  talents: 28
}, {
  name: `Kolda`,
  x: 200,
  y: 208,
  talents: 33
}, {
  name: `Sédhiou`,
  x: 152,
  y: 212,
  talents: 19
}, {
  name: `Ziguinchor`,
  x: 95,
  y: 228,
  talents: 47
}];
function we() {
  S();
  let [e, t] = (0, b.useState)(null),
    [n, r] = (0, b.useState)({
      x: 0,
      y: 0
    });
  return (0, x.jsx)(`section`, {
    className: `py-24`,
    style: {
      background: C
    },
    children: (0, x.jsx)(`div`, {
      className: `max-w-7xl mx-auto px-6`,
      children: (0, x.jsxs)(`div`, {
        className: `grid lg:grid-cols-2 gap-16 items-center`,
        children: [(0, x.jsxs)(`div`, {
          children: [(0, x.jsx)(fe, {
            label: `Géographie`,
            title: `DES TALENTS PARTOUT`,
            titleAccent: `AU SÉNÉGAL.`,
            subtitle: `Le talent ne vient pas d'une seule ville. Donnons de la visibilité à toutes les régions.`
          }), (0, x.jsx)(`p`, {
            className: `text-white/25 text-xs mt-4`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `* Données de démonstration — les chiffres seront mis à jour avec les vraies inscriptions.`
          })]
        }), (0, x.jsx)(`div`, {
          className: `relative reveal reveal-delay-2`,
          children: (0, x.jsx)(`div`, {
            className: `relative mx-auto`,
            style: {
              maxWidth: 380,
              height: 280
            },
            children: (0, x.jsxs)(`svg`, {
              viewBox: `0 0 370 268`,
              className: `w-full h-full`,
              style: {
                filter: `drop-shadow(0 0 40px rgba(89,199,73,0.08))`
              },
              children: [(0, x.jsx)(`path`, {
                d: `M 115,10 L 140,8 L 190,12 L 250,22 L 290,40 L 320,70 L 335,110 L 330,150 L 315,185 L 295,220 L 270,245 L 230,255 L 190,252 L 160,248 L 130,242 L 98,235 L 72,225 L 60,205 L 55,185 L 70,175 L 90,178 L 112,182 L 128,178 L 135,170 L 128,162 L 108,158 L 88,160 L 72,162 L 58,155 L 48,140 L 50,120 L 58,105 L 55,85 L 65,65 L 80,45 L 98,25 Z`,
                fill: `rgba(89,199,73,0.07)`,
                stroke: `rgba(89,199,73,0.25)`,
                strokeWidth: `1`
              }), (0, x.jsx)(`path`, {
                d: `M 88,178 L 88,185 L 100,190 L 120,192 L 145,190 L 165,192 L 185,190 L 200,185 L 200,178 L 185,180 L 165,182 L 145,182 L 120,182 L 100,180 Z`,
                fill: `#004d25`,
                stroke: `rgba(89,199,73,0.15)`,
                strokeWidth: `0.5`
              }), Ce.map(n => (0, x.jsxs)(`g`, {
                children: [(0, x.jsx)(`circle`, {
                  cx: n.x,
                  cy: n.y,
                  r: e?.name === n.name ? 7 : 5,
                  fill: e?.name === n.name ? O : E,
                  opacity: e?.name === n.name ? 1 : .7,
                  className: `cursor-pointer transition-all duration-200`,
                  onMouseEnter: e => {
                    e.currentTarget.closest(`svg`).getBoundingClientRect();
                    let i = e.currentTarget;
                    t(n), r({
                      x: parseFloat(i.getAttribute(`cx`)),
                      y: parseFloat(i.getAttribute(`cy`))
                    });
                  },
                  onMouseLeave: () => t(null)
                }), (0, x.jsx)(`circle`, {
                  cx: n.x,
                  cy: n.y,
                  r: e?.name === n.name ? 14 : 10,
                  fill: `none`,
                  stroke: e?.name === n.name ? O : E,
                  strokeWidth: `0.5`,
                  opacity: e?.name === n.name ? .4 : .15,
                  className: `pointer-events-none`
                })]
              }, n.name)), e && (0, x.jsxs)(`g`, {
                transform: `translate(${Math.min(n.x - 50, 260)},${n.y - 60})`,
                className: `pointer-events-none`,
                children: [(0, x.jsx)(`rect`, {
                  x: 0,
                  y: 0,
                  width: 120,
                  height: 50,
                  rx: 3,
                  fill: `#071A11`,
                  stroke: te,
                  strokeWidth: `0.5`,
                  opacity: `0.95`
                }), (0, x.jsx)(`text`, {
                  x: 10,
                  y: 18,
                  fontFamily: `Arial`,
                  fontSize: `9`,
                  fontWeight: `bold`,
                  fill: `white`,
                  children: e.name
                }), (0, x.jsxs)(`text`, {
                  x: 10,
                  y: 32,
                  fontFamily: `Arial`,
                  fontSize: `8`,
                  fill: `rgba(255,255,255,0.45)`,
                  children: [e.talents, ` talents inscrits*`]
                }), (0, x.jsx)(`text`, {
                  x: 10,
                  y: 44,
                  fontFamily: `Arial`,
                  fontSize: `7`,
                  fill: te,
                  children: `Découvrir →`
                })]
              })]
            })
          })
        })]
      })
    })
  });
}
function Te({
  setView: e
}) {
  return S(), (0, x.jsxs)(`section`, {
    className: `py-32 relative overflow-hidden`,
    style: {
      background: T
    },
    children: [(0, x.jsx)(`div`, {
      className: `absolute inset-0`,
      style: {
        background: `radial-gradient(ellipse 70% 60% at 80% 50%, rgba(89,199,73,0.08) 0%, transparent 70%)`
      }
    }), (0, x.jsx)(`div`, {
      className: `absolute top-0 right-0 bottom-0 w-px`,
      style: {
        background: `linear-gradient(to bottom, transparent, rgba(89,199,73,0.3), transparent)`
      }
    }), (0, x.jsx)(`div`, {
      className: `relative max-w-7xl mx-auto px-6`,
      children: (0, x.jsxs)(`div`, {
        className: `max-w-xl`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-8`,
          children: [(0, x.jsx)(`div`, {
            className: `w-8 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold tracking-widest uppercase text-white/40`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Professionnels`
          })]
        }), (0, x.jsxs)(`h2`, {
          className: `text-white uppercase mb-8`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `clamp(36px,5vw,68px)`,
            fontWeight: 800,
            lineHeight: .95
          },
          children: [`VOUS CHERCHEZ`, (0, x.jsx)(`br`, {}), (0, x.jsx)(`span`, {
            style: {
              color: O
            },
            children: `LE PROCHAIN`
          }), (0, x.jsx)(`br`, {}), `TALENT ?`]
        }), (0, x.jsx)(`p`, {
          className: `text-white/40 text-base leading-relaxed mb-10`,
          style: {
            fontFamily: `var(--font-body)`,
            fontWeight: 300,
            maxWidth: 440
          },
          children: `Clubs, académies, recruteurs et professionnels du sport : découvrez des profils, analysez leurs performances et identifiez les talents correspondant à vos besoins.`
        }), (0, x.jsxs)(`div`, {
          className: `flex flex-wrap gap-3 mb-12`,
          children: [(0, x.jsx)(pe, {
            onClick: () => e(`register`),
            children: `Créer un compte professionnel`
          }), (0, x.jsx)(me, {
            onClick: () => e(`search`),
            children: `Découvrir les talents`
          })]
        }), (0, x.jsx)(`div`, {
          className: `flex flex-wrap gap-3`,
          children: [`Clubs`, `Académies`, `Scouts`, `Coachs`, `Agents`].map(e => (0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5`,
            style: {
              border: `1px solid ${j}`,
              color: `rgba(255,255,255,0.3)`,
              fontFamily: `var(--font-body)`
            },
            children: e
          }, e))
        })]
      })
    })]
  });
}
function Ee({
  setView: e
}) {
  return S(), (0, x.jsxs)(`section`, {
    className: `relative py-40 overflow-hidden`,
    style: {
      background: ee
    },
    children: [(0, x.jsx)(`div`, {
      className: `absolute inset-0`,
      style: {
        background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(89,199,73,0.1) 0%, transparent 70%)`
      }
    }), (0, x.jsx)(`div`, {
      className: `absolute top-0 left-0 right-0 h-px`,
      style: {
        background: `linear-gradient(to right, transparent, rgba(89,199,73,0.3), transparent)`
      }
    }), (0, x.jsx)(`div`, {
      className: `absolute bottom-0 left-0 right-0 h-px`,
      style: {
        background: `linear-gradient(to right, transparent, rgba(89,199,73,0.2), transparent)`
      }
    }), (0, x.jsxs)(`div`, {
      className: `relative max-w-5xl mx-auto px-6 text-center`,
      children: [(0, x.jsxs)(`div`, {
        className: `reveal`,
        children: [(0, x.jsx)(`p`, {
          className: `text-white/30 text-sm uppercase tracking-widest mb-10`,
          style: {
            fontFamily: `var(--font-body)`,
            letterSpacing: `0.2em`
          },
          children: `Manifeste`
        }), (0, x.jsxs)(`h2`, {
          className: `text-white uppercase mb-8`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `clamp(28px,5.5vw,72px)`,
            fontWeight: 800,
            lineHeight: 1.05
          },
          children: [`QUELQUE PART AU SÉNÉGAL,`, (0, x.jsx)(`br`, {}), `UN TALENT ATTEND PEUT-ÊTRE`, (0, x.jsx)(`br`, {}), (0, x.jsx)(`span`, {
            style: {
              color: O
            },
            children: `SIMPLEMENT D'ÊTRE VU.`
          })]
        })]
      }), (0, x.jsxs)(`div`, {
        className: `reveal reveal-delay-2 mt-12 mb-4`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center justify-center gap-3 mb-2`,
          children: [(0, x.jsx)(`div`, {
            className: `w-px h-6`,
            style: {
              background: `rgba(255,255,255,0.2)`
            }
          }), (0, x.jsx)(`span`, {
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: `0.2em`
            },
            className: `text-white/60 uppercase`,
            children: `TERANGA TALENTS`
          }), (0, x.jsx)(`div`, {
            className: `w-px h-6`,
            style: {
              background: `rgba(255,255,255,0.2)`
            }
          })]
        }), (0, x.jsx)(`p`, {
          className: `text-white/30 text-sm italic`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `« Ton talent mérite d'être vu. »`
        })]
      }), (0, x.jsx)(`div`, {
        className: `reveal reveal-delay-3 mt-10`,
        children: (0, x.jsx)(pe, {
          onClick: () => e(`register`),
          children: `Créer mon profil`
        })
      })]
    })]
  });
}
function De({
  setView: e
}) {
  return (0, x.jsx)(`footer`, {
    style: {
      background: `#003318`,
      borderTop: `1px solid ${j}`
    },
    children: (0, x.jsxs)(`div`, {
      className: `max-w-7xl mx-auto px-6 py-16`,
      children: [(0, x.jsxs)(`div`, {
        className: `grid md:grid-cols-6 gap-10 mb-14`,
        children: [(0, x.jsxs)(`div`, {
          className: `md:col-span-1`,
          children: [(0, x.jsx)(he, {
            onClick: () => e(`home`)
          }), (0, x.jsx)(`p`, {
            className: `text-white/25 text-xs leading-relaxed mt-4 max-w-xs`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `La vitrine numérique des jeunes sportifs sénégalais.`
          }), (0, x.jsx)(`div`, {
            className: `flex gap-3 mt-6`,
            children: [`ig`, `tw`, `yt`, `tk`].map(e => (0, x.jsx)(`div`, {
              className: `w-8 h-8 flex items-center justify-center`,
              style: {
                border: `1px solid ${j}`
              },
              children: (0, x.jsx)(`span`, {
                className: `text-white/20 text-[9px] font-bold uppercase`,
                children: e
              })
            }, e))
          })]
        }), [{
          title: `Plateforme`,
          links: [[`search`, `Talents`], [`opportunities`, `Opportunités`], [null, `Académies & Clubs`], [null, `Écosystème`]]
        }, {
          title: `Pour les sportifs`,
          links: [[`register`, `Créer mon profil`], [null, `Publier une vidéo`], [`dashboard`, `Mon espace`]]
        }, {
          title: `Professionnels`,
          links: [[`register`, `Compte professionnel`], [null, `Publier une opportunité`], [`search`, `Rechercher un talent`]]
        }, {
          title: `Informations`,
          links: [[null, `À propos`], [null, `Comment ça marche`], [null, `Sécurité`], [null, `Contact`]]
        }, {
          title: `Légal`,
          links: [[null, `Conditions d'utilisation`], [null, `Confidentialité`], [null, `Protection des mineurs`], [null, `Signalement`]]
        }].map(t => (0, x.jsxs)(`div`, {
          children: [(0, x.jsx)(`div`, {
            className: `text-[10px] font-bold uppercase tracking-widest mb-5 text-white/50`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: t.title
          }), (0, x.jsx)(`div`, {
            className: `space-y-3`,
            children: t.links.map(([t, n]) => (0, x.jsx)(`button`, {
              onClick: () => {
                t && e(t);
              },
              className: `block text-xs text-white/30 hover:text-white/60 transition-colors text-left ${t ? `cursor-pointer` : `cursor-default`}`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: n
            }, n))
          })]
        }, t.title))]
      }), (0, x.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-4 pt-8`,
        style: {
          borderTop: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`span`, {
          className: `text-white/15 text-xs`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `© 2026 TERANGA TALENTS. Tous droits réservés.`
        }), (0, x.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [(0, x.jsx)(`div`, {
            className: `w-1.5 h-1.5 rounded-full`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`div`, {
            className: `w-1.5 h-1.5 rounded-full`,
            style: {
              background: O
            }
          }), (0, x.jsx)(`div`, {
            className: `w-1.5 h-1.5 rounded-full`,
            style: {
              background: k
            }
          })]
        })]
      })]
    })
  });
}
function Oe({
  view: e,
  setView: t,
  loggedIn: n
}) {
  if (!n) return null;
  let r = [[`home`, `Accueil`, (0, x.jsxs)(`svg`, {
    width: `18`,
    height: `18`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `2`,
    children: [(0, x.jsx)(`path`, {
      d: `m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`
    }), (0, x.jsx)(`polyline`, {
      points: `9 22 9 12 15 12 15 22`
    })]
  })], [`search`, `Découvrir`, (0, x.jsxs)(`svg`, {
    width: `18`,
    height: `18`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `2`,
    children: [(0, x.jsx)(`circle`, {
      cx: `11`,
      cy: `11`,
      r: `8`
    }), (0, x.jsx)(`path`, {
      d: `m21 21-4.35-4.35`
    })]
  })], [`feed`, `Feed`, (0, x.jsxs)(`svg`, {
    width: `18`,
    height: `18`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `2`,
    children: [(0, x.jsx)(`polygon`, {
      points: `23 7 16 12 23 17 23 7`
    }), (0, x.jsx)(`rect`, {
      x: `1`,
      y: `5`,
      width: `15`,
      height: `14`,
      rx: `2`,
      ry: `2`
    })]
  })], [`dashboard`, `Profil`, (0, x.jsxs)(`svg`, {
    width: `18`,
    height: `18`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `2`,
    children: [(0, x.jsx)(`path`, {
      d: `M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2`
    }), (0, x.jsx)(`circle`, {
      cx: `12`,
      cy: `7`,
      r: `4`
    })]
  })]];
  return (0, x.jsx)(`nav`, {
    className: `fixed bottom-0 left-0 right-0 z-50 lg:hidden flex items-center`,
    style: {
      background: `rgba(20,20,20,0.98)`,
      backdropFilter: `blur(12px)`,
      borderTop: `1px solid ${j}`,
      height: 60
    },
    children: r.map(([n, r, i]) => (0, x.jsxs)(`button`, {
      onClick: () => t(n),
      className: `flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors`,
      style: {
        color: e === n ? E : `rgba(255,255,255,0.3)`
      },
      children: [i, (0, x.jsx)(`span`, {
        className: `text-[9px] uppercase tracking-widest font-semibold`,
        style: {
          fontFamily: `var(--font-body)`
        },
        children: r
      })]
    }, n))
  });
}
var ke = {
    search: ``,
    ageGroup: ``,
    region: ``,
    poste: ``,
    pied: ``,
    niveau: ``,
    statut: ``,
    verified: !1,
    withVideo: !1
  },
  Ae = [{
    label: `13–15 ans`,
    min: 13,
    max: 15
  }, {
    label: `16–17 ans`,
    min: 16,
    max: 17
  }, {
    label: `18–20 ans`,
    min: 18,
    max: 20
  }, {
    label: `21+`,
    min: 21,
    max: 99
  }],
  je = [`Académie / Formation`, `Amateur`, `Navétanes`, `Division régionale`, `Ligue 2 Sénégal`, `Ligue 1 Sénégal`, `Semi-pro`, `Pro étranger`],
  Me = [`Sous contrat`, `Agent libre`, `Recherche un agent`],
  Ne = [`Football`, `Dakar`, `U17`, `Attaquants`, `Profils vérifiés`, `Avec vidéos`];
function Pe(e) {
  return [e.ageGroup, e.region, e.poste, e.pied, e.niveau, e.statut].filter(Boolean).length + (e.verified ? 1 : 0) + (e.withVideo ? 1 : 0);
}
function Fe(e, t, n) {
  let r = e.filter(e => {
    if (t.search) {
      let n = t.search.toLowerCase();
      if (!`${e.prenom} ${e.nom} ${e.club} ${e.ville} ${e.poste}`.toLowerCase().includes(n)) return !1;
    }
    if (t.ageGroup) {
      let n = Ae.find(e => e.label === t.ageGroup);
      if (n && (e.age < n.min || e.age > n.max)) return !1;
    }
    return !(t.region && e.ville !== t.region || t.poste && e.poste !== t.poste && !e.postes_secondaires.includes(t.poste) || t.pied && e.pied !== t.pied || t.niveau && e.division !== t.niveau || t.statut && e.statut !== t.statut || t.verified && !e.verified || t.withVideo && e.videos.length === 0);
  });
  return n === `verifies` && (r = r.filter(e => e.verified)), n === `a-decouvrir` && (r = r.filter(e => e.videos.length > 0)), n === `nouveaux` && (r = [...r].reverse()), n === `tendances` && (r = [...r].sort((e, t) => (t.videos[0]?.vues ?? 0) - (e.videos[0]?.vues ?? 0))), r;
}
function Ie({
  j: e,
  setView: t,
  setSelectedPlayer: n,
  loggedIn: r
}) {
  let [i, a] = (0, b.useState)(!1),
    [o, s] = (0, b.useState)(!1);
  return (0, x.jsxs)(`article`, {
    className: `group cursor-pointer flex flex-col overflow-hidden`,
    onMouseEnter: () => s(!0),
    onMouseLeave: () => s(!1),
    onClick: () => {
      n(e), t(`player`);
    },
    style: {
      background: A,
      border: o ? `1px solid ${re}` : `1px solid ${j}`,
      borderRadius: 4,
      transform: o ? `translateY(-4px)` : `translateY(0)`,
      transition: `all 0.25s ease`,
      boxShadow: o ? `0 16px 48px rgba(0,0,0,0.4)` : `none`
    },
    children: [(0, x.jsxs)(`div`, {
      className: `relative overflow-hidden`,
      style: {
        height: 220,
        flexShrink: 0
      },
      children: [(0, x.jsx)(`img`, {
        src: e.videos[0]?.thumb ?? e.photo,
        alt: `${e.prenom} ${e.nom}`,
        className: `w-full h-full object-cover transition-transform duration-500`,
        style: {
          transform: o ? `scale(1.05)` : `scale(1)`
        },
        loading: `lazy`
      }), (0, x.jsx)(`div`, {
        className: `absolute inset-0`,
        style: {
          background: `linear-gradient(to top, rgba(7,26,17,0.95) 0%, rgba(7,26,17,0.3) 50%, transparent 100%)`
        }
      }), e.videos.length > 0 && (0, x.jsx)(`div`, {
        className: `absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200`,
        children: (0, x.jsx)(`div`, {
          className: `w-12 h-12 rounded-full flex items-center justify-center`,
          style: {
            background: `rgba(255,255,255,0.2)`,
            backdropFilter: `blur(4px)`
          },
          children: (0, x.jsx)(`svg`, {
            width: `16`,
            height: `16`,
            viewBox: `0 0 24 24`,
            fill: `white`,
            children: (0, x.jsx)(`path`, {
              d: `M8 5v14l11-7z`
            })
          })
        })
      }), (0, x.jsx)(`div`, {
        className: `absolute top-3 left-3 flex flex-col gap-1.5`,
        children: e.mineur && (0, x.jsx)(`span`, {
          title: `Les coordonnées personnelles sont protégées. Tout contact professionnel doit passer par un représentant autorisé.`,
          className: `text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 cursor-help`,
          style: {
            background: `rgba(227,27,35,0.85)`,
            color: `white`,
            fontFamily: `var(--font-body)`
          },
          children: `Mineur protégé`
        })
      }), (0, x.jsxs)(`div`, {
        className: `absolute top-3 right-3 flex items-center gap-2`,
        children: [e.verified && (0, x.jsx)(`span`, {
          title: `Identité et informations principales vérifiées.`,
          className: `text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 cursor-help`,
          style: {
            background: `rgba(89,199,73,0.85)`,
            color: `white`,
            fontFamily: `var(--font-body)`
          },
          children: `✓ Vérifié`
        }), (0, x.jsx)(`button`, {
          onClick: e => {
            e.stopPropagation(), r && a(!i);
          },
          title: r ? i ? `Retirer des favoris` : `Ajouter aux favoris` : `Connectez-vous pour ajouter aux favoris`,
          className: `w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer`,
          style: {
            background: `rgba(0,0,0,0.4)`,
            backdropFilter: `blur(4px)`,
            color: i ? O : `rgba(255,255,255,0.5)`
          },
          children: (0, x.jsx)(`svg`, {
            width: `13`,
            height: `13`,
            viewBox: `0 0 24 24`,
            fill: i ? `currentColor` : `none`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            children: (0, x.jsx)(`path`, {
              d: `M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`
            })
          })
        })]
      }), (0, x.jsx)(`div`, {
        className: `absolute bottom-3 left-4 right-4`,
        children: (0, x.jsxs)(`div`, {
          className: `flex items-center gap-2 mb-1`,
          children: [(0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold px-2 py-0.5 uppercase tracking-wide`,
            style: {
              background: `rgba(89,199,73,0.7)`,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: e.discipline
          }), (0, x.jsx)(`span`, {
            className: `text-white/60 text-[10px]`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: e.poste
          })]
        })
      })]
    }), (0, x.jsxs)(`div`, {
      className: `p-4 flex flex-col gap-3 flex-1`,
      children: [(0, x.jsxs)(`div`, {
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-start justify-between gap-2`,
          children: [(0, x.jsxs)(`h3`, {
            className: `text-white uppercase leading-tight`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 15,
              fontWeight: 700
            },
            children: [e.prenom, ` `, e.nom]
          }), (0, x.jsx)(de, {
            statut: e.statut
          })]
        }), (0, x.jsxs)(`div`, {
          className: `text-white/40 text-xs mt-1`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [e.age, ` ans · `, e.ville, ` · `, e.club]
        })]
      }), e.stats[0] && (0, x.jsx)(`div`, {
        className: `flex gap-0 pt-3`,
        style: {
          borderTop: `1px solid ${j}`
        },
        children: [{
          v: e.stats[0].buts,
          l: `Buts`,
          c: O
        }, {
          v: e.stats[0].passes,
          l: `Passes`,
          c: O
        }, {
          v: e.stats[0].matchs,
          l: `Matchs`,
          c: O
        }].map((e, t) => (0, x.jsxs)(`div`, {
          className: `flex-1 text-center ${t > 0 ? `border-l` : ``}`,
          style: {
            borderColor: j
          },
          children: [(0, x.jsx)(`div`, {
            className: `font-black leading-none`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 20,
              color: e.c
            },
            children: e.v
          }), (0, x.jsx)(`div`, {
            className: `text-[9px] uppercase tracking-widest mt-0.5 text-white/30`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: e.l
          })]
        }, e.l))
      }), (0, x.jsxs)(`div`, {
        className: `flex items-center justify-between mt-auto pt-2`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 text-[10px] text-white/25`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [e.videos.length > 0 && (0, x.jsxs)(`span`, {
            children: [e.videos.length, ` vidéo`, e.videos.length > 1 ? `s` : ``]
          }), e.videos[0] && (0, x.jsxs)(`span`, {
            children: [e.videos[0].vues.toLocaleString(`fr-FR`), ` vues`]
          })]
        }), (0, x.jsx)(`span`, {
          className: `text-[10px] font-semibold uppercase tracking-widest transition-colors`,
          style: {
            color: o ? te : `rgba(255,255,255,0.4)`,
            fontFamily: `var(--font-body)`
          },
          children: `Voir le profil →`
        })]
      })]
    })]
  });
}
function Le({
  title: e,
  children: t
}) {
  return (0, x.jsxs)(`div`, {
    className: `pb-5 mb-5`,
    style: {
      borderBottom: `1px solid ${j}`
    },
    children: [(0, x.jsx)(`div`, {
      className: `text-[9px] font-bold uppercase tracking-widest mb-3 text-white/35`,
      style: {
        fontFamily: `var(--font-body)`
      },
      children: e
    }), t]
  });
}
function Re({
  label: e,
  active: t,
  onClick: n
}) {
  return (0, x.jsx)(`button`, {
    onClick: n,
    className: `text-[11px] px-3 py-1.5 cursor-pointer transition-all font-medium`,
    style: {
      fontFamily: `var(--font-body)`,
      background: t ? `rgba(89,199,73,0.08)` : `rgba(255,255,255,0.04)`,
      border: t ? `1px solid ${re}` : `1px solid ${j}`,
      color: t ? O : `rgba(255,255,255,0.5)`
    },
    children: e
  });
}
function ze({
  filters: e,
  setFilters: t
}) {
  let n = (n, r) => t({
    ...e,
    [n]: r
  });
  return (0, x.jsxs)(`div`, {
    className: `text-white`,
    children: [(0, x.jsx)(Le, {
      title: `Âge`,
      children: (0, x.jsx)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: Ae.map(t => (0, x.jsx)(Re, {
          label: t.label,
          active: e.ageGroup === t.label,
          onClick: () => n(`ageGroup`, e.ageGroup === t.label ? `` : t.label)
        }, t.label))
      })
    }), (0, x.jsx)(Le, {
      title: `Région`,
      children: (0, x.jsx)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: P.map(t => (0, x.jsx)(Re, {
          label: t,
          active: e.region === t,
          onClick: () => n(`region`, e.region === t ? `` : t)
        }, t))
      })
    }), (0, x.jsx)(Le, {
      title: `Poste`,
      children: (0, x.jsx)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: oe.map(t => (0, x.jsx)(Re, {
          label: t,
          active: e.poste === t,
          onClick: () => n(`poste`, e.poste === t ? `` : t)
        }, t))
      })
    }), (0, x.jsx)(Le, {
      title: `Pied dominant`,
      children: (0, x.jsx)(`div`, {
        className: `flex gap-2`,
        children: [`Droit`, `Gauche`, `Ambidextre`].map(t => (0, x.jsx)(Re, {
          label: t,
          active: e.pied === t,
          onClick: () => n(`pied`, e.pied === t ? `` : t)
        }, t))
      })
    }), (0, x.jsx)(Le, {
      title: `Niveau`,
      children: (0, x.jsx)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: je.map(t => (0, x.jsx)(Re, {
          label: t,
          active: e.niveau === t,
          onClick: () => n(`niveau`, e.niveau === t ? `` : t)
        }, t))
      })
    }), (0, x.jsx)(Le, {
      title: `Statut`,
      children: (0, x.jsx)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: Me.map(t => (0, x.jsx)(Re, {
          label: t,
          active: e.statut === t,
          onClick: () => n(`statut`, e.statut === t ? `` : t)
        }, t))
      })
    }), (0, x.jsx)(Le, {
      title: `Profil`,
      children: (0, x.jsxs)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: [(0, x.jsx)(Re, {
          label: `Vérifié`,
          active: e.verified,
          onClick: () => n(`verified`, !e.verified)
        }), (0, x.jsx)(Re, {
          label: `Avec vidéo`,
          active: e.withVideo,
          onClick: () => n(`withVideo`, !e.withVideo)
        })]
      })
    })]
  });
}
function Be({
  setView: e,
  setSelectedPlayer: t,
  loggedIn: n
}) {
  S();
  let [r, i] = (0, b.useState)(ke),
    [a, o] = (0, b.useState)(`tous`),
    [s, c] = (0, b.useState)(`pertinence`),
    [l, u] = (0, b.useState)(!1),
    [d, f] = (0, b.useState)(6),
    [p, m] = (0, b.useState)(0),
    h = Pe(r),
    g = Fe(ce, r, a);
  s === `vues` && (g = [...g].sort((e, t) => (t.videos[0]?.vues ?? 0) - (e.videos[0]?.vues ?? 0))), s === `videos` && (g = [...g].sort((e, t) => t.videos.length - e.videos.length)), s === `recents` && (g = [...g].reverse());
  let _ = g.slice(0, d),
    v = d < g.length;
  return (0, x.jsxs)(`div`, {
    className: `min-h-screen`,
    style: {
      background: C
    },
    children: [(0, x.jsx)(`div`, {
      className: `pt-24 pb-12 px-6`,
      style: {
        background: w
      },
      children: (0, x.jsxs)(`div`, {
        className: `max-w-4xl mx-auto`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-5`,
          children: [(0, x.jsx)(`div`, {
            className: `w-6 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold tracking-widest uppercase text-white/40`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Moteur de découverte`
          })]
        }), (0, x.jsxs)(`h1`, {
          className: `uppercase mb-8`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `clamp(36px,6vw,72px)`,
            fontWeight: 800,
            lineHeight: .95
          },
          children: [(0, x.jsx)(`span`, {
            className: `text-white block`,
            children: `DÉCOUVRE`
          }), (0, x.jsx)(`span`, {
            className: `block`,
            style: {
              color: O
            },
            children: `LES TALENTS.`
          })]
        }), (0, x.jsx)(`p`, {
          className: `text-white/45 text-sm leading-relaxed mb-8 max-w-lg`,
          style: {
            fontFamily: `var(--font-body)`,
            fontWeight: 300
          },
          children: `Explore les profils, regarde les performances et découvre la nouvelle génération du sport sénégalais.`
        }), (0, x.jsxs)(`div`, {
          className: `flex gap-0 mb-5 max-w-2xl`,
          style: {
            border: `1px solid rgba(255,255,255,0.15)`,
            background: `rgba(0,0,0,0.3)`
          },
          children: [(0, x.jsx)(`input`, {
            value: r.search,
            onChange: e => i({
              ...r,
              search: e.target.value
            }),
            placeholder: `Rechercher un nom, une ville, un club, un poste…`,
            className: `flex-1 px-5 py-4 bg-transparent text-white text-sm outline-none placeholder-white/25`,
            style: {
              fontFamily: `var(--font-body)`
            }
          }), (0, x.jsxs)(`button`, {
            className: `px-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest cursor-pointer flex-shrink-0 transition-opacity hover:opacity-80`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: [(0, x.jsxs)(`svg`, {
              width: `14`,
              height: `14`,
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `2.5`,
              children: [(0, x.jsx)(`circle`, {
                cx: `11`,
                cy: `11`,
                r: `8`
              }), (0, x.jsx)(`path`, {
                d: `m21 21-4.35-4.35`
              })]
            }), (0, x.jsx)(`span`, {
              className: `hidden sm:inline`,
              children: `Rechercher`
            })]
          })]
        }), (0, x.jsx)(`div`, {
          className: `flex flex-wrap gap-2`,
          children: Ne.map(e => (0, x.jsx)(`button`, {
            onClick: () => i({
              ...r,
              search: e === `Profils vérifiés` || e === `Avec vidéos` ? `` : e,
              verified: e === `Profils vérifiés`,
              withVideo: e === `Avec vidéos`
            }),
            className: `text-[11px] px-3 py-1 cursor-pointer transition-all`,
            style: {
              background: `rgba(255,255,255,0.06)`,
              border: `1px solid ${j}`,
              color: `rgba(255,255,255,0.45)`,
              fontFamily: `var(--font-body)`
            },
            onMouseEnter: e => {
              e.currentTarget.style.borderColor = `rgba(255,255,255,0.25)`, e.currentTarget.style.color = `white`;
            },
            onMouseLeave: e => {
              e.currentTarget.style.borderColor = j, e.currentTarget.style.color = `rgba(255,255,255,0.45)`;
            },
            children: e
          }, e))
        })]
      })
    }), (0, x.jsx)(`div`, {
      style: {
        background: T,
        borderBottom: `1px solid ${j}`
      },
      children: (0, x.jsx)(`div`, {
        className: `max-w-7xl mx-auto px-6 flex items-center gap-0 overflow-x-auto`,
        style: {
          scrollbarWidth: `none`
        },
        children: [{
          label: `Football`,
          active: !0
        }, {
          label: `Basketball`,
          active: !1
        }, {
          label: `Lutte`,
          active: !1
        }, {
          label: `Athlétisme`,
          active: !1
        }].map((e, t) => (0, x.jsxs)(`button`, {
          onClick: () => m(t),
          className: `flex items-center gap-2 px-5 py-4 cursor-pointer transition-all flex-shrink-0 text-xs font-semibold uppercase tracking-widest`,
          style: {
            fontFamily: `var(--font-body)`,
            color: p === t ? O : `rgba(255,255,255,0.3)`,
            borderBottom: p === t ? `2px solid ${E}` : `2px solid transparent`
          },
          children: [e.label, !e.active && (0, x.jsx)(`span`, {
            className: `text-[8px] px-1.5 py-0.5 font-bold uppercase`,
            style: {
              background: `rgba(89,199,73,0.08)`,
              color: O,
              letterSpacing: `0.04em`
            },
            children: `Bientôt`
          })]
        }, e.label))
      })
    }), (0, x.jsx)(`div`, {
      className: `max-w-7xl mx-auto px-4 lg:px-6 py-8`,
      children: (0, x.jsxs)(`div`, {
        className: `flex gap-8`,
        children: [(0, x.jsx)(`aside`, {
          className: `hidden lg:block flex-shrink-0`,
          style: {
            width: 240
          },
          children: (0, x.jsxs)(`div`, {
            className: `sticky top-20`,
            children: [(0, x.jsxs)(`div`, {
              className: `flex items-center justify-between mb-5`,
              children: [(0, x.jsxs)(`span`, {
                className: `text-xs font-bold uppercase tracking-widest text-white`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: [`Filtres `, h > 0 && (0, x.jsxs)(`span`, {
                  style: {
                    color: O
                  },
                  children: [`(`, h, `)`]
                })]
              }), h > 0 && (0, x.jsx)(`button`, {
                onClick: () => i(ke),
                className: `text-[10px] text-white/30 hover:text-white cursor-pointer uppercase tracking-widest transition-colors`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: `Réinitialiser`
              })]
            }), (0, x.jsx)(ze, {
              filters: r,
              setFilters: i
            })]
          })
        }), (0, x.jsxs)(`div`, {
          className: `flex-1 min-w-0`,
          children: [(0, x.jsx)(`div`, {
            className: `flex gap-0 mb-6 overflow-x-auto`,
            style: {
              scrollbarWidth: `none`,
              borderBottom: `1px solid ${j}`
            },
            children: [{
              id: `tous`,
              label: `Tous`
            }, {
              id: `a-decouvrir`,
              label: `À découvrir`
            }, {
              id: `tendances`,
              label: `Tendances`
            }, {
              id: `nouveaux`,
              label: `Nouveaux`
            }, {
              id: `verifies`,
              label: `Vérifiés`
            }].map(e => (0, x.jsx)(`button`, {
              onClick: () => {
                o(e.id), f(6);
              },
              className: `px-4 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all flex-shrink-0`,
              style: {
                fontFamily: `var(--font-body)`,
                color: a === e.id ? O : `rgba(255,255,255,0.3)`,
                borderBottom: a === e.id ? `2px solid ${D}` : `2px solid transparent`,
                marginBottom: -1
              },
              children: e.label
            }, e.id))
          }), (0, x.jsxs)(`div`, {
            className: `flex items-center justify-between mb-6 gap-4 flex-wrap`,
            children: [(0, x.jsxs)(`div`, {
              className: `text-sm`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [(0, x.jsx)(`span`, {
                className: `font-bold text-white`,
                children: g.length
              }), (0, x.jsxs)(`span`, {
                className: `text-white/40`,
                children: [` talent`, g.length > 1 ? `s` : ``, ` `, g.length === ce.length ? `disponibles` : `trouvés`]
              }), g.length !== ce.length && (0, x.jsx)(`span`, {
                className: `text-white/20 text-xs ml-2`,
                children: `(démonstration)`
              })]
            }), (0, x.jsxs)(`div`, {
              className: `flex items-center gap-3`,
              children: [(0, x.jsxs)(`button`, {
                onClick: () => u(!0),
                className: `lg:hidden flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
                style: {
                  border: `1px solid ${h > 0 ? re : j}`,
                  color: h > 0 ? te : `rgba(255,255,255,0.5)`,
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsxs)(`svg`, {
                  width: `12`,
                  height: `12`,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  children: [(0, x.jsx)(`line`, {
                    x1: `4`,
                    y1: `6`,
                    x2: `20`,
                    y2: `6`
                  }), (0, x.jsx)(`line`, {
                    x1: `8`,
                    y1: `12`,
                    x2: `16`,
                    y2: `12`
                  }), (0, x.jsx)(`line`, {
                    x1: `11`,
                    y1: `18`,
                    x2: `13`,
                    y2: `18`
                  })]
                }), `Filtres `, h > 0 && `(${h})`]
              }), (0, x.jsxs)(`select`, {
                value: s,
                onChange: e => c(e.target.value),
                className: `text-xs px-3 py-2 outline-none cursor-pointer`,
                style: {
                  background: `rgba(0,0,0,0.3)`,
                  border: `1px solid ${j}`,
                  color: `rgba(255,255,255,0.6)`,
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsx)(`option`, {
                  value: `pertinence`,
                  children: `Pertinence`
                }), (0, x.jsx)(`option`, {
                  value: `recents`,
                  children: `Plus récents`
                }), (0, x.jsx)(`option`, {
                  value: `vues`,
                  children: `Plus vus`
                }), (0, x.jsx)(`option`, {
                  value: `videos`,
                  children: `Plus de vidéos`
                })]
              })]
            })]
          }), !r.region && h === 0 && (0, x.jsxs)(`div`, {
            className: `mb-8`,
            children: [(0, x.jsx)(`div`, {
              className: `text-[10px] font-bold uppercase tracking-widest mb-3 text-white/35`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Explorer par région`
            }), (0, x.jsx)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: P.map(e => (0, x.jsx)(`button`, {
                onClick: () => i({
                  ...r,
                  region: e
                }),
                className: `text-[11px] px-3 py-1.5 cursor-pointer transition-all`,
                style: {
                  background: `rgba(0,0,0,0.2)`,
                  border: `1px solid ${j}`,
                  color: `rgba(255,255,255,0.45)`,
                  fontFamily: `var(--font-body)`
                },
                onMouseEnter: e => {
                  e.currentTarget.style.borderColor = re, e.currentTarget.style.color = te;
                },
                onMouseLeave: e => {
                  e.currentTarget.style.borderColor = j, e.currentTarget.style.color = `rgba(255,255,255,0.45)`;
                },
                children: e
              }, e))
            })]
          }), g.length === 0 ? (0, x.jsxs)(`div`, {
            className: `py-20 text-center`,
            children: [(0, x.jsx)(`div`, {
              className: `text-4xl mb-4 opacity-20`,
              children: `🔍`
            }), (0, x.jsx)(`div`, {
              className: `text-white/60 font-bold uppercase mb-2`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 18
              },
              children: `Aucun talent ne correspond à ces critères.`
            }), (0, x.jsx)(`p`, {
              className: `text-white/30 text-sm mb-6`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Essayez d'élargir votre recherche.`
            }), (0, x.jsxs)(`div`, {
              className: `flex justify-center gap-3 flex-wrap`,
              children: [(0, x.jsx)(`button`, {
                onClick: () => i(ke),
                className: `px-5 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer`,
                style: {
                  background: E,
                  color: `white`,
                  fontFamily: `var(--font-body)`
                },
                children: `Réinitialiser les filtres`
              }), (0, x.jsx)(`button`, {
                onClick: () => {
                  i(ke), o(`tous`);
                },
                className: `px-5 py-2.5 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
                style: {
                  border: `1px solid ${j}`,
                  color: `rgba(255,255,255,0.5)`,
                  fontFamily: `var(--font-body)`
                },
                children: `Élargir la recherche`
              })]
            })]
          }) : (0, x.jsxs)(x.Fragment, {
            children: [(0, x.jsxs)(`div`, {
              className: `grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6`,
              children: [_.map((r, i) => (0, x.jsx)(Ie, {
                j: r,
                setView: e,
                setSelectedPlayer: t,
                loggedIn: n
              }, r.id)), _.length >= 6 && (0, x.jsxs)(`div`, {
                className: `flex flex-col justify-center p-8 sm:col-span-2 xl:col-span-1`,
                style: {
                  background: `rgba(89,199,73,0.08)`,
                  border: `1px solid rgba(89,199,73,0.2)`
                },
                children: [(0, x.jsx)(`div`, {
                  className: `text-[10px] font-bold uppercase tracking-widest mb-3 text-white/30`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: `Professionnels`
                }), (0, x.jsxs)(`h3`, {
                  className: `text-white uppercase mb-3`,
                  style: {
                    fontFamily: `var(--font-display)`,
                    fontSize: 18,
                    fontWeight: 800
                  },
                  children: [`VOUS RECHERCHEZ`, (0, x.jsx)(`br`, {}), `UN PROFIL PRÉCIS ?`]
                }), (0, x.jsx)(`p`, {
                  className: `text-white/35 text-xs leading-relaxed mb-5`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: `Utilisez les filtres avancés ou créez un compte professionnel pour sauvegarder vos recherches et vos talents favoris.`
                }), (0, x.jsx)(`button`, {
                  onClick: () => e(`register`),
                  className: `px-4 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 w-fit`,
                  style: {
                    background: E,
                    color: `white`,
                    fontFamily: `var(--font-body)`
                  },
                  children: `Créer un compte professionnel`
                })]
              })]
            }), _.length >= 4 && (0, x.jsxs)(`div`, {
              className: `mb-6 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`,
              style: {
                background: `rgba(89,199,73,0.04)`,
                border: `1px solid rgba(89,199,73,0.1)`
              },
              children: [(0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`h3`, {
                  className: `text-white uppercase mb-1`,
                  style: {
                    fontFamily: `var(--font-display)`,
                    fontSize: 16,
                    fontWeight: 800
                  },
                  children: `TON PROFIL N'EST PAS ENCORE ICI ?`
                }), (0, x.jsx)(`p`, {
                  className: `text-white/40 text-xs`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: `Crée ton identité sportive et montre ce que tu sais faire.`
                })]
              }), (0, x.jsx)(`button`, {
                onClick: () => e(`register`),
                className: `px-5 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 flex-shrink-0`,
                style: {
                  border: `1px solid ${re}`,
                  color: O,
                  fontFamily: `var(--font-body)`
                },
                children: `Créer mon profil sportif`
              })]
            }), v && (0, x.jsx)(`div`, {
              className: `text-center`,
              children: (0, x.jsxs)(`button`, {
                onClick: () => f(e => e + 6),
                className: `px-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-all`,
                style: {
                  border: `1px solid ${j}`,
                  color: `rgba(255,255,255,0.5)`,
                  fontFamily: `var(--font-body)`
                },
                children: [`Charger plus de talents (`, g.length - d, ` restants)`]
              })
            })]
          })]
        })]
      })
    }), l && (0, x.jsxs)(`div`, {
      className: `fixed inset-0 z-50 lg:hidden`,
      children: [(0, x.jsx)(`div`, {
        className: `absolute inset-0`,
        style: {
          background: `rgba(0,0,0,0.7)`
        },
        onClick: () => u(!1)
      }), (0, x.jsxs)(`div`, {
        className: `absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto`,
        style: {
          background: T,
          borderTop: `1px solid ${j}`,
          paddingBottom: 80
        },
        children: [(0, x.jsxs)(`div`, {
          className: `sticky top-0 flex items-center justify-between px-5 py-4`,
          style: {
            background: T,
            borderBottom: `1px solid ${j}`
          },
          children: [(0, x.jsxs)(`span`, {
            className: `text-sm font-bold uppercase tracking-widest text-white`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: [`Filtres `, h > 0 && (0, x.jsxs)(`span`, {
              style: {
                color: O
              },
              children: [`(`, h, `)`]
            })]
          }), (0, x.jsxs)(`div`, {
            className: `flex items-center gap-4`,
            children: [h > 0 && (0, x.jsx)(`button`, {
              onClick: () => i(ke),
              className: `text-[10px] text-white/30 cursor-pointer uppercase tracking-widest`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Réinitialiser`
            }), (0, x.jsx)(`button`, {
              onClick: () => u(!1),
              className: `text-white/40 cursor-pointer`,
              children: (0, x.jsxs)(`svg`, {
                width: `18`,
                height: `18`,
                viewBox: `0 0 24 24`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                children: [(0, x.jsx)(`line`, {
                  x1: `18`,
                  y1: `6`,
                  x2: `6`,
                  y2: `18`
                }), (0, x.jsx)(`line`, {
                  x1: `6`,
                  y1: `6`,
                  x2: `18`,
                  y2: `18`
                })]
              })
            })]
          })]
        }), (0, x.jsx)(`div`, {
          className: `px-5 py-5`,
          children: (0, x.jsx)(ze, {
            filters: r,
            setFilters: i
          })
        }), (0, x.jsx)(`div`, {
          className: `fixed bottom-0 left-0 right-0 p-4`,
          style: {
            background: T,
            borderTop: `1px solid ${j}`
          },
          children: (0, x.jsxs)(`button`, {
            onClick: () => u(!1),
            className: `w-full py-3.5 text-sm font-bold uppercase tracking-widest cursor-pointer`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: [`Voir `, g.length, ` talent`, g.length > 1 ? `s` : ``]
          })
        })]
      })]
    })]
  });
}
function Ve(e) {
  let t = 0;
  return e.prenom && e.nom && t++, e.age && t++, e.ville && t++, e.poste && t++, e.club && t++, e.division && t++, e.taille && e.poids && t++, e.stats.length > 0 && t++, e.videos.length > 0 && t++, e.clubs_precedents.length > 0 && t++, Math.round(t / 10 * 100);
}
function He({
  j: e,
  setView: t,
  setSelectedPlayer: n,
  loggedIn: r,
  role: i,
  allPlayers: a
}) {
  let [o, s] = (0, b.useState)(`apercu`),
    [c, l] = (0, b.useState)(!1),
    [u, d] = (0, b.useState)(!1),
    [f, p] = (0, b.useState)(!1),
    [m, h] = (0, b.useState)(!1),
    [g, _] = (0, b.useState)(``),
    [v, y] = (0, b.useState)(!1),
    S = Ve(e),
    C = a.filter(t => t.id !== e.id && (t.poste === e.poste || t.ville === e.ville || Math.abs(t.age - e.age) <= 2)).slice(0, 3),
    ee = e => {
      s(e), document.getElementById(`section-${e}`)?.scrollIntoView({
        behavior: `smooth`,
        block: `start`
      });
    },
    M = [{
      id: `apercu`,
      label: `Aperçu`
    }, {
      id: `videos`,
      label: `Vidéos (${e.videos.length})`
    }, {
      id: `performances`,
      label: `Performances`
    }, {
      id: `parcours`,
      label: `Parcours`
    }, {
      id: `infos`,
      label: `Infos`
    }],
    N = e => e === `Recherche un agent` ? te : e === `Agent libre` ? D : e === `Sous contrat` ? `rgba(255,255,255,0.4)` : E;
  return (0, x.jsxs)(`div`, {
    className: `min-h-screen pb-32`,
    style: {
      background: T
    },
    children: [(0, x.jsxs)(`div`, {
      style: {
        background: w
      },
      children: [(0, x.jsx)(`div`, {
        className: `max-w-6xl mx-auto px-5 pt-24 pb-2`,
        children: (0, x.jsxs)(`button`, {
          onClick: () => t(`search`),
          className: `flex items-center gap-2 text-white/30 hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-widest mb-6`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [(0, x.jsx)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            children: (0, x.jsx)(`path`, {
              d: `m15 18-6-6 6-6`
            })
          }), `Retour aux talents`]
        })
      }), (0, x.jsx)(`div`, {
        className: `max-w-6xl mx-auto px-5 pb-12`,
        children: (0, x.jsxs)(`div`, {
          className: `flex flex-col lg:flex-row gap-8 lg:gap-12`,
          children: [(0, x.jsxs)(`div`, {
            className: `relative flex-shrink-0`,
            style: {
              width: `100%`,
              maxWidth: 340
            },
            children: [(0, x.jsxs)(`div`, {
              className: `relative overflow-hidden`,
              style: {
                height: 420,
                background: A
              },
              children: [(0, x.jsx)(`img`, {
                src: e.photo,
                alt: `${e.prenom} ${e.nom}`,
                className: `w-full h-full object-cover`,
                loading: `lazy`
              }), (0, x.jsx)(`div`, {
                className: `absolute inset-0`,
                style: {
                  background: `linear-gradient(to top, rgba(0,13,7,0.7) 0%, transparent 60%)`
                }
              }), e.mineur && (0, x.jsx)(`div`, {
                className: `absolute top-3 left-3`,
                children: (0, x.jsx)(`span`, {
                  className: `text-[9px] font-bold uppercase tracking-wide px-2 py-1`,
                  style: {
                    background: `rgba(227,27,35,0.9)`,
                    color: `white`,
                    fontFamily: `var(--font-body)`
                  },
                  children: `Mineur protégé`
                })
              }), e.verified && (0, x.jsx)(`div`, {
                className: `absolute top-3 right-3`,
                children: (0, x.jsx)(`span`, {
                  title: `Identité et informations principales vérifiées.`,
                  className: `text-[9px] font-bold uppercase tracking-wide px-2 py-1 cursor-help`,
                  style: {
                    background: `rgba(89,199,73,0.9)`,
                    color: `white`,
                    fontFamily: `var(--font-body)`
                  },
                  children: `✓ Vérifié`
                })
              }), (0, x.jsxs)(`div`, {
                className: `absolute bottom-3 left-3 right-3`,
                children: [(0, x.jsxs)(`div`, {
                  className: `flex items-center justify-between mb-1`,
                  children: [(0, x.jsx)(`span`, {
                    className: `text-[9px] text-white/40 uppercase tracking-widest`,
                    style: {
                      fontFamily: `var(--font-body)`
                    },
                    children: `Profil complété`
                  }), (0, x.jsxs)(`span`, {
                    className: `text-[9px] font-bold`,
                    style: {
                      color: S >= 80 ? D : O,
                      fontFamily: `var(--font-body)`
                    },
                    children: [S, `%`]
                  })]
                }), (0, x.jsx)(`div`, {
                  className: `h-px w-full`,
                  style: {
                    background: `rgba(255,255,255,0.1)`
                  },
                  children: (0, x.jsx)(`div`, {
                    className: `h-full transition-all`,
                    style: {
                      width: `${S}%`,
                      background: S >= 80 ? D : O
                    }
                  })
                })]
              })]
            }), (0, x.jsx)(`div`, {
              className: `grid grid-cols-3 gap-px mt-px`,
              style: {
                background: j
              },
              children: [[`Taille`, `${e.taille} cm`], [`Poids`, `${e.poids} kg`], [`Pied`, e.pied]].map(([e, t]) => (0, x.jsxs)(`div`, {
                className: `p-3 text-center`,
                style: {
                  background: A
                },
                children: [(0, x.jsx)(`div`, {
                  className: `text-white font-black leading-none mb-0.5`,
                  style: {
                    fontFamily: `var(--font-display)`,
                    fontSize: 16
                  },
                  children: t
                }), (0, x.jsx)(`div`, {
                  className: `text-white/25 text-[9px] uppercase tracking-widest`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: e
                })]
              }, e))
            })]
          }), (0, x.jsxs)(`div`, {
            className: `flex-1 min-w-0 flex flex-col justify-between`,
            children: [(0, x.jsxs)(`div`, {
              className: `flex items-center gap-2 mb-4 flex-wrap`,
              children: [(0, x.jsx)(`span`, {
                className: `text-[10px] font-bold uppercase tracking-widest px-3 py-1`,
                style: {
                  background: `rgba(89,199,73,0.2)`,
                  border: `1px solid rgba(89,199,73,0.4)`,
                  color: D,
                  fontFamily: `var(--font-body)`
                },
                children: e.discipline
              }), (0, x.jsx)(`span`, {
                className: `text-[10px] font-bold uppercase tracking-widest px-3 py-1`,
                style: {
                  background: `rgba(0,0,0,0.2)`,
                  border: `1px solid ${j}`,
                  color: N(e.statut),
                  fontFamily: `var(--font-body)`
                },
                children: e.statut
              })]
            }), (0, x.jsxs)(`h1`, {
              className: `text-white uppercase leading-none mb-4`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: `clamp(36px,5vw,64px)`,
                fontWeight: 800,
                letterSpacing: `-0.01em`
              },
              children: [e.prenom, (0, x.jsx)(`br`, {}), e.nom]
            }), (0, x.jsx)(`div`, {
              className: `space-y-2.5 mb-8`,
              children: [{
                icon: `👤`,
                label: `${e.age} ans · ${e.nationalite}${e.double_nat ? ` / ${e.double_nat}` : ``}`
              }, {
                icon: `📍`,
                label: `${e.ville}, Sénégal`
              }, {
                icon: `⚽`,
                label: `${e.poste}${e.postes_secondaires.length > 0 ? ` · ${e.postes_secondaires[0]}` : ``}`
              }, {
                icon: `🏟`,
                label: `${e.club} · ${e.division}`
              }].map(e => (0, x.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [(0, x.jsx)(`span`, {
                  className: `text-sm w-5 flex-shrink-0 text-center opacity-60`,
                  children: e.icon
                }), (0, x.jsx)(`span`, {
                  className: `text-white/70 text-sm`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: e.label
                })]
              }, e.label))
            }), (0, x.jsx)(`div`, {
              className: `space-y-3`,
              children: e.mineur ? (0, x.jsxs)(x.Fragment, {
                children: [(0, x.jsxs)(`div`, {
                  className: `p-4`,
                  style: {
                    background: `rgba(227,27,35,0.06)`,
                    border: `1px solid rgba(227,27,35,0.2)`
                  },
                  children: [(0, x.jsxs)(`div`, {
                    className: `flex items-center gap-2 mb-2`,
                    children: [(0, x.jsx)(`svg`, {
                      width: `12`,
                      height: `12`,
                      viewBox: `0 0 24 24`,
                      fill: `none`,
                      stroke: k,
                      strokeWidth: `2`,
                      children: (0, x.jsx)(`path`, {
                        d: `M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z`
                      })
                    }), (0, x.jsx)(`span`, {
                      className: `text-[10px] font-bold uppercase tracking-widest`,
                      style: {
                        color: k,
                        fontFamily: `var(--font-body)`
                      },
                      children: `Profil mineur protégé`
                    })]
                  }), (0, x.jsx)(`p`, {
                    className: `text-white/40 text-xs leading-relaxed`,
                    style: {
                      fontFamily: `var(--font-body)`
                    },
                    children: `Les coordonnées personnelles de cet athlète ne sont pas accessibles publiquement. Toute prise de contact professionnelle doit passer par un représentant autorisé.`
                  })]
                }), (0, x.jsxs)(`div`, {
                  className: `flex gap-3 flex-wrap`,
                  children: [(0, x.jsx)(`button`, {
                    onClick: r ? () => l(!0) : () => t(`login`),
                    className: `flex-1 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
                    style: {
                      background: E,
                      color: `white`,
                      fontFamily: `var(--font-body)`
                    },
                    children: `Manifester mon intérêt`
                  }), (0, x.jsx)(`button`, {
                    onClick: () => d(!0),
                    className: `px-4 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
                    style: {
                      border: `1px solid ${j}`,
                      color: `rgba(255,255,255,0.5)`,
                      fontFamily: `var(--font-body)`
                    },
                    children: `Partager`
                  }), (0, x.jsx)(`button`, {
                    onClick: () => {
                      r ? p(!f) : t(`login`);
                    },
                    className: `w-12 flex items-center justify-center cursor-pointer`,
                    style: {
                      border: `1px solid ${f ? re : j}`,
                      color: f ? O : `rgba(255,255,255,0.4)`
                    },
                    children: (0, x.jsx)(`svg`, {
                      width: `14`,
                      height: `14`,
                      viewBox: `0 0 24 24`,
                      fill: f ? `currentColor` : `none`,
                      stroke: `currentColor`,
                      strokeWidth: `2`,
                      children: (0, x.jsx)(`path`, {
                        d: `M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`
                      })
                    })
                  })]
                }), (0, x.jsx)(`p`, {
                  className: `text-white/25 text-[10px]`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: `Contact direct désactivé — contactez le club formateur ou le tuteur légal.`
                })]
              }) : (0, x.jsxs)(`div`, {
                className: `flex gap-3 flex-wrap`,
                children: [r ? (0, x.jsx)(`button`, {
                  onClick: () => l(!0),
                  className: `px-6 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
                  style: {
                    background: E,
                    color: `white`,
                    fontFamily: `var(--font-body)`
                  },
                  children: `Contacter`
                }) : (0, x.jsx)(`button`, {
                  onClick: () => t(`login`),
                  className: `px-6 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
                  style: {
                    background: E,
                    color: `white`,
                    fontFamily: `var(--font-body)`
                  },
                  children: `Connexion pour contacter`
                }), (0, x.jsx)(`button`, {
                  onClick: () => {
                    r ? h(!0) : t(`login`);
                  },
                  className: `px-5 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
                  style: {
                    border: `1px solid ${j}`,
                    color: `rgba(255,255,255,0.5)`,
                    fontFamily: `var(--font-body)`
                  },
                  children: `+ Shortlist`
                }), (0, x.jsx)(`button`, {
                  onClick: () => d(!0),
                  className: `px-5 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
                  style: {
                    border: `1px solid ${j}`,
                    color: `rgba(255,255,255,0.5)`,
                    fontFamily: `var(--font-body)`
                  },
                  children: `Partager`
                }), (0, x.jsx)(`button`, {
                  onClick: () => {
                    r ? p(!f) : t(`login`);
                  },
                  className: `w-12 flex items-center justify-center cursor-pointer`,
                  style: {
                    border: `1px solid ${f ? re : j}`,
                    color: f ? O : `rgba(255,255,255,0.4)`
                  },
                  children: (0, x.jsx)(`svg`, {
                    width: `14`,
                    height: `14`,
                    viewBox: `0 0 24 24`,
                    fill: f ? `currentColor` : `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    children: (0, x.jsx)(`path`, {
                      d: `M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`
                    })
                  })
                })]
              })
            })]
          })]
        })
      })]
    }), (0, x.jsx)(`div`, {
      className: `sticky top-16 z-30 overflow-x-auto`,
      style: {
        background: T,
        borderBottom: `1px solid ${j}`,
        scrollbarWidth: `none`
      },
      children: (0, x.jsx)(`div`, {
        className: `max-w-6xl mx-auto px-5 flex gap-0`,
        children: M.map(e => (0, x.jsx)(`button`, {
          onClick: () => ee(e.id),
          className: `flex-shrink-0 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-widest cursor-pointer transition-all`,
          style: {
            fontFamily: `var(--font-body)`,
            color: o === e.id ? O : `rgba(255,255,255,0.3)`,
            borderBottom: o === e.id ? `2px solid ${D}` : `2px solid transparent`
          },
          children: e.label
        }, e.id))
      })
    }), (0, x.jsxs)(`div`, {
      className: `max-w-6xl mx-auto px-5 py-10 space-y-12`,
      children: [(0, x.jsxs)(`section`, {
        id: `section-apercu`,
        children: [e.videos.length > 0 && (0, x.jsxs)(`div`, {
          className: `mb-10`,
          children: [(0, x.jsxs)(`div`, {
            className: `flex items-center gap-3 mb-4`,
            children: [(0, x.jsx)(`div`, {
              className: `w-5 h-px`,
              style: {
                background: D
              }
            }), (0, x.jsx)(`span`, {
              className: `text-[9px] font-bold uppercase tracking-widest text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Vidéo à la une`
            })]
          }), (0, x.jsx)(`div`, {
            className: `group cursor-pointer relative overflow-hidden`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            children: (0, x.jsxs)(`div`, {
              className: `relative`,
              style: {
                paddingBottom: `56.25%`
              },
              children: [(0, x.jsx)(`img`, {
                src: e.videos[0].thumb,
                alt: e.videos[0].titre,
                className: `absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-500`,
                loading: `lazy`
              }), (0, x.jsx)(`div`, {
                className: `absolute inset-0`,
                style: {
                  background: `rgba(0,0,0,0.45)`
                }
              }), (0, x.jsx)(`div`, {
                className: `absolute inset-0 flex items-center justify-center`,
                children: (0, x.jsx)(`div`, {
                  className: `w-16 h-16 rounded-full flex items-center justify-center transition-transform group-hover:scale-110`,
                  style: {
                    background: `rgba(255,255,255,0.15)`,
                    backdropFilter: `blur(4px)`,
                    border: `1px solid rgba(255,255,255,0.25)`
                  },
                  children: (0, x.jsx)(`svg`, {
                    width: `22`,
                    height: `22`,
                    viewBox: `0 0 24 24`,
                    fill: `white`,
                    children: (0, x.jsx)(`path`, {
                      d: `M8 5v14l11-7z`
                    })
                  })
                })
              }), (0, x.jsxs)(`div`, {
                className: `absolute bottom-0 left-0 right-0 p-5`,
                children: [(0, x.jsx)(`div`, {
                  className: `text-white font-bold uppercase mb-1`,
                  style: {
                    fontFamily: `var(--font-display)`,
                    fontSize: 16
                  },
                  children: e.videos[0].titre
                }), (0, x.jsxs)(`div`, {
                  className: `flex items-center gap-4 text-white/40 text-[11px]`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: [e.duree_video && (0, x.jsx)(`span`, {
                    children: e.duree_video
                  }), (0, x.jsxs)(`span`, {
                    children: [e.videos[0].vues.toLocaleString(`fr-FR`), ` vues`]
                  }), (0, x.jsx)(`span`, {
                    children: e.videos[0].date
                  })]
                })]
              })]
            })
          }), e.videos.length > 1 && (0, x.jsxs)(`button`, {
            onClick: () => ee(`videos`),
            className: `mt-3 text-xs cursor-pointer hover:opacity-80`,
            style: {
              color: O,
              fontFamily: `var(--font-body)`
            },
            children: [`Voir toutes les vidéos (`, e.videos.length, `) →`]
          })]
        }), e.stats[0] && (0, x.jsxs)(`div`, {
          className: `p-6`,
          style: {
            background: A,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsx)(`div`, {
            className: `flex items-center justify-between mb-5`,
            children: (0, x.jsxs)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [`Saison `, e.stats[0].saison, ` · `, e.stats[0].club]
            })
          }), (0, x.jsx)(`div`, {
            className: `grid grid-cols-3 gap-0 divide-x`,
            style: {
              borderColor: j
            },
            children: [{
              v: e.stats[0].matchs,
              l: `Matchs joués`,
              c: O
            }, {
              v: e.stats[0].buts,
              l: `Buts`,
              c: O
            }, {
              v: e.stats[0].passes,
              l: `Passes déc.`,
              c: D
            }].map(e => (0, x.jsxs)(`div`, {
              className: `text-center px-4 py-3`,
              children: [(0, x.jsx)(`div`, {
                className: `font-black leading-none mb-1`,
                style: {
                  fontFamily: `var(--font-display)`,
                  fontSize: `clamp(36px,4vw,52px)`,
                  color: e.c
                },
                children: e.v
              }), (0, x.jsx)(`div`, {
                className: `text-white/30 text-[9px] uppercase tracking-widest`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: e.l
              })]
            }, e.l))
          })]
        })]
      }), (0, x.jsxs)(`section`, {
        id: `section-videos`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-6`,
          children: [(0, x.jsx)(`div`, {
            className: `w-5 h-px`,
            style: {
              background: D
            }
          }), (0, x.jsx)(`h2`, {
            className: `text-white uppercase`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 18,
              fontWeight: 700
            },
            children: `Performances en vidéo`
          })]
        }), (0, x.jsx)(`div`, {
          className: `grid sm:grid-cols-2 gap-4`,
          children: e.videos.map(t => (0, x.jsxs)(`div`, {
            className: `group cursor-pointer overflow-hidden`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            children: [(0, x.jsxs)(`div`, {
              className: `relative overflow-hidden`,
              style: {
                height: 190
              },
              children: [(0, x.jsx)(`img`, {
                src: t.thumb,
                alt: t.titre,
                className: `w-full h-full object-cover group-hover:scale-105 transition-transform duration-500`,
                loading: `lazy`
              }), (0, x.jsx)(`div`, {
                className: `absolute inset-0 flex items-center justify-center`,
                style: {
                  background: `rgba(0,0,0,0.35)`
                },
                children: (0, x.jsx)(`div`, {
                  className: `w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`,
                  style: {
                    background: `rgba(255,255,255,0.15)`,
                    backdropFilter: `blur(4px)`
                  },
                  children: (0, x.jsx)(`svg`, {
                    width: `15`,
                    height: `15`,
                    viewBox: `0 0 24 24`,
                    fill: `white`,
                    children: (0, x.jsx)(`path`, {
                      d: `M8 5v14l11-7z`
                    })
                  })
                })
              }), (0, x.jsx)(`span`, {
                className: `absolute bottom-2 right-2 text-[10px] px-2 py-0.5`,
                style: {
                  background: `rgba(0,0,0,0.8)`,
                  color: `rgba(255,255,255,0.8)`,
                  fontFamily: `var(--font-body)`
                },
                children: e.duree_video ?? `—`
              })]
            }), (0, x.jsxs)(`div`, {
              className: `p-4`,
              children: [(0, x.jsx)(`div`, {
                className: `text-white font-semibold mb-2`,
                style: {
                  fontFamily: `var(--font-display)`,
                  fontSize: 13
                },
                children: t.titre
              }), (0, x.jsxs)(`div`, {
                className: `flex items-center gap-4 text-[10px] text-white/30`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsxs)(`span`, {
                  children: [t.vues.toLocaleString(`fr-FR`), ` vues`]
                }), (0, x.jsx)(`span`, {
                  children: t.date
                })]
              })]
            })]
          }, t.id))
        })]
      }), (0, x.jsxs)(`section`, {
        id: `section-performances`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-6`,
          children: [(0, x.jsx)(`div`, {
            className: `w-5 h-px`,
            style: {
              background: D
            }
          }), (0, x.jsx)(`h2`, {
            className: `text-white uppercase`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 18,
              fontWeight: 700
            },
            children: `Performances`
          })]
        }), e.stats.map(e => (0, x.jsxs)(`div`, {
          className: `p-6 mb-4`,
          style: {
            background: A,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsx)(`div`, {
            className: `flex items-center justify-between mb-6 flex-wrap gap-2`,
            children: (0, x.jsxs)(`div`, {
              children: [(0, x.jsxs)(`div`, {
                className: `text-white font-bold uppercase`,
                style: {
                  fontFamily: `var(--font-display)`,
                  fontSize: 14
                },
                children: [`Saison `, e.saison]
              }), (0, x.jsx)(`div`, {
                className: `text-white/30 text-xs mt-0.5`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: e.club
              })]
            })
          }), (0, x.jsx)(`div`, {
            className: `grid grid-cols-3 gap-px`,
            style: {
              background: j
            },
            children: [{
              v: e.matchs,
              l: `Matchs`,
              c: O
            }, {
              v: e.buts,
              l: `Buts`,
              c: O
            }, {
              v: e.passes,
              l: `Passes décisives`,
              c: D
            }].map(e => (0, x.jsxs)(`div`, {
              className: `p-5 text-center`,
              style: {
                background: ne
              },
              children: [(0, x.jsx)(`div`, {
                className: `font-black leading-none mb-2`,
                style: {
                  fontFamily: `var(--font-display)`,
                  fontSize: 44,
                  color: e.c
                },
                children: e.v
              }), (0, x.jsx)(`div`, {
                className: `text-[9px] uppercase tracking-widest text-white/30`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: e.l
              })]
            }, e.l))
          })]
        }, e.saison))]
      }), (0, x.jsxs)(`section`, {
        id: `section-parcours`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-6`,
          children: [(0, x.jsx)(`div`, {
            className: `w-5 h-px`,
            style: {
              background: D
            }
          }), (0, x.jsx)(`h2`, {
            className: `text-white uppercase`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 18,
              fontWeight: 700
            },
            children: `Parcours sportif`
          })]
        }), (0, x.jsxs)(`div`, {
          className: `relative pl-8`,
          children: [(0, x.jsx)(`div`, {
            className: `absolute left-3 top-2 bottom-2 w-px`,
            style: {
              background: j
            }
          }), [{
            club: e.club,
            saisons: `2024 · Actuel`,
            buts: e.stats[0]?.buts ?? 0,
            matchs: e.stats[0]?.matchs ?? 0,
            division: e.division,
            current: !0
          }, ...e.clubs_precedents.map(e => ({
            ...e,
            division: ``,
            current: !1
          }))].map((e, t) => (0, x.jsxs)(`div`, {
            className: `relative mb-6 last:mb-0`,
            children: [(0, x.jsx)(`div`, {
              className: `absolute -left-8 top-1.5 w-2 h-2 rounded-full`,
              style: {
                background: e.current ? D : `rgba(255,255,255,0.25)`,
                boxShadow: e.current ? `0 0 8px ${D}` : `none`
              }
            }), (0, x.jsxs)(`div`, {
              className: `p-5 flex items-center justify-between`,
              style: {
                background: e.current ? `rgba(89,199,73,0.04)` : A,
                border: `1px solid ${e.current ? `rgba(254,203,0,0.2)` : j}`
              },
              children: [(0, x.jsxs)(`div`, {
                children: [(0, x.jsxs)(`div`, {
                  className: `flex items-center gap-2 mb-1`,
                  children: [(0, x.jsx)(`span`, {
                    className: `text-white font-bold uppercase`,
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontSize: 14
                    },
                    children: e.club
                  }), e.current && (0, x.jsx)(`span`, {
                    className: `text-[8px] px-2 py-0.5 font-bold uppercase`,
                    style: {
                      background: `rgba(89,199,73,0.1)`,
                      color: O,
                      fontFamily: `var(--font-body)`
                    },
                    children: `Actuel`
                  })]
                }), (0, x.jsxs)(`div`, {
                  className: `text-white/30 text-xs`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: [e.saisons, e.division ? ` · ${e.division}` : ``]
                })]
              }), (e.matchs > 0 || e.buts > 0) && (0, x.jsxs)(`div`, {
                className: `flex gap-5 text-right`,
                children: [(0, x.jsxs)(`div`, {
                  children: [(0, x.jsx)(`div`, {
                    className: `font-black`,
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontSize: 22,
                      color: O
                    },
                    children: e.matchs
                  }), (0, x.jsx)(`div`, {
                    className: `text-white/20 text-[9px] uppercase`,
                    style: {
                      fontFamily: `var(--font-body)`
                    },
                    children: `matchs`
                  })]
                }), (0, x.jsxs)(`div`, {
                  children: [(0, x.jsx)(`div`, {
                    className: `font-black`,
                    style: {
                      fontFamily: `var(--font-display)`,
                      fontSize: 22,
                      color: O
                    },
                    children: e.buts
                  }), (0, x.jsx)(`div`, {
                    className: `text-white/20 text-[9px] uppercase`,
                    style: {
                      fontFamily: `var(--font-body)`
                    },
                    children: `buts`
                  })]
                })]
              })]
            })]
          }, t))]
        })]
      }), (0, x.jsxs)(`section`, {
        id: `section-infos`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-6`,
          children: [(0, x.jsx)(`div`, {
            className: `w-5 h-px`,
            style: {
              background: D
            }
          }), (0, x.jsx)(`h2`, {
            className: `text-white uppercase`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 18,
              fontWeight: 700
            },
            children: `Profil sportif`
          })]
        }), (0, x.jsx)(`div`, {
          className: `grid sm:grid-cols-2 gap-px`,
          style: {
            background: j
          },
          children: [[`Sport`, e.discipline], [`Poste principal`, e.poste], ...(e.postes_secondaires.length > 0 ? [[`Poste secondaire`, e.postes_secondaires.join(`, `)]] : []), [`Pied dominant`, e.pied], [`Taille`, `${e.taille} cm`], [`Poids`, `${e.poids} kg`], [`Club actuel`, e.club], [`Division`, e.division], [`Ville`, e.ville], [`Nationalité`, e.nationalite + (e.double_nat ? ` / ${e.double_nat}` : ``)], [`Statut`, e.statut]].map(([e, t]) => (0, x.jsxs)(`div`, {
            className: `flex items-center justify-between p-4`,
            style: {
              background: A
            },
            children: [(0, x.jsx)(`span`, {
              className: `text-white/30 text-xs uppercase tracking-widest`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: e
            }), (0, x.jsx)(`span`, {
              className: `text-white text-sm font-semibold text-right`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: t
            })]
          }, e))
        }), (0, x.jsxs)(`div`, {
          className: `mt-6 p-5 flex items-center justify-between gap-4`,
          style: {
            background: `rgba(89,199,73,0.08)`,
            border: `1px solid rgba(89,199,73,0.2)`
          },
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-1 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Situation actuelle`
            }), (0, x.jsx)(`div`, {
              className: `font-bold text-white`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 16
              },
              children: e.statut
            })]
          }), (0, x.jsx)(`div`, {
            className: `w-3 h-3 rounded-full animate-pulse`,
            style: {
              background: N(e.statut),
              boxShadow: `0 0 8px ${N(e.statut)}`
            }
          })]
        }), e.verified && (0, x.jsxs)(`div`, {
          className: `mt-4 p-5`,
          style: {
            background: A,
            border: `1px solid rgba(89,199,73,0.25)`
          },
          children: [(0, x.jsx)(`div`, {
            className: `flex items-center gap-3 mb-3`,
            children: (0, x.jsx)(`span`, {
              className: `text-[9px] font-bold uppercase tracking-widest px-2 py-1`,
              style: {
                background: `rgba(89,199,73,0.2)`,
                color: D,
                fontFamily: `var(--font-body)`
              },
              children: `✓ Profil vérifié`
            })
          }), (0, x.jsx)(`p`, {
            className: `text-white/35 text-xs leading-relaxed`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `L'identité et les principales informations du profil ont été vérifiées par TERANGA TALENTS.`
          })]
        })]
      }), C.length > 0 && (0, x.jsxs)(`section`, {
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-6`,
          children: [(0, x.jsx)(`div`, {
            className: `w-5 h-px`,
            style: {
              background: D
            }
          }), (0, x.jsx)(`h2`, {
            className: `text-white uppercase`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 18,
              fontWeight: 700
            },
            children: `Talents à découvrir aussi`
          })]
        }), (0, x.jsx)(`div`, {
          className: `grid sm:grid-cols-3 gap-4`,
          children: C.map(e => (0, x.jsxs)(`div`, {
            onClick: () => {
              n(e), t(`player`), window.scrollTo({
                top: 0,
                behavior: `smooth`
              });
            },
            className: `cursor-pointer p-4 flex items-center gap-4 transition-all`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            onMouseEnter: e => e.currentTarget.style.borderColor = re,
            onMouseLeave: e => e.currentTarget.style.borderColor = j,
            children: [(0, x.jsx)(`div`, {
              className: `w-12 h-12 overflow-hidden flex-shrink-0`,
              style: {
                background: ne
              },
              children: (0, x.jsx)(`img`, {
                src: e.photo,
                alt: e.prenom,
                className: `w-full h-full object-cover`,
                loading: `lazy`
              })
            }), (0, x.jsxs)(`div`, {
              className: `flex-1 min-w-0`,
              children: [(0, x.jsxs)(`div`, {
                className: `text-white font-bold truncate`,
                style: {
                  fontFamily: `var(--font-display)`,
                  fontSize: 13
                },
                children: [e.prenom, ` `, e.nom]
              }), (0, x.jsxs)(`div`, {
                className: `text-white/30 text-[10px] truncate`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: [e.poste, ` · `, e.age, ` ans · `, e.ville]
              })]
            }), e.verified && (0, x.jsx)(`span`, {
              className: `text-[8px] text-green-400 flex-shrink-0`,
              children: `✓`
            })]
          }, e.id))
        })]
      }), (0, x.jsxs)(`section`, {
        className: `py-10 text-center`,
        children: [(0, x.jsx)(`div`, {
          className: `text-white/15 text-[9px] uppercase tracking-widest mb-4`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Et toi ?`
        }), (0, x.jsxs)(`h2`, {
          className: `text-white uppercase mb-3`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `clamp(24px,3vw,40px)`,
            fontWeight: 800
          },
          children: [`TOI AUSSI,`, (0, x.jsx)(`br`, {}), `MONTRE CE QUE TU `, (0, x.jsx)(`span`, {
            style: {
              color: O
            },
            children: `SAIS FAIRE.`
          })]
        }), (0, x.jsx)(`p`, {
          className: `text-white/35 text-sm mb-8 max-w-md mx-auto`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Crée ton profil sportif et donne de la visibilité à ton parcours.`
        }), (0, x.jsx)(`button`, {
          onClick: () => t(`register`),
          className: `px-8 py-4 text-sm font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
          style: {
            background: E,
            color: `white`,
            fontFamily: `var(--font-body)`
          },
          children: `Créer mon profil sportif`
        })]
      })]
    }), (0, x.jsxs)(`div`, {
      className: `fixed bottom-0 left-0 right-0 z-40 lg:hidden flex`,
      style: {
        background: T,
        borderTop: `1px solid ${j}`,
        paddingBottom: `env(safe-area-inset-bottom)`
      },
      children: [(0, x.jsxs)(`button`, {
        onClick: () => {
          r ? p(!f) : t(`login`);
        },
        className: `flex-1 py-3 flex flex-col items-center gap-1 cursor-pointer`,
        style: {
          color: f ? O : `rgba(255,255,255,0.4)`
        },
        children: [(0, x.jsx)(`svg`, {
          width: `18`,
          height: `18`,
          viewBox: `0 0 24 24`,
          fill: f ? `currentColor` : `none`,
          stroke: `currentColor`,
          strokeWidth: `2`,
          children: (0, x.jsx)(`path`, {
            d: `M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`
          })
        }), (0, x.jsx)(`span`, {
          className: `text-[9px] uppercase`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Favori`
        })]
      }), (0, x.jsxs)(`button`, {
        onClick: () => d(!0),
        className: `flex-1 py-3 flex flex-col items-center gap-1 cursor-pointer text-white/40`,
        children: [(0, x.jsxs)(`svg`, {
          width: `18`,
          height: `18`,
          viewBox: `0 0 24 24`,
          fill: `none`,
          stroke: `currentColor`,
          strokeWidth: `2`,
          children: [(0, x.jsx)(`circle`, {
            cx: `18`,
            cy: `5`,
            r: `3`
          }), (0, x.jsx)(`circle`, {
            cx: `6`,
            cy: `12`,
            r: `3`
          }), (0, x.jsx)(`circle`, {
            cx: `18`,
            cy: `19`,
            r: `3`
          }), (0, x.jsx)(`line`, {
            x1: `8.59`,
            y1: `13.51`,
            x2: `15.42`,
            y2: `17.49`
          }), (0, x.jsx)(`line`, {
            x1: `15.41`,
            y1: `6.51`,
            x2: `8.59`,
            y2: `10.49`
          })]
        }), (0, x.jsx)(`span`, {
          className: `text-[9px] uppercase`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Partager`
        })]
      }), (0, x.jsxs)(`button`, {
        onClick: (e.mineur, r ? () => l(!0) : () => t(`login`)),
        className: `flex-1 py-3 flex flex-col items-center gap-1 cursor-pointer font-bold text-white`,
        style: {
          background: E
        },
        children: [(0, x.jsx)(`svg`, {
          width: `18`,
          height: `18`,
          viewBox: `0 0 24 24`,
          fill: `none`,
          stroke: `currentColor`,
          strokeWidth: `2`,
          children: (0, x.jsx)(`path`, {
            d: `M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.41a2 2 0 0 1 1.99-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 5.18 5.18l.94-1.04a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z`
          })
        }), (0, x.jsx)(`span`, {
          className: `text-[9px] uppercase`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: e.mineur ? `Intérêt` : `Contacter`
        })]
      })]
    }), c && (0, x.jsx)(`div`, {
      className: `fixed inset-0 z-50 flex items-center justify-center px-5`,
      style: {
        background: `rgba(0,10,5,0.9)`,
        backdropFilter: `blur(12px)`
      },
      children: (0, x.jsxs)(`div`, {
        className: `w-full max-w-md p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [e.mineur && (0, x.jsx)(`div`, {
          className: `mb-5 p-4`,
          style: {
            background: `rgba(227,27,35,0.06)`,
            border: `1px solid rgba(227,27,35,0.2)`
          },
          children: (0, x.jsx)(`p`, {
            className: `text-white/50 text-xs leading-relaxed`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Ce profil est protégé. La prise de contact doit passer par le club formateur ou le représentant légal autorisé.`
          })
        }), (0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-1`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 16,
            fontWeight: 700
          },
          children: e.mineur ? `Manifester mon intérêt` : `Contacter`
        }), (0, x.jsxs)(`p`, {
          className: `text-white/30 text-xs mb-5`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [`À : `, e.prenom, ` `, e.nom, ` · `, e.poste, ` · `, e.club]
        }), (0, x.jsx)(`textarea`, {
          value: g,
          onChange: e => _(e.target.value),
          rows: 5,
          placeholder: e.mineur ? `Je souhaite manifester mon intérêt pour ce profil…` : `Bonjour, j'ai consulté votre profil…`,
          className: L,
          style: {
            ...I,
            resize: `none`
          }
        }), (0, x.jsxs)(`div`, {
          className: `flex gap-3 mt-5`,
          children: [(0, x.jsx)(`button`, {
            onClick: () => l(!1),
            className: `flex-1 py-2.5 text-xs text-white/30 cursor-pointer`,
            style: {
              border: `1px solid ${j}`
            },
            children: `Annuler`
          }), (0, x.jsx)(`button`, {
            onClick: () => {
              l(!1), _(``);
            },
            className: `flex-1 py-2.5 text-xs font-bold cursor-pointer`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: `Envoyer`
          })]
        })]
      })
    }), u && (0, x.jsx)(`div`, {
      className: `fixed inset-0 z-50 flex items-center justify-center px-5`,
      style: {
        background: `rgba(0,10,5,0.9)`,
        backdropFilter: `blur(12px)`
      },
      children: (0, x.jsxs)(`div`, {
        className: `w-full max-w-sm p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-5`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 16,
            fontWeight: 700
          },
          children: `Partager le profil`
        }), (0, x.jsxs)(`div`, {
          className: `p-3 mb-5 flex items-center gap-3`,
          style: {
            background: `rgba(255,255,255,0.04)`,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsxs)(`span`, {
            className: `text-white/30 text-xs flex-1 truncate`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: [`/talent/`, `${e.prenom}-${e.nom}`.toLowerCase().replace(` `, `-`)]
          }), (0, x.jsx)(`button`, {
            onClick: () => {
              navigator.clipboard?.writeText(`/talent/${e.prenom}-${e.nom}`.toLowerCase()), y(!0), setTimeout(() => y(!1), 2e3);
            },
            className: `text-[10px] font-bold uppercase cursor-pointer flex-shrink-0`,
            style: {
              color: v ? D : O,
              fontFamily: `var(--font-body)`
            },
            children: v ? `Copié !` : `Copier`
          })]
        }), (0, x.jsx)(`div`, {
          className: `grid grid-cols-2 gap-3 mb-5`,
          children: [{
            label: `WhatsApp`,
            color: `#25D366`
          }, {
            label: `LinkedIn`,
            color: `#0A66C2`
          }, {
            label: `Facebook`,
            color: `#1877F2`
          }, {
            label: `Copier le lien`,
            color: `rgba(255,255,255,0.1)`
          }].map(e => (0, x.jsx)(`button`, {
            className: `py-2.5 text-xs font-semibold cursor-pointer hover:opacity-90`,
            style: {
              background: e.color,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: e.label
          }, e.label))
        }), (0, x.jsx)(`button`, {
          onClick: () => d(!1),
          className: `w-full py-2 text-xs text-white/30 cursor-pointer`,
          style: {
            border: `1px solid ${j}`
          },
          children: `Fermer`
        })]
      })
    }), m && (0, x.jsx)(`div`, {
      className: `fixed inset-0 z-50 flex items-center justify-center px-5`,
      style: {
        background: `rgba(0,10,5,0.9)`,
        backdropFilter: `blur(12px)`
      },
      children: (0, x.jsxs)(`div`, {
        className: `w-full max-w-sm p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-5`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 14,
            fontWeight: 700
          },
          children: `Ajouter à une liste`
        }), (0, x.jsx)(`div`, {
          className: `space-y-2 mb-5`,
          children: [`À observer`, `À contacter`, `U17 Dakar`, `Attaquants`].map(e => (0, x.jsxs)(`button`, {
            onClick: () => h(!1),
            className: `w-full py-3 text-left px-4 text-xs cursor-pointer hover:opacity-80`,
            style: {
              background: ne,
              border: `1px solid ${j}`,
              color: `rgba(255,255,255,0.6)`,
              fontFamily: `var(--font-body)`
            },
            children: [`+ `, e]
          }, e))
        }), (0, x.jsx)(`button`, {
          onClick: () => h(!1),
          className: `w-full py-2 text-xs text-white/30 cursor-pointer`,
          style: {
            border: `1px solid ${j}`
          },
          children: `Fermer`
        })]
      })
    })]
  });
}
function Ue({
  setView: e,
  setSelectedPlayer: t
}) {
  return S(), (0, x.jsx)(`div`, {
    className: `min-h-screen pt-24 pb-24 px-5`,
    style: {
      background: C
    },
    children: (0, x.jsxs)(`div`, {
      className: `max-w-3xl mx-auto`,
      children: [(0, x.jsxs)(`div`, {
        className: `reveal mb-10`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-3`,
          children: [(0, x.jsx)(`div`, {
            className: `w-6 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold tracking-widest uppercase text-white/35`,
            children: `Actualités`
          })]
        }), (0, x.jsx)(`h1`, {
          className: `text-white uppercase`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `clamp(28px,4vw,44px)`,
            fontWeight: 800
          },
          children: `FLUX DE PERFORMANCES`
        })]
      }), (0, x.jsx)(`div`, {
        className: `space-y-4`,
        children: le.map((n, r) => {
          let i = ce.find(e => e.id === n.joueurId);
          return (0, x.jsxs)(`div`, {
            className: `reveal reveal-delay-${Math.min(r + 1, 4)}`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            children: [(0, x.jsxs)(`div`, {
              className: `flex items-center gap-3 px-5 pt-4 pb-3 cursor-pointer`,
              onClick: () => {
                t(i), e(`player`);
              },
              children: [(0, x.jsx)(`img`, {
                src: i.photo,
                alt: i.prenom,
                className: `w-9 h-9 rounded-full object-cover`
              }), (0, x.jsxs)(`div`, {
                className: `flex-1`,
                children: [(0, x.jsxs)(`div`, {
                  className: `text-white text-sm font-semibold`,
                  style: {
                    fontFamily: `var(--font-display)`
                  },
                  children: [i.prenom, ` `, i.nom]
                }), (0, x.jsxs)(`div`, {
                  className: `text-white/30 text-xs`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: [i.poste, ` · `, i.club]
                })]
              }), (0, x.jsx)(de, {
                statut: i.statut
              })]
            }), (0, x.jsxs)(`div`, {
              className: `relative h-48 cursor-pointer group`,
              children: [(0, x.jsx)(`img`, {
                src: n.thumb,
                alt: n.titre,
                className: `w-full h-full object-cover group-hover:scale-105 transition-transform duration-500`
              }), (0, x.jsx)(`div`, {
                className: `absolute inset-0 flex items-center justify-center`,
                style: {
                  background: `rgba(0,0,0,0.4)`
                },
                children: n.type === `video` ? (0, x.jsx)(`div`, {
                  className: `w-12 h-12 rounded-full flex items-center justify-center`,
                  style: {
                    background: `rgba(255,255,255,0.2)`
                  },
                  children: (0, x.jsx)(`svg`, {
                    width: `18`,
                    height: `18`,
                    viewBox: `0 0 24 24`,
                    fill: `white`,
                    children: (0, x.jsx)(`path`, {
                      d: `M8 5v14l11-7z`
                    })
                  })
                }) : (0, x.jsx)(`span`, {
                  style: {
                    fontSize: 28
                  },
                  children: `📊`
                })
              })]
            }), (0, x.jsxs)(`div`, {
              className: `px-5 py-4`,
              children: [(0, x.jsx)(`div`, {
                className: `text-white text-sm font-semibold mb-2`,
                style: {
                  fontFamily: `var(--font-display)`
                },
                children: n.titre
              }), (0, x.jsxs)(`div`, {
                className: `flex items-center justify-between text-[11px] text-white/25`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsxs)(`div`, {
                  className: `flex gap-4`,
                  children: [(0, x.jsxs)(`span`, {
                    children: [n.vues.toLocaleString(`fr-FR`), ` vues`]
                  }), (0, x.jsxs)(`span`, {
                    children: [n.commentaires, ` commentaires`]
                  })]
                }), (0, x.jsx)(`span`, {
                  children: new Date(n.date).toLocaleDateString(`fr-FR`, {
                    day: `numeric`,
                    month: `short`
                  })
                })]
              })]
            })]
          }, n.id);
        })
      })]
    })
  });
}
function We({
  setView: e,
  setLoggedIn: t,
  setRole: n
}) {
  let [r, i] = (0, b.useState)(null),
    [a, o] = (0, b.useState)(1),
    [s, c] = (0, b.useState)({
      prenom: ``,
      nom: ``,
      email: ``,
      password: ``,
      dob: ``,
      nationalite: ``,
      double_nat: ``,
      ville: ``,
      taille: ``,
      poids: ``,
      pied: ``,
      poste: ``,
      postes_sec: ``,
      club: ``,
      division: ``,
      statut: ``,
      licence: ``,
      agence: ``,
      pays: ``,
      nom_club: ``,
      division_club: ``,
      categorie: ``,
      besoins: ``,
      bio: ``
    }),
    l = (e, t) => c(n => ({
      ...n,
      [e]: t
    }));
  if (!r) return (0, x.jsx)(`div`, {
    className: `min-h-screen pt-32 pb-20 px-5 flex items-start justify-center`,
    style: {
      background: C
    },
    children: (0, x.jsxs)(`div`, {
      className: `w-full max-w-xl`,
      children: [(0, x.jsxs)(`div`, {
        className: `mb-10`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-4`,
          children: [(0, x.jsx)(`div`, {
            className: `w-6 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold tracking-widest uppercase text-white/35`,
            children: `Inscription`
          })]
        }), (0, x.jsx)(`h2`, {
          className: `text-white uppercase mb-2`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 30,
            fontWeight: 800
          },
          children: `Je m'inscris en tant que…`
        }), (0, x.jsx)(`p`, {
          className: `text-white/35 text-sm`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Choisis ton profil pour une inscription adaptée à ta situation.`
        })]
      }), (0, x.jsx)(`div`, {
        className: `space-y-3 mb-8`,
        children: [[`joueur`, `Athlète / Sportif`, `Crée ta vitrine, publie tes vidéos et accède aux recruteurs`], [`agent`, `Agent / Recruteur`, `Découvrez des talents, gérez votre watchlist`], [`club`, `Club / Centre de formation`, `Publiez vos besoins et recevez des candidatures`]].map(([e, t, n]) => (0, x.jsx)(`button`, {
          onClick: () => i(e),
          className: `w-full p-5 text-left cursor-pointer transition-all group`,
          style: {
            background: A,
            border: `1px solid ${j}`
          },
          onMouseEnter: e => {
            e.currentTarget.style.borderColor = re;
          },
          onMouseLeave: e => {
            e.currentTarget.style.borderColor = j;
          },
          children: (0, x.jsxs)(`div`, {
            className: `flex items-center justify-between`,
            children: [(0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`div`, {
                className: `text-white uppercase font-bold mb-1`,
                style: {
                  fontFamily: `var(--font-display)`,
                  fontSize: 15
                },
                children: t
              }), (0, x.jsx)(`div`, {
                className: `text-white/35 text-xs`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: n
              })]
            }), (0, x.jsx)(`svg`, {
              width: `16`,
              height: `16`,
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              className: `text-white/20 group-hover:text-white/60 transition-colors flex-shrink-0`,
              children: (0, x.jsx)(`path`, {
                d: `m9 18 6-6-6-6`
              })
            })]
          })
        }, e))
      }), (0, x.jsxs)(`div`, {
        className: `p-4 flex items-start gap-3`,
        style: {
          background: `rgba(255,255,255,0.06)`,
          border: `1px solid rgba(255,255,255,0.12)`
        },
        children: [(0, x.jsxs)(`svg`, {
          width: `14`,
          height: `14`,
          viewBox: `0 0 24 24`,
          fill: `none`,
          stroke: O,
          strokeWidth: `2`,
          className: `flex-shrink-0 mt-0.5`,
          children: [(0, x.jsx)(`path`, {
            d: `M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z`
          }), (0, x.jsx)(`line`, {
            x1: `12`,
            y1: `9`,
            x2: `12`,
            y2: `13`
          }), (0, x.jsx)(`line`, {
            x1: `12`,
            y1: `17`,
            x2: `12.01`,
            y2: `17`
          })]
        }), (0, x.jsxs)(`p`, {
          className: `text-white/40 text-xs leading-relaxed`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [(0, x.jsx)(`strong`, {
            className: `text-white/60`,
            children: `Charte anti-escroquerie :`
          }), ` Aucun agent légitime ne vous demandera de l'argent pour un essai en Europe. Si vous recevez ce type de demande, signalez-le immédiatement.`]
        })]
      })]
    })
  });
  let u = r === `joueur` ? 3 : 2;
  return (0, x.jsx)(`div`, {
    className: `min-h-screen pt-24 pb-20 px-5 flex items-start justify-center`,
    style: {
      background: C
    },
    children: (0, x.jsxs)(`div`, {
      className: `w-full max-w-xl`,
      children: [(0, x.jsx)(`div`, {
        className: `flex items-center gap-2 mb-8`,
        children: Array.from({
          length: u
        }, (e, t) => (0, x.jsxs)(`div`, {
          className: `flex items-center gap-2 flex-1`,
          children: [(0, x.jsx)(`div`, {
            className: `w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0`,
            style: {
              background: a > t + 1 ? E : a === t + 1 ? `white` : A,
              color: a >= t + 1 ? a > t + 1 ? `white` : `black` : `rgba(255,255,255,0.2)`,
              border: a === t + 1 ? `none` : `1px solid ${j}`
            },
            children: a > t + 1 ? `✓` : t + 1
          }), t < u - 1 && (0, x.jsx)(`div`, {
            className: `flex-1 h-px`,
            style: {
              background: a > t + 1 ? E : j
            }
          })]
        }, t))
      }), (0, x.jsxs)(`div`, {
        className: `p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`div`, {
          className: `flex items-center gap-3 mb-6`,
          children: (0, x.jsx)(`button`, {
            onClick: () => {
              a === 1 ? i(null) : o(e => e - 1);
            },
            className: `text-white/25 hover:text-white text-xs cursor-pointer transition-colors uppercase tracking-widest`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `← Retour`
          })
        }), a === 1 && (0, x.jsxs)(`div`, {
          className: `space-y-4`,
          children: [(0, x.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-4`,
            children: [(0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`label`, {
                className: R,
                children: `Prénom`
              }), (0, x.jsx)(`input`, {
                value: s.prenom,
                onChange: e => l(`prenom`, e.target.value),
                placeholder: `Mamadou`,
                className: L,
                style: I
              })]
            }), (0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`label`, {
                className: R,
                children: `Nom`
              }), (0, x.jsx)(`input`, {
                value: s.nom,
                onChange: e => l(`nom`, e.target.value),
                placeholder: `Diop`,
                className: L,
                style: I
              })]
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Email`
            }), (0, x.jsx)(`input`, {
              type: `email`,
              value: s.email,
              onChange: e => l(`email`, e.target.value),
              placeholder: `mamadou@email.com`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Date de naissance`
            }), (0, x.jsx)(`input`, {
              type: `date`,
              value: s.dob,
              onChange: e => l(`dob`, e.target.value),
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Mot de passe`
            }), (0, x.jsx)(`input`, {
              type: `password`,
              value: s.password,
              onChange: e => l(`password`, e.target.value),
              placeholder: `••••••••`,
              className: L,
              style: I
            })]
          })]
        }), a === 2 && r === `joueur` && (0, x.jsxs)(`div`, {
          className: `space-y-4`,
          children: [(0, x.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-4`,
            children: [(0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`label`, {
                className: R,
                children: `Nationalité`
              }), (0, x.jsxs)(`select`, {
                value: s.nationalite,
                onChange: e => l(`nationalite`, e.target.value),
                className: L,
                style: {
                  ...I,
                  cursor: `pointer`
                },
                children: [(0, x.jsx)(`option`, {
                  value: ``,
                  children: `Choisir`
                }), F.map(e => (0, x.jsx)(`option`, {
                  children: e
                }, e))]
              })]
            }), (0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`label`, {
                className: R,
                children: `Double nationalité`
              }), (0, x.jsxs)(`select`, {
                value: s.double_nat,
                onChange: e => l(`double_nat`, e.target.value),
                className: L,
                style: {
                  ...I,
                  cursor: `pointer`
                },
                children: [(0, x.jsx)(`option`, {
                  value: ``,
                  children: `Aucune`
                }), F.map(e => (0, x.jsx)(`option`, {
                  children: e
                }, e))]
              })]
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Région / Ville`
            }), (0, x.jsxs)(`select`, {
              value: s.ville,
              onChange: e => l(`ville`, e.target.value),
              className: L,
              style: {
                ...I,
                cursor: `pointer`
              },
              children: [(0, x.jsx)(`option`, {
                value: ``,
                children: `Choisir`
              }), P.map(e => (0, x.jsx)(`option`, {
                children: e
              }, e))]
            })]
          }), (0, x.jsxs)(`div`, {
            className: `grid grid-cols-3 gap-3`,
            children: [(0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`label`, {
                className: R,
                children: `Taille (cm)`
              }), (0, x.jsx)(`input`, {
                type: `number`,
                value: s.taille,
                onChange: e => l(`taille`, e.target.value),
                placeholder: `178`,
                className: L,
                style: I
              })]
            }), (0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`label`, {
                className: R,
                children: `Poids (kg)`
              }), (0, x.jsx)(`input`, {
                type: `number`,
                value: s.poids,
                onChange: e => l(`poids`, e.target.value),
                placeholder: `72`,
                className: L,
                style: I
              })]
            }), (0, x.jsxs)(`div`, {
              children: [(0, x.jsx)(`label`, {
                className: R,
                children: `Pied fort`
              }), (0, x.jsxs)(`select`, {
                value: s.pied,
                onChange: e => l(`pied`, e.target.value),
                className: L,
                style: {
                  ...I,
                  cursor: `pointer`
                },
                children: [(0, x.jsx)(`option`, {
                  value: ``,
                  children: `-`
                }), (0, x.jsx)(`option`, {
                  children: `Droit`
                }), (0, x.jsx)(`option`, {
                  children: `Gauche`
                }), (0, x.jsx)(`option`, {
                  children: `Ambidextre`
                })]
              })]
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Poste principal`
            }), (0, x.jsxs)(`select`, {
              value: s.poste,
              onChange: e => l(`poste`, e.target.value),
              className: L,
              style: {
                ...I,
                cursor: `pointer`
              },
              children: [(0, x.jsx)(`option`, {
                value: ``,
                children: `Choisir`
              }), oe.map(e => (0, x.jsx)(`option`, {
                children: e
              }, e))]
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Club actuel`
            }), (0, x.jsx)(`input`, {
              value: s.club,
              onChange: e => l(`club`, e.target.value),
              placeholder: `ASC Jaraaf, Génération Foot…`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Division / Niveau`
            }), (0, x.jsxs)(`select`, {
              value: s.division,
              onChange: e => l(`division`, e.target.value),
              className: L,
              style: {
                ...I,
                cursor: `pointer`
              },
              children: [(0, x.jsx)(`option`, {
                value: ``,
                children: `Choisir`
              }), se.map(e => (0, x.jsx)(`option`, {
                children: e
              }, e))]
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Statut contractuel`
            }), (0, x.jsxs)(`select`, {
              value: s.statut,
              onChange: e => l(`statut`, e.target.value),
              className: L,
              style: {
                ...I,
                cursor: `pointer`
              },
              children: [(0, x.jsx)(`option`, {
                value: ``,
                children: `Choisir`
              }), (0, x.jsx)(`option`, {
                children: `Sous contrat`
              }), (0, x.jsx)(`option`, {
                children: `Agent libre`
              }), (0, x.jsx)(`option`, {
                children: `Recherche un agent`
              })]
            })]
          })]
        }), a === 3 && r === `joueur` && (0, x.jsxs)(`div`, {
          className: `space-y-5`,
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Bio / Présentation`
            }), (0, x.jsx)(`textarea`, {
              value: s.bio,
              onChange: e => l(`bio`, e.target.value),
              placeholder: `Mon parcours, mes atouts, mes ambitions…`,
              rows: 4,
              className: L,
              style: {
                ...I,
                resize: `none`
              }
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Liens vidéos (YouTube / TikTok / Vimeo)`
            }), (0, x.jsx)(`input`, {
              value: s.postes_sec,
              onChange: e => l(`postes_sec`, e.target.value),
              placeholder: `https://youtube.com/watch?v=…`,
              className: L,
              style: I
            })]
          }), (0, x.jsx)(`div`, {
            className: `flex flex-col items-center justify-center py-10 cursor-pointer`,
            style: {
              border: `1px dashed rgba(255,255,255,0.12)`
            },
            children: (0, x.jsx)(`span`, {
              className: `text-white/20 text-xs uppercase tracking-widest`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Photo de profil — JPG, PNG max 5 Mo`
            })
          })]
        }), a === 2 && r === `agent` && (0, x.jsxs)(`div`, {
          className: `space-y-4`,
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Numéro de licence (FIFA / Fédération)`
            }), (0, x.jsx)(`input`, {
              value: s.licence,
              onChange: e => l(`licence`, e.target.value),
              placeholder: `FIFA-2024-XXXXX`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Nom de l'agence`
            }), (0, x.jsx)(`input`, {
              value: s.agence,
              onChange: e => l(`agence`, e.target.value),
              placeholder: `Elite Sports Management`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Pays couverts`
            }), (0, x.jsx)(`input`, {
              value: s.pays,
              onChange: e => l(`pays`, e.target.value),
              placeholder: `France, Belgique, Sénégal…`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            className: `p-4 flex items-start gap-3`,
            style: {
              background: `rgba(227,27,35,0.06)`,
              border: `1px solid rgba(227,27,35,0.2)`
            },
            children: [(0, x.jsx)(`svg`, {
              width: `12`,
              height: `12`,
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: k,
              strokeWidth: `2`,
              className: `flex-shrink-0 mt-0.5`,
              children: (0, x.jsx)(`path`, {
                d: `M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z`
              })
            }), (0, x.jsx)(`p`, {
              className: `text-white/35 text-xs`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Tout contact direct vers un athlète de moins de 18 ans est bloqué, quelle que soit votre licence. Les échanges doivent passer par le club ou le tuteur légal.`
            })]
          })]
        }), a === 2 && r === `club` && (0, x.jsxs)(`div`, {
          className: `space-y-4`,
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Nom officiel`
            }), (0, x.jsx)(`input`, {
              value: s.nom_club,
              onChange: e => l(`nom_club`, e.target.value),
              placeholder: `ASC Jaraaf`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Division`
            }), (0, x.jsxs)(`select`, {
              value: s.division_club,
              onChange: e => l(`division_club`, e.target.value),
              className: L,
              style: {
                ...I,
                cursor: `pointer`
              },
              children: [(0, x.jsx)(`option`, {
                value: ``,
                children: `Choisir`
              }), se.map(e => (0, x.jsx)(`option`, {
                children: e
              }, e))]
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Catégorie`
            }), (0, x.jsxs)(`select`, {
              value: s.categorie,
              onChange: e => l(`categorie`, e.target.value),
              className: L,
              style: {
                ...I,
                cursor: `pointer`
              },
              children: [(0, x.jsx)(`option`, {
                value: ``,
                children: `Choisir`
              }), (0, x.jsx)(`option`, {
                children: `Senior`
              }), (0, x.jsx)(`option`, {
                children: `U23`
              }), (0, x.jsx)(`option`, {
                children: `U19`
              }), (0, x.jsx)(`option`, {
                children: `U17`
              }), (0, x.jsx)(`option`, {
                children: `U15`
              }), (0, x.jsx)(`option`, {
                children: `Féminin`
              })]
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Besoins de recrutement`
            }), (0, x.jsx)(`textarea`, {
              value: s.besoins,
              onChange: e => l(`besoins`, e.target.value),
              placeholder: `Nous recherchons un avant-centre de 18-22 ans…`,
              rows: 4,
              className: L,
              style: {
                ...I,
                resize: `none`
              }
            })]
          })]
        }), (0, x.jsx)(`button`, {
          onClick: () => {
            a < u ? o(e => e + 1) : (t(!0), n(r), e(`dashboard`));
          },
          className: `w-full mt-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-all`,
          style: {
            background: E,
            color: `white`,
            fontFamily: `var(--font-body)`
          },
          children: a < u ? `Continuer →` : `Créer mon profil ✓`
        })]
      }), (0, x.jsxs)(`p`, {
        className: `text-center text-white/20 text-xs mt-5`,
        style: {
          fontFamily: `var(--font-body)`
        },
        children: [`Déjà inscrit ? `, (0, x.jsx)(`button`, {
          onClick: () => e(`login`),
          className: `text-white/50 hover:text-white cursor-pointer transition-colors`,
          children: `Se connecter`
        })]
      })]
    })
  });
}
function Ge({
  setView: e,
  setLoggedIn: t,
  setRole: n
}) {
  let [r, i] = (0, b.useState)(``),
    [a, o] = (0, b.useState)(``);
  return (0, x.jsx)(`div`, {
    className: `min-h-screen pt-32 pb-20 px-5 flex items-start justify-center`,
    style: {
      background: C
    },
    children: (0, x.jsxs)(`div`, {
      className: `w-full max-w-md`,
      children: [(0, x.jsxs)(`div`, {
        className: `mb-10`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-4`,
          children: [(0, x.jsx)(`div`, {
            className: `w-6 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold tracking-widest uppercase text-white/35`,
            children: `Connexion`
          })]
        }), (0, x.jsx)(`h2`, {
          className: `text-white uppercase`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 28,
            fontWeight: 800
          },
          children: `Accéder à mon espace`
        })]
      }), (0, x.jsxs)(`div`, {
        className: `p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsxs)(`div`, {
          className: `space-y-4`,
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Email`
            }), (0, x.jsx)(`input`, {
              type: `email`,
              value: r,
              onChange: e => i(e.target.value),
              placeholder: `ton@email.com`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Mot de passe`
            }), (0, x.jsx)(`input`, {
              type: `password`,
              value: a,
              onChange: e => o(e.target.value),
              placeholder: `••••••••`,
              className: L,
              style: I
            })]
          })]
        }), (0, x.jsx)(`button`, {
          onClick: () => {
            t(!0), n(`joueur`), e(`dashboard`);
          },
          className: `w-full mt-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
          style: {
            background: E,
            color: `white`,
            fontFamily: `var(--font-body)`
          },
          children: `Se connecter`
        }), (0, x.jsxs)(`p`, {
          className: `text-center text-white/20 text-xs mt-5`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [`Pas encore inscrit ? `, (0, x.jsx)(`button`, {
            onClick: () => e(`register`),
            className: `text-white/50 hover:text-white cursor-pointer`,
            children: `Créer un profil`
          })]
        })]
      })]
    })
  });
}
function Ke({
  setView: e,
  setLoggedIn: t,
  role: n
}) {
  let [r, i] = (0, b.useState)(`overview`),
    a = ce[0],
    o = ce.filter(e => [1, 3, 5].includes(e.id)),
    s = n === `agent` ? [[`overview`, `Tableau de bord`], [`watchlist`, `Watchlist`], [`messagerie`, `Messagerie`]] : [[`overview`, `Tableau de bord`], [`videos`, `Mes vidéos`], [`upload`, `Uploader`], [`messagerie`, `Messagerie`]];
  return (0, x.jsx)(`div`, {
    className: `min-h-screen pt-20 pb-24 px-5`,
    style: {
      background: C
    },
    children: (0, x.jsxs)(`div`, {
      className: `max-w-6xl mx-auto`,
      children: [(0, x.jsxs)(`div`, {
        className: `flex items-center justify-between py-8 mb-8`,
        style: {
          borderBottom: `1px solid ${j}`
        },
        children: [(0, x.jsxs)(`div`, {
          children: [(0, x.jsx)(`div`, {
            className: `text-white/25 text-[10px] uppercase tracking-widest mb-1`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: n === `joueur` ? `Athlète` : n === `agent` ? `Agent / Recruteur` : `Club`
          }), (0, x.jsxs)(`h1`, {
            className: `text-white uppercase`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 26,
              fontWeight: 800
            },
            children: [a.prenom, ` `, a.nom]
          })]
        }), (0, x.jsx)(`button`, {
          onClick: () => {
            t(!1), e(`home`);
          },
          className: `text-xs text-white/20 hover:text-white uppercase tracking-widest cursor-pointer`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Déconnexion`
        })]
      }), (0, x.jsx)(`div`, {
        className: `flex gap-0.5 mb-10 p-1 overflow-x-auto`,
        style: {
          background: A,
          width: `fit-content`
        },
        children: s.map(([e, t]) => (0, x.jsx)(`button`, {
          onClick: () => i(e),
          className: `px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${r === e ? `bg-white text-black` : `text-white/30 hover:text-white`}`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: t
        }, e))
      }), r === `overview` && (0, x.jsxs)(`div`, {
        children: [(0, x.jsx)(`div`, {
          className: `grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8`,
          children: [{
            l: `Vues vidéos`,
            v: `6 924`,
            c: `white`
          }, {
            l: `Vidéos`,
            v: `2`,
            c: D
          }, {
            l: `Visites profil`,
            v: `183`,
            c: O
          }, {
            l: `Messages reçus`,
            v: `4`,
            c: `rgba(255,255,255,0.6)`
          }].map(e => (0, x.jsxs)(`div`, {
            className: `p-5`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            children: [(0, x.jsx)(`div`, {
              className: `font-black leading-none mb-2`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 34,
                color: e.c
              },
              children: e.v
            }), (0, x.jsx)(`div`, {
              className: `text-white/25 text-[10px] uppercase tracking-widest`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: e.l
            })]
          }, e.l))
        }), (0, x.jsxs)(`div`, {
          className: `p-5 flex items-center gap-4 mb-6`,
          style: {
            background: A,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsx)(`img`, {
            src: a.photo,
            alt: a.prenom,
            className: `w-14 h-14 object-cover flex-shrink-0`
          }), (0, x.jsxs)(`div`, {
            className: `flex-1`,
            children: [(0, x.jsxs)(`div`, {
              className: `text-white uppercase font-bold mb-1`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 15
              },
              children: [a.prenom, ` `, a.nom]
            }), (0, x.jsxs)(`div`, {
              className: `text-white/30 text-xs`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [a.poste, ` · `, a.club, ` · `, a.taille, `cm · Pied `, a.pied.toLowerCase()]
            })]
          }), (0, x.jsx)(de, {
            statut: a.statut
          })]
        }), (0, x.jsxs)(`div`, {
          className: `p-5`,
          style: {
            background: A,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsx)(`div`, {
            className: `text-white uppercase font-bold mb-2`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 13
            },
            children: `Booster mon profil`
          }), (0, x.jsx)(`p`, {
            className: `text-white/30 text-xs mb-4`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Mets ton profil en avant pendant 7 jours. Visible en priorité par les recruteurs.`
          }), (0, x.jsx)(`div`, {
            className: `flex flex-wrap gap-3`,
            children: [[`Wave`, `500 FCFA / semaine`, `#0071E3`], [`Orange Money`, `1 000 FCFA / semaine`, `#FF6600`]].map(([e, t, n]) => (0, x.jsxs)(`button`, {
              className: `px-5 py-2.5 text-xs font-bold cursor-pointer hover:opacity-90`,
              style: {
                background: n,
                color: `white`,
                fontFamily: `var(--font-body)`
              },
              children: [e, ` — `, t]
            }, e))
          })]
        })]
      }), r === `watchlist` && (0, x.jsxs)(`div`, {
        className: `space-y-3`,
        children: [(0, x.jsx)(`p`, {
          className: `text-white/25 text-xs mb-5 uppercase tracking-widest`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Talerts sauvegardés — notifié à chaque mise à jour`
        }), o.map(e => (0, x.jsxs)(`div`, {
          className: `p-4 flex items-center gap-4`,
          style: {
            background: A,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsx)(`img`, {
            src: e.photo,
            alt: e.prenom,
            className: `w-11 h-11 object-cover flex-shrink-0`
          }), (0, x.jsxs)(`div`, {
            className: `flex-1`,
            children: [(0, x.jsxs)(`div`, {
              className: `text-white font-bold text-sm`,
              style: {
                fontFamily: `var(--font-display)`
              },
              children: [e.prenom, ` `, e.nom]
            }), (0, x.jsxs)(`div`, {
              className: `text-white/30 text-xs`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [e.poste, ` · `, e.club, ` · `, e.age, ` ans`]
            })]
          }), (0, x.jsx)(de, {
            statut: e.statut
          }), e.mineur && (0, x.jsx)(`span`, {
            className: `text-[9px] px-1.5 py-0.5 font-bold uppercase`,
            style: {
              background: k,
              color: `white`
            },
            children: `-18`
          }), (0, x.jsx)(`button`, {
            className: `text-[10px] text-white/20 hover:text-red-400 cursor-pointer uppercase tracking-widest`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Retirer`
          })]
        }, e.id))]
      }), r === `videos` && (0, x.jsx)(`div`, {
        className: `grid sm:grid-cols-2 gap-4`,
        children: a.videos.map(e => (0, x.jsxs)(`div`, {
          style: {
            background: A,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsxs)(`div`, {
            className: `relative h-44`,
            children: [(0, x.jsx)(`img`, {
              src: e.thumb,
              alt: e.titre,
              className: `w-full h-full object-cover`
            }), (0, x.jsx)(`div`, {
              className: `absolute inset-0 flex items-center justify-center`,
              style: {
                background: `rgba(0,0,0,0.4)`
              },
              children: (0, x.jsx)(`div`, {
                className: `w-10 h-10 rounded-full flex items-center justify-center`,
                style: {
                  background: `rgba(255,255,255,0.2)`
                },
                children: (0, x.jsx)(`svg`, {
                  width: `14`,
                  height: `14`,
                  viewBox: `0 0 24 24`,
                  fill: `white`,
                  children: (0, x.jsx)(`path`, {
                    d: `M8 5v14l11-7z`
                  })
                })
              })
            })]
          }), (0, x.jsxs)(`div`, {
            className: `p-4 flex items-center justify-between`,
            children: [(0, x.jsx)(`div`, {
              className: `text-white text-sm font-semibold`,
              style: {
                fontFamily: `var(--font-display)`
              },
              children: e.titre
            }), (0, x.jsx)(`button`, {
              className: `text-[10px] text-red-400 cursor-pointer uppercase tracking-widest`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Suppr.`
            })]
          })]
        }, e.id))
      }), r === `upload` && (0, x.jsxs)(`div`, {
        className: `max-w-lg p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-6`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 18,
            fontWeight: 700
          },
          children: `Uploader une vidéo`
        }), (0, x.jsx)(`p`, {
          className: `text-white/25 text-xs mb-6`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Les vidéos sont automatiquement compressées pour économiser votre connexion.`
        }), (0, x.jsxs)(`div`, {
          className: `space-y-4`,
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Titre`
            }), (0, x.jsx)(`input`, {
              placeholder: `Buts de la saison 2025…`,
              className: L,
              style: I
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`label`, {
              className: R,
              children: `Lien vidéo (YouTube / TikTok / Vimeo)`
            }), (0, x.jsx)(`input`, {
              placeholder: `https://youtube.com/watch?v=…`,
              className: L,
              style: I
            })]
          }), (0, x.jsx)(`div`, {
            className: `flex flex-col items-center justify-center py-10 cursor-pointer hover:bg-white/5 transition-colors`,
            style: {
              border: `1px dashed rgba(255,255,255,0.1)`
            },
            children: (0, x.jsx)(`div`, {
              className: `text-white/15 text-xs uppercase tracking-widest`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Ou importer directement · MP4, MOV max 500 Mo`
            })
          }), (0, x.jsx)(`button`, {
            className: `w-full py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: `Publier la vidéo`
          })]
        })]
      }), r === `messagerie` && (0, x.jsxs)(`div`, {
        className: `p-8 max-w-lg`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-4`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 16,
            fontWeight: 700
          },
          children: `Messagerie`
        }), (0, x.jsxs)(`div`, {
          className: `p-3 mb-4 flex items-start gap-2`,
          style: {
            background: `rgba(0,0,0,0.3)`
          },
          children: [(0, x.jsxs)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: E,
            strokeWidth: `2`,
            className: `flex-shrink-0 mt-0.5`,
            children: [(0, x.jsx)(`rect`, {
              x: `3`,
              y: `11`,
              width: `18`,
              height: `11`,
              rx: `2`
            }), (0, x.jsx)(`path`, {
              d: `M7 11V7a5 5 0 0 1 10 0v4`
            })]
          }), (0, x.jsx)(`p`, {
            className: `text-white/30 text-xs`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Tout contact direct vers un athlète de moins de 18 ans est bloqué. Passez par le club formateur ou le tuteur légal.`
          })]
        }), (0, x.jsx)(`p`, {
          className: `text-white/15 text-xs uppercase tracking-widest`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Aucun message pour le moment.`
        })]
      })]
    })
  });
}
var qe = [{
    id: 1,
    type: `Détection`,
    titre: `Détection U17 — Avant-centres & Ailiers`,
    structure: `Académie Teranga Démo`,
    verified: !0,
    sport: `Football`,
    ville: `Thiès`,
    region: `Thiès`,
    date: `15 octobre 2026`,
    dateLimite: `10 octobre 2026`,
    age: `16–17 ans`,
    niveau: `Académie / Division régionale`,
    places: 20,
    statut: `Ouverte`,
    postes: [`Avant-centre`, `Ailier droit`, `Ailier gauche`],
    description: `Détection ouverte aux talents U17 de la région de Thiès et au-delà. Les candidats sélectionnés pourront intégrer le programme de formation de l'académie.`,
    conditions: [`Profil sportif complété`, `Au moins une vidéo publiée`, `Être âgé de 16 ou 17 ans`, `Disponible le jour de la détection`],
    demo: !0
  }, {
    id: 2,
    type: `Tournoi`,
    titre: `Tournoi Espoirs U18 — Dakar`,
    structure: `Fédération de démonstration`,
    verified: !1,
    sport: `Football`,
    ville: `Dakar`,
    region: `Dakar`,
    date: `22–24 novembre 2026`,
    dateLimite: `15 novembre 2026`,
    age: `U18`,
    niveau: `Amateur / Navétanes`,
    places: null,
    statut: `Ouverte`,
    postes: [`Tous postes`],
    description: `Tournoi régional réservé aux équipes U18. Inscriptions par club uniquement. Chaque joueur doit disposer d'un profil sportif TERANGA TALENTS.`,
    conditions: [`Inscription par club`, `Profil sportif enregistré`, `Moins de 18 ans au 1er janvier 2026`],
    demo: !0
  }, {
    id: 3,
    type: `Stage`,
    titre: `Stage intensif — Gardiens de but`,
    structure: `Centre de formation de démonstration`,
    verified: !1,
    sport: `Football`,
    ville: `Dakar`,
    region: `Dakar`,
    date: `5–7 décembre 2026`,
    dateLimite: `28 novembre 2026`,
    age: `15–20 ans`,
    niveau: `Tous niveaux`,
    places: 12,
    statut: `Ouverte`,
    postes: [`Gardien`],
    description: `Stage de perfectionnement de 3 jours dédié aux gardiens de but. Travail technique, vidéo et coaching individuel.`,
    conditions: [`Poste : Gardien de but`, `Profil complété à au moins 60%`, `Au moins une vidéo publiée`],
    demo: !0
  }, {
    id: 4,
    type: `Recrutement`,
    titre: `Recrutement — Milieux défensifs U20`,
    structure: `Club de démonstration Dakar`,
    verified: !0,
    sport: `Football`,
    ville: `Dakar`,
    region: `Dakar`,
    date: `Continu — novembre 2026`,
    dateLimite: `30 novembre 2026`,
    age: `18–20 ans`,
    niveau: `Ligue 1 / Ligue 2 Sénégal`,
    places: 3,
    statut: `Bientôt clôturée`,
    postes: [`Milieu défensif`, `Milieu central`],
    description: `Recrutement actif pour renforcer l'entrejeu. Profils U20 prioritaires. Essai possible sur dossier.`,
    conditions: [`18 à 20 ans`, `Poste : Milieu défensif ou central`, `Statut : Libre ou en fin de contrat`, `Profil vérifié souhaité`],
    demo: !0
  }, {
    id: 5,
    type: `Programme`,
    titre: `Programme Espoirs Athlétisme — Saint-Louis`,
    structure: `Ligue régionale de démonstration`,
    verified: !1,
    sport: `Athlétisme`,
    ville: `Saint-Louis`,
    region: `Saint-Louis`,
    date: `Janvier 2027`,
    dateLimite: `15 décembre 2026`,
    age: `13–18 ans`,
    niveau: `Académie / Formation`,
    places: 30,
    statut: `Ouverte`,
    postes: [`Sprint`, `Demi-fond`, `Saut en longueur`],
    description: `Programme de détection et formation pour jeunes athlètes de la région de Saint-Louis.`,
    conditions: [`13 à 18 ans`, `Résider dans la région de Saint-Louis`, `Profil sportif créé`],
    demo: !0
  }, {
    id: 6,
    type: `Essai`,
    titre: `Essai — Défenseurs centraux seniors`,
    structure: `Club professionnel de démonstration`,
    verified: !0,
    sport: `Football`,
    ville: `Ziguinchor`,
    region: `Ziguinchor`,
    date: `8 novembre 2026`,
    dateLimite: `5 novembre 2026`,
    age: `20–26 ans`,
    niveau: `Semi-pro / Pro`,
    places: 5,
    statut: `Terminée`,
    postes: [`Défenseur central`],
    description: `Essai pour renforcer la défense. Profils seniors expérimentés recherchés.`,
    conditions: [`20 à 26 ans`, `Poste : Défenseur central`, `Expérience en Ligue 1 ou semi-pro`],
    demo: !0
  }],
  Je = [`Détection`, `Essai`, `Recrutement`, `Tournoi`, `Stage`, `Camp`, `Programme`];
function Ye(e) {
  return e === `Ouverte` ? {
    bg: `rgba(89,199,73,0.12)`,
    color: D
  } : e === `Bientôt clôturée` ? {
    bg: `rgba(255,165,0,0.12)`,
    color: `#FFA500`
  } : {
    bg: `rgba(255,255,255,0.05)`,
    color: `rgba(255,255,255,0.3)`
  };
}
function Xe({
  type: e
}) {
  let t = {
    Détection: E,
    Essai: D,
    Recrutement: `#3b82f6`,
    Tournoi: `#8b5cf6`,
    Stage: `#f59e0b`,
    Camp: `#06b6d4`,
    Programme: `#ec4899`
  };
  return (0, x.jsx)(`span`, {
    className: `text-[9px] font-bold uppercase tracking-widest px-2 py-0.5`,
    style: {
      background: `${t[e]}18`,
      color: t[e] ?? E,
      fontFamily: `var(--font-body)`
    },
    children: e
  });
}
function Ze({
  statut: e
}) {
  let t = Ye(e);
  return (0, x.jsx)(`span`, {
    className: `text-[9px] font-bold uppercase tracking-widest px-2 py-0.5`,
    style: {
      background: t.bg,
      color: t.color,
      border: `1px solid ${t.color}30`,
      fontFamily: `var(--font-body)`
    },
    children: e
  });
}
function Qe({
  opp: e,
  onClick: t,
  onSave: n,
  saved: r,
  loggedIn: i
}) {
  let [a, o] = (0, b.useState)(!1);
  return (0, x.jsxs)(`article`, {
    className: `flex flex-col cursor-pointer overflow-hidden`,
    onMouseEnter: () => o(!0),
    onMouseLeave: () => o(!1),
    onClick: t,
    style: {
      background: A,
      border: a ? `1px solid rgba(255,255,255,0.18)` : `1px solid ${j}`,
      transform: a ? `translateY(-3px)` : `none`,
      transition: `all 0.2s ease`,
      boxShadow: a ? `0 12px 40px rgba(0,0,0,0.35)` : `none`
    },
    children: [(0, x.jsxs)(`div`, {
      className: `p-5 flex-1`,
      children: [(0, x.jsxs)(`div`, {
        className: `flex items-start justify-between gap-3 mb-3`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-2 flex-wrap`,
          children: [(0, x.jsx)(Xe, {
            type: e.type
          }), e.demo && (0, x.jsx)(`span`, {
            className: `text-[8px] uppercase tracking-widest px-1.5 py-0.5`,
            style: {
              background: `rgba(255,255,255,0.04)`,
              color: `rgba(255,255,255,0.2)`,
              fontFamily: `var(--font-body)`
            },
            children: `Démo`
          })]
        }), (0, x.jsx)(`button`, {
          onClick: e => {
            e.stopPropagation(), i ? n() : t();
          },
          title: r ? `Retirer des favoris` : `Sauvegarder`,
          className: `flex-shrink-0 cursor-pointer transition-colors`,
          style: {
            color: r ? D : `rgba(255,255,255,0.25)`
          },
          children: (0, x.jsx)(`svg`, {
            width: `14`,
            height: `14`,
            viewBox: `0 0 24 24`,
            fill: r ? `currentColor` : `none`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            children: (0, x.jsx)(`path`, {
              d: `m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`
            })
          })
        })]
      }), (0, x.jsx)(`h3`, {
        className: `text-white font-bold mb-1 leading-tight`,
        style: {
          fontFamily: `var(--font-display)`,
          fontSize: 15
        },
        children: e.titre
      }), (0, x.jsxs)(`div`, {
        className: `text-white/40 text-xs mb-4 flex items-center gap-1.5`,
        style: {
          fontFamily: `var(--font-body)`
        },
        children: [e.structure, e.verified && (0, x.jsx)(`span`, {
          className: `text-[8px] font-bold`,
          style: {
            color: D
          },
          children: `✓`
        })]
      }), (0, x.jsx)(`div`, {
        className: `space-y-1.5 mb-4`,
        children: [{
          icon: `⚽`,
          v: e.sport
        }, {
          icon: `📍`,
          v: `${e.ville} · ${e.region}`
        }, {
          icon: `📅`,
          v: e.date
        }, {
          icon: `👤`,
          v: e.age
        }].map(e => (0, x.jsxs)(`div`, {
          className: `flex items-center gap-2 text-xs text-white/50`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [(0, x.jsx)(`span`, {
            className: `opacity-50 w-4 text-center text-[11px]`,
            children: e.icon
          }), (0, x.jsx)(`span`, {
            children: e.v
          })]
        }, e.v))
      }), (0, x.jsxs)(`div`, {
        className: `pt-3 flex items-center justify-between`,
        style: {
          borderTop: `1px solid ${j}`
        },
        children: [(0, x.jsx)(Ze, {
          statut: e.statut
        }), e.dateLimite && e.statut !== `Terminée` && (0, x.jsxs)(`span`, {
          className: `text-[9px] text-white/25`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [`Clôture : `, e.dateLimite]
        })]
      })]
    }), (0, x.jsx)(`div`, {
      className: `px-5 pb-4`,
      children: (0, x.jsxs)(`div`, {
        className: `flex items-center justify-between`,
        children: [(0, x.jsx)(`span`, {
          className: `text-xs font-semibold uppercase tracking-widest transition-colors`,
          style: {
            color: a ? O : `rgba(255,255,255,0.35)`,
            fontFamily: `var(--font-body)`
          },
          children: `Voir l'opportunité →`
        }), e.places && (0, x.jsxs)(`span`, {
          className: `text-[9px] text-white/25`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [e.places, ` places`]
        })]
      })
    })]
  });
}
function $e({
  setView: e,
  setSelectedOpp: t,
  loggedIn: n,
  role: r
}) {
  S();
  let [i, a] = (0, b.useState)(``),
    [o, s] = (0, b.useState)(`Toutes`),
    [c, l] = (0, b.useState)(``),
    [u, d] = (0, b.useState)(``),
    [f, p] = (0, b.useState)(``),
    [m, h] = (0, b.useState)(`pertinence`),
    [g, _] = (0, b.useState)(!1),
    [v, y] = (0, b.useState)([]),
    ee = e => y(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]),
    te = [...qe.filter(e => !(i && !`${e.titre} ${e.structure} ${e.ville} ${e.sport}`.toLowerCase().includes(i.toLowerCase()) || o !== `Toutes` && e.type !== o || c && e.region !== c || u && e.sport !== u || f && e.statut !== f))].sort((e, t) => m === `date-proche` ? e.date.localeCompare(t.date) : m === `limite` ? e.dateLimite.localeCompare(t.dateLimite) : m === `recentes` ? t.id - e.id : 0),
    k = [c, u, f].filter(Boolean).length,
    ne = () => (0, x.jsxs)(`div`, {
      className: `space-y-6`,
      children: [(0, x.jsxs)(`div`, {
        children: [(0, x.jsx)(`div`, {
          className: `text-[9px] font-bold uppercase tracking-widest mb-2 text-white/30`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Sport`
        }), (0, x.jsx)(`div`, {
          className: `flex flex-wrap gap-2`,
          children: [`Football`, `Basketball`, `Athlétisme`, `Lutte`, `Natation`].map(e => (0, x.jsx)(`button`, {
            onClick: () => d(u === e ? `` : e),
            className: `text-[11px] px-3 py-1.5 cursor-pointer transition-all`,
            style: {
              fontFamily: `var(--font-body)`,
              background: u === e ? `rgba(89,199,73,0.12)` : `rgba(255,255,255,0.04)`,
              border: `1px solid ${u === e ? D + `50` : j}`,
              color: u === e ? D : `rgba(255,255,255,0.45)`
            },
            children: e
          }, e))
        })]
      }), (0, x.jsxs)(`div`, {
        children: [(0, x.jsx)(`div`, {
          className: `text-[9px] font-bold uppercase tracking-widest mb-2 text-white/30`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Région`
        }), (0, x.jsx)(`div`, {
          className: `flex flex-wrap gap-2`,
          children: P.map(e => (0, x.jsx)(`button`, {
            onClick: () => l(c === e ? `` : e),
            className: `text-[11px] px-3 py-1.5 cursor-pointer transition-all`,
            style: {
              fontFamily: `var(--font-body)`,
              background: c === e ? `rgba(89,199,73,0.12)` : `rgba(255,255,255,0.04)`,
              border: `1px solid ${c === e ? D + `50` : j}`,
              color: c === e ? D : `rgba(255,255,255,0.45)`
            },
            children: e
          }, e))
        })]
      }), (0, x.jsxs)(`div`, {
        children: [(0, x.jsx)(`div`, {
          className: `text-[9px] font-bold uppercase tracking-widest mb-2 text-white/30`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Statut`
        }), (0, x.jsx)(`div`, {
          className: `flex flex-wrap gap-2`,
          children: [`Ouverte`, `Bientôt clôturée`, `Terminée`].map(e => (0, x.jsx)(`button`, {
            onClick: () => p(f === e ? `` : e),
            className: `text-[11px] px-3 py-1.5 cursor-pointer transition-all`,
            style: {
              fontFamily: `var(--font-body)`,
              background: f === e ? `rgba(89,199,73,0.12)` : `rgba(255,255,255,0.04)`,
              border: `1px solid ${f === e ? D + `50` : j}`,
              color: f === e ? D : `rgba(255,255,255,0.45)`
            },
            children: e
          }, e))
        })]
      }), k > 0 && (0, x.jsx)(`button`, {
        onClick: () => {
          l(``), d(``), p(``);
        },
        className: `text-[10px] uppercase tracking-widest cursor-pointer text-white/30 hover:text-white transition-colors`,
        style: {
          fontFamily: `var(--font-body)`
        },
        children: `Réinitialiser les filtres`
      })]
    });
  return (0, x.jsxs)(`div`, {
    className: `min-h-screen`,
    style: {
      background: C
    },
    children: [(0, x.jsx)(`div`, {
      className: `pt-24 pb-12 px-6`,
      style: {
        background: w
      },
      children: (0, x.jsxs)(`div`, {
        className: `max-w-4xl mx-auto`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-5`,
          children: [(0, x.jsx)(`div`, {
            className: `w-5 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`span`, {
            className: `text-[10px] font-semibold tracking-widest uppercase text-white/35`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Moteur d'opportunités`
          })]
        }), (0, x.jsxs)(`h1`, {
          className: `text-white uppercase mb-3`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `clamp(32px,5vw,64px)`,
            fontWeight: 800,
            lineHeight: .95
          },
          children: [`TROUVE`, (0, x.jsx)(`br`, {}), `TA PROCHAINE`, (0, x.jsx)(`br`, {}), `OPPORTUNITÉ.`]
        }), (0, x.jsx)(`p`, {
          className: `text-white/40 text-sm leading-relaxed mb-8 max-w-lg`,
          style: {
            fontFamily: `var(--font-body)`,
            fontWeight: 300
          },
          children: `Détections, essais, tournois, stages et recrutements sportifs au Sénégal et ailleurs.`
        }), (0, x.jsxs)(`div`, {
          className: `flex max-w-2xl`,
          style: {
            border: `1px solid rgba(255,255,255,0.12)`,
            background: `rgba(0,0,0,0.25)`
          },
          children: [(0, x.jsx)(`input`, {
            value: i,
            onChange: e => a(e.target.value),
            placeholder: `Rechercher une détection, un club, une ville…`,
            className: `flex-1 px-5 py-4 bg-transparent text-white text-sm outline-none placeholder-white/25`,
            style: {
              fontFamily: `var(--font-body)`
            }
          }), (0, x.jsx)(`div`, {
            className: `px-5 flex items-center`,
            style: {
              color: `rgba(255,255,255,0.3)`
            },
            children: (0, x.jsxs)(`svg`, {
              width: `16`,
              height: `16`,
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              children: [(0, x.jsx)(`circle`, {
                cx: `11`,
                cy: `11`,
                r: `8`
              }), (0, x.jsx)(`path`, {
                d: `m21 21-4.35-4.35`
              })]
            })
          })]
        })]
      })
    }), (0, x.jsx)(`div`, {
      style: {
        background: T,
        borderBottom: `1px solid ${j}`
      },
      children: (0, x.jsx)(`div`, {
        className: `max-w-7xl mx-auto px-5 flex overflow-x-auto`,
        style: {
          scrollbarWidth: `none`
        },
        children: [`Toutes`, ...Je].map(e => (0, x.jsx)(`button`, {
          onClick: () => s(e),
          className: `flex-shrink-0 px-4 py-4 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all`,
          style: {
            fontFamily: `var(--font-body)`,
            color: o === e ? O : `rgba(255,255,255,0.3)`,
            borderBottom: o === e ? `2px solid ${E}` : `2px solid transparent`
          },
          children: e
        }, e))
      })
    }), (0, x.jsx)(`div`, {
      className: `max-w-7xl mx-auto px-4 lg:px-6 py-8`,
      children: (0, x.jsxs)(`div`, {
        className: `flex gap-8`,
        children: [(0, x.jsx)(`aside`, {
          className: `hidden lg:block flex-shrink-0`,
          style: {
            width: 220
          },
          children: (0, x.jsxs)(`div`, {
            className: `sticky top-20`,
            children: [(0, x.jsxs)(`div`, {
              className: `text-xs font-bold uppercase tracking-widest text-white mb-5`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [`Filtres `, k > 0 && (0, x.jsxs)(`span`, {
                style: {
                  color: D
                },
                children: [`(`, k, `)`]
              })]
            }), (0, x.jsx)(ne, {})]
          })
        }), (0, x.jsxs)(`div`, {
          className: `flex-1 min-w-0`,
          children: [(0, x.jsxs)(`div`, {
            className: `flex items-center justify-between mb-6 flex-wrap gap-3`,
            children: [(0, x.jsxs)(`span`, {
              className: `text-sm`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [(0, x.jsx)(`span`, {
                className: `font-bold text-white`,
                children: te.length
              }), (0, x.jsxs)(`span`, {
                className: `text-white/35`,
                children: [` opportunité`, te.length > 1 ? `s` : ``, ` trouvée`, te.length > 1 ? `s` : ``]
              })]
            }), (0, x.jsxs)(`div`, {
              className: `flex items-center gap-3`,
              children: [(0, x.jsxs)(`button`, {
                onClick: () => _(!0),
                className: `lg:hidden flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
                style: {
                  border: `1px solid ${k > 0 ? D + `50` : j}`,
                  color: k > 0 ? D : `rgba(255,255,255,0.5)`,
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsxs)(`svg`, {
                  width: `12`,
                  height: `12`,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  children: [(0, x.jsx)(`line`, {
                    x1: `4`,
                    y1: `6`,
                    x2: `20`,
                    y2: `6`
                  }), (0, x.jsx)(`line`, {
                    x1: `8`,
                    y1: `12`,
                    x2: `16`,
                    y2: `12`
                  }), (0, x.jsx)(`line`, {
                    x1: `11`,
                    y1: `18`,
                    x2: `13`,
                    y2: `18`
                  })]
                }), `Filtres `, k > 0 && `(${k})`]
              }), (0, x.jsxs)(`select`, {
                value: m,
                onChange: e => h(e.target.value),
                className: `text-xs px-3 py-2 outline-none cursor-pointer`,
                style: {
                  background: `rgba(0,0,0,0.3)`,
                  border: `1px solid ${j}`,
                  color: `rgba(255,255,255,0.55)`,
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsx)(`option`, {
                  value: `pertinence`,
                  children: `Plus pertinentes`
                }), (0, x.jsx)(`option`, {
                  value: `recentes`,
                  children: `Plus récentes`
                }), (0, x.jsx)(`option`, {
                  value: `date-proche`,
                  children: `Date la plus proche`
                }), (0, x.jsx)(`option`, {
                  value: `limite`,
                  children: `Date limite bientôt`
                })]
              })]
            })]
          }), o === `Toutes` && !i && k === 0 && (0, x.jsxs)(`div`, {
            className: `mb-8`,
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `À la une`
            }), (0, x.jsx)(`div`, {
              className: `grid sm:grid-cols-3 gap-4 mb-2`,
              children: qe.filter(e => e.statut === `Ouverte`).slice(0, 3).map(r => (0, x.jsx)(Qe, {
                opp: r,
                onClick: () => {
                  t(r), e(`opportunity-detail`);
                },
                onSave: () => ee(r.id),
                saved: v.includes(r.id),
                loggedIn: n
              }, r.id))
            }), (0, x.jsx)(`div`, {
              className: `h-px w-full my-6`,
              style: {
                background: j
              }
            })]
          }), !c && k === 0 && !i && (0, x.jsxs)(`div`, {
            className: `mb-8`,
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-3 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Explorer par région`
            }), (0, x.jsx)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: P.map(e => (0, x.jsx)(`button`, {
                onClick: () => l(e),
                className: `text-[11px] px-3 py-1.5 cursor-pointer transition-all`,
                style: {
                  background: `rgba(0,0,0,0.2)`,
                  border: `1px solid ${j}`,
                  color: `rgba(255,255,255,0.4)`,
                  fontFamily: `var(--font-body)`
                },
                onMouseEnter: e => {
                  e.currentTarget.style.borderColor = `rgba(255,255,255,0.2)`, e.currentTarget.style.color = `white`;
                },
                onMouseLeave: e => {
                  e.currentTarget.style.borderColor = j, e.currentTarget.style.color = `rgba(255,255,255,0.4)`;
                },
                children: e
              }, e))
            })]
          }), te.length === 0 ? (0, x.jsxs)(`div`, {
            className: `py-20 text-center`,
            children: [(0, x.jsx)(`div`, {
              className: `text-white/60 font-bold uppercase mb-3`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 18
              },
              children: `Aucune opportunité ne correspond à ces critères.`
            }), (0, x.jsx)(`p`, {
              className: `text-white/30 text-sm mb-6`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Essayez d'élargir votre recherche.`
            }), (0, x.jsxs)(`div`, {
              className: `flex justify-center gap-3 flex-wrap`,
              children: [(0, x.jsx)(`button`, {
                onClick: () => {
                  a(``), s(`Toutes`), l(``), d(``), p(``);
                },
                className: `px-5 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer`,
                style: {
                  background: E,
                  color: `white`,
                  fontFamily: `var(--font-body)`
                },
                children: `Réinitialiser les filtres`
              }), (0, x.jsx)(`button`, {
                onClick: () => s(`Toutes`),
                className: `px-5 py-2.5 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
                style: {
                  border: `1px solid ${j}`,
                  color: `rgba(255,255,255,0.45)`,
                  fontFamily: `var(--font-body)`
                },
                children: `Voir toutes les opportunités`
              })]
            })]
          }) : (0, x.jsx)(`div`, {
            className: `grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-10`,
            children: te.map(r => (0, x.jsx)(Qe, {
              opp: r,
              onClick: () => {
                t(r), e(`opportunity-detail`);
              },
              onSave: () => ee(r.id),
              saved: v.includes(r.id),
              loggedIn: n
            }, r.id))
          }), (0, x.jsxs)(`div`, {
            className: `p-8 text-center`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-3 text-white/25`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Structures sportives`
            }), (0, x.jsxs)(`h3`, {
              className: `text-white uppercase mb-3`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: `clamp(16px,2vw,24px)`,
                fontWeight: 800
              },
              children: [`VOUS REPRÉSENTEZ`, (0, x.jsx)(`br`, {}), `UNE STRUCTURE SPORTIVE ?`]
            }), (0, x.jsx)(`p`, {
              className: `text-white/35 text-sm mb-6 max-w-md mx-auto`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Publiez vos détections, essais, recrutements et événements auprès des sportifs de TERANGA TALENTS.`
            }), (0, x.jsx)(`button`, {
              onClick: () => e(`register`),
              className: `px-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
              style: {
                background: E,
                color: `white`,
                fontFamily: `var(--font-body)`
              },
              children: `Publier une opportunité`
            })]
          })]
        })]
      })
    }), g && (0, x.jsxs)(`div`, {
      className: `fixed inset-0 z-50 lg:hidden`,
      children: [(0, x.jsx)(`div`, {
        className: `absolute inset-0`,
        style: {
          background: `rgba(0,0,0,0.7)`
        },
        onClick: () => _(!1)
      }), (0, x.jsxs)(`div`, {
        className: `absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto`,
        style: {
          background: T,
          borderTop: `1px solid ${j}`,
          paddingBottom: 80
        },
        children: [(0, x.jsxs)(`div`, {
          className: `sticky top-0 flex items-center justify-between px-5 py-4`,
          style: {
            background: T,
            borderBottom: `1px solid ${j}`
          },
          children: [(0, x.jsxs)(`span`, {
            className: `text-sm font-bold uppercase tracking-widest text-white`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: [`Filtres `, k > 0 && `(${k})`]
          }), (0, x.jsx)(`button`, {
            onClick: () => _(!1),
            className: `text-white/40 cursor-pointer`,
            children: (0, x.jsxs)(`svg`, {
              width: `18`,
              height: `18`,
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              children: [(0, x.jsx)(`line`, {
                x1: `18`,
                y1: `6`,
                x2: `6`,
                y2: `18`
              }), (0, x.jsx)(`line`, {
                x1: `6`,
                y1: `6`,
                x2: `18`,
                y2: `18`
              })]
            })
          })]
        }), (0, x.jsx)(`div`, {
          className: `px-5 py-5`,
          children: (0, x.jsx)(ne, {})
        }), (0, x.jsx)(`div`, {
          className: `fixed bottom-0 left-0 right-0 p-4`,
          style: {
            background: T,
            borderTop: `1px solid ${j}`
          },
          children: (0, x.jsxs)(`button`, {
            onClick: () => _(!1),
            className: `w-full py-3.5 text-sm font-bold uppercase tracking-widest cursor-pointer`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: [`Voir `, te.length, ` opportunité`, te.length > 1 ? `s` : ``]
          })
        })]
      })]
    })]
  });
}
function et({
  opp: e,
  setView: t,
  setSelectedOpp: n,
  loggedIn: r,
  role: i,
  allOpps: a
}) {
  let [o, s] = (0, b.useState)(!1),
    [c, l] = (0, b.useState)(!1),
    [u, d] = (0, b.useState)(!1),
    [f, p] = (0, b.useState)([]),
    [m, h] = (0, b.useState)(!1),
    [g, _] = (0, b.useState)(``),
    v = a.filter(t => t.id !== e.id && (t.sport === e.sport || t.region === e.region || t.type === e.type)).slice(0, 3),
    y = ce[0],
    S = Ve(y),
    hasMinimumApplicationData = Boolean(y && y.prenom && String(y.prenom).trim() && y.nom && String(y.nom).trim() && y.age != null && y.age !== `` && !isNaN(y.age) && Number(y.age) > 0 && (y.discipline && String(y.discipline).trim() || y.sport && String(y.sport).trim()) && (y.poste && String(y.poste).trim() || y.specialite && String(y.specialite).trim()) && (y.ville && String(y.ville).trim() || y.region && String(y.region).trim())),
    C = () => {
      if (!r || i !== `joueur`) {
        t(`login`);
        return;
      }
      S < 60 ? l(!0) : s(!0);
    },
    ee = e => {
      if (!r) {
        t(`login`);
        return;
      }
      p(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]);
    },
    te = e => {
      n(e), window.scrollTo({
        top: 0,
        behavior: `smooth`
      });
    };
  return (0, x.jsxs)(`div`, {
    className: `min-h-screen pb-32`,
    style: {
      background: T
    },
    children: [(0, x.jsxs)(`div`, {
      style: {
        background: w
      },
      children: [(0, x.jsx)(`div`, {
        className: `max-w-5xl mx-auto px-5 pt-24 pb-2`,
        children: (0, x.jsxs)(`button`, {
          onClick: () => t(`opportunities`),
          className: `flex items-center gap-2 text-white/30 hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-widest mb-6`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: [(0, x.jsx)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            children: (0, x.jsx)(`path`, {
              d: `m15 18-6-6 6-6`
            })
          }), `Retour aux opportunités`]
        })
      }), (0, x.jsx)(`div`, {
        className: `max-w-5xl mx-auto px-5 pb-10`,
        children: (0, x.jsxs)(`div`, {
          className: `flex items-start justify-between gap-6 flex-wrap`,
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsxs)(`div`, {
              className: `flex items-center gap-2 flex-wrap mb-4`,
              children: [(0, x.jsx)(Xe, {
                type: e.type
              }), (0, x.jsx)(Ze, {
                statut: e.statut
              }), e.demo && (0, x.jsx)(`span`, {
                className: `text-[8px] px-2 py-0.5 uppercase tracking-widest`,
                style: {
                  background: `rgba(255,255,255,0.04)`,
                  color: `rgba(255,255,255,0.2)`,
                  fontFamily: `var(--font-body)`
                },
                children: `Démonstration`
              })]
            }), (0, x.jsx)(`h1`, {
              className: `text-white uppercase mb-2`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: `clamp(24px,4vw,48px)`,
                fontWeight: 800,
                lineHeight: 1
              },
              children: e.titre
            }), (0, x.jsxs)(`div`, {
              className: `text-white/40 text-sm flex items-center gap-1.5`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [e.structure, e.verified && (0, x.jsx)(`span`, {
                className: `text-[10px] font-bold`,
                style: {
                  color: D
                },
                children: `· ✓ Structure vérifiée`
              })]
            })]
          }), (0, x.jsxs)(`div`, {
            className: `flex gap-3 items-center`,
            children: [(0, x.jsxs)(`button`, {
              onClick: () => r ? d(!u) : t(`login`),
              className: `flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
              style: {
                border: `1px solid ${u ? D + `50` : j}`,
                color: u ? D : `rgba(255,255,255,0.45)`,
                fontFamily: `var(--font-body)`
              },
              children: [(0, x.jsx)(`svg`, {
                width: `12`,
                height: `12`,
                viewBox: `0 0 24 24`,
                fill: u ? `currentColor` : `none`,
                stroke: `currentColor`,
                strokeWidth: `2`,
                children: (0, x.jsx)(`path`, {
                  d: `m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`
                })
              }), u ? `Sauvegardée` : `Sauvegarder`]
            }), e.statut !== `Terminée` && (0, x.jsx)(`button`, {
              onClick: C,
              className: `px-6 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
              style: {
                background: E,
                color: `white`,
                fontFamily: `var(--font-body)`
              },
              children: i === `joueur` ? `Postuler avec mon profil` : `Postuler`
            })]
          })]
        })
      })]
    }), (0, x.jsxs)(`div`, {
      className: `max-w-5xl mx-auto px-5 py-10`,
      children: [(0, x.jsxs)(`div`, {
        className: `grid lg:grid-cols-3 gap-8`,
        children: [(0, x.jsxs)(`div`, {
          className: `lg:col-span-2 space-y-8`,
          children: [(0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Informations clés`
            }), (0, x.jsx)(`div`, {
              className: `grid grid-cols-2 sm:grid-cols-4 gap-px`,
              style: {
                background: j
              },
              children: [{
                l: `Date`,
                v: e.date
              }, {
                l: `Lieu`,
                v: `${e.ville}, ${e.region}`
              }, {
                l: `Sport`,
                v: e.sport
              }, {
                l: `Âge`,
                v: e.age
              }, {
                l: `Niveau`,
                v: e.niveau
              }, {
                l: `Date limite`,
                v: e.dateLimite
              }, ...(e.places ? [{
                l: `Places`,
                v: `${e.places} places`
              }] : []), {
                l: `Statut`,
                v: e.statut
              }].map(e => (0, x.jsxs)(`div`, {
                className: `p-4`,
                style: {
                  background: A
                },
                children: [(0, x.jsx)(`div`, {
                  className: `text-[9px] uppercase tracking-widest text-white/25 mb-1`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: e.l
                }), (0, x.jsx)(`div`, {
                  className: `text-white text-sm font-semibold`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: e.v
                })]
              }, e.l))
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `À propos de cette opportunité`
            }), (0, x.jsx)(`p`, {
              className: `text-white/55 text-sm leading-relaxed`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: e.description
            })]
          }), e.postes.length > 0 && (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Profil recherché`
            }), (0, x.jsx)(`div`, {
              className: `p-5 space-y-3`,
              style: {
                background: A,
                border: `1px solid ${j}`
              },
              children: [{
                l: `Sport`,
                v: e.sport
              }, {
                l: `Âge`,
                v: e.age
              }, {
                l: `Postes recherchés`,
                v: e.postes.join(`, `)
              }, {
                l: `Niveau`,
                v: e.niveau
              }].map(e => (0, x.jsxs)(`div`, {
                className: `flex items-center justify-between text-sm`,
                children: [(0, x.jsx)(`span`, {
                  className: `text-white/30 text-xs uppercase tracking-widest`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: e.l
                }), (0, x.jsx)(`span`, {
                  className: `text-white font-semibold`,
                  style: {
                    fontFamily: `var(--font-body)`
                  },
                  children: e.v
                })]
              }, e.l))
            })]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Conditions de candidature`
            }), (0, x.jsx)(`div`, {
              className: `space-y-2`,
              children: e.conditions.map((e, t) => (0, x.jsxs)(`div`, {
                className: `flex items-start gap-3 text-sm text-white/55`,
                style: {
                  fontFamily: `var(--font-body)`
                },
                children: [(0, x.jsx)(`span`, {
                  className: `mt-0.5 flex-shrink-0 w-4 h-4 flex items-center justify-center text-[10px] font-bold`,
                  style: {
                    color: D
                  },
                  children: `✓`
                }), e]
              }, t))
            })]
          })]
        }), (0, x.jsx)(`div`, {
          className: `space-y-4`,
          children: e.statut === `Terminée` ? (0, x.jsxs)(`div`, {
            className: `p-5 text-center`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            children: [(0, x.jsx)(Ze, {
              statut: e.statut
            }), (0, x.jsx)(`p`, {
              className: `text-white/30 text-xs mt-3`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Cette opportunité est clôturée.`
            })]
          }) : (0, x.jsxs)(`div`, {
            className: `p-6`,
            style: {
              background: A,
              border: `1px solid ${j}`
            },
            children: [(0, x.jsx)(`div`, {
              className: `text-[9px] font-bold uppercase tracking-widest mb-3 text-white/30`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: `Candidature`
            }), (0, x.jsx)(Ze, {
              statut: e.statut
            }), e.dateLimite && (0, x.jsxs)(`p`, {
              className: `text-white/30 text-xs mt-3 mb-5`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [`Clôture : `, e.dateLimite]
            }), (0, x.jsx)(`button`, {
              onClick: C,
              className: `w-full py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 mb-3`,
              style: {
                background: E,
                color: `white`,
                fontFamily: `var(--font-body)`
              },
              children: `Postuler avec mon profil`
            }), !r && (0, x.jsxs)(`p`, {
              className: `text-white/25 text-[10px] text-center`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [`Pas encore de profil ?`, ` `, (0, x.jsx)(`button`, {
                onClick: () => t(`register`),
                className: `underline cursor-pointer hover:text-white/50 transition-colors`,
                children: `Créer mon profil sportif`
              })]
            })]
          })
        })]
      }), v.length > 0 && (0, x.jsxs)(`div`, {
        className: `mt-12`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-3 mb-5`,
          children: [(0, x.jsx)(`div`, {
            className: `w-5 h-px`,
            style: {
              background: E
            }
          }), (0, x.jsx)(`h2`, {
            className: `text-white uppercase`,
            style: {
              fontFamily: `var(--font-display)`,
              fontSize: 16,
              fontWeight: 700
            },
            children: `Autres opportunités à découvrir`
          })]
        }), (0, x.jsx)(`div`, {
          className: `grid sm:grid-cols-3 gap-4`,
          children: v.map(e => (0, x.jsx)(Qe, {
            opp: e,
            onClick: () => te(e),
            onSave: () => ee(e.id),
            saved: f.includes(e.id),
            loggedIn: r
          }, e.id))
        })]
      })]
    }), (0, x.jsxs)(`div`, {
      className: `fixed bottom-0 left-0 right-0 z-40 lg:hidden flex gap-px`,
      style: {
        background: T,
        borderTop: `1px solid ${j}`
      },
      children: [(0, x.jsxs)(`button`, {
        onClick: () => r ? d(!u) : t(`login`),
        className: `flex-1 py-3.5 flex flex-col items-center gap-1 cursor-pointer text-xs`,
        style: {
          color: u ? D : `rgba(255,255,255,0.4)`,
          fontFamily: `var(--font-body)`
        },
        children: [(0, x.jsx)(`svg`, {
          width: `16`,
          height: `16`,
          viewBox: `0 0 24 24`,
          fill: u ? `currentColor` : `none`,
          stroke: `currentColor`,
          strokeWidth: `2`,
          children: (0, x.jsx)(`path`, {
            d: `m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`
          })
        }), `Sauvegarder`]
      }), e.statut !== `Terminée` && (0, x.jsx)(`button`, {
        onClick: C,
        className: `flex-1 py-3.5 text-sm font-bold uppercase tracking-widest cursor-pointer`,
        style: {
          background: E,
          color: `white`,
          fontFamily: `var(--font-body)`
        },
        children: `Postuler`
      })]
    }), c && (0, x.jsx)(`div`, {
      className: `fixed inset-0 z-50 flex items-center justify-center px-5`,
      style: {
        background: `rgba(0,10,5,0.9)`,
        backdropFilter: `blur(12px)`
      },
      children: (0, x.jsxs)(`div`, {
        className: `w-full max-w-md p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-2`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 15,
            fontWeight: 700
          },
          children: `Ton profil est encore incomplet.`
        }), (0, x.jsx)(`p`, {
          className: `text-white/40 text-xs leading-relaxed mb-5`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Complète ton profil sportif pour présenter un dossier plus solide à la structure.`
        }), (0, x.jsxs)(`div`, {
          className: `flex items-center justify-between mb-2`,
          children: [(0, x.jsx)(`span`, {
            className: `text-white/30 text-xs`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Profil complété`
          }), (0, x.jsxs)(`span`, {
            className: `text-xs font-bold`,
            style: {
              color: O,
              fontFamily: `var(--font-body)`
            },
            children: [S, `%`]
          })]
        }), (0, x.jsx)(`div`, {
          className: `h-1.5 w-full mb-6`,
          style: {
            background: `rgba(255,255,255,0.08)`
          },
          children: (0, x.jsx)(`div`, {
            className: `h-full`,
            style: {
              width: `${S}%`,
              background: E
            }
          })
        }), !hasMinimumApplicationData && (0, x.jsx)(`p`, {
          className: `text-white/50 text-xs leading-relaxed mb-4`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Certaines informations indispensables manquent pour transmettre ta candidature.`
        }), (0, x.jsxs)(`div`, {
          className: `space-y-3`,
          children: [(0, x.jsx)(`button`, {
            onClick: () => {
              l(!1), t(`dashboard`);
            },
            className: `w-full py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: `Compléter mon profil`
          }), hasMinimumApplicationData && (0, x.jsx)(`button`, {
            onClick: () => {
              l(!1), s(!0);
            },
            className: `w-full py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer`,
            style: {
              border: `1px solid ${j}`,
              color: `rgba(255,255,255,0.4)`,
              fontFamily: `var(--font-body)`
            },
            children: `Continuer quand même`
          }), (0, x.jsx)(`button`, {
            onClick: () => l(!1),
            className: `w-full py-2 text-xs text-white/25 cursor-pointer`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Annuler`
          })]
        })]
      })
    }), o && !m && (0, x.jsx)(`div`, {
      className: `fixed inset-0 z-50 flex items-center justify-center px-5`,
      style: {
        background: `rgba(0,10,5,0.9)`,
        backdropFilter: `blur(12px)`
      },
      children: (0, x.jsxs)(`div`, {
        className: `w-full max-w-md p-8`,
        style: {
          background: A,
          border: `1px solid ${j}`
        },
        children: [(0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-5`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 16,
            fontWeight: 700
          },
          children: `Postuler avec mon profil`
        }), (0, x.jsxs)(`div`, {
          className: `flex items-center gap-4 p-4 mb-5`,
          style: {
            background: ne,
            border: `1px solid ${j}`
          },
          children: [(0, x.jsx)(`div`, {
            className: `w-12 h-12 overflow-hidden flex-shrink-0`,
            style: {
              background: T
            },
            children: (0, x.jsx)(`img`, {
              src: y.photo,
              alt: y.prenom,
              className: `w-full h-full object-cover`
            })
          }), (0, x.jsxs)(`div`, {
            className: `flex-1`,
            children: [(0, x.jsxs)(`div`, {
              className: `text-white font-bold`,
              style: {
                fontFamily: `var(--font-display)`,
                fontSize: 14
              },
              children: [y.prenom, ` `, y.nom]
            }), (0, x.jsxs)(`div`, {
              className: `text-white/35 text-xs`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [y.age, ` ans · `, y.poste, ` · `, y.club]
            }), (0, x.jsxs)(`div`, {
              className: `text-xs mt-1`,
              style: {
                color: D,
                fontFamily: `var(--font-body)`
              },
              children: [`Profil complété à `, S, `% · `, y.videos.length, ` vidéo`, y.videos.length > 1 ? `s` : ``]
            })]
          })]
        }), y.mineur && (0, x.jsx)(`div`, {
          className: `mb-4 p-3`,
          style: {
            background: `rgba(227,27,35,0.06)`,
            border: `1px solid rgba(227,27,35,0.2)`
          },
          children: (0, x.jsx)(`p`, {
            className: `text-white/45 text-[10px] leading-relaxed`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Ce profil est mineur et bénéficie des protections TERANGA TALENTS. Aucune coordonnée personnelle ne sera transmise.`
          })
        }), e.conditions.length > 0 && (0, x.jsxs)(`div`, {
          className: `mb-4`,
          children: [(0, x.jsx)(`div`, {
            className: `text-[8px] font-bold uppercase tracking-widest mb-2 text-white/25`,
            style: {
              fontFamily: `var(--font-body)`
            },
            children: `Conditions de l'organisateur`
          }), (0, x.jsx)(`div`, {
            className: `space-y-1.5`,
            children: e.conditions.map((e, t) => (0, x.jsxs)(`div`, {
              className: `flex items-start gap-2 text-[10px] text-white/45`,
              style: {
                fontFamily: `var(--font-body)`
              },
              children: [(0, x.jsx)(`span`, {
                style: {
                  color: D,
                  flexShrink: 0
                },
                children: `·`
              }), e]
            }, t))
          }), (0, x.jsx)(`div`, {
            className: `mt-3 pt-3 text-[8px] text-white/20 italic`,
            style: {
              borderTop: `1px solid ${j}`,
              fontFamily: `var(--font-body)`
            },
            children: `Recommandation TERANGA TALENTS : un profil complet augmente tes chances d'être sélectionné.`
          })]
        }), (0, x.jsx)(`p`, {
          className: `text-white/35 text-xs mb-4`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Ton profil sportif sera transmis à la structure organisatrice.`
        }), (0, x.jsx)(`textarea`, {
          value: g,
          onChange: e => _(e.target.value),
          rows: 3,
          placeholder: `Ajouter un court message (facultatif)…`,
          className: L,
          style: {
            ...I,
            resize: `none`,
            marginBottom: 16
          }
        }), (0, x.jsxs)(`div`, {
          className: `flex gap-3`,
          children: [(0, x.jsx)(`button`, {
            onClick: () => s(!1),
            className: `flex-1 py-2.5 text-xs text-white/30 cursor-pointer`,
            style: {
              border: `1px solid ${j}`
            },
            children: `Annuler`
          }), (0, x.jsx)(`button`, {
            onClick: () => {
              s(!1), h(!0);
            },
            className: `flex-1 py-2.5 text-xs font-bold cursor-pointer hover:opacity-90`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: `Envoyer ma candidature`
          })]
        })]
      })
    }), m && (0, x.jsx)(`div`, {
      className: `fixed inset-0 z-50 flex items-center justify-center px-5`,
      style: {
        background: `rgba(0,10,5,0.9)`,
        backdropFilter: `blur(12px)`
      },
      children: (0, x.jsxs)(`div`, {
        className: `w-full max-w-sm p-10 text-center`,
        style: {
          background: A,
          border: `1px solid rgba(89,199,73,0.3)`
        },
        children: [(0, x.jsx)(`div`, {
          className: `w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-5`,
          style: {
            background: `rgba(89,199,73,0.15)`
          },
          children: (0, x.jsx)(`svg`, {
            width: `22`,
            height: `22`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: D,
            strokeWidth: `2`,
            children: (0, x.jsx)(`path`, {
              d: `M20 6 9 17l-5-5`
            })
          })
        }), (0, x.jsx)(`h3`, {
          className: `text-white uppercase mb-2`,
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: 18,
            fontWeight: 800
          },
          children: `Candidature envoyée`
        }), (0, x.jsx)(`p`, {
          className: `text-white/40 text-sm mb-8`,
          style: {
            fontFamily: `var(--font-body)`
          },
          children: `Ta candidature a bien été transmise à la structure.`
        }), (0, x.jsxs)(`div`, {
          className: `flex gap-3`,
          children: [(0, x.jsx)(`button`, {
            onClick: () => {
              h(!1), t(`opportunities`);
            },
            className: `flex-1 py-2.5 text-xs font-semibold cursor-pointer`,
            style: {
              border: `1px solid ${j}`,
              color: `rgba(255,255,255,0.45)`,
              fontFamily: `var(--font-body)`
            },
            children: `Continuer à explorer`
          }), (0, x.jsx)(`button`, {
            onClick: () => {
              h(!1), t(`dashboard`);
            },
            className: `flex-1 py-2.5 text-xs font-bold cursor-pointer`,
            style: {
              background: E,
              color: `white`,
              fontFamily: `var(--font-body)`
            },
            children: `Mes candidatures`
          })]
        })]
      })
    })]
  });
}
function tt() {
  let [e, t] = (0, b.useState)(!1),
    [n, r] = (0, b.useState)(!1);
  return n ? null : (0, x.jsx)(`button`, {
    onClick: async () => {
      t(!0);
      try {
        let e = await (await fetch(`/TalentSenegal.html`)).blob(),
          t = URL.createObjectURL(e),
          n = document.createElement(`a`);
        n.href = t, n.download = `TerangaTalents.html`, document.body.appendChild(n), n.click(), document.body.removeChild(n), URL.revokeObjectURL(t), r(!0);
      } finally {
        t(!1);
      }
    },
    disabled: e,
    className: `fixed bottom-6 right-6 z-40 px-4 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 disabled:opacity-40 transition-all`,
    style: {
      background: A,
      color: `rgba(255,255,255,0.5)`,
      border: `1px solid ${j}`,
      fontFamily: `var(--font-body)`
    },
    children: e ? `Génération…` : `⬇ Télécharger HTML`
  });
}
function nt() {
  let [e, t] = (0, b.useState)(`home`),
    [n, r] = (0, b.useState)(!1),
    [i, a] = (0, b.useState)(null),
    [o, s] = (0, b.useState)(null),
    [c, l] = (0, b.useState)(null);
  return (0, x.jsxs)(`div`, {
    style: {
      background: C,
      minHeight: `100vh`
    },
    children: [(0, x.jsx)(tt, {}), (0, x.jsx)(ge, {
      view: e,
      setView: t,
      loggedIn: n
    }), (0, x.jsxs)(`main`, {
      children: [e === `home` && (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(_e, {
          setView: t
        }), (0, x.jsx)(ye, {
          setView: t,
          setSelectedPlayer: s
        }), (0, x.jsx)(be, {
          setView: t
        }), (0, x.jsx)(xe, {}), (0, x.jsx)(Se, {}), (0, x.jsx)(we, {}), (0, x.jsx)(Te, {
          setView: t
        }), (0, x.jsx)(Ee, {
          setView: t
        }), (0, x.jsx)(De, {
          setView: t
        })]
      }), e === `search` && (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(Be, {
          setView: t,
          setSelectedPlayer: s,
          loggedIn: n
        }), (0, x.jsx)(De, {
          setView: t
        })]
      }), e === `player` && o && (0, x.jsx)(He, {
        j: o,
        setView: t,
        setSelectedPlayer: s,
        loggedIn: n,
        role: i,
        allPlayers: ce
      }), e === `feed` && (0, x.jsx)(Ue, {
        setView: t,
        setSelectedPlayer: s
      }), e === `register` && (0, x.jsx)(We, {
        setView: t,
        setLoggedIn: r,
        setRole: a
      }), e === `login` && (0, x.jsx)(Ge, {
        setView: t,
        setLoggedIn: r,
        setRole: a
      }), e === `dashboard` && (0, x.jsx)(Ke, {
        setView: t,
        setLoggedIn: r,
        role: i
      }), e === `opportunities` && (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)($e, {
          setView: t,
          setSelectedOpp: l,
          loggedIn: n,
          role: i
        }), (0, x.jsx)(De, {
          setView: t
        })]
      }), e === `opportunity-detail` && c && (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(et, {
          opp: c,
          setView: t,
          setSelectedOpp: l,
          loggedIn: n,
          role: i,
          allOpps: qe
        }), (0, x.jsx)(De, {
          setView: t
        })]
      })]
    }), (0, x.jsx)(Oe, {
      view: e,
      setView: t,
      loggedIn: n
    })]
  });
}
y.createRoot(document.getElementById(`root`)).render((0, x.jsx)(b.StrictMode, {
  children: (0, x.jsx)(nt, {})
}));
