var W_ = Object.defineProperty;
var X_ = (r, e, n) => e in r ? W_(r, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : r[e] = n;
var pc = (r, e, n) => X_(r, typeof e != "symbol" ? e + "" : e, n);
function j_(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var mc = { exports: {} }, Uo = {}, gc = { exports: {} }, _t = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wh;
function q_() {
  if (Wh) return _t;
  Wh = 1;
  var r = Symbol.for("react.element"), e = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), u = Symbol.for("react.provider"), f = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), m = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), x = Symbol.iterator;
  function y(L) {
    return L === null || typeof L != "object" ? null : (L = x && L[x] || L["@@iterator"], typeof L == "function" ? L : null);
  }
  var S = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, w = Object.assign, M = {};
  function g(L, F, G) {
    this.props = L, this.context = F, this.refs = M, this.updater = G || S;
  }
  g.prototype.isReactComponent = {}, g.prototype.setState = function(L, F) {
    if (typeof L != "object" && typeof L != "function" && L != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, L, F, "setState");
  }, g.prototype.forceUpdate = function(L) {
    this.updater.enqueueForceUpdate(this, L, "forceUpdate");
  };
  function _() {
  }
  _.prototype = g.prototype;
  function D(L, F, G) {
    this.props = L, this.context = F, this.refs = M, this.updater = G || S;
  }
  var T = D.prototype = new _();
  T.constructor = D, w(T, g.prototype), T.isPureReactComponent = !0;
  var U = Array.isArray, j = Object.prototype.hasOwnProperty, O = { current: null }, I = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ue(L, F, G) {
    var ee, pe = {}, Me = null, Te = null;
    if (F != null) for (ee in F.ref !== void 0 && (Te = F.ref), F.key !== void 0 && (Me = "" + F.key), F) j.call(F, ee) && !I.hasOwnProperty(ee) && (pe[ee] = F[ee]);
    var Ce = arguments.length - 2;
    if (Ce === 1) pe.children = G;
    else if (1 < Ce) {
      for (var Ue = Array(Ce), ke = 0; ke < Ce; ke++) Ue[ke] = arguments[ke + 2];
      pe.children = Ue;
    }
    if (L && L.defaultProps) for (ee in Ce = L.defaultProps, Ce) pe[ee] === void 0 && (pe[ee] = Ce[ee]);
    return { $$typeof: r, type: L, key: Me, ref: Te, props: pe, _owner: O.current };
  }
  function b(L, F) {
    return { $$typeof: r, type: L.type, key: F, ref: L.ref, props: L.props, _owner: L._owner };
  }
  function C(L) {
    return typeof L == "object" && L !== null && L.$$typeof === r;
  }
  function X(L) {
    var F = { "=": "=0", ":": "=2" };
    return "$" + L.replace(/[=:]/g, function(G) {
      return F[G];
    });
  }
  var K = /\/+/g;
  function de(L, F) {
    return typeof L == "object" && L !== null && L.key != null ? X("" + L.key) : F.toString(36);
  }
  function k(L, F, G, ee, pe) {
    var Me = typeof L;
    (Me === "undefined" || Me === "boolean") && (L = null);
    var Te = !1;
    if (L === null) Te = !0;
    else switch (Me) {
      case "string":
      case "number":
        Te = !0;
        break;
      case "object":
        switch (L.$$typeof) {
          case r:
          case e:
            Te = !0;
        }
    }
    if (Te) return Te = L, pe = pe(Te), L = ee === "" ? "." + de(Te, 0) : ee, U(pe) ? (G = "", L != null && (G = L.replace(K, "$&/") + "/"), k(pe, F, G, "", function(ke) {
      return ke;
    })) : pe != null && (C(pe) && (pe = b(pe, G + (!pe.key || Te && Te.key === pe.key ? "" : ("" + pe.key).replace(K, "$&/") + "/") + L)), F.push(pe)), 1;
    if (Te = 0, ee = ee === "" ? "." : ee + ":", U(L)) for (var Ce = 0; Ce < L.length; Ce++) {
      Me = L[Ce];
      var Ue = ee + de(Me, Ce);
      Te += k(Me, F, G, Ue, pe);
    }
    else if (Ue = y(L), typeof Ue == "function") for (L = Ue.call(L), Ce = 0; !(Me = L.next()).done; ) Me = Me.value, Ue = ee + de(Me, Ce++), Te += k(Me, F, G, Ue, pe);
    else if (Me === "object") throw F = String(L), Error("Objects are not valid as a React child (found: " + (F === "[object Object]" ? "object with keys {" + Object.keys(L).join(", ") + "}" : F) + "). If you meant to render a collection of children, use an array instead.");
    return Te;
  }
  function q(L, F, G) {
    if (L == null) return L;
    var ee = [], pe = 0;
    return k(L, ee, "", "", function(Me) {
      return F.call(G, Me, pe++);
    }), ee;
  }
  function ne(L) {
    if (L._status === -1) {
      var F = L._result;
      F = F(), F.then(function(G) {
        (L._status === 0 || L._status === -1) && (L._status = 1, L._result = G);
      }, function(G) {
        (L._status === 0 || L._status === -1) && (L._status = 2, L._result = G);
      }), L._status === -1 && (L._status = 0, L._result = F);
    }
    if (L._status === 1) return L._result.default;
    throw L._result;
  }
  var ce = { current: null }, W = { transition: null }, Y = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: W, ReactCurrentOwner: O };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return _t.Children = { map: q, forEach: function(L, F, G) {
    q(L, function() {
      F.apply(this, arguments);
    }, G);
  }, count: function(L) {
    var F = 0;
    return q(L, function() {
      F++;
    }), F;
  }, toArray: function(L) {
    return q(L, function(F) {
      return F;
    }) || [];
  }, only: function(L) {
    if (!C(L)) throw Error("React.Children.only expected to receive a single React element child.");
    return L;
  } }, _t.Component = g, _t.Fragment = n, _t.Profiler = a, _t.PureComponent = D, _t.StrictMode = s, _t.Suspense = h, _t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Y, _t.act = H, _t.cloneElement = function(L, F, G) {
    if (L == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + L + ".");
    var ee = w({}, L.props), pe = L.key, Me = L.ref, Te = L._owner;
    if (F != null) {
      if (F.ref !== void 0 && (Me = F.ref, Te = O.current), F.key !== void 0 && (pe = "" + F.key), L.type && L.type.defaultProps) var Ce = L.type.defaultProps;
      for (Ue in F) j.call(F, Ue) && !I.hasOwnProperty(Ue) && (ee[Ue] = F[Ue] === void 0 && Ce !== void 0 ? Ce[Ue] : F[Ue]);
    }
    var Ue = arguments.length - 2;
    if (Ue === 1) ee.children = G;
    else if (1 < Ue) {
      Ce = Array(Ue);
      for (var ke = 0; ke < Ue; ke++) Ce[ke] = arguments[ke + 2];
      ee.children = Ce;
    }
    return { $$typeof: r, type: L.type, key: pe, ref: Me, props: ee, _owner: Te };
  }, _t.createContext = function(L) {
    return L = { $$typeof: f, _currentValue: L, _currentValue2: L, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, L.Provider = { $$typeof: u, _context: L }, L.Consumer = L;
  }, _t.createElement = ue, _t.createFactory = function(L) {
    var F = ue.bind(null, L);
    return F.type = L, F;
  }, _t.createRef = function() {
    return { current: null };
  }, _t.forwardRef = function(L) {
    return { $$typeof: c, render: L };
  }, _t.isValidElement = C, _t.lazy = function(L) {
    return { $$typeof: v, _payload: { _status: -1, _result: L }, _init: ne };
  }, _t.memo = function(L, F) {
    return { $$typeof: m, type: L, compare: F === void 0 ? null : F };
  }, _t.startTransition = function(L) {
    var F = W.transition;
    W.transition = {};
    try {
      L();
    } finally {
      W.transition = F;
    }
  }, _t.unstable_act = H, _t.useCallback = function(L, F) {
    return ce.current.useCallback(L, F);
  }, _t.useContext = function(L) {
    return ce.current.useContext(L);
  }, _t.useDebugValue = function() {
  }, _t.useDeferredValue = function(L) {
    return ce.current.useDeferredValue(L);
  }, _t.useEffect = function(L, F) {
    return ce.current.useEffect(L, F);
  }, _t.useId = function() {
    return ce.current.useId();
  }, _t.useImperativeHandle = function(L, F, G) {
    return ce.current.useImperativeHandle(L, F, G);
  }, _t.useInsertionEffect = function(L, F) {
    return ce.current.useInsertionEffect(L, F);
  }, _t.useLayoutEffect = function(L, F) {
    return ce.current.useLayoutEffect(L, F);
  }, _t.useMemo = function(L, F) {
    return ce.current.useMemo(L, F);
  }, _t.useReducer = function(L, F, G) {
    return ce.current.useReducer(L, F, G);
  }, _t.useRef = function(L) {
    return ce.current.useRef(L);
  }, _t.useState = function(L) {
    return ce.current.useState(L);
  }, _t.useSyncExternalStore = function(L, F, G) {
    return ce.current.useSyncExternalStore(L, F, G);
  }, _t.useTransition = function() {
    return ce.current.useTransition();
  }, _t.version = "18.3.1", _t;
}
var Xh;
function cd() {
  return Xh || (Xh = 1, gc.exports = q_()), gc.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jh;
function Y_() {
  if (jh) return Uo;
  jh = 1;
  var r = cd(), e = Symbol.for("react.element"), n = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, a = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, u = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(c, h, m) {
    var v, x = {}, y = null, S = null;
    m !== void 0 && (y = "" + m), h.key !== void 0 && (y = "" + h.key), h.ref !== void 0 && (S = h.ref);
    for (v in h) s.call(h, v) && !u.hasOwnProperty(v) && (x[v] = h[v]);
    if (c && c.defaultProps) for (v in h = c.defaultProps, h) x[v] === void 0 && (x[v] = h[v]);
    return { $$typeof: e, type: c, key: y, ref: S, props: x, _owner: a.current };
  }
  return Uo.Fragment = n, Uo.jsx = f, Uo.jsxs = f, Uo;
}
var qh;
function $_() {
  return qh || (qh = 1, mc.exports = Y_()), mc.exports;
}
var fe = $_(), Ze = cd();
const Am = /* @__PURE__ */ j_(Ze);
var Za = {}, _c = { exports: {} }, Cn = {}, vc = { exports: {} }, xc = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yh;
function K_() {
  return Yh || (Yh = 1, (function(r) {
    function e(W, Y) {
      var H = W.length;
      W.push(Y);
      e: for (; 0 < H; ) {
        var L = H - 1 >>> 1, F = W[L];
        if (0 < a(F, Y)) W[L] = Y, W[H] = F, H = L;
        else break e;
      }
    }
    function n(W) {
      return W.length === 0 ? null : W[0];
    }
    function s(W) {
      if (W.length === 0) return null;
      var Y = W[0], H = W.pop();
      if (H !== Y) {
        W[0] = H;
        e: for (var L = 0, F = W.length, G = F >>> 1; L < G; ) {
          var ee = 2 * (L + 1) - 1, pe = W[ee], Me = ee + 1, Te = W[Me];
          if (0 > a(pe, H)) Me < F && 0 > a(Te, pe) ? (W[L] = Te, W[Me] = H, L = Me) : (W[L] = pe, W[ee] = H, L = ee);
          else if (Me < F && 0 > a(Te, H)) W[L] = Te, W[Me] = H, L = Me;
          else break e;
        }
      }
      return Y;
    }
    function a(W, Y) {
      var H = W.sortIndex - Y.sortIndex;
      return H !== 0 ? H : W.id - Y.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      r.unstable_now = function() {
        return u.now();
      };
    } else {
      var f = Date, c = f.now();
      r.unstable_now = function() {
        return f.now() - c;
      };
    }
    var h = [], m = [], v = 1, x = null, y = 3, S = !1, w = !1, M = !1, g = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function T(W) {
      for (var Y = n(m); Y !== null; ) {
        if (Y.callback === null) s(m);
        else if (Y.startTime <= W) s(m), Y.sortIndex = Y.expirationTime, e(h, Y);
        else break;
        Y = n(m);
      }
    }
    function U(W) {
      if (M = !1, T(W), !w) if (n(h) !== null) w = !0, ne(j);
      else {
        var Y = n(m);
        Y !== null && ce(U, Y.startTime - W);
      }
    }
    function j(W, Y) {
      w = !1, M && (M = !1, _(ue), ue = -1), S = !0;
      var H = y;
      try {
        for (T(Y), x = n(h); x !== null && (!(x.expirationTime > Y) || W && !X()); ) {
          var L = x.callback;
          if (typeof L == "function") {
            x.callback = null, y = x.priorityLevel;
            var F = L(x.expirationTime <= Y);
            Y = r.unstable_now(), typeof F == "function" ? x.callback = F : x === n(h) && s(h), T(Y);
          } else s(h);
          x = n(h);
        }
        if (x !== null) var G = !0;
        else {
          var ee = n(m);
          ee !== null && ce(U, ee.startTime - Y), G = !1;
        }
        return G;
      } finally {
        x = null, y = H, S = !1;
      }
    }
    var O = !1, I = null, ue = -1, b = 5, C = -1;
    function X() {
      return !(r.unstable_now() - C < b);
    }
    function K() {
      if (I !== null) {
        var W = r.unstable_now();
        C = W;
        var Y = !0;
        try {
          Y = I(!0, W);
        } finally {
          Y ? de() : (O = !1, I = null);
        }
      } else O = !1;
    }
    var de;
    if (typeof D == "function") de = function() {
      D(K);
    };
    else if (typeof MessageChannel < "u") {
      var k = new MessageChannel(), q = k.port2;
      k.port1.onmessage = K, de = function() {
        q.postMessage(null);
      };
    } else de = function() {
      g(K, 0);
    };
    function ne(W) {
      I = W, O || (O = !0, de());
    }
    function ce(W, Y) {
      ue = g(function() {
        W(r.unstable_now());
      }, Y);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, r.unstable_continueExecution = function() {
      w || S || (w = !0, ne(j));
    }, r.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : b = 0 < W ? Math.floor(1e3 / W) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, r.unstable_getFirstCallbackNode = function() {
      return n(h);
    }, r.unstable_next = function(W) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = y;
      }
      var H = y;
      y = Y;
      try {
        return W();
      } finally {
        y = H;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(W, Y) {
      switch (W) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          W = 3;
      }
      var H = y;
      y = W;
      try {
        return Y();
      } finally {
        y = H;
      }
    }, r.unstable_scheduleCallback = function(W, Y, H) {
      var L = r.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? L + H : L) : H = L, W) {
        case 1:
          var F = -1;
          break;
        case 2:
          F = 250;
          break;
        case 5:
          F = 1073741823;
          break;
        case 4:
          F = 1e4;
          break;
        default:
          F = 5e3;
      }
      return F = H + F, W = { id: v++, callback: Y, priorityLevel: W, startTime: H, expirationTime: F, sortIndex: -1 }, H > L ? (W.sortIndex = H, e(m, W), n(h) === null && W === n(m) && (M ? (_(ue), ue = -1) : M = !0, ce(U, H - L))) : (W.sortIndex = F, e(h, W), w || S || (w = !0, ne(j))), W;
    }, r.unstable_shouldYield = X, r.unstable_wrapCallback = function(W) {
      var Y = y;
      return function() {
        var H = y;
        y = Y;
        try {
          return W.apply(this, arguments);
        } finally {
          y = H;
        }
      };
    };
  })(xc)), xc;
}
var $h;
function Z_() {
  return $h || ($h = 1, vc.exports = K_()), vc.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kh;
function Q_() {
  if (Kh) return Cn;
  Kh = 1;
  var r = cd(), e = Z_();
  function n(t) {
    for (var i = "https://reactjs.org/docs/error-decoder.html?invariant=" + t, o = 1; o < arguments.length; o++) i += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified React error #" + t + "; visit " + i + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var s = /* @__PURE__ */ new Set(), a = {};
  function u(t, i) {
    f(t, i), f(t + "Capture", i);
  }
  function f(t, i) {
    for (a[t] = i, t = 0; t < i.length; t++) s.add(i[t]);
  }
  var c = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h = Object.prototype.hasOwnProperty, m = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, x = {};
  function y(t) {
    return h.call(x, t) ? !0 : h.call(v, t) ? !1 : m.test(t) ? x[t] = !0 : (v[t] = !0, !1);
  }
  function S(t, i, o, l) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof i) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return l ? !1 : o !== null ? !o.acceptsBooleans : (t = t.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function w(t, i, o, l) {
    if (i === null || typeof i > "u" || S(t, i, o, l)) return !0;
    if (l) return !1;
    if (o !== null) switch (o.type) {
      case 3:
        return !i;
      case 4:
        return i === !1;
      case 5:
        return isNaN(i);
      case 6:
        return isNaN(i) || 1 > i;
    }
    return !1;
  }
  function M(t, i, o, l, d, p, E) {
    this.acceptsBooleans = i === 2 || i === 3 || i === 4, this.attributeName = l, this.attributeNamespace = d, this.mustUseProperty = o, this.propertyName = t, this.type = i, this.sanitizeURL = p, this.removeEmptyString = E;
  }
  var g = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t) {
    g[t] = new M(t, 0, !1, t, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(t) {
    var i = t[0];
    g[i] = new M(i, 1, !1, t[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(t) {
    g[t] = new M(t, 2, !1, t.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(t) {
    g[t] = new M(t, 2, !1, t, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t) {
    g[t] = new M(t, 3, !1, t.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(t) {
    g[t] = new M(t, 3, !0, t, null, !1, !1);
  }), ["capture", "download"].forEach(function(t) {
    g[t] = new M(t, 4, !1, t, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(t) {
    g[t] = new M(t, 6, !1, t, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(t) {
    g[t] = new M(t, 5, !1, t.toLowerCase(), null, !1, !1);
  });
  var _ = /[\-:]([a-z])/g;
  function D(t) {
    return t[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t) {
    var i = t.replace(
      _,
      D
    );
    g[i] = new M(i, 1, !1, t, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t) {
    var i = t.replace(_, D);
    g[i] = new M(i, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(t) {
    var i = t.replace(_, D);
    g[i] = new M(i, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(t) {
    g[t] = new M(t, 1, !1, t.toLowerCase(), null, !1, !1);
  }), g.xlinkHref = new M("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(t) {
    g[t] = new M(t, 1, !1, t.toLowerCase(), null, !0, !0);
  });
  function T(t, i, o, l) {
    var d = g.hasOwnProperty(i) ? g[i] : null;
    (d !== null ? d.type !== 0 : l || !(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N") && (w(i, o, d, l) && (o = null), l || d === null ? y(i) && (o === null ? t.removeAttribute(i) : t.setAttribute(i, "" + o)) : d.mustUseProperty ? t[d.propertyName] = o === null ? d.type === 3 ? !1 : "" : o : (i = d.attributeName, l = d.attributeNamespace, o === null ? t.removeAttribute(i) : (d = d.type, o = d === 3 || d === 4 && o === !0 ? "" : "" + o, l ? t.setAttributeNS(l, i, o) : t.setAttribute(i, o))));
  }
  var U = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, j = Symbol.for("react.element"), O = Symbol.for("react.portal"), I = Symbol.for("react.fragment"), ue = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), C = Symbol.for("react.provider"), X = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), de = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), q = Symbol.for("react.memo"), ne = Symbol.for("react.lazy"), ce = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function Y(t) {
    return t === null || typeof t != "object" ? null : (t = W && t[W] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var H = Object.assign, L;
  function F(t) {
    if (L === void 0) try {
      throw Error();
    } catch (o) {
      var i = o.stack.trim().match(/\n( *(at )?)/);
      L = i && i[1] || "";
    }
    return `
` + L + t;
  }
  var G = !1;
  function ee(t, i) {
    if (!t || G) return "";
    G = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (i) if (i = function() {
        throw Error();
      }, Object.defineProperty(i.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(i, []);
        } catch (oe) {
          var l = oe;
        }
        Reflect.construct(t, [], i);
      } else {
        try {
          i.call();
        } catch (oe) {
          l = oe;
        }
        t.call(i.prototype);
      }
      else {
        try {
          throw Error();
        } catch (oe) {
          l = oe;
        }
        t();
      }
    } catch (oe) {
      if (oe && l && typeof oe.stack == "string") {
        for (var d = oe.stack.split(`
`), p = l.stack.split(`
`), E = d.length - 1, N = p.length - 1; 1 <= E && 0 <= N && d[E] !== p[N]; ) N--;
        for (; 1 <= E && 0 <= N; E--, N--) if (d[E] !== p[N]) {
          if (E !== 1 || N !== 1)
            do
              if (E--, N--, 0 > N || d[E] !== p[N]) {
                var z = `
` + d[E].replace(" at new ", " at ");
                return t.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", t.displayName)), z;
              }
            while (1 <= E && 0 <= N);
          break;
        }
      }
    } finally {
      G = !1, Error.prepareStackTrace = o;
    }
    return (t = t ? t.displayName || t.name : "") ? F(t) : "";
  }
  function pe(t) {
    switch (t.tag) {
      case 5:
        return F(t.type);
      case 16:
        return F("Lazy");
      case 13:
        return F("Suspense");
      case 19:
        return F("SuspenseList");
      case 0:
      case 2:
      case 15:
        return t = ee(t.type, !1), t;
      case 11:
        return t = ee(t.type.render, !1), t;
      case 1:
        return t = ee(t.type, !0), t;
      default:
        return "";
    }
  }
  function Me(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case I:
        return "Fragment";
      case O:
        return "Portal";
      case b:
        return "Profiler";
      case ue:
        return "StrictMode";
      case de:
        return "Suspense";
      case k:
        return "SuspenseList";
    }
    if (typeof t == "object") switch (t.$$typeof) {
      case X:
        return (t.displayName || "Context") + ".Consumer";
      case C:
        return (t._context.displayName || "Context") + ".Provider";
      case K:
        var i = t.render;
        return t = t.displayName, t || (t = i.displayName || i.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
      case q:
        return i = t.displayName || null, i !== null ? i : Me(t.type) || "Memo";
      case ne:
        i = t._payload, t = t._init;
        try {
          return Me(t(i));
        } catch {
        }
    }
    return null;
  }
  function Te(t) {
    var i = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (i.displayName || "Context") + ".Consumer";
      case 10:
        return (i._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return t = i.render, t = t.displayName || t.name || "", i.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return i;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Me(i);
      case 8:
        return i === ue ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof i == "function") return i.displayName || i.name || null;
        if (typeof i == "string") return i;
    }
    return null;
  }
  function Ce(t) {
    switch (typeof t) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Ue(t) {
    var i = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (i === "checkbox" || i === "radio");
  }
  function ke(t) {
    var i = Ue(t) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(t.constructor.prototype, i), l = "" + t[i];
    if (!t.hasOwnProperty(i) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var d = o.get, p = o.set;
      return Object.defineProperty(t, i, { configurable: !0, get: function() {
        return d.call(this);
      }, set: function(E) {
        l = "" + E, p.call(this, E);
      } }), Object.defineProperty(t, i, { enumerable: o.enumerable }), { getValue: function() {
        return l;
      }, setValue: function(E) {
        l = "" + E;
      }, stopTracking: function() {
        t._valueTracker = null, delete t[i];
      } };
    }
  }
  function ut(t) {
    t._valueTracker || (t._valueTracker = ke(t));
  }
  function te(t) {
    if (!t) return !1;
    var i = t._valueTracker;
    if (!i) return !0;
    var o = i.getValue(), l = "";
    return t && (l = Ue(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== o ? (i.setValue(t), !0) : !1;
  }
  function Ot(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Ke(t, i) {
    var o = i.checked;
    return H({}, i, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? t._wrapperState.initialChecked });
  }
  function rt(t, i) {
    var o = i.defaultValue == null ? "" : i.defaultValue, l = i.checked != null ? i.checked : i.defaultChecked;
    o = Ce(i.value != null ? i.value : o), t._wrapperState = { initialChecked: l, initialValue: o, controlled: i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null };
  }
  function Ge(t, i) {
    i = i.checked, i != null && T(t, "checked", i, !1);
  }
  function At(t, i) {
    Ge(t, i);
    var o = Ce(i.value), l = i.type;
    if (o != null) l === "number" ? (o === 0 && t.value === "" || t.value != o) && (t.value = "" + o) : t.value !== "" + o && (t.value = "" + o);
    else if (l === "submit" || l === "reset") {
      t.removeAttribute("value");
      return;
    }
    i.hasOwnProperty("value") ? P(t, i.type, o) : i.hasOwnProperty("defaultValue") && P(t, i.type, Ce(i.defaultValue)), i.checked == null && i.defaultChecked != null && (t.defaultChecked = !!i.defaultChecked);
  }
  function ot(t, i, o) {
    if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
      var l = i.type;
      if (!(l !== "submit" && l !== "reset" || i.value !== void 0 && i.value !== null)) return;
      i = "" + t._wrapperState.initialValue, o || i === t.value || (t.value = i), t.defaultValue = i;
    }
    o = t.name, o !== "" && (t.name = ""), t.defaultChecked = !!t._wrapperState.initialChecked, o !== "" && (t.name = o);
  }
  function P(t, i, o) {
    (i !== "number" || Ot(t.ownerDocument) !== t) && (o == null ? t.defaultValue = "" + t._wrapperState.initialValue : t.defaultValue !== "" + o && (t.defaultValue = "" + o));
  }
  var A = Array.isArray;
  function ie(t, i, o, l) {
    if (t = t.options, i) {
      i = {};
      for (var d = 0; d < o.length; d++) i["$" + o[d]] = !0;
      for (o = 0; o < t.length; o++) d = i.hasOwnProperty("$" + t[o].value), t[o].selected !== d && (t[o].selected = d), d && l && (t[o].defaultSelected = !0);
    } else {
      for (o = "" + Ce(o), i = null, d = 0; d < t.length; d++) {
        if (t[d].value === o) {
          t[d].selected = !0, l && (t[d].defaultSelected = !0);
          return;
        }
        i !== null || t[d].disabled || (i = t[d]);
      }
      i !== null && (i.selected = !0);
    }
  }
  function Ee(t, i) {
    if (i.dangerouslySetInnerHTML != null) throw Error(n(91));
    return H({}, i, { value: void 0, defaultValue: void 0, children: "" + t._wrapperState.initialValue });
  }
  function Se(t, i) {
    var o = i.value;
    if (o == null) {
      if (o = i.children, i = i.defaultValue, o != null) {
        if (i != null) throw Error(n(92));
        if (A(o)) {
          if (1 < o.length) throw Error(n(93));
          o = o[0];
        }
        i = o;
      }
      i == null && (i = ""), o = i;
    }
    t._wrapperState = { initialValue: Ce(o) };
  }
  function Ae(t, i) {
    var o = Ce(i.value), l = Ce(i.defaultValue);
    o != null && (o = "" + o, o !== t.value && (t.value = o), i.defaultValue == null && t.defaultValue !== o && (t.defaultValue = o)), l != null && (t.defaultValue = "" + l);
  }
  function je(t) {
    var i = t.textContent;
    i === t._wrapperState.initialValue && i !== "" && i !== null && (t.value = i);
  }
  function Le(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ze(t, i) {
    return t == null || t === "http://www.w3.org/1999/xhtml" ? Le(i) : t === "http://www.w3.org/2000/svg" && i === "foreignObject" ? "http://www.w3.org/1999/xhtml" : t;
  }
  var qe, at = (function(t) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(i, o, l, d) {
      MSApp.execUnsafeLocalFunction(function() {
        return t(i, o, l, d);
      });
    } : t;
  })(function(t, i) {
    if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t) t.innerHTML = i;
    else {
      for (qe = qe || document.createElement("div"), qe.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>", i = qe.firstChild; t.firstChild; ) t.removeChild(t.firstChild);
      for (; i.firstChild; ) t.appendChild(i.firstChild);
    }
  });
  function ge(t, i) {
    if (i) {
      var o = t.firstChild;
      if (o && o === t.lastChild && o.nodeType === 3) {
        o.nodeValue = i;
        return;
      }
    }
    t.textContent = i;
  }
  var xt = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, ht = ["Webkit", "ms", "Moz", "O"];
  Object.keys(xt).forEach(function(t) {
    ht.forEach(function(i) {
      i = i + t.charAt(0).toUpperCase() + t.substring(1), xt[i] = xt[t];
    });
  });
  function st(t, i, o) {
    return i == null || typeof i == "boolean" || i === "" ? "" : o || typeof i != "number" || i === 0 || xt.hasOwnProperty(t) && xt[t] ? ("" + i).trim() : i + "px";
  }
  function Xe(t, i) {
    t = t.style;
    for (var o in i) if (i.hasOwnProperty(o)) {
      var l = o.indexOf("--") === 0, d = st(o, i[o], l);
      o === "float" && (o = "cssFloat"), l ? t.setProperty(o, d) : t[o] = d;
    }
  }
  var Be = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ct(t, i) {
    if (i) {
      if (Be[t] && (i.children != null || i.dangerouslySetInnerHTML != null)) throw Error(n(137, t));
      if (i.dangerouslySetInnerHTML != null) {
        if (i.children != null) throw Error(n(60));
        if (typeof i.dangerouslySetInnerHTML != "object" || !("__html" in i.dangerouslySetInnerHTML)) throw Error(n(61));
      }
      if (i.style != null && typeof i.style != "object") throw Error(n(62));
    }
  }
  function pt(t, i) {
    if (t.indexOf("-") === -1) return typeof i.is == "string";
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var yt = null;
  function De(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var _e = null, B = null, me = null;
  function be(t) {
    if (t = xo(t)) {
      if (typeof _e != "function") throw Error(n(280));
      var i = t.stateNode;
      i && (i = fa(i), _e(t.stateNode, t.type, i));
    }
  }
  function et(t) {
    B ? me ? me.push(t) : me = [t] : B = t;
  }
  function Qe() {
    if (B) {
      var t = B, i = me;
      if (me = B = null, be(t), i) for (t = 0; t < i.length; t++) be(i[t]);
    }
  }
  function St(t, i) {
    return t(i);
  }
  function wt() {
  }
  var Ut = !1;
  function Yt(t, i, o) {
    if (Ut) return t(i, o);
    Ut = !0;
    try {
      return St(t, i, o);
    } finally {
      Ut = !1, (B !== null || me !== null) && (wt(), Qe());
    }
  }
  function Mt(t, i) {
    var o = t.stateNode;
    if (o === null) return null;
    var l = fa(o);
    if (l === null) return null;
    o = l[i];
    e: switch (i) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (o && typeof o != "function") throw Error(n(231, i, typeof o));
    return o;
  }
  var Gt = !1;
  if (c) try {
    var Ct = {};
    Object.defineProperty(Ct, "passive", { get: function() {
      Gt = !0;
    } }), window.addEventListener("test", Ct, Ct), window.removeEventListener("test", Ct, Ct);
  } catch {
    Gt = !1;
  }
  function Tr(t, i, o, l, d, p, E, N, z) {
    var oe = Array.prototype.slice.call(arguments, 3);
    try {
      i.apply(o, oe);
    } catch (ye) {
      this.onError(ye);
    }
  }
  var vi = !1, Gn = null, xi = !1, ni = null, Ar = { onError: function(t) {
    vi = !0, Gn = t;
  } };
  function br(t, i, o, l, d, p, E, N, z) {
    vi = !1, Gn = null, Tr.apply(Ar, arguments);
  }
  function ns(t, i, o, l, d, p, E, N, z) {
    if (br.apply(this, arguments), vi) {
      if (vi) {
        var oe = Gn;
        vi = !1, Gn = null;
      } else throw Error(n(198));
      xi || (xi = !0, ni = oe);
    }
  }
  function ii(t) {
    var i = t, o = t;
    if (t.alternate) for (; i.return; ) i = i.return;
    else {
      t = i;
      do
        i = t, (i.flags & 4098) !== 0 && (o = i.return), t = i.return;
      while (t);
    }
    return i.tag === 3 ? o : null;
  }
  function Rr(t) {
    if (t.tag === 13) {
      var i = t.memoizedState;
      if (i === null && (t = t.alternate, t !== null && (i = t.memoizedState)), i !== null) return i.dehydrated;
    }
    return null;
  }
  function R(t) {
    if (ii(t) !== t) throw Error(n(188));
  }
  function $(t) {
    var i = t.alternate;
    if (!i) {
      if (i = ii(t), i === null) throw Error(n(188));
      return i !== t ? null : t;
    }
    for (var o = t, l = i; ; ) {
      var d = o.return;
      if (d === null) break;
      var p = d.alternate;
      if (p === null) {
        if (l = d.return, l !== null) {
          o = l;
          continue;
        }
        break;
      }
      if (d.child === p.child) {
        for (p = d.child; p; ) {
          if (p === o) return R(d), t;
          if (p === l) return R(d), i;
          p = p.sibling;
        }
        throw Error(n(188));
      }
      if (o.return !== l.return) o = d, l = p;
      else {
        for (var E = !1, N = d.child; N; ) {
          if (N === o) {
            E = !0, o = d, l = p;
            break;
          }
          if (N === l) {
            E = !0, l = d, o = p;
            break;
          }
          N = N.sibling;
        }
        if (!E) {
          for (N = p.child; N; ) {
            if (N === o) {
              E = !0, o = p, l = d;
              break;
            }
            if (N === l) {
              E = !0, l = p, o = d;
              break;
            }
            N = N.sibling;
          }
          if (!E) throw Error(n(189));
        }
      }
      if (o.alternate !== l) throw Error(n(190));
    }
    if (o.tag !== 3) throw Error(n(188));
    return o.stateNode.current === o ? t : i;
  }
  function se(t) {
    return t = $(t), t !== null ? le(t) : null;
  }
  function le(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null; ) {
      var i = le(t);
      if (i !== null) return i;
      t = t.sibling;
    }
    return null;
  }
  var re = e.unstable_scheduleCallback, Ne = e.unstable_cancelCallback, Ye = e.unstable_shouldYield, Je = e.unstable_requestPaint, Ie = e.unstable_now, Q = e.unstable_getCurrentPriorityLevel, xe = e.unstable_ImmediatePriority, he = e.unstable_UserBlockingPriority, Fe = e.unstable_NormalPriority, dt = e.unstable_LowPriority, gt = e.unstable_IdlePriority, Et = null, ft = null;
  function it(t) {
    if (ft && typeof ft.onCommitFiberRoot == "function") try {
      ft.onCommitFiberRoot(Et, t, void 0, (t.current.flags & 128) === 128);
    } catch {
    }
  }
  var Vt = Math.clz32 ? Math.clz32 : yi, bt = Math.log, Vn = Math.LN2;
  function yi(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (bt(t) / Vn | 0) | 0;
  }
  var Nn = 64, ri = 4194304;
  function jt(t) {
    switch (t & -t) {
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
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function Wn(t, i) {
    var o = t.pendingLanes;
    if (o === 0) return 0;
    var l = 0, d = t.suspendedLanes, p = t.pingedLanes, E = o & 268435455;
    if (E !== 0) {
      var N = E & ~d;
      N !== 0 ? l = jt(N) : (p &= E, p !== 0 && (l = jt(p)));
    } else E = o & ~d, E !== 0 ? l = jt(E) : p !== 0 && (l = jt(p));
    if (l === 0) return 0;
    if (i !== 0 && i !== l && (i & d) === 0 && (d = l & -l, p = i & -i, d >= p || d === 16 && (p & 4194240) !== 0)) return i;
    if ((l & 4) !== 0 && (l |= o & 16), i = t.entangledLanes, i !== 0) for (t = t.entanglements, i &= l; 0 < i; ) o = 31 - Vt(i), d = 1 << o, l |= t[o], i &= ~d;
    return l;
  }
  function eo(t, i) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return i + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
        return i + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function En(t, i) {
    for (var o = t.suspendedLanes, l = t.pingedLanes, d = t.expirationTimes, p = t.pendingLanes; 0 < p; ) {
      var E = 31 - Vt(p), N = 1 << E, z = d[E];
      z === -1 ? ((N & o) === 0 || (N & l) !== 0) && (d[E] = eo(N, i)) : z <= i && (t.expiredLanes |= N), p &= ~N;
    }
  }
  function Cr(t) {
    return t = t.pendingLanes & -1073741825, t !== 0 ? t : t & 1073741824 ? 1073741824 : 0;
  }
  function Ko() {
    var t = Nn;
    return Nn <<= 1, (Nn & 4194240) === 0 && (Nn = 64), t;
  }
  function is(t) {
    for (var i = [], o = 0; 31 > o; o++) i.push(t);
    return i;
  }
  function to(t, i, o) {
    t.pendingLanes |= i, i !== 536870912 && (t.suspendedLanes = 0, t.pingedLanes = 0), t = t.eventTimes, i = 31 - Vt(i), t[i] = o;
  }
  function dg(t, i) {
    var o = t.pendingLanes & ~i;
    t.pendingLanes = i, t.suspendedLanes = 0, t.pingedLanes = 0, t.expiredLanes &= i, t.mutableReadLanes &= i, t.entangledLanes &= i, i = t.entanglements;
    var l = t.eventTimes;
    for (t = t.expirationTimes; 0 < o; ) {
      var d = 31 - Vt(o), p = 1 << d;
      i[d] = 0, l[d] = -1, t[d] = -1, o &= ~p;
    }
  }
  function Ol(t, i) {
    var o = t.entangledLanes |= i;
    for (t = t.entanglements; o; ) {
      var l = 31 - Vt(o), d = 1 << l;
      d & i | t[l] & i && (t[l] |= i), o &= ~d;
    }
  }
  var Dt = 0;
  function Sd(t) {
    return t &= -t, 1 < t ? 4 < t ? (t & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Md, kl, Ed, wd, Td, zl = !1, Zo = [], $i = null, Ki = null, Zi = null, no = /* @__PURE__ */ new Map(), io = /* @__PURE__ */ new Map(), Qi = [], fg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ad(t, i) {
    switch (t) {
      case "focusin":
      case "focusout":
        $i = null;
        break;
      case "dragenter":
      case "dragleave":
        Ki = null;
        break;
      case "mouseover":
      case "mouseout":
        Zi = null;
        break;
      case "pointerover":
      case "pointerout":
        no.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        io.delete(i.pointerId);
    }
  }
  function ro(t, i, o, l, d, p) {
    return t === null || t.nativeEvent !== p ? (t = { blockedOn: i, domEventName: o, eventSystemFlags: l, nativeEvent: p, targetContainers: [d] }, i !== null && (i = xo(i), i !== null && kl(i)), t) : (t.eventSystemFlags |= l, i = t.targetContainers, d !== null && i.indexOf(d) === -1 && i.push(d), t);
  }
  function hg(t, i, o, l, d) {
    switch (i) {
      case "focusin":
        return $i = ro($i, t, i, o, l, d), !0;
      case "dragenter":
        return Ki = ro(Ki, t, i, o, l, d), !0;
      case "mouseover":
        return Zi = ro(Zi, t, i, o, l, d), !0;
      case "pointerover":
        var p = d.pointerId;
        return no.set(p, ro(no.get(p) || null, t, i, o, l, d)), !0;
      case "gotpointercapture":
        return p = d.pointerId, io.set(p, ro(io.get(p) || null, t, i, o, l, d)), !0;
    }
    return !1;
  }
  function bd(t) {
    var i = Pr(t.target);
    if (i !== null) {
      var o = ii(i);
      if (o !== null) {
        if (i = o.tag, i === 13) {
          if (i = Rr(o), i !== null) {
            t.blockedOn = i, Td(t.priority, function() {
              Ed(o);
            });
            return;
          }
        } else if (i === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Qo(t) {
    if (t.blockedOn !== null) return !1;
    for (var i = t.targetContainers; 0 < i.length; ) {
      var o = Hl(t.domEventName, t.eventSystemFlags, i[0], t.nativeEvent);
      if (o === null) {
        o = t.nativeEvent;
        var l = new o.constructor(o.type, o);
        yt = l, o.target.dispatchEvent(l), yt = null;
      } else return i = xo(o), i !== null && kl(i), t.blockedOn = o, !1;
      i.shift();
    }
    return !0;
  }
  function Rd(t, i, o) {
    Qo(t) && o.delete(i);
  }
  function pg() {
    zl = !1, $i !== null && Qo($i) && ($i = null), Ki !== null && Qo(Ki) && (Ki = null), Zi !== null && Qo(Zi) && (Zi = null), no.forEach(Rd), io.forEach(Rd);
  }
  function so(t, i) {
    t.blockedOn === i && (t.blockedOn = null, zl || (zl = !0, e.unstable_scheduleCallback(e.unstable_NormalPriority, pg)));
  }
  function oo(t) {
    function i(d) {
      return so(d, t);
    }
    if (0 < Zo.length) {
      so(Zo[0], t);
      for (var o = 1; o < Zo.length; o++) {
        var l = Zo[o];
        l.blockedOn === t && (l.blockedOn = null);
      }
    }
    for ($i !== null && so($i, t), Ki !== null && so(Ki, t), Zi !== null && so(Zi, t), no.forEach(i), io.forEach(i), o = 0; o < Qi.length; o++) l = Qi[o], l.blockedOn === t && (l.blockedOn = null);
    for (; 0 < Qi.length && (o = Qi[0], o.blockedOn === null); ) bd(o), o.blockedOn === null && Qi.shift();
  }
  var rs = U.ReactCurrentBatchConfig, Jo = !0;
  function mg(t, i, o, l) {
    var d = Dt, p = rs.transition;
    rs.transition = null;
    try {
      Dt = 1, Bl(t, i, o, l);
    } finally {
      Dt = d, rs.transition = p;
    }
  }
  function gg(t, i, o, l) {
    var d = Dt, p = rs.transition;
    rs.transition = null;
    try {
      Dt = 4, Bl(t, i, o, l);
    } finally {
      Dt = d, rs.transition = p;
    }
  }
  function Bl(t, i, o, l) {
    if (Jo) {
      var d = Hl(t, i, o, l);
      if (d === null) ru(t, i, l, ea, o), Ad(t, l);
      else if (hg(d, t, i, o, l)) l.stopPropagation();
      else if (Ad(t, l), i & 4 && -1 < fg.indexOf(t)) {
        for (; d !== null; ) {
          var p = xo(d);
          if (p !== null && Md(p), p = Hl(t, i, o, l), p === null && ru(t, i, l, ea, o), p === d) break;
          d = p;
        }
        d !== null && l.stopPropagation();
      } else ru(t, i, l, null, o);
    }
  }
  var ea = null;
  function Hl(t, i, o, l) {
    if (ea = null, t = De(l), t = Pr(t), t !== null) if (i = ii(t), i === null) t = null;
    else if (o = i.tag, o === 13) {
      if (t = Rr(i), t !== null) return t;
      t = null;
    } else if (o === 3) {
      if (i.stateNode.current.memoizedState.isDehydrated) return i.tag === 3 ? i.stateNode.containerInfo : null;
      t = null;
    } else i !== t && (t = null);
    return ea = t, null;
  }
  function Cd(t) {
    switch (t) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Q()) {
          case xe:
            return 1;
          case he:
            return 4;
          case Fe:
          case dt:
            return 16;
          case gt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ji = null, Gl = null, ta = null;
  function Pd() {
    if (ta) return ta;
    var t, i = Gl, o = i.length, l, d = "value" in Ji ? Ji.value : Ji.textContent, p = d.length;
    for (t = 0; t < o && i[t] === d[t]; t++) ;
    var E = o - t;
    for (l = 1; l <= E && i[o - l] === d[p - l]; l++) ;
    return ta = d.slice(t, 1 < l ? 1 - l : void 0);
  }
  function na(t) {
    var i = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && i === 13 && (t = 13)) : t = i, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ia() {
    return !0;
  }
  function Ld() {
    return !1;
  }
  function Un(t) {
    function i(o, l, d, p, E) {
      this._reactName = o, this._targetInst = d, this.type = l, this.nativeEvent = p, this.target = E, this.currentTarget = null;
      for (var N in t) t.hasOwnProperty(N) && (o = t[N], this[N] = o ? o(p) : p[N]);
      return this.isDefaultPrevented = (p.defaultPrevented != null ? p.defaultPrevented : p.returnValue === !1) ? ia : Ld, this.isPropagationStopped = Ld, this;
    }
    return H(i.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = ia);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = ia);
    }, persist: function() {
    }, isPersistent: ia }), i;
  }
  var ss = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(t) {
    return t.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Vl = Un(ss), ao = H({}, ss, { view: 0, detail: 0 }), _g = Un(ao), Wl, Xl, lo, ra = H({}, ao, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ql, button: 0, buttons: 0, relatedTarget: function(t) {
    return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
  }, movementX: function(t) {
    return "movementX" in t ? t.movementX : (t !== lo && (lo && t.type === "mousemove" ? (Wl = t.screenX - lo.screenX, Xl = t.screenY - lo.screenY) : Xl = Wl = 0, lo = t), Wl);
  }, movementY: function(t) {
    return "movementY" in t ? t.movementY : Xl;
  } }), Dd = Un(ra), vg = H({}, ra, { dataTransfer: 0 }), xg = Un(vg), yg = H({}, ao, { relatedTarget: 0 }), jl = Un(yg), Sg = H({}, ss, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Mg = Un(Sg), Eg = H({}, ss, { clipboardData: function(t) {
    return "clipboardData" in t ? t.clipboardData : window.clipboardData;
  } }), wg = Un(Eg), Tg = H({}, ss, { data: 0 }), Nd = Un(Tg), Ag = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, bg = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Rg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Cg(t) {
    var i = this.nativeEvent;
    return i.getModifierState ? i.getModifierState(t) : (t = Rg[t]) ? !!i[t] : !1;
  }
  function ql() {
    return Cg;
  }
  var Pg = H({}, ao, { key: function(t) {
    if (t.key) {
      var i = Ag[t.key] || t.key;
      if (i !== "Unidentified") return i;
    }
    return t.type === "keypress" ? (t = na(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? bg[t.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ql, charCode: function(t) {
    return t.type === "keypress" ? na(t) : 0;
  }, keyCode: function(t) {
    return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  }, which: function(t) {
    return t.type === "keypress" ? na(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  } }), Lg = Un(Pg), Dg = H({}, ra, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ud = Un(Dg), Ng = H({}, ao, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ql }), Ug = Un(Ng), Ig = H({}, ss, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Fg = Un(Ig), Og = H({}, ra, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), kg = Un(Og), zg = [9, 13, 27, 32], Yl = c && "CompositionEvent" in window, uo = null;
  c && "documentMode" in document && (uo = document.documentMode);
  var Bg = c && "TextEvent" in window && !uo, Id = c && (!Yl || uo && 8 < uo && 11 >= uo), Fd = " ", Od = !1;
  function kd(t, i) {
    switch (t) {
      case "keyup":
        return zg.indexOf(i.keyCode) !== -1;
      case "keydown":
        return i.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function zd(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var os = !1;
  function Hg(t, i) {
    switch (t) {
      case "compositionend":
        return zd(i);
      case "keypress":
        return i.which !== 32 ? null : (Od = !0, Fd);
      case "textInput":
        return t = i.data, t === Fd && Od ? null : t;
      default:
        return null;
    }
  }
  function Gg(t, i) {
    if (os) return t === "compositionend" || !Yl && kd(t, i) ? (t = Pd(), ta = Gl = Ji = null, os = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(i.ctrlKey || i.altKey || i.metaKey) || i.ctrlKey && i.altKey) {
          if (i.char && 1 < i.char.length) return i.char;
          if (i.which) return String.fromCharCode(i.which);
        }
        return null;
      case "compositionend":
        return Id && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var Vg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Bd(t) {
    var i = t && t.nodeName && t.nodeName.toLowerCase();
    return i === "input" ? !!Vg[t.type] : i === "textarea";
  }
  function Hd(t, i, o, l) {
    et(l), i = ua(i, "onChange"), 0 < i.length && (o = new Vl("onChange", "change", null, o, l), t.push({ event: o, listeners: i }));
  }
  var co = null, fo = null;
  function Wg(t) {
    of(t, 0);
  }
  function sa(t) {
    var i = ds(t);
    if (te(i)) return t;
  }
  function Xg(t, i) {
    if (t === "change") return i;
  }
  var Gd = !1;
  if (c) {
    var $l;
    if (c) {
      var Kl = "oninput" in document;
      if (!Kl) {
        var Vd = document.createElement("div");
        Vd.setAttribute("oninput", "return;"), Kl = typeof Vd.oninput == "function";
      }
      $l = Kl;
    } else $l = !1;
    Gd = $l && (!document.documentMode || 9 < document.documentMode);
  }
  function Wd() {
    co && (co.detachEvent("onpropertychange", Xd), fo = co = null);
  }
  function Xd(t) {
    if (t.propertyName === "value" && sa(fo)) {
      var i = [];
      Hd(i, fo, t, De(t)), Yt(Wg, i);
    }
  }
  function jg(t, i, o) {
    t === "focusin" ? (Wd(), co = i, fo = o, co.attachEvent("onpropertychange", Xd)) : t === "focusout" && Wd();
  }
  function qg(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return sa(fo);
  }
  function Yg(t, i) {
    if (t === "click") return sa(i);
  }
  function $g(t, i) {
    if (t === "input" || t === "change") return sa(i);
  }
  function Kg(t, i) {
    return t === i && (t !== 0 || 1 / t === 1 / i) || t !== t && i !== i;
  }
  var si = typeof Object.is == "function" ? Object.is : Kg;
  function ho(t, i) {
    if (si(t, i)) return !0;
    if (typeof t != "object" || t === null || typeof i != "object" || i === null) return !1;
    var o = Object.keys(t), l = Object.keys(i);
    if (o.length !== l.length) return !1;
    for (l = 0; l < o.length; l++) {
      var d = o[l];
      if (!h.call(i, d) || !si(t[d], i[d])) return !1;
    }
    return !0;
  }
  function jd(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function qd(t, i) {
    var o = jd(t);
    t = 0;
    for (var l; o; ) {
      if (o.nodeType === 3) {
        if (l = t + o.textContent.length, t <= i && l >= i) return { node: o, offset: i - t };
        t = l;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = jd(o);
    }
  }
  function Yd(t, i) {
    return t && i ? t === i ? !0 : t && t.nodeType === 3 ? !1 : i && i.nodeType === 3 ? Yd(t, i.parentNode) : "contains" in t ? t.contains(i) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(i) & 16) : !1 : !1;
  }
  function $d() {
    for (var t = window, i = Ot(); i instanceof t.HTMLIFrameElement; ) {
      try {
        var o = typeof i.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) t = i.contentWindow;
      else break;
      i = Ot(t.document);
    }
    return i;
  }
  function Zl(t) {
    var i = t && t.nodeName && t.nodeName.toLowerCase();
    return i && (i === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || i === "textarea" || t.contentEditable === "true");
  }
  function Zg(t) {
    var i = $d(), o = t.focusedElem, l = t.selectionRange;
    if (i !== o && o && o.ownerDocument && Yd(o.ownerDocument.documentElement, o)) {
      if (l !== null && Zl(o)) {
        if (i = l.start, t = l.end, t === void 0 && (t = i), "selectionStart" in o) o.selectionStart = i, o.selectionEnd = Math.min(t, o.value.length);
        else if (t = (i = o.ownerDocument || document) && i.defaultView || window, t.getSelection) {
          t = t.getSelection();
          var d = o.textContent.length, p = Math.min(l.start, d);
          l = l.end === void 0 ? p : Math.min(l.end, d), !t.extend && p > l && (d = l, l = p, p = d), d = qd(o, p);
          var E = qd(
            o,
            l
          );
          d && E && (t.rangeCount !== 1 || t.anchorNode !== d.node || t.anchorOffset !== d.offset || t.focusNode !== E.node || t.focusOffset !== E.offset) && (i = i.createRange(), i.setStart(d.node, d.offset), t.removeAllRanges(), p > l ? (t.addRange(i), t.extend(E.node, E.offset)) : (i.setEnd(E.node, E.offset), t.addRange(i)));
        }
      }
      for (i = [], t = o; t = t.parentNode; ) t.nodeType === 1 && i.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < i.length; o++) t = i[o], t.element.scrollLeft = t.left, t.element.scrollTop = t.top;
    }
  }
  var Qg = c && "documentMode" in document && 11 >= document.documentMode, as = null, Ql = null, po = null, Jl = !1;
  function Kd(t, i, o) {
    var l = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Jl || as == null || as !== Ot(l) || (l = as, "selectionStart" in l && Zl(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), po && ho(po, l) || (po = l, l = ua(Ql, "onSelect"), 0 < l.length && (i = new Vl("onSelect", "select", null, i, o), t.push({ event: i, listeners: l }), i.target = as)));
  }
  function oa(t, i) {
    var o = {};
    return o[t.toLowerCase()] = i.toLowerCase(), o["Webkit" + t] = "webkit" + i, o["Moz" + t] = "moz" + i, o;
  }
  var ls = { animationend: oa("Animation", "AnimationEnd"), animationiteration: oa("Animation", "AnimationIteration"), animationstart: oa("Animation", "AnimationStart"), transitionend: oa("Transition", "TransitionEnd") }, eu = {}, Zd = {};
  c && (Zd = document.createElement("div").style, "AnimationEvent" in window || (delete ls.animationend.animation, delete ls.animationiteration.animation, delete ls.animationstart.animation), "TransitionEvent" in window || delete ls.transitionend.transition);
  function aa(t) {
    if (eu[t]) return eu[t];
    if (!ls[t]) return t;
    var i = ls[t], o;
    for (o in i) if (i.hasOwnProperty(o) && o in Zd) return eu[t] = i[o];
    return t;
  }
  var Qd = aa("animationend"), Jd = aa("animationiteration"), ef = aa("animationstart"), tf = aa("transitionend"), nf = /* @__PURE__ */ new Map(), rf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function er(t, i) {
    nf.set(t, i), u(i, [t]);
  }
  for (var tu = 0; tu < rf.length; tu++) {
    var nu = rf[tu], Jg = nu.toLowerCase(), e_ = nu[0].toUpperCase() + nu.slice(1);
    er(Jg, "on" + e_);
  }
  er(Qd, "onAnimationEnd"), er(Jd, "onAnimationIteration"), er(ef, "onAnimationStart"), er("dblclick", "onDoubleClick"), er("focusin", "onFocus"), er("focusout", "onBlur"), er(tf, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), u("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), u("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), u("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), u("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), u("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var mo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), t_ = new Set("cancel close invalid load scroll toggle".split(" ").concat(mo));
  function sf(t, i, o) {
    var l = t.type || "unknown-event";
    t.currentTarget = o, ns(l, i, void 0, t), t.currentTarget = null;
  }
  function of(t, i) {
    i = (i & 4) !== 0;
    for (var o = 0; o < t.length; o++) {
      var l = t[o], d = l.event;
      l = l.listeners;
      e: {
        var p = void 0;
        if (i) for (var E = l.length - 1; 0 <= E; E--) {
          var N = l[E], z = N.instance, oe = N.currentTarget;
          if (N = N.listener, z !== p && d.isPropagationStopped()) break e;
          sf(d, N, oe), p = z;
        }
        else for (E = 0; E < l.length; E++) {
          if (N = l[E], z = N.instance, oe = N.currentTarget, N = N.listener, z !== p && d.isPropagationStopped()) break e;
          sf(d, N, oe), p = z;
        }
      }
    }
    if (xi) throw t = ni, xi = !1, ni = null, t;
  }
  function kt(t, i) {
    var o = i[cu];
    o === void 0 && (o = i[cu] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    o.has(l) || (af(i, t, 2, !1), o.add(l));
  }
  function iu(t, i, o) {
    var l = 0;
    i && (l |= 4), af(o, t, l, i);
  }
  var la = "_reactListening" + Math.random().toString(36).slice(2);
  function go(t) {
    if (!t[la]) {
      t[la] = !0, s.forEach(function(o) {
        o !== "selectionchange" && (t_.has(o) || iu(o, !1, t), iu(o, !0, t));
      });
      var i = t.nodeType === 9 ? t : t.ownerDocument;
      i === null || i[la] || (i[la] = !0, iu("selectionchange", !1, i));
    }
  }
  function af(t, i, o, l) {
    switch (Cd(i)) {
      case 1:
        var d = mg;
        break;
      case 4:
        d = gg;
        break;
      default:
        d = Bl;
    }
    o = d.bind(null, i, o, t), d = void 0, !Gt || i !== "touchstart" && i !== "touchmove" && i !== "wheel" || (d = !0), l ? d !== void 0 ? t.addEventListener(i, o, { capture: !0, passive: d }) : t.addEventListener(i, o, !0) : d !== void 0 ? t.addEventListener(i, o, { passive: d }) : t.addEventListener(i, o, !1);
  }
  function ru(t, i, o, l, d) {
    var p = l;
    if ((i & 1) === 0 && (i & 2) === 0 && l !== null) e: for (; ; ) {
      if (l === null) return;
      var E = l.tag;
      if (E === 3 || E === 4) {
        var N = l.stateNode.containerInfo;
        if (N === d || N.nodeType === 8 && N.parentNode === d) break;
        if (E === 4) for (E = l.return; E !== null; ) {
          var z = E.tag;
          if ((z === 3 || z === 4) && (z = E.stateNode.containerInfo, z === d || z.nodeType === 8 && z.parentNode === d)) return;
          E = E.return;
        }
        for (; N !== null; ) {
          if (E = Pr(N), E === null) return;
          if (z = E.tag, z === 5 || z === 6) {
            l = p = E;
            continue e;
          }
          N = N.parentNode;
        }
      }
      l = l.return;
    }
    Yt(function() {
      var oe = p, ye = De(o), we = [];
      e: {
        var ve = nf.get(t);
        if (ve !== void 0) {
          var Oe = Vl, Ve = t;
          switch (t) {
            case "keypress":
              if (na(o) === 0) break e;
            case "keydown":
            case "keyup":
              Oe = Lg;
              break;
            case "focusin":
              Ve = "focus", Oe = jl;
              break;
            case "focusout":
              Ve = "blur", Oe = jl;
              break;
            case "beforeblur":
            case "afterblur":
              Oe = jl;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Oe = Dd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Oe = xg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Oe = Ug;
              break;
            case Qd:
            case Jd:
            case ef:
              Oe = Mg;
              break;
            case tf:
              Oe = Fg;
              break;
            case "scroll":
              Oe = _g;
              break;
            case "wheel":
              Oe = kg;
              break;
            case "copy":
            case "cut":
            case "paste":
              Oe = wg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Oe = Ud;
          }
          var We = (i & 4) !== 0, $t = !We && t === "scroll", Z = We ? ve !== null ? ve + "Capture" : null : ve;
          We = [];
          for (var V = oe, J; V !== null; ) {
            J = V;
            var Re = J.stateNode;
            if (J.tag === 5 && Re !== null && (J = Re, Z !== null && (Re = Mt(V, Z), Re != null && We.push(_o(V, Re, J)))), $t) break;
            V = V.return;
          }
          0 < We.length && (ve = new Oe(ve, Ve, null, o, ye), we.push({ event: ve, listeners: We }));
        }
      }
      if ((i & 7) === 0) {
        e: {
          if (ve = t === "mouseover" || t === "pointerover", Oe = t === "mouseout" || t === "pointerout", ve && o !== yt && (Ve = o.relatedTarget || o.fromElement) && (Pr(Ve) || Ve[Ri])) break e;
          if ((Oe || ve) && (ve = ye.window === ye ? ye : (ve = ye.ownerDocument) ? ve.defaultView || ve.parentWindow : window, Oe ? (Ve = o.relatedTarget || o.toElement, Oe = oe, Ve = Ve ? Pr(Ve) : null, Ve !== null && ($t = ii(Ve), Ve !== $t || Ve.tag !== 5 && Ve.tag !== 6) && (Ve = null)) : (Oe = null, Ve = oe), Oe !== Ve)) {
            if (We = Dd, Re = "onMouseLeave", Z = "onMouseEnter", V = "mouse", (t === "pointerout" || t === "pointerover") && (We = Ud, Re = "onPointerLeave", Z = "onPointerEnter", V = "pointer"), $t = Oe == null ? ve : ds(Oe), J = Ve == null ? ve : ds(Ve), ve = new We(Re, V + "leave", Oe, o, ye), ve.target = $t, ve.relatedTarget = J, Re = null, Pr(ye) === oe && (We = new We(Z, V + "enter", Ve, o, ye), We.target = J, We.relatedTarget = $t, Re = We), $t = Re, Oe && Ve) t: {
              for (We = Oe, Z = Ve, V = 0, J = We; J; J = us(J)) V++;
              for (J = 0, Re = Z; Re; Re = us(Re)) J++;
              for (; 0 < V - J; ) We = us(We), V--;
              for (; 0 < J - V; ) Z = us(Z), J--;
              for (; V--; ) {
                if (We === Z || Z !== null && We === Z.alternate) break t;
                We = us(We), Z = us(Z);
              }
              We = null;
            }
            else We = null;
            Oe !== null && lf(we, ve, Oe, We, !1), Ve !== null && $t !== null && lf(we, $t, Ve, We, !0);
          }
        }
        e: {
          if (ve = oe ? ds(oe) : window, Oe = ve.nodeName && ve.nodeName.toLowerCase(), Oe === "select" || Oe === "input" && ve.type === "file") var $e = Xg;
          else if (Bd(ve)) if (Gd) $e = $g;
          else {
            $e = qg;
            var tt = jg;
          }
          else (Oe = ve.nodeName) && Oe.toLowerCase() === "input" && (ve.type === "checkbox" || ve.type === "radio") && ($e = Yg);
          if ($e && ($e = $e(t, oe))) {
            Hd(we, $e, o, ye);
            break e;
          }
          tt && tt(t, ve, oe), t === "focusout" && (tt = ve._wrapperState) && tt.controlled && ve.type === "number" && P(ve, "number", ve.value);
        }
        switch (tt = oe ? ds(oe) : window, t) {
          case "focusin":
            (Bd(tt) || tt.contentEditable === "true") && (as = tt, Ql = oe, po = null);
            break;
          case "focusout":
            po = Ql = as = null;
            break;
          case "mousedown":
            Jl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Jl = !1, Kd(we, o, ye);
            break;
          case "selectionchange":
            if (Qg) break;
          case "keydown":
          case "keyup":
            Kd(we, o, ye);
        }
        var nt;
        if (Yl) e: {
          switch (t) {
            case "compositionstart":
              var lt = "onCompositionStart";
              break e;
            case "compositionend":
              lt = "onCompositionEnd";
              break e;
            case "compositionupdate":
              lt = "onCompositionUpdate";
              break e;
          }
          lt = void 0;
        }
        else os ? kd(t, o) && (lt = "onCompositionEnd") : t === "keydown" && o.keyCode === 229 && (lt = "onCompositionStart");
        lt && (Id && o.locale !== "ko" && (os || lt !== "onCompositionStart" ? lt === "onCompositionEnd" && os && (nt = Pd()) : (Ji = ye, Gl = "value" in Ji ? Ji.value : Ji.textContent, os = !0)), tt = ua(oe, lt), 0 < tt.length && (lt = new Nd(lt, t, null, o, ye), we.push({ event: lt, listeners: tt }), nt ? lt.data = nt : (nt = zd(o), nt !== null && (lt.data = nt)))), (nt = Bg ? Hg(t, o) : Gg(t, o)) && (oe = ua(oe, "onBeforeInput"), 0 < oe.length && (ye = new Nd("onBeforeInput", "beforeinput", null, o, ye), we.push({ event: ye, listeners: oe }), ye.data = nt));
      }
      of(we, i);
    });
  }
  function _o(t, i, o) {
    return { instance: t, listener: i, currentTarget: o };
  }
  function ua(t, i) {
    for (var o = i + "Capture", l = []; t !== null; ) {
      var d = t, p = d.stateNode;
      d.tag === 5 && p !== null && (d = p, p = Mt(t, o), p != null && l.unshift(_o(t, p, d)), p = Mt(t, i), p != null && l.push(_o(t, p, d))), t = t.return;
    }
    return l;
  }
  function us(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function lf(t, i, o, l, d) {
    for (var p = i._reactName, E = []; o !== null && o !== l; ) {
      var N = o, z = N.alternate, oe = N.stateNode;
      if (z !== null && z === l) break;
      N.tag === 5 && oe !== null && (N = oe, d ? (z = Mt(o, p), z != null && E.unshift(_o(o, z, N))) : d || (z = Mt(o, p), z != null && E.push(_o(o, z, N)))), o = o.return;
    }
    E.length !== 0 && t.push({ event: i, listeners: E });
  }
  var n_ = /\r\n?/g, i_ = /\u0000|\uFFFD/g;
  function uf(t) {
    return (typeof t == "string" ? t : "" + t).replace(n_, `
`).replace(i_, "");
  }
  function ca(t, i, o) {
    if (i = uf(i), uf(t) !== i && o) throw Error(n(425));
  }
  function da() {
  }
  var su = null, ou = null;
  function au(t, i) {
    return t === "textarea" || t === "noscript" || typeof i.children == "string" || typeof i.children == "number" || typeof i.dangerouslySetInnerHTML == "object" && i.dangerouslySetInnerHTML !== null && i.dangerouslySetInnerHTML.__html != null;
  }
  var lu = typeof setTimeout == "function" ? setTimeout : void 0, r_ = typeof clearTimeout == "function" ? clearTimeout : void 0, cf = typeof Promise == "function" ? Promise : void 0, s_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof cf < "u" ? function(t) {
    return cf.resolve(null).then(t).catch(o_);
  } : lu;
  function o_(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function uu(t, i) {
    var o = i, l = 0;
    do {
      var d = o.nextSibling;
      if (t.removeChild(o), d && d.nodeType === 8) if (o = d.data, o === "/$") {
        if (l === 0) {
          t.removeChild(d), oo(i);
          return;
        }
        l--;
      } else o !== "$" && o !== "$?" && o !== "$!" || l++;
      o = d;
    } while (o);
    oo(i);
  }
  function tr(t) {
    for (; t != null; t = t.nextSibling) {
      var i = t.nodeType;
      if (i === 1 || i === 3) break;
      if (i === 8) {
        if (i = t.data, i === "$" || i === "$!" || i === "$?") break;
        if (i === "/$") return null;
      }
    }
    return t;
  }
  function df(t) {
    t = t.previousSibling;
    for (var i = 0; t; ) {
      if (t.nodeType === 8) {
        var o = t.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (i === 0) return t;
          i--;
        } else o === "/$" && i++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var cs = Math.random().toString(36).slice(2), Si = "__reactFiber$" + cs, vo = "__reactProps$" + cs, Ri = "__reactContainer$" + cs, cu = "__reactEvents$" + cs, a_ = "__reactListeners$" + cs, l_ = "__reactHandles$" + cs;
  function Pr(t) {
    var i = t[Si];
    if (i) return i;
    for (var o = t.parentNode; o; ) {
      if (i = o[Ri] || o[Si]) {
        if (o = i.alternate, i.child !== null || o !== null && o.child !== null) for (t = df(t); t !== null; ) {
          if (o = t[Si]) return o;
          t = df(t);
        }
        return i;
      }
      t = o, o = t.parentNode;
    }
    return null;
  }
  function xo(t) {
    return t = t[Si] || t[Ri], !t || t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3 ? null : t;
  }
  function ds(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(n(33));
  }
  function fa(t) {
    return t[vo] || null;
  }
  var du = [], fs = -1;
  function nr(t) {
    return { current: t };
  }
  function zt(t) {
    0 > fs || (t.current = du[fs], du[fs] = null, fs--);
  }
  function It(t, i) {
    fs++, du[fs] = t.current, t.current = i;
  }
  var ir = {}, fn = nr(ir), wn = nr(!1), Lr = ir;
  function hs(t, i) {
    var o = t.type.contextTypes;
    if (!o) return ir;
    var l = t.stateNode;
    if (l && l.__reactInternalMemoizedUnmaskedChildContext === i) return l.__reactInternalMemoizedMaskedChildContext;
    var d = {}, p;
    for (p in o) d[p] = i[p];
    return l && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = i, t.__reactInternalMemoizedMaskedChildContext = d), d;
  }
  function Tn(t) {
    return t = t.childContextTypes, t != null;
  }
  function ha() {
    zt(wn), zt(fn);
  }
  function ff(t, i, o) {
    if (fn.current !== ir) throw Error(n(168));
    It(fn, i), It(wn, o);
  }
  function hf(t, i, o) {
    var l = t.stateNode;
    if (i = i.childContextTypes, typeof l.getChildContext != "function") return o;
    l = l.getChildContext();
    for (var d in l) if (!(d in i)) throw Error(n(108, Te(t) || "Unknown", d));
    return H({}, o, l);
  }
  function pa(t) {
    return t = (t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext || ir, Lr = fn.current, It(fn, t), It(wn, wn.current), !0;
  }
  function pf(t, i, o) {
    var l = t.stateNode;
    if (!l) throw Error(n(169));
    o ? (t = hf(t, i, Lr), l.__reactInternalMemoizedMergedChildContext = t, zt(wn), zt(fn), It(fn, t)) : zt(wn), It(wn, o);
  }
  var Ci = null, ma = !1, fu = !1;
  function mf(t) {
    Ci === null ? Ci = [t] : Ci.push(t);
  }
  function u_(t) {
    ma = !0, mf(t);
  }
  function rr() {
    if (!fu && Ci !== null) {
      fu = !0;
      var t = 0, i = Dt;
      try {
        var o = Ci;
        for (Dt = 1; t < o.length; t++) {
          var l = o[t];
          do
            l = l(!0);
          while (l !== null);
        }
        Ci = null, ma = !1;
      } catch (d) {
        throw Ci !== null && (Ci = Ci.slice(t + 1)), re(xe, rr), d;
      } finally {
        Dt = i, fu = !1;
      }
    }
    return null;
  }
  var ps = [], ms = 0, ga = null, _a = 0, Xn = [], jn = 0, Dr = null, Pi = 1, Li = "";
  function Nr(t, i) {
    ps[ms++] = _a, ps[ms++] = ga, ga = t, _a = i;
  }
  function gf(t, i, o) {
    Xn[jn++] = Pi, Xn[jn++] = Li, Xn[jn++] = Dr, Dr = t;
    var l = Pi;
    t = Li;
    var d = 32 - Vt(l) - 1;
    l &= ~(1 << d), o += 1;
    var p = 32 - Vt(i) + d;
    if (30 < p) {
      var E = d - d % 5;
      p = (l & (1 << E) - 1).toString(32), l >>= E, d -= E, Pi = 1 << 32 - Vt(i) + d | o << d | l, Li = p + t;
    } else Pi = 1 << p | o << d | l, Li = t;
  }
  function hu(t) {
    t.return !== null && (Nr(t, 1), gf(t, 1, 0));
  }
  function pu(t) {
    for (; t === ga; ) ga = ps[--ms], ps[ms] = null, _a = ps[--ms], ps[ms] = null;
    for (; t === Dr; ) Dr = Xn[--jn], Xn[jn] = null, Li = Xn[--jn], Xn[jn] = null, Pi = Xn[--jn], Xn[jn] = null;
  }
  var In = null, Fn = null, Ht = !1, oi = null;
  function _f(t, i) {
    var o = Kn(5, null, null, 0);
    o.elementType = "DELETED", o.stateNode = i, o.return = t, i = t.deletions, i === null ? (t.deletions = [o], t.flags |= 16) : i.push(o);
  }
  function vf(t, i) {
    switch (t.tag) {
      case 5:
        var o = t.type;
        return i = i.nodeType !== 1 || o.toLowerCase() !== i.nodeName.toLowerCase() ? null : i, i !== null ? (t.stateNode = i, In = t, Fn = tr(i.firstChild), !0) : !1;
      case 6:
        return i = t.pendingProps === "" || i.nodeType !== 3 ? null : i, i !== null ? (t.stateNode = i, In = t, Fn = null, !0) : !1;
      case 13:
        return i = i.nodeType !== 8 ? null : i, i !== null ? (o = Dr !== null ? { id: Pi, overflow: Li } : null, t.memoizedState = { dehydrated: i, treeContext: o, retryLane: 1073741824 }, o = Kn(18, null, null, 0), o.stateNode = i, o.return = t, t.child = o, In = t, Fn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function mu(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function gu(t) {
    if (Ht) {
      var i = Fn;
      if (i) {
        var o = i;
        if (!vf(t, i)) {
          if (mu(t)) throw Error(n(418));
          i = tr(o.nextSibling);
          var l = In;
          i && vf(t, i) ? _f(l, o) : (t.flags = t.flags & -4097 | 2, Ht = !1, In = t);
        }
      } else {
        if (mu(t)) throw Error(n(418));
        t.flags = t.flags & -4097 | 2, Ht = !1, In = t;
      }
    }
  }
  function xf(t) {
    for (t = t.return; t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13; ) t = t.return;
    In = t;
  }
  function va(t) {
    if (t !== In) return !1;
    if (!Ht) return xf(t), Ht = !0, !1;
    var i;
    if ((i = t.tag !== 3) && !(i = t.tag !== 5) && (i = t.type, i = i !== "head" && i !== "body" && !au(t.type, t.memoizedProps)), i && (i = Fn)) {
      if (mu(t)) throw yf(), Error(n(418));
      for (; i; ) _f(t, i), i = tr(i.nextSibling);
    }
    if (xf(t), t.tag === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(n(317));
      e: {
        for (t = t.nextSibling, i = 0; t; ) {
          if (t.nodeType === 8) {
            var o = t.data;
            if (o === "/$") {
              if (i === 0) {
                Fn = tr(t.nextSibling);
                break e;
              }
              i--;
            } else o !== "$" && o !== "$!" && o !== "$?" || i++;
          }
          t = t.nextSibling;
        }
        Fn = null;
      }
    } else Fn = In ? tr(t.stateNode.nextSibling) : null;
    return !0;
  }
  function yf() {
    for (var t = Fn; t; ) t = tr(t.nextSibling);
  }
  function gs() {
    Fn = In = null, Ht = !1;
  }
  function _u(t) {
    oi === null ? oi = [t] : oi.push(t);
  }
  var c_ = U.ReactCurrentBatchConfig;
  function yo(t, i, o) {
    if (t = o.ref, t !== null && typeof t != "function" && typeof t != "object") {
      if (o._owner) {
        if (o = o._owner, o) {
          if (o.tag !== 1) throw Error(n(309));
          var l = o.stateNode;
        }
        if (!l) throw Error(n(147, t));
        var d = l, p = "" + t;
        return i !== null && i.ref !== null && typeof i.ref == "function" && i.ref._stringRef === p ? i.ref : (i = function(E) {
          var N = d.refs;
          E === null ? delete N[p] : N[p] = E;
        }, i._stringRef = p, i);
      }
      if (typeof t != "string") throw Error(n(284));
      if (!o._owner) throw Error(n(290, t));
    }
    return t;
  }
  function xa(t, i) {
    throw t = Object.prototype.toString.call(i), Error(n(31, t === "[object Object]" ? "object with keys {" + Object.keys(i).join(", ") + "}" : t));
  }
  function Sf(t) {
    var i = t._init;
    return i(t._payload);
  }
  function Mf(t) {
    function i(Z, V) {
      if (t) {
        var J = Z.deletions;
        J === null ? (Z.deletions = [V], Z.flags |= 16) : J.push(V);
      }
    }
    function o(Z, V) {
      if (!t) return null;
      for (; V !== null; ) i(Z, V), V = V.sibling;
      return null;
    }
    function l(Z, V) {
      for (Z = /* @__PURE__ */ new Map(); V !== null; ) V.key !== null ? Z.set(V.key, V) : Z.set(V.index, V), V = V.sibling;
      return Z;
    }
    function d(Z, V) {
      return Z = fr(Z, V), Z.index = 0, Z.sibling = null, Z;
    }
    function p(Z, V, J) {
      return Z.index = J, t ? (J = Z.alternate, J !== null ? (J = J.index, J < V ? (Z.flags |= 2, V) : J) : (Z.flags |= 2, V)) : (Z.flags |= 1048576, V);
    }
    function E(Z) {
      return t && Z.alternate === null && (Z.flags |= 2), Z;
    }
    function N(Z, V, J, Re) {
      return V === null || V.tag !== 6 ? (V = lc(J, Z.mode, Re), V.return = Z, V) : (V = d(V, J), V.return = Z, V);
    }
    function z(Z, V, J, Re) {
      var $e = J.type;
      return $e === I ? ye(Z, V, J.props.children, Re, J.key) : V !== null && (V.elementType === $e || typeof $e == "object" && $e !== null && $e.$$typeof === ne && Sf($e) === V.type) ? (Re = d(V, J.props), Re.ref = yo(Z, V, J), Re.return = Z, Re) : (Re = Va(J.type, J.key, J.props, null, Z.mode, Re), Re.ref = yo(Z, V, J), Re.return = Z, Re);
    }
    function oe(Z, V, J, Re) {
      return V === null || V.tag !== 4 || V.stateNode.containerInfo !== J.containerInfo || V.stateNode.implementation !== J.implementation ? (V = uc(J, Z.mode, Re), V.return = Z, V) : (V = d(V, J.children || []), V.return = Z, V);
    }
    function ye(Z, V, J, Re, $e) {
      return V === null || V.tag !== 7 ? (V = Hr(J, Z.mode, Re, $e), V.return = Z, V) : (V = d(V, J), V.return = Z, V);
    }
    function we(Z, V, J) {
      if (typeof V == "string" && V !== "" || typeof V == "number") return V = lc("" + V, Z.mode, J), V.return = Z, V;
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case j:
            return J = Va(V.type, V.key, V.props, null, Z.mode, J), J.ref = yo(Z, null, V), J.return = Z, J;
          case O:
            return V = uc(V, Z.mode, J), V.return = Z, V;
          case ne:
            var Re = V._init;
            return we(Z, Re(V._payload), J);
        }
        if (A(V) || Y(V)) return V = Hr(V, Z.mode, J, null), V.return = Z, V;
        xa(Z, V);
      }
      return null;
    }
    function ve(Z, V, J, Re) {
      var $e = V !== null ? V.key : null;
      if (typeof J == "string" && J !== "" || typeof J == "number") return $e !== null ? null : N(Z, V, "" + J, Re);
      if (typeof J == "object" && J !== null) {
        switch (J.$$typeof) {
          case j:
            return J.key === $e ? z(Z, V, J, Re) : null;
          case O:
            return J.key === $e ? oe(Z, V, J, Re) : null;
          case ne:
            return $e = J._init, ve(
              Z,
              V,
              $e(J._payload),
              Re
            );
        }
        if (A(J) || Y(J)) return $e !== null ? null : ye(Z, V, J, Re, null);
        xa(Z, J);
      }
      return null;
    }
    function Oe(Z, V, J, Re, $e) {
      if (typeof Re == "string" && Re !== "" || typeof Re == "number") return Z = Z.get(J) || null, N(V, Z, "" + Re, $e);
      if (typeof Re == "object" && Re !== null) {
        switch (Re.$$typeof) {
          case j:
            return Z = Z.get(Re.key === null ? J : Re.key) || null, z(V, Z, Re, $e);
          case O:
            return Z = Z.get(Re.key === null ? J : Re.key) || null, oe(V, Z, Re, $e);
          case ne:
            var tt = Re._init;
            return Oe(Z, V, J, tt(Re._payload), $e);
        }
        if (A(Re) || Y(Re)) return Z = Z.get(J) || null, ye(V, Z, Re, $e, null);
        xa(V, Re);
      }
      return null;
    }
    function Ve(Z, V, J, Re) {
      for (var $e = null, tt = null, nt = V, lt = V = 0, sn = null; nt !== null && lt < J.length; lt++) {
        nt.index > lt ? (sn = nt, nt = null) : sn = nt.sibling;
        var Rt = ve(Z, nt, J[lt], Re);
        if (Rt === null) {
          nt === null && (nt = sn);
          break;
        }
        t && nt && Rt.alternate === null && i(Z, nt), V = p(Rt, V, lt), tt === null ? $e = Rt : tt.sibling = Rt, tt = Rt, nt = sn;
      }
      if (lt === J.length) return o(Z, nt), Ht && Nr(Z, lt), $e;
      if (nt === null) {
        for (; lt < J.length; lt++) nt = we(Z, J[lt], Re), nt !== null && (V = p(nt, V, lt), tt === null ? $e = nt : tt.sibling = nt, tt = nt);
        return Ht && Nr(Z, lt), $e;
      }
      for (nt = l(Z, nt); lt < J.length; lt++) sn = Oe(nt, Z, lt, J[lt], Re), sn !== null && (t && sn.alternate !== null && nt.delete(sn.key === null ? lt : sn.key), V = p(sn, V, lt), tt === null ? $e = sn : tt.sibling = sn, tt = sn);
      return t && nt.forEach(function(hr) {
        return i(Z, hr);
      }), Ht && Nr(Z, lt), $e;
    }
    function We(Z, V, J, Re) {
      var $e = Y(J);
      if (typeof $e != "function") throw Error(n(150));
      if (J = $e.call(J), J == null) throw Error(n(151));
      for (var tt = $e = null, nt = V, lt = V = 0, sn = null, Rt = J.next(); nt !== null && !Rt.done; lt++, Rt = J.next()) {
        nt.index > lt ? (sn = nt, nt = null) : sn = nt.sibling;
        var hr = ve(Z, nt, Rt.value, Re);
        if (hr === null) {
          nt === null && (nt = sn);
          break;
        }
        t && nt && hr.alternate === null && i(Z, nt), V = p(hr, V, lt), tt === null ? $e = hr : tt.sibling = hr, tt = hr, nt = sn;
      }
      if (Rt.done) return o(
        Z,
        nt
      ), Ht && Nr(Z, lt), $e;
      if (nt === null) {
        for (; !Rt.done; lt++, Rt = J.next()) Rt = we(Z, Rt.value, Re), Rt !== null && (V = p(Rt, V, lt), tt === null ? $e = Rt : tt.sibling = Rt, tt = Rt);
        return Ht && Nr(Z, lt), $e;
      }
      for (nt = l(Z, nt); !Rt.done; lt++, Rt = J.next()) Rt = Oe(nt, Z, lt, Rt.value, Re), Rt !== null && (t && Rt.alternate !== null && nt.delete(Rt.key === null ? lt : Rt.key), V = p(Rt, V, lt), tt === null ? $e = Rt : tt.sibling = Rt, tt = Rt);
      return t && nt.forEach(function(V_) {
        return i(Z, V_);
      }), Ht && Nr(Z, lt), $e;
    }
    function $t(Z, V, J, Re) {
      if (typeof J == "object" && J !== null && J.type === I && J.key === null && (J = J.props.children), typeof J == "object" && J !== null) {
        switch (J.$$typeof) {
          case j:
            e: {
              for (var $e = J.key, tt = V; tt !== null; ) {
                if (tt.key === $e) {
                  if ($e = J.type, $e === I) {
                    if (tt.tag === 7) {
                      o(Z, tt.sibling), V = d(tt, J.props.children), V.return = Z, Z = V;
                      break e;
                    }
                  } else if (tt.elementType === $e || typeof $e == "object" && $e !== null && $e.$$typeof === ne && Sf($e) === tt.type) {
                    o(Z, tt.sibling), V = d(tt, J.props), V.ref = yo(Z, tt, J), V.return = Z, Z = V;
                    break e;
                  }
                  o(Z, tt);
                  break;
                } else i(Z, tt);
                tt = tt.sibling;
              }
              J.type === I ? (V = Hr(J.props.children, Z.mode, Re, J.key), V.return = Z, Z = V) : (Re = Va(J.type, J.key, J.props, null, Z.mode, Re), Re.ref = yo(Z, V, J), Re.return = Z, Z = Re);
            }
            return E(Z);
          case O:
            e: {
              for (tt = J.key; V !== null; ) {
                if (V.key === tt) if (V.tag === 4 && V.stateNode.containerInfo === J.containerInfo && V.stateNode.implementation === J.implementation) {
                  o(Z, V.sibling), V = d(V, J.children || []), V.return = Z, Z = V;
                  break e;
                } else {
                  o(Z, V);
                  break;
                }
                else i(Z, V);
                V = V.sibling;
              }
              V = uc(J, Z.mode, Re), V.return = Z, Z = V;
            }
            return E(Z);
          case ne:
            return tt = J._init, $t(Z, V, tt(J._payload), Re);
        }
        if (A(J)) return Ve(Z, V, J, Re);
        if (Y(J)) return We(Z, V, J, Re);
        xa(Z, J);
      }
      return typeof J == "string" && J !== "" || typeof J == "number" ? (J = "" + J, V !== null && V.tag === 6 ? (o(Z, V.sibling), V = d(V, J), V.return = Z, Z = V) : (o(Z, V), V = lc(J, Z.mode, Re), V.return = Z, Z = V), E(Z)) : o(Z, V);
    }
    return $t;
  }
  var _s = Mf(!0), Ef = Mf(!1), ya = nr(null), Sa = null, vs = null, vu = null;
  function xu() {
    vu = vs = Sa = null;
  }
  function yu(t) {
    var i = ya.current;
    zt(ya), t._currentValue = i;
  }
  function Su(t, i, o) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & i) !== i ? (t.childLanes |= i, l !== null && (l.childLanes |= i)) : l !== null && (l.childLanes & i) !== i && (l.childLanes |= i), t === o) break;
      t = t.return;
    }
  }
  function xs(t, i) {
    Sa = t, vu = vs = null, t = t.dependencies, t !== null && t.firstContext !== null && ((t.lanes & i) !== 0 && (An = !0), t.firstContext = null);
  }
  function qn(t) {
    var i = t._currentValue;
    if (vu !== t) if (t = { context: t, memoizedValue: i, next: null }, vs === null) {
      if (Sa === null) throw Error(n(308));
      vs = t, Sa.dependencies = { lanes: 0, firstContext: t };
    } else vs = vs.next = t;
    return i;
  }
  var Ur = null;
  function Mu(t) {
    Ur === null ? Ur = [t] : Ur.push(t);
  }
  function wf(t, i, o, l) {
    var d = i.interleaved;
    return d === null ? (o.next = o, Mu(i)) : (o.next = d.next, d.next = o), i.interleaved = o, Di(t, l);
  }
  function Di(t, i) {
    t.lanes |= i;
    var o = t.alternate;
    for (o !== null && (o.lanes |= i), o = t, t = t.return; t !== null; ) t.childLanes |= i, o = t.alternate, o !== null && (o.childLanes |= i), o = t, t = t.return;
    return o.tag === 3 ? o.stateNode : null;
  }
  var sr = !1;
  function Eu(t) {
    t.updateQueue = { baseState: t.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Tf(t, i) {
    t = t.updateQueue, i.updateQueue === t && (i.updateQueue = { baseState: t.baseState, firstBaseUpdate: t.firstBaseUpdate, lastBaseUpdate: t.lastBaseUpdate, shared: t.shared, effects: t.effects });
  }
  function Ni(t, i) {
    return { eventTime: t, lane: i, tag: 0, payload: null, callback: null, next: null };
  }
  function or(t, i, o) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Tt & 2) !== 0) {
      var d = l.pending;
      return d === null ? i.next = i : (i.next = d.next, d.next = i), l.pending = i, Di(t, o);
    }
    return d = l.interleaved, d === null ? (i.next = i, Mu(l)) : (i.next = d.next, d.next = i), l.interleaved = i, Di(t, o);
  }
  function Ma(t, i, o) {
    if (i = i.updateQueue, i !== null && (i = i.shared, (o & 4194240) !== 0)) {
      var l = i.lanes;
      l &= t.pendingLanes, o |= l, i.lanes = o, Ol(t, o);
    }
  }
  function Af(t, i) {
    var o = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, o === l)) {
      var d = null, p = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var E = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
          p === null ? d = p = E : p = p.next = E, o = o.next;
        } while (o !== null);
        p === null ? d = p = i : p = p.next = i;
      } else d = p = i;
      o = { baseState: l.baseState, firstBaseUpdate: d, lastBaseUpdate: p, shared: l.shared, effects: l.effects }, t.updateQueue = o;
      return;
    }
    t = o.lastBaseUpdate, t === null ? o.firstBaseUpdate = i : t.next = i, o.lastBaseUpdate = i;
  }
  function Ea(t, i, o, l) {
    var d = t.updateQueue;
    sr = !1;
    var p = d.firstBaseUpdate, E = d.lastBaseUpdate, N = d.shared.pending;
    if (N !== null) {
      d.shared.pending = null;
      var z = N, oe = z.next;
      z.next = null, E === null ? p = oe : E.next = oe, E = z;
      var ye = t.alternate;
      ye !== null && (ye = ye.updateQueue, N = ye.lastBaseUpdate, N !== E && (N === null ? ye.firstBaseUpdate = oe : N.next = oe, ye.lastBaseUpdate = z));
    }
    if (p !== null) {
      var we = d.baseState;
      E = 0, ye = oe = z = null, N = p;
      do {
        var ve = N.lane, Oe = N.eventTime;
        if ((l & ve) === ve) {
          ye !== null && (ye = ye.next = {
            eventTime: Oe,
            lane: 0,
            tag: N.tag,
            payload: N.payload,
            callback: N.callback,
            next: null
          });
          e: {
            var Ve = t, We = N;
            switch (ve = i, Oe = o, We.tag) {
              case 1:
                if (Ve = We.payload, typeof Ve == "function") {
                  we = Ve.call(Oe, we, ve);
                  break e;
                }
                we = Ve;
                break e;
              case 3:
                Ve.flags = Ve.flags & -65537 | 128;
              case 0:
                if (Ve = We.payload, ve = typeof Ve == "function" ? Ve.call(Oe, we, ve) : Ve, ve == null) break e;
                we = H({}, we, ve);
                break e;
              case 2:
                sr = !0;
            }
          }
          N.callback !== null && N.lane !== 0 && (t.flags |= 64, ve = d.effects, ve === null ? d.effects = [N] : ve.push(N));
        } else Oe = { eventTime: Oe, lane: ve, tag: N.tag, payload: N.payload, callback: N.callback, next: null }, ye === null ? (oe = ye = Oe, z = we) : ye = ye.next = Oe, E |= ve;
        if (N = N.next, N === null) {
          if (N = d.shared.pending, N === null) break;
          ve = N, N = ve.next, ve.next = null, d.lastBaseUpdate = ve, d.shared.pending = null;
        }
      } while (!0);
      if (ye === null && (z = we), d.baseState = z, d.firstBaseUpdate = oe, d.lastBaseUpdate = ye, i = d.shared.interleaved, i !== null) {
        d = i;
        do
          E |= d.lane, d = d.next;
        while (d !== i);
      } else p === null && (d.shared.lanes = 0);
      Or |= E, t.lanes = E, t.memoizedState = we;
    }
  }
  function bf(t, i, o) {
    if (t = i.effects, i.effects = null, t !== null) for (i = 0; i < t.length; i++) {
      var l = t[i], d = l.callback;
      if (d !== null) {
        if (l.callback = null, l = o, typeof d != "function") throw Error(n(191, d));
        d.call(l);
      }
    }
  }
  var So = {}, Mi = nr(So), Mo = nr(So), Eo = nr(So);
  function Ir(t) {
    if (t === So) throw Error(n(174));
    return t;
  }
  function wu(t, i) {
    switch (It(Eo, i), It(Mo, t), It(Mi, So), t = i.nodeType, t) {
      case 9:
      case 11:
        i = (i = i.documentElement) ? i.namespaceURI : ze(null, "");
        break;
      default:
        t = t === 8 ? i.parentNode : i, i = t.namespaceURI || null, t = t.tagName, i = ze(i, t);
    }
    zt(Mi), It(Mi, i);
  }
  function ys() {
    zt(Mi), zt(Mo), zt(Eo);
  }
  function Rf(t) {
    Ir(Eo.current);
    var i = Ir(Mi.current), o = ze(i, t.type);
    i !== o && (It(Mo, t), It(Mi, o));
  }
  function Tu(t) {
    Mo.current === t && (zt(Mi), zt(Mo));
  }
  var Wt = nr(0);
  function wa(t) {
    for (var i = t; i !== null; ) {
      if (i.tag === 13) {
        var o = i.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || o.data === "$!")) return i;
      } else if (i.tag === 19 && i.memoizedProps.revealOrder !== void 0) {
        if ((i.flags & 128) !== 0) return i;
      } else if (i.child !== null) {
        i.child.return = i, i = i.child;
        continue;
      }
      if (i === t) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === t) return null;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
    return null;
  }
  var Au = [];
  function bu() {
    for (var t = 0; t < Au.length; t++) Au[t]._workInProgressVersionPrimary = null;
    Au.length = 0;
  }
  var Ta = U.ReactCurrentDispatcher, Ru = U.ReactCurrentBatchConfig, Fr = 0, Xt = null, Qt = null, nn = null, Aa = !1, wo = !1, To = 0, d_ = 0;
  function hn() {
    throw Error(n(321));
  }
  function Cu(t, i) {
    if (i === null) return !1;
    for (var o = 0; o < i.length && o < t.length; o++) if (!si(t[o], i[o])) return !1;
    return !0;
  }
  function Pu(t, i, o, l, d, p) {
    if (Fr = p, Xt = i, i.memoizedState = null, i.updateQueue = null, i.lanes = 0, Ta.current = t === null || t.memoizedState === null ? m_ : g_, t = o(l, d), wo) {
      p = 0;
      do {
        if (wo = !1, To = 0, 25 <= p) throw Error(n(301));
        p += 1, nn = Qt = null, i.updateQueue = null, Ta.current = __, t = o(l, d);
      } while (wo);
    }
    if (Ta.current = Ca, i = Qt !== null && Qt.next !== null, Fr = 0, nn = Qt = Xt = null, Aa = !1, i) throw Error(n(300));
    return t;
  }
  function Lu() {
    var t = To !== 0;
    return To = 0, t;
  }
  function Ei() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return nn === null ? Xt.memoizedState = nn = t : nn = nn.next = t, nn;
  }
  function Yn() {
    if (Qt === null) {
      var t = Xt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Qt.next;
    var i = nn === null ? Xt.memoizedState : nn.next;
    if (i !== null) nn = i, Qt = t;
    else {
      if (t === null) throw Error(n(310));
      Qt = t, t = { memoizedState: Qt.memoizedState, baseState: Qt.baseState, baseQueue: Qt.baseQueue, queue: Qt.queue, next: null }, nn === null ? Xt.memoizedState = nn = t : nn = nn.next = t;
    }
    return nn;
  }
  function Ao(t, i) {
    return typeof i == "function" ? i(t) : i;
  }
  function Du(t) {
    var i = Yn(), o = i.queue;
    if (o === null) throw Error(n(311));
    o.lastRenderedReducer = t;
    var l = Qt, d = l.baseQueue, p = o.pending;
    if (p !== null) {
      if (d !== null) {
        var E = d.next;
        d.next = p.next, p.next = E;
      }
      l.baseQueue = d = p, o.pending = null;
    }
    if (d !== null) {
      p = d.next, l = l.baseState;
      var N = E = null, z = null, oe = p;
      do {
        var ye = oe.lane;
        if ((Fr & ye) === ye) z !== null && (z = z.next = { lane: 0, action: oe.action, hasEagerState: oe.hasEagerState, eagerState: oe.eagerState, next: null }), l = oe.hasEagerState ? oe.eagerState : t(l, oe.action);
        else {
          var we = {
            lane: ye,
            action: oe.action,
            hasEagerState: oe.hasEagerState,
            eagerState: oe.eagerState,
            next: null
          };
          z === null ? (N = z = we, E = l) : z = z.next = we, Xt.lanes |= ye, Or |= ye;
        }
        oe = oe.next;
      } while (oe !== null && oe !== p);
      z === null ? E = l : z.next = N, si(l, i.memoizedState) || (An = !0), i.memoizedState = l, i.baseState = E, i.baseQueue = z, o.lastRenderedState = l;
    }
    if (t = o.interleaved, t !== null) {
      d = t;
      do
        p = d.lane, Xt.lanes |= p, Or |= p, d = d.next;
      while (d !== t);
    } else d === null && (o.lanes = 0);
    return [i.memoizedState, o.dispatch];
  }
  function Nu(t) {
    var i = Yn(), o = i.queue;
    if (o === null) throw Error(n(311));
    o.lastRenderedReducer = t;
    var l = o.dispatch, d = o.pending, p = i.memoizedState;
    if (d !== null) {
      o.pending = null;
      var E = d = d.next;
      do
        p = t(p, E.action), E = E.next;
      while (E !== d);
      si(p, i.memoizedState) || (An = !0), i.memoizedState = p, i.baseQueue === null && (i.baseState = p), o.lastRenderedState = p;
    }
    return [p, l];
  }
  function Cf() {
  }
  function Pf(t, i) {
    var o = Xt, l = Yn(), d = i(), p = !si(l.memoizedState, d);
    if (p && (l.memoizedState = d, An = !0), l = l.queue, Uu(Nf.bind(null, o, l, t), [t]), l.getSnapshot !== i || p || nn !== null && nn.memoizedState.tag & 1) {
      if (o.flags |= 2048, bo(9, Df.bind(null, o, l, d, i), void 0, null), rn === null) throw Error(n(349));
      (Fr & 30) !== 0 || Lf(o, i, d);
    }
    return d;
  }
  function Lf(t, i, o) {
    t.flags |= 16384, t = { getSnapshot: i, value: o }, i = Xt.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, Xt.updateQueue = i, i.stores = [t]) : (o = i.stores, o === null ? i.stores = [t] : o.push(t));
  }
  function Df(t, i, o, l) {
    i.value = o, i.getSnapshot = l, Uf(i) && If(t);
  }
  function Nf(t, i, o) {
    return o(function() {
      Uf(i) && If(t);
    });
  }
  function Uf(t) {
    var i = t.getSnapshot;
    t = t.value;
    try {
      var o = i();
      return !si(t, o);
    } catch {
      return !0;
    }
  }
  function If(t) {
    var i = Di(t, 1);
    i !== null && ci(i, t, 1, -1);
  }
  function Ff(t) {
    var i = Ei();
    return typeof t == "function" && (t = t()), i.memoizedState = i.baseState = t, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ao, lastRenderedState: t }, i.queue = t, t = t.dispatch = p_.bind(null, Xt, t), [i.memoizedState, t];
  }
  function bo(t, i, o, l) {
    return t = { tag: t, create: i, destroy: o, deps: l, next: null }, i = Xt.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, Xt.updateQueue = i, i.lastEffect = t.next = t) : (o = i.lastEffect, o === null ? i.lastEffect = t.next = t : (l = o.next, o.next = t, t.next = l, i.lastEffect = t)), t;
  }
  function Of() {
    return Yn().memoizedState;
  }
  function ba(t, i, o, l) {
    var d = Ei();
    Xt.flags |= t, d.memoizedState = bo(1 | i, o, void 0, l === void 0 ? null : l);
  }
  function Ra(t, i, o, l) {
    var d = Yn();
    l = l === void 0 ? null : l;
    var p = void 0;
    if (Qt !== null) {
      var E = Qt.memoizedState;
      if (p = E.destroy, l !== null && Cu(l, E.deps)) {
        d.memoizedState = bo(i, o, p, l);
        return;
      }
    }
    Xt.flags |= t, d.memoizedState = bo(1 | i, o, p, l);
  }
  function kf(t, i) {
    return ba(8390656, 8, t, i);
  }
  function Uu(t, i) {
    return Ra(2048, 8, t, i);
  }
  function zf(t, i) {
    return Ra(4, 2, t, i);
  }
  function Bf(t, i) {
    return Ra(4, 4, t, i);
  }
  function Hf(t, i) {
    if (typeof i == "function") return t = t(), i(t), function() {
      i(null);
    };
    if (i != null) return t = t(), i.current = t, function() {
      i.current = null;
    };
  }
  function Gf(t, i, o) {
    return o = o != null ? o.concat([t]) : null, Ra(4, 4, Hf.bind(null, i, t), o);
  }
  function Iu() {
  }
  function Vf(t, i) {
    var o = Yn();
    i = i === void 0 ? null : i;
    var l = o.memoizedState;
    return l !== null && i !== null && Cu(i, l[1]) ? l[0] : (o.memoizedState = [t, i], t);
  }
  function Wf(t, i) {
    var o = Yn();
    i = i === void 0 ? null : i;
    var l = o.memoizedState;
    return l !== null && i !== null && Cu(i, l[1]) ? l[0] : (t = t(), o.memoizedState = [t, i], t);
  }
  function Xf(t, i, o) {
    return (Fr & 21) === 0 ? (t.baseState && (t.baseState = !1, An = !0), t.memoizedState = o) : (si(o, i) || (o = Ko(), Xt.lanes |= o, Or |= o, t.baseState = !0), i);
  }
  function f_(t, i) {
    var o = Dt;
    Dt = o !== 0 && 4 > o ? o : 4, t(!0);
    var l = Ru.transition;
    Ru.transition = {};
    try {
      t(!1), i();
    } finally {
      Dt = o, Ru.transition = l;
    }
  }
  function jf() {
    return Yn().memoizedState;
  }
  function h_(t, i, o) {
    var l = cr(t);
    if (o = { lane: l, action: o, hasEagerState: !1, eagerState: null, next: null }, qf(t)) Yf(i, o);
    else if (o = wf(t, i, o, l), o !== null) {
      var d = yn();
      ci(o, t, l, d), $f(o, i, l);
    }
  }
  function p_(t, i, o) {
    var l = cr(t), d = { lane: l, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (qf(t)) Yf(i, d);
    else {
      var p = t.alternate;
      if (t.lanes === 0 && (p === null || p.lanes === 0) && (p = i.lastRenderedReducer, p !== null)) try {
        var E = i.lastRenderedState, N = p(E, o);
        if (d.hasEagerState = !0, d.eagerState = N, si(N, E)) {
          var z = i.interleaved;
          z === null ? (d.next = d, Mu(i)) : (d.next = z.next, z.next = d), i.interleaved = d;
          return;
        }
      } catch {
      } finally {
      }
      o = wf(t, i, d, l), o !== null && (d = yn(), ci(o, t, l, d), $f(o, i, l));
    }
  }
  function qf(t) {
    var i = t.alternate;
    return t === Xt || i !== null && i === Xt;
  }
  function Yf(t, i) {
    wo = Aa = !0;
    var o = t.pending;
    o === null ? i.next = i : (i.next = o.next, o.next = i), t.pending = i;
  }
  function $f(t, i, o) {
    if ((o & 4194240) !== 0) {
      var l = i.lanes;
      l &= t.pendingLanes, o |= l, i.lanes = o, Ol(t, o);
    }
  }
  var Ca = { readContext: qn, useCallback: hn, useContext: hn, useEffect: hn, useImperativeHandle: hn, useInsertionEffect: hn, useLayoutEffect: hn, useMemo: hn, useReducer: hn, useRef: hn, useState: hn, useDebugValue: hn, useDeferredValue: hn, useTransition: hn, useMutableSource: hn, useSyncExternalStore: hn, useId: hn, unstable_isNewReconciler: !1 }, m_ = { readContext: qn, useCallback: function(t, i) {
    return Ei().memoizedState = [t, i === void 0 ? null : i], t;
  }, useContext: qn, useEffect: kf, useImperativeHandle: function(t, i, o) {
    return o = o != null ? o.concat([t]) : null, ba(
      4194308,
      4,
      Hf.bind(null, i, t),
      o
    );
  }, useLayoutEffect: function(t, i) {
    return ba(4194308, 4, t, i);
  }, useInsertionEffect: function(t, i) {
    return ba(4, 2, t, i);
  }, useMemo: function(t, i) {
    var o = Ei();
    return i = i === void 0 ? null : i, t = t(), o.memoizedState = [t, i], t;
  }, useReducer: function(t, i, o) {
    var l = Ei();
    return i = o !== void 0 ? o(i) : i, l.memoizedState = l.baseState = i, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: t, lastRenderedState: i }, l.queue = t, t = t.dispatch = h_.bind(null, Xt, t), [l.memoizedState, t];
  }, useRef: function(t) {
    var i = Ei();
    return t = { current: t }, i.memoizedState = t;
  }, useState: Ff, useDebugValue: Iu, useDeferredValue: function(t) {
    return Ei().memoizedState = t;
  }, useTransition: function() {
    var t = Ff(!1), i = t[0];
    return t = f_.bind(null, t[1]), Ei().memoizedState = t, [i, t];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(t, i, o) {
    var l = Xt, d = Ei();
    if (Ht) {
      if (o === void 0) throw Error(n(407));
      o = o();
    } else {
      if (o = i(), rn === null) throw Error(n(349));
      (Fr & 30) !== 0 || Lf(l, i, o);
    }
    d.memoizedState = o;
    var p = { value: o, getSnapshot: i };
    return d.queue = p, kf(Nf.bind(
      null,
      l,
      p,
      t
    ), [t]), l.flags |= 2048, bo(9, Df.bind(null, l, p, o, i), void 0, null), o;
  }, useId: function() {
    var t = Ei(), i = rn.identifierPrefix;
    if (Ht) {
      var o = Li, l = Pi;
      o = (l & ~(1 << 32 - Vt(l) - 1)).toString(32) + o, i = ":" + i + "R" + o, o = To++, 0 < o && (i += "H" + o.toString(32)), i += ":";
    } else o = d_++, i = ":" + i + "r" + o.toString(32) + ":";
    return t.memoizedState = i;
  }, unstable_isNewReconciler: !1 }, g_ = {
    readContext: qn,
    useCallback: Vf,
    useContext: qn,
    useEffect: Uu,
    useImperativeHandle: Gf,
    useInsertionEffect: zf,
    useLayoutEffect: Bf,
    useMemo: Wf,
    useReducer: Du,
    useRef: Of,
    useState: function() {
      return Du(Ao);
    },
    useDebugValue: Iu,
    useDeferredValue: function(t) {
      var i = Yn();
      return Xf(i, Qt.memoizedState, t);
    },
    useTransition: function() {
      var t = Du(Ao)[0], i = Yn().memoizedState;
      return [t, i];
    },
    useMutableSource: Cf,
    useSyncExternalStore: Pf,
    useId: jf,
    unstable_isNewReconciler: !1
  }, __ = { readContext: qn, useCallback: Vf, useContext: qn, useEffect: Uu, useImperativeHandle: Gf, useInsertionEffect: zf, useLayoutEffect: Bf, useMemo: Wf, useReducer: Nu, useRef: Of, useState: function() {
    return Nu(Ao);
  }, useDebugValue: Iu, useDeferredValue: function(t) {
    var i = Yn();
    return Qt === null ? i.memoizedState = t : Xf(i, Qt.memoizedState, t);
  }, useTransition: function() {
    var t = Nu(Ao)[0], i = Yn().memoizedState;
    return [t, i];
  }, useMutableSource: Cf, useSyncExternalStore: Pf, useId: jf, unstable_isNewReconciler: !1 };
  function ai(t, i) {
    if (t && t.defaultProps) {
      i = H({}, i), t = t.defaultProps;
      for (var o in t) i[o] === void 0 && (i[o] = t[o]);
      return i;
    }
    return i;
  }
  function Fu(t, i, o, l) {
    i = t.memoizedState, o = o(l, i), o = o == null ? i : H({}, i, o), t.memoizedState = o, t.lanes === 0 && (t.updateQueue.baseState = o);
  }
  var Pa = { isMounted: function(t) {
    return (t = t._reactInternals) ? ii(t) === t : !1;
  }, enqueueSetState: function(t, i, o) {
    t = t._reactInternals;
    var l = yn(), d = cr(t), p = Ni(l, d);
    p.payload = i, o != null && (p.callback = o), i = or(t, p, d), i !== null && (ci(i, t, d, l), Ma(i, t, d));
  }, enqueueReplaceState: function(t, i, o) {
    t = t._reactInternals;
    var l = yn(), d = cr(t), p = Ni(l, d);
    p.tag = 1, p.payload = i, o != null && (p.callback = o), i = or(t, p, d), i !== null && (ci(i, t, d, l), Ma(i, t, d));
  }, enqueueForceUpdate: function(t, i) {
    t = t._reactInternals;
    var o = yn(), l = cr(t), d = Ni(o, l);
    d.tag = 2, i != null && (d.callback = i), i = or(t, d, l), i !== null && (ci(i, t, l, o), Ma(i, t, l));
  } };
  function Kf(t, i, o, l, d, p, E) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, p, E) : i.prototype && i.prototype.isPureReactComponent ? !ho(o, l) || !ho(d, p) : !0;
  }
  function Zf(t, i, o) {
    var l = !1, d = ir, p = i.contextType;
    return typeof p == "object" && p !== null ? p = qn(p) : (d = Tn(i) ? Lr : fn.current, l = i.contextTypes, p = (l = l != null) ? hs(t, d) : ir), i = new i(o, p), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Pa, t.stateNode = i, i._reactInternals = t, l && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = d, t.__reactInternalMemoizedMaskedChildContext = p), i;
  }
  function Qf(t, i, o, l) {
    t = i.state, typeof i.componentWillReceiveProps == "function" && i.componentWillReceiveProps(o, l), typeof i.UNSAFE_componentWillReceiveProps == "function" && i.UNSAFE_componentWillReceiveProps(o, l), i.state !== t && Pa.enqueueReplaceState(i, i.state, null);
  }
  function Ou(t, i, o, l) {
    var d = t.stateNode;
    d.props = o, d.state = t.memoizedState, d.refs = {}, Eu(t);
    var p = i.contextType;
    typeof p == "object" && p !== null ? d.context = qn(p) : (p = Tn(i) ? Lr : fn.current, d.context = hs(t, p)), d.state = t.memoizedState, p = i.getDerivedStateFromProps, typeof p == "function" && (Fu(t, i, p, o), d.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (i = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), i !== d.state && Pa.enqueueReplaceState(d, d.state, null), Ea(t, o, d, l), d.state = t.memoizedState), typeof d.componentDidMount == "function" && (t.flags |= 4194308);
  }
  function Ss(t, i) {
    try {
      var o = "", l = i;
      do
        o += pe(l), l = l.return;
      while (l);
      var d = o;
    } catch (p) {
      d = `
Error generating stack: ` + p.message + `
` + p.stack;
    }
    return { value: t, source: i, stack: d, digest: null };
  }
  function ku(t, i, o) {
    return { value: t, source: null, stack: o ?? null, digest: i ?? null };
  }
  function zu(t, i) {
    try {
      console.error(i.value);
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  var v_ = typeof WeakMap == "function" ? WeakMap : Map;
  function Jf(t, i, o) {
    o = Ni(-1, o), o.tag = 3, o.payload = { element: null };
    var l = i.value;
    return o.callback = function() {
      Oa || (Oa = !0, ec = l), zu(t, i);
    }, o;
  }
  function eh(t, i, o) {
    o = Ni(-1, o), o.tag = 3;
    var l = t.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var d = i.value;
      o.payload = function() {
        return l(d);
      }, o.callback = function() {
        zu(t, i);
      };
    }
    var p = t.stateNode;
    return p !== null && typeof p.componentDidCatch == "function" && (o.callback = function() {
      zu(t, i), typeof l != "function" && (lr === null ? lr = /* @__PURE__ */ new Set([this]) : lr.add(this));
      var E = i.stack;
      this.componentDidCatch(i.value, { componentStack: E !== null ? E : "" });
    }), o;
  }
  function th(t, i, o) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new v_();
      var d = /* @__PURE__ */ new Set();
      l.set(i, d);
    } else d = l.get(i), d === void 0 && (d = /* @__PURE__ */ new Set(), l.set(i, d));
    d.has(o) || (d.add(o), t = D_.bind(null, t, i, o), i.then(t, t));
  }
  function nh(t) {
    do {
      var i;
      if ((i = t.tag === 13) && (i = t.memoizedState, i = i !== null ? i.dehydrated !== null : !0), i) return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function ih(t, i, o, l, d) {
    return (t.mode & 1) === 0 ? (t === i ? t.flags |= 65536 : (t.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (i = Ni(-1, 1), i.tag = 2, or(o, i, 1))), o.lanes |= 1), t) : (t.flags |= 65536, t.lanes = d, t);
  }
  var x_ = U.ReactCurrentOwner, An = !1;
  function xn(t, i, o, l) {
    i.child = t === null ? Ef(i, null, o, l) : _s(i, t.child, o, l);
  }
  function rh(t, i, o, l, d) {
    o = o.render;
    var p = i.ref;
    return xs(i, d), l = Pu(t, i, o, l, p, d), o = Lu(), t !== null && !An ? (i.updateQueue = t.updateQueue, i.flags &= -2053, t.lanes &= ~d, Ui(t, i, d)) : (Ht && o && hu(i), i.flags |= 1, xn(t, i, l, d), i.child);
  }
  function sh(t, i, o, l, d) {
    if (t === null) {
      var p = o.type;
      return typeof p == "function" && !ac(p) && p.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (i.tag = 15, i.type = p, oh(t, i, p, l, d)) : (t = Va(o.type, null, l, i, i.mode, d), t.ref = i.ref, t.return = i, i.child = t);
    }
    if (p = t.child, (t.lanes & d) === 0) {
      var E = p.memoizedProps;
      if (o = o.compare, o = o !== null ? o : ho, o(E, l) && t.ref === i.ref) return Ui(t, i, d);
    }
    return i.flags |= 1, t = fr(p, l), t.ref = i.ref, t.return = i, i.child = t;
  }
  function oh(t, i, o, l, d) {
    if (t !== null) {
      var p = t.memoizedProps;
      if (ho(p, l) && t.ref === i.ref) if (An = !1, i.pendingProps = l = p, (t.lanes & d) !== 0) (t.flags & 131072) !== 0 && (An = !0);
      else return i.lanes = t.lanes, Ui(t, i, d);
    }
    return Bu(t, i, o, l, d);
  }
  function ah(t, i, o) {
    var l = i.pendingProps, d = l.children, p = t !== null ? t.memoizedState : null;
    if (l.mode === "hidden") if ((i.mode & 1) === 0) i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, It(Es, On), On |= o;
    else {
      if ((o & 1073741824) === 0) return t = p !== null ? p.baseLanes | o : o, i.lanes = i.childLanes = 1073741824, i.memoizedState = { baseLanes: t, cachePool: null, transitions: null }, i.updateQueue = null, It(Es, On), On |= t, null;
      i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, l = p !== null ? p.baseLanes : o, It(Es, On), On |= l;
    }
    else p !== null ? (l = p.baseLanes | o, i.memoizedState = null) : l = o, It(Es, On), On |= l;
    return xn(t, i, d, o), i.child;
  }
  function lh(t, i) {
    var o = i.ref;
    (t === null && o !== null || t !== null && t.ref !== o) && (i.flags |= 512, i.flags |= 2097152);
  }
  function Bu(t, i, o, l, d) {
    var p = Tn(o) ? Lr : fn.current;
    return p = hs(i, p), xs(i, d), o = Pu(t, i, o, l, p, d), l = Lu(), t !== null && !An ? (i.updateQueue = t.updateQueue, i.flags &= -2053, t.lanes &= ~d, Ui(t, i, d)) : (Ht && l && hu(i), i.flags |= 1, xn(t, i, o, d), i.child);
  }
  function uh(t, i, o, l, d) {
    if (Tn(o)) {
      var p = !0;
      pa(i);
    } else p = !1;
    if (xs(i, d), i.stateNode === null) Da(t, i), Zf(i, o, l), Ou(i, o, l, d), l = !0;
    else if (t === null) {
      var E = i.stateNode, N = i.memoizedProps;
      E.props = N;
      var z = E.context, oe = o.contextType;
      typeof oe == "object" && oe !== null ? oe = qn(oe) : (oe = Tn(o) ? Lr : fn.current, oe = hs(i, oe));
      var ye = o.getDerivedStateFromProps, we = typeof ye == "function" || typeof E.getSnapshotBeforeUpdate == "function";
      we || typeof E.UNSAFE_componentWillReceiveProps != "function" && typeof E.componentWillReceiveProps != "function" || (N !== l || z !== oe) && Qf(i, E, l, oe), sr = !1;
      var ve = i.memoizedState;
      E.state = ve, Ea(i, l, E, d), z = i.memoizedState, N !== l || ve !== z || wn.current || sr ? (typeof ye == "function" && (Fu(i, o, ye, l), z = i.memoizedState), (N = sr || Kf(i, o, N, l, ve, z, oe)) ? (we || typeof E.UNSAFE_componentWillMount != "function" && typeof E.componentWillMount != "function" || (typeof E.componentWillMount == "function" && E.componentWillMount(), typeof E.UNSAFE_componentWillMount == "function" && E.UNSAFE_componentWillMount()), typeof E.componentDidMount == "function" && (i.flags |= 4194308)) : (typeof E.componentDidMount == "function" && (i.flags |= 4194308), i.memoizedProps = l, i.memoizedState = z), E.props = l, E.state = z, E.context = oe, l = N) : (typeof E.componentDidMount == "function" && (i.flags |= 4194308), l = !1);
    } else {
      E = i.stateNode, Tf(t, i), N = i.memoizedProps, oe = i.type === i.elementType ? N : ai(i.type, N), E.props = oe, we = i.pendingProps, ve = E.context, z = o.contextType, typeof z == "object" && z !== null ? z = qn(z) : (z = Tn(o) ? Lr : fn.current, z = hs(i, z));
      var Oe = o.getDerivedStateFromProps;
      (ye = typeof Oe == "function" || typeof E.getSnapshotBeforeUpdate == "function") || typeof E.UNSAFE_componentWillReceiveProps != "function" && typeof E.componentWillReceiveProps != "function" || (N !== we || ve !== z) && Qf(i, E, l, z), sr = !1, ve = i.memoizedState, E.state = ve, Ea(i, l, E, d);
      var Ve = i.memoizedState;
      N !== we || ve !== Ve || wn.current || sr ? (typeof Oe == "function" && (Fu(i, o, Oe, l), Ve = i.memoizedState), (oe = sr || Kf(i, o, oe, l, ve, Ve, z) || !1) ? (ye || typeof E.UNSAFE_componentWillUpdate != "function" && typeof E.componentWillUpdate != "function" || (typeof E.componentWillUpdate == "function" && E.componentWillUpdate(l, Ve, z), typeof E.UNSAFE_componentWillUpdate == "function" && E.UNSAFE_componentWillUpdate(l, Ve, z)), typeof E.componentDidUpdate == "function" && (i.flags |= 4), typeof E.getSnapshotBeforeUpdate == "function" && (i.flags |= 1024)) : (typeof E.componentDidUpdate != "function" || N === t.memoizedProps && ve === t.memoizedState || (i.flags |= 4), typeof E.getSnapshotBeforeUpdate != "function" || N === t.memoizedProps && ve === t.memoizedState || (i.flags |= 1024), i.memoizedProps = l, i.memoizedState = Ve), E.props = l, E.state = Ve, E.context = z, l = oe) : (typeof E.componentDidUpdate != "function" || N === t.memoizedProps && ve === t.memoizedState || (i.flags |= 4), typeof E.getSnapshotBeforeUpdate != "function" || N === t.memoizedProps && ve === t.memoizedState || (i.flags |= 1024), l = !1);
    }
    return Hu(t, i, o, l, p, d);
  }
  function Hu(t, i, o, l, d, p) {
    lh(t, i);
    var E = (i.flags & 128) !== 0;
    if (!l && !E) return d && pf(i, o, !1), Ui(t, i, p);
    l = i.stateNode, x_.current = i;
    var N = E && typeof o.getDerivedStateFromError != "function" ? null : l.render();
    return i.flags |= 1, t !== null && E ? (i.child = _s(i, t.child, null, p), i.child = _s(i, null, N, p)) : xn(t, i, N, p), i.memoizedState = l.state, d && pf(i, o, !0), i.child;
  }
  function ch(t) {
    var i = t.stateNode;
    i.pendingContext ? ff(t, i.pendingContext, i.pendingContext !== i.context) : i.context && ff(t, i.context, !1), wu(t, i.containerInfo);
  }
  function dh(t, i, o, l, d) {
    return gs(), _u(d), i.flags |= 256, xn(t, i, o, l), i.child;
  }
  var Gu = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Vu(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function fh(t, i, o) {
    var l = i.pendingProps, d = Wt.current, p = !1, E = (i.flags & 128) !== 0, N;
    if ((N = E) || (N = t !== null && t.memoizedState === null ? !1 : (d & 2) !== 0), N ? (p = !0, i.flags &= -129) : (t === null || t.memoizedState !== null) && (d |= 1), It(Wt, d & 1), t === null)
      return gu(i), t = i.memoizedState, t !== null && (t = t.dehydrated, t !== null) ? ((i.mode & 1) === 0 ? i.lanes = 1 : t.data === "$!" ? i.lanes = 8 : i.lanes = 1073741824, null) : (E = l.children, t = l.fallback, p ? (l = i.mode, p = i.child, E = { mode: "hidden", children: E }, (l & 1) === 0 && p !== null ? (p.childLanes = 0, p.pendingProps = E) : p = Wa(E, l, 0, null), t = Hr(t, l, o, null), p.return = i, t.return = i, p.sibling = t, i.child = p, i.child.memoizedState = Vu(o), i.memoizedState = Gu, t) : Wu(i, E));
    if (d = t.memoizedState, d !== null && (N = d.dehydrated, N !== null)) return y_(t, i, E, l, N, d, o);
    if (p) {
      p = l.fallback, E = i.mode, d = t.child, N = d.sibling;
      var z = { mode: "hidden", children: l.children };
      return (E & 1) === 0 && i.child !== d ? (l = i.child, l.childLanes = 0, l.pendingProps = z, i.deletions = null) : (l = fr(d, z), l.subtreeFlags = d.subtreeFlags & 14680064), N !== null ? p = fr(N, p) : (p = Hr(p, E, o, null), p.flags |= 2), p.return = i, l.return = i, l.sibling = p, i.child = l, l = p, p = i.child, E = t.child.memoizedState, E = E === null ? Vu(o) : { baseLanes: E.baseLanes | o, cachePool: null, transitions: E.transitions }, p.memoizedState = E, p.childLanes = t.childLanes & ~o, i.memoizedState = Gu, l;
    }
    return p = t.child, t = p.sibling, l = fr(p, { mode: "visible", children: l.children }), (i.mode & 1) === 0 && (l.lanes = o), l.return = i, l.sibling = null, t !== null && (o = i.deletions, o === null ? (i.deletions = [t], i.flags |= 16) : o.push(t)), i.child = l, i.memoizedState = null, l;
  }
  function Wu(t, i) {
    return i = Wa({ mode: "visible", children: i }, t.mode, 0, null), i.return = t, t.child = i;
  }
  function La(t, i, o, l) {
    return l !== null && _u(l), _s(i, t.child, null, o), t = Wu(i, i.pendingProps.children), t.flags |= 2, i.memoizedState = null, t;
  }
  function y_(t, i, o, l, d, p, E) {
    if (o)
      return i.flags & 256 ? (i.flags &= -257, l = ku(Error(n(422))), La(t, i, E, l)) : i.memoizedState !== null ? (i.child = t.child, i.flags |= 128, null) : (p = l.fallback, d = i.mode, l = Wa({ mode: "visible", children: l.children }, d, 0, null), p = Hr(p, d, E, null), p.flags |= 2, l.return = i, p.return = i, l.sibling = p, i.child = l, (i.mode & 1) !== 0 && _s(i, t.child, null, E), i.child.memoizedState = Vu(E), i.memoizedState = Gu, p);
    if ((i.mode & 1) === 0) return La(t, i, E, null);
    if (d.data === "$!") {
      if (l = d.nextSibling && d.nextSibling.dataset, l) var N = l.dgst;
      return l = N, p = Error(n(419)), l = ku(p, l, void 0), La(t, i, E, l);
    }
    if (N = (E & t.childLanes) !== 0, An || N) {
      if (l = rn, l !== null) {
        switch (E & -E) {
          case 4:
            d = 2;
            break;
          case 16:
            d = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            d = 32;
            break;
          case 536870912:
            d = 268435456;
            break;
          default:
            d = 0;
        }
        d = (d & (l.suspendedLanes | E)) !== 0 ? 0 : d, d !== 0 && d !== p.retryLane && (p.retryLane = d, Di(t, d), ci(l, t, d, -1));
      }
      return oc(), l = ku(Error(n(421))), La(t, i, E, l);
    }
    return d.data === "$?" ? (i.flags |= 128, i.child = t.child, i = N_.bind(null, t), d._reactRetry = i, null) : (t = p.treeContext, Fn = tr(d.nextSibling), In = i, Ht = !0, oi = null, t !== null && (Xn[jn++] = Pi, Xn[jn++] = Li, Xn[jn++] = Dr, Pi = t.id, Li = t.overflow, Dr = i), i = Wu(i, l.children), i.flags |= 4096, i);
  }
  function hh(t, i, o) {
    t.lanes |= i;
    var l = t.alternate;
    l !== null && (l.lanes |= i), Su(t.return, i, o);
  }
  function Xu(t, i, o, l, d) {
    var p = t.memoizedState;
    p === null ? t.memoizedState = { isBackwards: i, rendering: null, renderingStartTime: 0, last: l, tail: o, tailMode: d } : (p.isBackwards = i, p.rendering = null, p.renderingStartTime = 0, p.last = l, p.tail = o, p.tailMode = d);
  }
  function ph(t, i, o) {
    var l = i.pendingProps, d = l.revealOrder, p = l.tail;
    if (xn(t, i, l.children, o), l = Wt.current, (l & 2) !== 0) l = l & 1 | 2, i.flags |= 128;
    else {
      if (t !== null && (t.flags & 128) !== 0) e: for (t = i.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && hh(t, o, i);
        else if (t.tag === 19) hh(t, o, i);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === i) break e;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === i) break e;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      l &= 1;
    }
    if (It(Wt, l), (i.mode & 1) === 0) i.memoizedState = null;
    else switch (d) {
      case "forwards":
        for (o = i.child, d = null; o !== null; ) t = o.alternate, t !== null && wa(t) === null && (d = o), o = o.sibling;
        o = d, o === null ? (d = i.child, i.child = null) : (d = o.sibling, o.sibling = null), Xu(i, !1, d, o, p);
        break;
      case "backwards":
        for (o = null, d = i.child, i.child = null; d !== null; ) {
          if (t = d.alternate, t !== null && wa(t) === null) {
            i.child = d;
            break;
          }
          t = d.sibling, d.sibling = o, o = d, d = t;
        }
        Xu(i, !0, o, null, p);
        break;
      case "together":
        Xu(i, !1, null, null, void 0);
        break;
      default:
        i.memoizedState = null;
    }
    return i.child;
  }
  function Da(t, i) {
    (i.mode & 1) === 0 && t !== null && (t.alternate = null, i.alternate = null, i.flags |= 2);
  }
  function Ui(t, i, o) {
    if (t !== null && (i.dependencies = t.dependencies), Or |= i.lanes, (o & i.childLanes) === 0) return null;
    if (t !== null && i.child !== t.child) throw Error(n(153));
    if (i.child !== null) {
      for (t = i.child, o = fr(t, t.pendingProps), i.child = o, o.return = i; t.sibling !== null; ) t = t.sibling, o = o.sibling = fr(t, t.pendingProps), o.return = i;
      o.sibling = null;
    }
    return i.child;
  }
  function S_(t, i, o) {
    switch (i.tag) {
      case 3:
        ch(i), gs();
        break;
      case 5:
        Rf(i);
        break;
      case 1:
        Tn(i.type) && pa(i);
        break;
      case 4:
        wu(i, i.stateNode.containerInfo);
        break;
      case 10:
        var l = i.type._context, d = i.memoizedProps.value;
        It(ya, l._currentValue), l._currentValue = d;
        break;
      case 13:
        if (l = i.memoizedState, l !== null)
          return l.dehydrated !== null ? (It(Wt, Wt.current & 1), i.flags |= 128, null) : (o & i.child.childLanes) !== 0 ? fh(t, i, o) : (It(Wt, Wt.current & 1), t = Ui(t, i, o), t !== null ? t.sibling : null);
        It(Wt, Wt.current & 1);
        break;
      case 19:
        if (l = (o & i.childLanes) !== 0, (t.flags & 128) !== 0) {
          if (l) return ph(t, i, o);
          i.flags |= 128;
        }
        if (d = i.memoizedState, d !== null && (d.rendering = null, d.tail = null, d.lastEffect = null), It(Wt, Wt.current), l) break;
        return null;
      case 22:
      case 23:
        return i.lanes = 0, ah(t, i, o);
    }
    return Ui(t, i, o);
  }
  var mh, ju, gh, _h;
  mh = function(t, i) {
    for (var o = i.child; o !== null; ) {
      if (o.tag === 5 || o.tag === 6) t.appendChild(o.stateNode);
      else if (o.tag !== 4 && o.child !== null) {
        o.child.return = o, o = o.child;
        continue;
      }
      if (o === i) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === i) return;
        o = o.return;
      }
      o.sibling.return = o.return, o = o.sibling;
    }
  }, ju = function() {
  }, gh = function(t, i, o, l) {
    var d = t.memoizedProps;
    if (d !== l) {
      t = i.stateNode, Ir(Mi.current);
      var p = null;
      switch (o) {
        case "input":
          d = Ke(t, d), l = Ke(t, l), p = [];
          break;
        case "select":
          d = H({}, d, { value: void 0 }), l = H({}, l, { value: void 0 }), p = [];
          break;
        case "textarea":
          d = Ee(t, d), l = Ee(t, l), p = [];
          break;
        default:
          typeof d.onClick != "function" && typeof l.onClick == "function" && (t.onclick = da);
      }
      ct(o, l);
      var E;
      o = null;
      for (oe in d) if (!l.hasOwnProperty(oe) && d.hasOwnProperty(oe) && d[oe] != null) if (oe === "style") {
        var N = d[oe];
        for (E in N) N.hasOwnProperty(E) && (o || (o = {}), o[E] = "");
      } else oe !== "dangerouslySetInnerHTML" && oe !== "children" && oe !== "suppressContentEditableWarning" && oe !== "suppressHydrationWarning" && oe !== "autoFocus" && (a.hasOwnProperty(oe) ? p || (p = []) : (p = p || []).push(oe, null));
      for (oe in l) {
        var z = l[oe];
        if (N = d != null ? d[oe] : void 0, l.hasOwnProperty(oe) && z !== N && (z != null || N != null)) if (oe === "style") if (N) {
          for (E in N) !N.hasOwnProperty(E) || z && z.hasOwnProperty(E) || (o || (o = {}), o[E] = "");
          for (E in z) z.hasOwnProperty(E) && N[E] !== z[E] && (o || (o = {}), o[E] = z[E]);
        } else o || (p || (p = []), p.push(
          oe,
          o
        )), o = z;
        else oe === "dangerouslySetInnerHTML" ? (z = z ? z.__html : void 0, N = N ? N.__html : void 0, z != null && N !== z && (p = p || []).push(oe, z)) : oe === "children" ? typeof z != "string" && typeof z != "number" || (p = p || []).push(oe, "" + z) : oe !== "suppressContentEditableWarning" && oe !== "suppressHydrationWarning" && (a.hasOwnProperty(oe) ? (z != null && oe === "onScroll" && kt("scroll", t), p || N === z || (p = [])) : (p = p || []).push(oe, z));
      }
      o && (p = p || []).push("style", o);
      var oe = p;
      (i.updateQueue = oe) && (i.flags |= 4);
    }
  }, _h = function(t, i, o, l) {
    o !== l && (i.flags |= 4);
  };
  function Ro(t, i) {
    if (!Ht) switch (t.tailMode) {
      case "hidden":
        i = t.tail;
        for (var o = null; i !== null; ) i.alternate !== null && (o = i), i = i.sibling;
        o === null ? t.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = t.tail;
        for (var l = null; o !== null; ) o.alternate !== null && (l = o), o = o.sibling;
        l === null ? i || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
    }
  }
  function pn(t) {
    var i = t.alternate !== null && t.alternate.child === t.child, o = 0, l = 0;
    if (i) for (var d = t.child; d !== null; ) o |= d.lanes | d.childLanes, l |= d.subtreeFlags & 14680064, l |= d.flags & 14680064, d.return = t, d = d.sibling;
    else for (d = t.child; d !== null; ) o |= d.lanes | d.childLanes, l |= d.subtreeFlags, l |= d.flags, d.return = t, d = d.sibling;
    return t.subtreeFlags |= l, t.childLanes = o, i;
  }
  function M_(t, i, o) {
    var l = i.pendingProps;
    switch (pu(i), i.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return pn(i), null;
      case 1:
        return Tn(i.type) && ha(), pn(i), null;
      case 3:
        return l = i.stateNode, ys(), zt(wn), zt(fn), bu(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (va(i) ? i.flags |= 4 : t === null || t.memoizedState.isDehydrated && (i.flags & 256) === 0 || (i.flags |= 1024, oi !== null && (ic(oi), oi = null))), ju(t, i), pn(i), null;
      case 5:
        Tu(i);
        var d = Ir(Eo.current);
        if (o = i.type, t !== null && i.stateNode != null) gh(t, i, o, l, d), t.ref !== i.ref && (i.flags |= 512, i.flags |= 2097152);
        else {
          if (!l) {
            if (i.stateNode === null) throw Error(n(166));
            return pn(i), null;
          }
          if (t = Ir(Mi.current), va(i)) {
            l = i.stateNode, o = i.type;
            var p = i.memoizedProps;
            switch (l[Si] = i, l[vo] = p, t = (i.mode & 1) !== 0, o) {
              case "dialog":
                kt("cancel", l), kt("close", l);
                break;
              case "iframe":
              case "object":
              case "embed":
                kt("load", l);
                break;
              case "video":
              case "audio":
                for (d = 0; d < mo.length; d++) kt(mo[d], l);
                break;
              case "source":
                kt("error", l);
                break;
              case "img":
              case "image":
              case "link":
                kt(
                  "error",
                  l
                ), kt("load", l);
                break;
              case "details":
                kt("toggle", l);
                break;
              case "input":
                rt(l, p), kt("invalid", l);
                break;
              case "select":
                l._wrapperState = { wasMultiple: !!p.multiple }, kt("invalid", l);
                break;
              case "textarea":
                Se(l, p), kt("invalid", l);
            }
            ct(o, p), d = null;
            for (var E in p) if (p.hasOwnProperty(E)) {
              var N = p[E];
              E === "children" ? typeof N == "string" ? l.textContent !== N && (p.suppressHydrationWarning !== !0 && ca(l.textContent, N, t), d = ["children", N]) : typeof N == "number" && l.textContent !== "" + N && (p.suppressHydrationWarning !== !0 && ca(
                l.textContent,
                N,
                t
              ), d = ["children", "" + N]) : a.hasOwnProperty(E) && N != null && E === "onScroll" && kt("scroll", l);
            }
            switch (o) {
              case "input":
                ut(l), ot(l, p, !0);
                break;
              case "textarea":
                ut(l), je(l);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof p.onClick == "function" && (l.onclick = da);
            }
            l = d, i.updateQueue = l, l !== null && (i.flags |= 4);
          } else {
            E = d.nodeType === 9 ? d : d.ownerDocument, t === "http://www.w3.org/1999/xhtml" && (t = Le(o)), t === "http://www.w3.org/1999/xhtml" ? o === "script" ? (t = E.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild)) : typeof l.is == "string" ? t = E.createElement(o, { is: l.is }) : (t = E.createElement(o), o === "select" && (E = t, l.multiple ? E.multiple = !0 : l.size && (E.size = l.size))) : t = E.createElementNS(t, o), t[Si] = i, t[vo] = l, mh(t, i, !1, !1), i.stateNode = t;
            e: {
              switch (E = pt(o, l), o) {
                case "dialog":
                  kt("cancel", t), kt("close", t), d = l;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  kt("load", t), d = l;
                  break;
                case "video":
                case "audio":
                  for (d = 0; d < mo.length; d++) kt(mo[d], t);
                  d = l;
                  break;
                case "source":
                  kt("error", t), d = l;
                  break;
                case "img":
                case "image":
                case "link":
                  kt(
                    "error",
                    t
                  ), kt("load", t), d = l;
                  break;
                case "details":
                  kt("toggle", t), d = l;
                  break;
                case "input":
                  rt(t, l), d = Ke(t, l), kt("invalid", t);
                  break;
                case "option":
                  d = l;
                  break;
                case "select":
                  t._wrapperState = { wasMultiple: !!l.multiple }, d = H({}, l, { value: void 0 }), kt("invalid", t);
                  break;
                case "textarea":
                  Se(t, l), d = Ee(t, l), kt("invalid", t);
                  break;
                default:
                  d = l;
              }
              ct(o, d), N = d;
              for (p in N) if (N.hasOwnProperty(p)) {
                var z = N[p];
                p === "style" ? Xe(t, z) : p === "dangerouslySetInnerHTML" ? (z = z ? z.__html : void 0, z != null && at(t, z)) : p === "children" ? typeof z == "string" ? (o !== "textarea" || z !== "") && ge(t, z) : typeof z == "number" && ge(t, "" + z) : p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && p !== "autoFocus" && (a.hasOwnProperty(p) ? z != null && p === "onScroll" && kt("scroll", t) : z != null && T(t, p, z, E));
              }
              switch (o) {
                case "input":
                  ut(t), ot(t, l, !1);
                  break;
                case "textarea":
                  ut(t), je(t);
                  break;
                case "option":
                  l.value != null && t.setAttribute("value", "" + Ce(l.value));
                  break;
                case "select":
                  t.multiple = !!l.multiple, p = l.value, p != null ? ie(t, !!l.multiple, p, !1) : l.defaultValue != null && ie(
                    t,
                    !!l.multiple,
                    l.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof d.onClick == "function" && (t.onclick = da);
              }
              switch (o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break e;
                case "img":
                  l = !0;
                  break e;
                default:
                  l = !1;
              }
            }
            l && (i.flags |= 4);
          }
          i.ref !== null && (i.flags |= 512, i.flags |= 2097152);
        }
        return pn(i), null;
      case 6:
        if (t && i.stateNode != null) _h(t, i, t.memoizedProps, l);
        else {
          if (typeof l != "string" && i.stateNode === null) throw Error(n(166));
          if (o = Ir(Eo.current), Ir(Mi.current), va(i)) {
            if (l = i.stateNode, o = i.memoizedProps, l[Si] = i, (p = l.nodeValue !== o) && (t = In, t !== null)) switch (t.tag) {
              case 3:
                ca(l.nodeValue, o, (t.mode & 1) !== 0);
                break;
              case 5:
                t.memoizedProps.suppressHydrationWarning !== !0 && ca(l.nodeValue, o, (t.mode & 1) !== 0);
            }
            p && (i.flags |= 4);
          } else l = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(l), l[Si] = i, i.stateNode = l;
        }
        return pn(i), null;
      case 13:
        if (zt(Wt), l = i.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (Ht && Fn !== null && (i.mode & 1) !== 0 && (i.flags & 128) === 0) yf(), gs(), i.flags |= 98560, p = !1;
          else if (p = va(i), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!p) throw Error(n(318));
              if (p = i.memoizedState, p = p !== null ? p.dehydrated : null, !p) throw Error(n(317));
              p[Si] = i;
            } else gs(), (i.flags & 128) === 0 && (i.memoizedState = null), i.flags |= 4;
            pn(i), p = !1;
          } else oi !== null && (ic(oi), oi = null), p = !0;
          if (!p) return i.flags & 65536 ? i : null;
        }
        return (i.flags & 128) !== 0 ? (i.lanes = o, i) : (l = l !== null, l !== (t !== null && t.memoizedState !== null) && l && (i.child.flags |= 8192, (i.mode & 1) !== 0 && (t === null || (Wt.current & 1) !== 0 ? Jt === 0 && (Jt = 3) : oc())), i.updateQueue !== null && (i.flags |= 4), pn(i), null);
      case 4:
        return ys(), ju(t, i), t === null && go(i.stateNode.containerInfo), pn(i), null;
      case 10:
        return yu(i.type._context), pn(i), null;
      case 17:
        return Tn(i.type) && ha(), pn(i), null;
      case 19:
        if (zt(Wt), p = i.memoizedState, p === null) return pn(i), null;
        if (l = (i.flags & 128) !== 0, E = p.rendering, E === null) if (l) Ro(p, !1);
        else {
          if (Jt !== 0 || t !== null && (t.flags & 128) !== 0) for (t = i.child; t !== null; ) {
            if (E = wa(t), E !== null) {
              for (i.flags |= 128, Ro(p, !1), l = E.updateQueue, l !== null && (i.updateQueue = l, i.flags |= 4), i.subtreeFlags = 0, l = o, o = i.child; o !== null; ) p = o, t = l, p.flags &= 14680066, E = p.alternate, E === null ? (p.childLanes = 0, p.lanes = t, p.child = null, p.subtreeFlags = 0, p.memoizedProps = null, p.memoizedState = null, p.updateQueue = null, p.dependencies = null, p.stateNode = null) : (p.childLanes = E.childLanes, p.lanes = E.lanes, p.child = E.child, p.subtreeFlags = 0, p.deletions = null, p.memoizedProps = E.memoizedProps, p.memoizedState = E.memoizedState, p.updateQueue = E.updateQueue, p.type = E.type, t = E.dependencies, p.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), o = o.sibling;
              return It(Wt, Wt.current & 1 | 2), i.child;
            }
            t = t.sibling;
          }
          p.tail !== null && Ie() > ws && (i.flags |= 128, l = !0, Ro(p, !1), i.lanes = 4194304);
        }
        else {
          if (!l) if (t = wa(E), t !== null) {
            if (i.flags |= 128, l = !0, o = t.updateQueue, o !== null && (i.updateQueue = o, i.flags |= 4), Ro(p, !0), p.tail === null && p.tailMode === "hidden" && !E.alternate && !Ht) return pn(i), null;
          } else 2 * Ie() - p.renderingStartTime > ws && o !== 1073741824 && (i.flags |= 128, l = !0, Ro(p, !1), i.lanes = 4194304);
          p.isBackwards ? (E.sibling = i.child, i.child = E) : (o = p.last, o !== null ? o.sibling = E : i.child = E, p.last = E);
        }
        return p.tail !== null ? (i = p.tail, p.rendering = i, p.tail = i.sibling, p.renderingStartTime = Ie(), i.sibling = null, o = Wt.current, It(Wt, l ? o & 1 | 2 : o & 1), i) : (pn(i), null);
      case 22:
      case 23:
        return sc(), l = i.memoizedState !== null, t !== null && t.memoizedState !== null !== l && (i.flags |= 8192), l && (i.mode & 1) !== 0 ? (On & 1073741824) !== 0 && (pn(i), i.subtreeFlags & 6 && (i.flags |= 8192)) : pn(i), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(n(156, i.tag));
  }
  function E_(t, i) {
    switch (pu(i), i.tag) {
      case 1:
        return Tn(i.type) && ha(), t = i.flags, t & 65536 ? (i.flags = t & -65537 | 128, i) : null;
      case 3:
        return ys(), zt(wn), zt(fn), bu(), t = i.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (i.flags = t & -65537 | 128, i) : null;
      case 5:
        return Tu(i), null;
      case 13:
        if (zt(Wt), t = i.memoizedState, t !== null && t.dehydrated !== null) {
          if (i.alternate === null) throw Error(n(340));
          gs();
        }
        return t = i.flags, t & 65536 ? (i.flags = t & -65537 | 128, i) : null;
      case 19:
        return zt(Wt), null;
      case 4:
        return ys(), null;
      case 10:
        return yu(i.type._context), null;
      case 22:
      case 23:
        return sc(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Na = !1, mn = !1, w_ = typeof WeakSet == "function" ? WeakSet : Set, He = null;
  function Ms(t, i) {
    var o = t.ref;
    if (o !== null) if (typeof o == "function") try {
      o(null);
    } catch (l) {
      qt(t, i, l);
    }
    else o.current = null;
  }
  function qu(t, i, o) {
    try {
      o();
    } catch (l) {
      qt(t, i, l);
    }
  }
  var vh = !1;
  function T_(t, i) {
    if (su = Jo, t = $d(), Zl(t)) {
      if ("selectionStart" in t) var o = { start: t.selectionStart, end: t.selectionEnd };
      else e: {
        o = (o = t.ownerDocument) && o.defaultView || window;
        var l = o.getSelection && o.getSelection();
        if (l && l.rangeCount !== 0) {
          o = l.anchorNode;
          var d = l.anchorOffset, p = l.focusNode;
          l = l.focusOffset;
          try {
            o.nodeType, p.nodeType;
          } catch {
            o = null;
            break e;
          }
          var E = 0, N = -1, z = -1, oe = 0, ye = 0, we = t, ve = null;
          t: for (; ; ) {
            for (var Oe; we !== o || d !== 0 && we.nodeType !== 3 || (N = E + d), we !== p || l !== 0 && we.nodeType !== 3 || (z = E + l), we.nodeType === 3 && (E += we.nodeValue.length), (Oe = we.firstChild) !== null; )
              ve = we, we = Oe;
            for (; ; ) {
              if (we === t) break t;
              if (ve === o && ++oe === d && (N = E), ve === p && ++ye === l && (z = E), (Oe = we.nextSibling) !== null) break;
              we = ve, ve = we.parentNode;
            }
            we = Oe;
          }
          o = N === -1 || z === -1 ? null : { start: N, end: z };
        } else o = null;
      }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (ou = { focusedElem: t, selectionRange: o }, Jo = !1, He = i; He !== null; ) if (i = He, t = i.child, (i.subtreeFlags & 1028) !== 0 && t !== null) t.return = i, He = t;
    else for (; He !== null; ) {
      i = He;
      try {
        var Ve = i.alternate;
        if ((i.flags & 1024) !== 0) switch (i.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ve !== null) {
              var We = Ve.memoizedProps, $t = Ve.memoizedState, Z = i.stateNode, V = Z.getSnapshotBeforeUpdate(i.elementType === i.type ? We : ai(i.type, We), $t);
              Z.__reactInternalSnapshotBeforeUpdate = V;
            }
            break;
          case 3:
            var J = i.stateNode.containerInfo;
            J.nodeType === 1 ? J.textContent = "" : J.nodeType === 9 && J.documentElement && J.removeChild(J.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(n(163));
        }
      } catch (Re) {
        qt(i, i.return, Re);
      }
      if (t = i.sibling, t !== null) {
        t.return = i.return, He = t;
        break;
      }
      He = i.return;
    }
    return Ve = vh, vh = !1, Ve;
  }
  function Co(t, i, o) {
    var l = i.updateQueue;
    if (l = l !== null ? l.lastEffect : null, l !== null) {
      var d = l = l.next;
      do {
        if ((d.tag & t) === t) {
          var p = d.destroy;
          d.destroy = void 0, p !== void 0 && qu(i, o, p);
        }
        d = d.next;
      } while (d !== l);
    }
  }
  function Ua(t, i) {
    if (i = i.updateQueue, i = i !== null ? i.lastEffect : null, i !== null) {
      var o = i = i.next;
      do {
        if ((o.tag & t) === t) {
          var l = o.create;
          o.destroy = l();
        }
        o = o.next;
      } while (o !== i);
    }
  }
  function Yu(t) {
    var i = t.ref;
    if (i !== null) {
      var o = t.stateNode;
      switch (t.tag) {
        case 5:
          t = o;
          break;
        default:
          t = o;
      }
      typeof i == "function" ? i(t) : i.current = t;
    }
  }
  function xh(t) {
    var i = t.alternate;
    i !== null && (t.alternate = null, xh(i)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (i = t.stateNode, i !== null && (delete i[Si], delete i[vo], delete i[cu], delete i[a_], delete i[l_])), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  function yh(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function Sh(t) {
    e: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || yh(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function $u(t, i, o) {
    var l = t.tag;
    if (l === 5 || l === 6) t = t.stateNode, i ? o.nodeType === 8 ? o.parentNode.insertBefore(t, i) : o.insertBefore(t, i) : (o.nodeType === 8 ? (i = o.parentNode, i.insertBefore(t, o)) : (i = o, i.appendChild(t)), o = o._reactRootContainer, o != null || i.onclick !== null || (i.onclick = da));
    else if (l !== 4 && (t = t.child, t !== null)) for ($u(t, i, o), t = t.sibling; t !== null; ) $u(t, i, o), t = t.sibling;
  }
  function Ku(t, i, o) {
    var l = t.tag;
    if (l === 5 || l === 6) t = t.stateNode, i ? o.insertBefore(t, i) : o.appendChild(t);
    else if (l !== 4 && (t = t.child, t !== null)) for (Ku(t, i, o), t = t.sibling; t !== null; ) Ku(t, i, o), t = t.sibling;
  }
  var ln = null, li = !1;
  function ar(t, i, o) {
    for (o = o.child; o !== null; ) Mh(t, i, o), o = o.sibling;
  }
  function Mh(t, i, o) {
    if (ft && typeof ft.onCommitFiberUnmount == "function") try {
      ft.onCommitFiberUnmount(Et, o);
    } catch {
    }
    switch (o.tag) {
      case 5:
        mn || Ms(o, i);
      case 6:
        var l = ln, d = li;
        ln = null, ar(t, i, o), ln = l, li = d, ln !== null && (li ? (t = ln, o = o.stateNode, t.nodeType === 8 ? t.parentNode.removeChild(o) : t.removeChild(o)) : ln.removeChild(o.stateNode));
        break;
      case 18:
        ln !== null && (li ? (t = ln, o = o.stateNode, t.nodeType === 8 ? uu(t.parentNode, o) : t.nodeType === 1 && uu(t, o), oo(t)) : uu(ln, o.stateNode));
        break;
      case 4:
        l = ln, d = li, ln = o.stateNode.containerInfo, li = !0, ar(t, i, o), ln = l, li = d;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mn && (l = o.updateQueue, l !== null && (l = l.lastEffect, l !== null))) {
          d = l = l.next;
          do {
            var p = d, E = p.destroy;
            p = p.tag, E !== void 0 && ((p & 2) !== 0 || (p & 4) !== 0) && qu(o, i, E), d = d.next;
          } while (d !== l);
        }
        ar(t, i, o);
        break;
      case 1:
        if (!mn && (Ms(o, i), l = o.stateNode, typeof l.componentWillUnmount == "function")) try {
          l.props = o.memoizedProps, l.state = o.memoizedState, l.componentWillUnmount();
        } catch (N) {
          qt(o, i, N);
        }
        ar(t, i, o);
        break;
      case 21:
        ar(t, i, o);
        break;
      case 22:
        o.mode & 1 ? (mn = (l = mn) || o.memoizedState !== null, ar(t, i, o), mn = l) : ar(t, i, o);
        break;
      default:
        ar(t, i, o);
    }
  }
  function Eh(t) {
    var i = t.updateQueue;
    if (i !== null) {
      t.updateQueue = null;
      var o = t.stateNode;
      o === null && (o = t.stateNode = new w_()), i.forEach(function(l) {
        var d = U_.bind(null, t, l);
        o.has(l) || (o.add(l), l.then(d, d));
      });
    }
  }
  function ui(t, i) {
    var o = i.deletions;
    if (o !== null) for (var l = 0; l < o.length; l++) {
      var d = o[l];
      try {
        var p = t, E = i, N = E;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 5:
              ln = N.stateNode, li = !1;
              break e;
            case 3:
              ln = N.stateNode.containerInfo, li = !0;
              break e;
            case 4:
              ln = N.stateNode.containerInfo, li = !0;
              break e;
          }
          N = N.return;
        }
        if (ln === null) throw Error(n(160));
        Mh(p, E, d), ln = null, li = !1;
        var z = d.alternate;
        z !== null && (z.return = null), d.return = null;
      } catch (oe) {
        qt(d, i, oe);
      }
    }
    if (i.subtreeFlags & 12854) for (i = i.child; i !== null; ) wh(i, t), i = i.sibling;
  }
  function wh(t, i) {
    var o = t.alternate, l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (ui(i, t), wi(t), l & 4) {
          try {
            Co(3, t, t.return), Ua(3, t);
          } catch (We) {
            qt(t, t.return, We);
          }
          try {
            Co(5, t, t.return);
          } catch (We) {
            qt(t, t.return, We);
          }
        }
        break;
      case 1:
        ui(i, t), wi(t), l & 512 && o !== null && Ms(o, o.return);
        break;
      case 5:
        if (ui(i, t), wi(t), l & 512 && o !== null && Ms(o, o.return), t.flags & 32) {
          var d = t.stateNode;
          try {
            ge(d, "");
          } catch (We) {
            qt(t, t.return, We);
          }
        }
        if (l & 4 && (d = t.stateNode, d != null)) {
          var p = t.memoizedProps, E = o !== null ? o.memoizedProps : p, N = t.type, z = t.updateQueue;
          if (t.updateQueue = null, z !== null) try {
            N === "input" && p.type === "radio" && p.name != null && Ge(d, p), pt(N, E);
            var oe = pt(N, p);
            for (E = 0; E < z.length; E += 2) {
              var ye = z[E], we = z[E + 1];
              ye === "style" ? Xe(d, we) : ye === "dangerouslySetInnerHTML" ? at(d, we) : ye === "children" ? ge(d, we) : T(d, ye, we, oe);
            }
            switch (N) {
              case "input":
                At(d, p);
                break;
              case "textarea":
                Ae(d, p);
                break;
              case "select":
                var ve = d._wrapperState.wasMultiple;
                d._wrapperState.wasMultiple = !!p.multiple;
                var Oe = p.value;
                Oe != null ? ie(d, !!p.multiple, Oe, !1) : ve !== !!p.multiple && (p.defaultValue != null ? ie(
                  d,
                  !!p.multiple,
                  p.defaultValue,
                  !0
                ) : ie(d, !!p.multiple, p.multiple ? [] : "", !1));
            }
            d[vo] = p;
          } catch (We) {
            qt(t, t.return, We);
          }
        }
        break;
      case 6:
        if (ui(i, t), wi(t), l & 4) {
          if (t.stateNode === null) throw Error(n(162));
          d = t.stateNode, p = t.memoizedProps;
          try {
            d.nodeValue = p;
          } catch (We) {
            qt(t, t.return, We);
          }
        }
        break;
      case 3:
        if (ui(i, t), wi(t), l & 4 && o !== null && o.memoizedState.isDehydrated) try {
          oo(i.containerInfo);
        } catch (We) {
          qt(t, t.return, We);
        }
        break;
      case 4:
        ui(i, t), wi(t);
        break;
      case 13:
        ui(i, t), wi(t), d = t.child, d.flags & 8192 && (p = d.memoizedState !== null, d.stateNode.isHidden = p, !p || d.alternate !== null && d.alternate.memoizedState !== null || (Ju = Ie())), l & 4 && Eh(t);
        break;
      case 22:
        if (ye = o !== null && o.memoizedState !== null, t.mode & 1 ? (mn = (oe = mn) || ye, ui(i, t), mn = oe) : ui(i, t), wi(t), l & 8192) {
          if (oe = t.memoizedState !== null, (t.stateNode.isHidden = oe) && !ye && (t.mode & 1) !== 0) for (He = t, ye = t.child; ye !== null; ) {
            for (we = He = ye; He !== null; ) {
              switch (ve = He, Oe = ve.child, ve.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Co(4, ve, ve.return);
                  break;
                case 1:
                  Ms(ve, ve.return);
                  var Ve = ve.stateNode;
                  if (typeof Ve.componentWillUnmount == "function") {
                    l = ve, o = ve.return;
                    try {
                      i = l, Ve.props = i.memoizedProps, Ve.state = i.memoizedState, Ve.componentWillUnmount();
                    } catch (We) {
                      qt(l, o, We);
                    }
                  }
                  break;
                case 5:
                  Ms(ve, ve.return);
                  break;
                case 22:
                  if (ve.memoizedState !== null) {
                    bh(we);
                    continue;
                  }
              }
              Oe !== null ? (Oe.return = ve, He = Oe) : bh(we);
            }
            ye = ye.sibling;
          }
          e: for (ye = null, we = t; ; ) {
            if (we.tag === 5) {
              if (ye === null) {
                ye = we;
                try {
                  d = we.stateNode, oe ? (p = d.style, typeof p.setProperty == "function" ? p.setProperty("display", "none", "important") : p.display = "none") : (N = we.stateNode, z = we.memoizedProps.style, E = z != null && z.hasOwnProperty("display") ? z.display : null, N.style.display = st("display", E));
                } catch (We) {
                  qt(t, t.return, We);
                }
              }
            } else if (we.tag === 6) {
              if (ye === null) try {
                we.stateNode.nodeValue = oe ? "" : we.memoizedProps;
              } catch (We) {
                qt(t, t.return, We);
              }
            } else if ((we.tag !== 22 && we.tag !== 23 || we.memoizedState === null || we === t) && we.child !== null) {
              we.child.return = we, we = we.child;
              continue;
            }
            if (we === t) break e;
            for (; we.sibling === null; ) {
              if (we.return === null || we.return === t) break e;
              ye === we && (ye = null), we = we.return;
            }
            ye === we && (ye = null), we.sibling.return = we.return, we = we.sibling;
          }
        }
        break;
      case 19:
        ui(i, t), wi(t), l & 4 && Eh(t);
        break;
      case 21:
        break;
      default:
        ui(
          i,
          t
        ), wi(t);
    }
  }
  function wi(t) {
    var i = t.flags;
    if (i & 2) {
      try {
        e: {
          for (var o = t.return; o !== null; ) {
            if (yh(o)) {
              var l = o;
              break e;
            }
            o = o.return;
          }
          throw Error(n(160));
        }
        switch (l.tag) {
          case 5:
            var d = l.stateNode;
            l.flags & 32 && (ge(d, ""), l.flags &= -33);
            var p = Sh(t);
            Ku(t, p, d);
            break;
          case 3:
          case 4:
            var E = l.stateNode.containerInfo, N = Sh(t);
            $u(t, N, E);
            break;
          default:
            throw Error(n(161));
        }
      } catch (z) {
        qt(t, t.return, z);
      }
      t.flags &= -3;
    }
    i & 4096 && (t.flags &= -4097);
  }
  function A_(t, i, o) {
    He = t, Th(t);
  }
  function Th(t, i, o) {
    for (var l = (t.mode & 1) !== 0; He !== null; ) {
      var d = He, p = d.child;
      if (d.tag === 22 && l) {
        var E = d.memoizedState !== null || Na;
        if (!E) {
          var N = d.alternate, z = N !== null && N.memoizedState !== null || mn;
          N = Na;
          var oe = mn;
          if (Na = E, (mn = z) && !oe) for (He = d; He !== null; ) E = He, z = E.child, E.tag === 22 && E.memoizedState !== null ? Rh(d) : z !== null ? (z.return = E, He = z) : Rh(d);
          for (; p !== null; ) He = p, Th(p), p = p.sibling;
          He = d, Na = N, mn = oe;
        }
        Ah(t);
      } else (d.subtreeFlags & 8772) !== 0 && p !== null ? (p.return = d, He = p) : Ah(t);
    }
  }
  function Ah(t) {
    for (; He !== null; ) {
      var i = He;
      if ((i.flags & 8772) !== 0) {
        var o = i.alternate;
        try {
          if ((i.flags & 8772) !== 0) switch (i.tag) {
            case 0:
            case 11:
            case 15:
              mn || Ua(5, i);
              break;
            case 1:
              var l = i.stateNode;
              if (i.flags & 4 && !mn) if (o === null) l.componentDidMount();
              else {
                var d = i.elementType === i.type ? o.memoizedProps : ai(i.type, o.memoizedProps);
                l.componentDidUpdate(d, o.memoizedState, l.__reactInternalSnapshotBeforeUpdate);
              }
              var p = i.updateQueue;
              p !== null && bf(i, p, l);
              break;
            case 3:
              var E = i.updateQueue;
              if (E !== null) {
                if (o = null, i.child !== null) switch (i.child.tag) {
                  case 5:
                    o = i.child.stateNode;
                    break;
                  case 1:
                    o = i.child.stateNode;
                }
                bf(i, E, o);
              }
              break;
            case 5:
              var N = i.stateNode;
              if (o === null && i.flags & 4) {
                o = N;
                var z = i.memoizedProps;
                switch (i.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    z.autoFocus && o.focus();
                    break;
                  case "img":
                    z.src && (o.src = z.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (i.memoizedState === null) {
                var oe = i.alternate;
                if (oe !== null) {
                  var ye = oe.memoizedState;
                  if (ye !== null) {
                    var we = ye.dehydrated;
                    we !== null && oo(we);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(n(163));
          }
          mn || i.flags & 512 && Yu(i);
        } catch (ve) {
          qt(i, i.return, ve);
        }
      }
      if (i === t) {
        He = null;
        break;
      }
      if (o = i.sibling, o !== null) {
        o.return = i.return, He = o;
        break;
      }
      He = i.return;
    }
  }
  function bh(t) {
    for (; He !== null; ) {
      var i = He;
      if (i === t) {
        He = null;
        break;
      }
      var o = i.sibling;
      if (o !== null) {
        o.return = i.return, He = o;
        break;
      }
      He = i.return;
    }
  }
  function Rh(t) {
    for (; He !== null; ) {
      var i = He;
      try {
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            var o = i.return;
            try {
              Ua(4, i);
            } catch (z) {
              qt(i, o, z);
            }
            break;
          case 1:
            var l = i.stateNode;
            if (typeof l.componentDidMount == "function") {
              var d = i.return;
              try {
                l.componentDidMount();
              } catch (z) {
                qt(i, d, z);
              }
            }
            var p = i.return;
            try {
              Yu(i);
            } catch (z) {
              qt(i, p, z);
            }
            break;
          case 5:
            var E = i.return;
            try {
              Yu(i);
            } catch (z) {
              qt(i, E, z);
            }
        }
      } catch (z) {
        qt(i, i.return, z);
      }
      if (i === t) {
        He = null;
        break;
      }
      var N = i.sibling;
      if (N !== null) {
        N.return = i.return, He = N;
        break;
      }
      He = i.return;
    }
  }
  var b_ = Math.ceil, Ia = U.ReactCurrentDispatcher, Zu = U.ReactCurrentOwner, $n = U.ReactCurrentBatchConfig, Tt = 0, rn = null, Kt = null, un = 0, On = 0, Es = nr(0), Jt = 0, Po = null, Or = 0, Fa = 0, Qu = 0, Lo = null, bn = null, Ju = 0, ws = 1 / 0, Ii = null, Oa = !1, ec = null, lr = null, ka = !1, ur = null, za = 0, Do = 0, tc = null, Ba = -1, Ha = 0;
  function yn() {
    return (Tt & 6) !== 0 ? Ie() : Ba !== -1 ? Ba : Ba = Ie();
  }
  function cr(t) {
    return (t.mode & 1) === 0 ? 1 : (Tt & 2) !== 0 && un !== 0 ? un & -un : c_.transition !== null ? (Ha === 0 && (Ha = Ko()), Ha) : (t = Dt, t !== 0 || (t = window.event, t = t === void 0 ? 16 : Cd(t.type)), t);
  }
  function ci(t, i, o, l) {
    if (50 < Do) throw Do = 0, tc = null, Error(n(185));
    to(t, o, l), ((Tt & 2) === 0 || t !== rn) && (t === rn && ((Tt & 2) === 0 && (Fa |= o), Jt === 4 && dr(t, un)), Rn(t, l), o === 1 && Tt === 0 && (i.mode & 1) === 0 && (ws = Ie() + 500, ma && rr()));
  }
  function Rn(t, i) {
    var o = t.callbackNode;
    En(t, i);
    var l = Wn(t, t === rn ? un : 0);
    if (l === 0) o !== null && Ne(o), t.callbackNode = null, t.callbackPriority = 0;
    else if (i = l & -l, t.callbackPriority !== i) {
      if (o != null && Ne(o), i === 1) t.tag === 0 ? u_(Ph.bind(null, t)) : mf(Ph.bind(null, t)), s_(function() {
        (Tt & 6) === 0 && rr();
      }), o = null;
      else {
        switch (Sd(l)) {
          case 1:
            o = xe;
            break;
          case 4:
            o = he;
            break;
          case 16:
            o = Fe;
            break;
          case 536870912:
            o = gt;
            break;
          default:
            o = Fe;
        }
        o = kh(o, Ch.bind(null, t));
      }
      t.callbackPriority = i, t.callbackNode = o;
    }
  }
  function Ch(t, i) {
    if (Ba = -1, Ha = 0, (Tt & 6) !== 0) throw Error(n(327));
    var o = t.callbackNode;
    if (Ts() && t.callbackNode !== o) return null;
    var l = Wn(t, t === rn ? un : 0);
    if (l === 0) return null;
    if ((l & 30) !== 0 || (l & t.expiredLanes) !== 0 || i) i = Ga(t, l);
    else {
      i = l;
      var d = Tt;
      Tt |= 2;
      var p = Dh();
      (rn !== t || un !== i) && (Ii = null, ws = Ie() + 500, zr(t, i));
      do
        try {
          P_();
          break;
        } catch (N) {
          Lh(t, N);
        }
      while (!0);
      xu(), Ia.current = p, Tt = d, Kt !== null ? i = 0 : (rn = null, un = 0, i = Jt);
    }
    if (i !== 0) {
      if (i === 2 && (d = Cr(t), d !== 0 && (l = d, i = nc(t, d))), i === 1) throw o = Po, zr(t, 0), dr(t, l), Rn(t, Ie()), o;
      if (i === 6) dr(t, l);
      else {
        if (d = t.current.alternate, (l & 30) === 0 && !R_(d) && (i = Ga(t, l), i === 2 && (p = Cr(t), p !== 0 && (l = p, i = nc(t, p))), i === 1)) throw o = Po, zr(t, 0), dr(t, l), Rn(t, Ie()), o;
        switch (t.finishedWork = d, t.finishedLanes = l, i) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            Br(t, bn, Ii);
            break;
          case 3:
            if (dr(t, l), (l & 130023424) === l && (i = Ju + 500 - Ie(), 10 < i)) {
              if (Wn(t, 0) !== 0) break;
              if (d = t.suspendedLanes, (d & l) !== l) {
                yn(), t.pingedLanes |= t.suspendedLanes & d;
                break;
              }
              t.timeoutHandle = lu(Br.bind(null, t, bn, Ii), i);
              break;
            }
            Br(t, bn, Ii);
            break;
          case 4:
            if (dr(t, l), (l & 4194240) === l) break;
            for (i = t.eventTimes, d = -1; 0 < l; ) {
              var E = 31 - Vt(l);
              p = 1 << E, E = i[E], E > d && (d = E), l &= ~p;
            }
            if (l = d, l = Ie() - l, l = (120 > l ? 120 : 480 > l ? 480 : 1080 > l ? 1080 : 1920 > l ? 1920 : 3e3 > l ? 3e3 : 4320 > l ? 4320 : 1960 * b_(l / 1960)) - l, 10 < l) {
              t.timeoutHandle = lu(Br.bind(null, t, bn, Ii), l);
              break;
            }
            Br(t, bn, Ii);
            break;
          case 5:
            Br(t, bn, Ii);
            break;
          default:
            throw Error(n(329));
        }
      }
    }
    return Rn(t, Ie()), t.callbackNode === o ? Ch.bind(null, t) : null;
  }
  function nc(t, i) {
    var o = Lo;
    return t.current.memoizedState.isDehydrated && (zr(t, i).flags |= 256), t = Ga(t, i), t !== 2 && (i = bn, bn = o, i !== null && ic(i)), t;
  }
  function ic(t) {
    bn === null ? bn = t : bn.push.apply(bn, t);
  }
  function R_(t) {
    for (var i = t; ; ) {
      if (i.flags & 16384) {
        var o = i.updateQueue;
        if (o !== null && (o = o.stores, o !== null)) for (var l = 0; l < o.length; l++) {
          var d = o[l], p = d.getSnapshot;
          d = d.value;
          try {
            if (!si(p(), d)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (o = i.child, i.subtreeFlags & 16384 && o !== null) o.return = i, i = o;
      else {
        if (i === t) break;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === t) return !0;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
    }
    return !0;
  }
  function dr(t, i) {
    for (i &= ~Qu, i &= ~Fa, t.suspendedLanes |= i, t.pingedLanes &= ~i, t = t.expirationTimes; 0 < i; ) {
      var o = 31 - Vt(i), l = 1 << o;
      t[o] = -1, i &= ~l;
    }
  }
  function Ph(t) {
    if ((Tt & 6) !== 0) throw Error(n(327));
    Ts();
    var i = Wn(t, 0);
    if ((i & 1) === 0) return Rn(t, Ie()), null;
    var o = Ga(t, i);
    if (t.tag !== 0 && o === 2) {
      var l = Cr(t);
      l !== 0 && (i = l, o = nc(t, l));
    }
    if (o === 1) throw o = Po, zr(t, 0), dr(t, i), Rn(t, Ie()), o;
    if (o === 6) throw Error(n(345));
    return t.finishedWork = t.current.alternate, t.finishedLanes = i, Br(t, bn, Ii), Rn(t, Ie()), null;
  }
  function rc(t, i) {
    var o = Tt;
    Tt |= 1;
    try {
      return t(i);
    } finally {
      Tt = o, Tt === 0 && (ws = Ie() + 500, ma && rr());
    }
  }
  function kr(t) {
    ur !== null && ur.tag === 0 && (Tt & 6) === 0 && Ts();
    var i = Tt;
    Tt |= 1;
    var o = $n.transition, l = Dt;
    try {
      if ($n.transition = null, Dt = 1, t) return t();
    } finally {
      Dt = l, $n.transition = o, Tt = i, (Tt & 6) === 0 && rr();
    }
  }
  function sc() {
    On = Es.current, zt(Es);
  }
  function zr(t, i) {
    t.finishedWork = null, t.finishedLanes = 0;
    var o = t.timeoutHandle;
    if (o !== -1 && (t.timeoutHandle = -1, r_(o)), Kt !== null) for (o = Kt.return; o !== null; ) {
      var l = o;
      switch (pu(l), l.tag) {
        case 1:
          l = l.type.childContextTypes, l != null && ha();
          break;
        case 3:
          ys(), zt(wn), zt(fn), bu();
          break;
        case 5:
          Tu(l);
          break;
        case 4:
          ys();
          break;
        case 13:
          zt(Wt);
          break;
        case 19:
          zt(Wt);
          break;
        case 10:
          yu(l.type._context);
          break;
        case 22:
        case 23:
          sc();
      }
      o = o.return;
    }
    if (rn = t, Kt = t = fr(t.current, null), un = On = i, Jt = 0, Po = null, Qu = Fa = Or = 0, bn = Lo = null, Ur !== null) {
      for (i = 0; i < Ur.length; i++) if (o = Ur[i], l = o.interleaved, l !== null) {
        o.interleaved = null;
        var d = l.next, p = o.pending;
        if (p !== null) {
          var E = p.next;
          p.next = d, l.next = E;
        }
        o.pending = l;
      }
      Ur = null;
    }
    return t;
  }
  function Lh(t, i) {
    do {
      var o = Kt;
      try {
        if (xu(), Ta.current = Ca, Aa) {
          for (var l = Xt.memoizedState; l !== null; ) {
            var d = l.queue;
            d !== null && (d.pending = null), l = l.next;
          }
          Aa = !1;
        }
        if (Fr = 0, nn = Qt = Xt = null, wo = !1, To = 0, Zu.current = null, o === null || o.return === null) {
          Jt = 1, Po = i, Kt = null;
          break;
        }
        e: {
          var p = t, E = o.return, N = o, z = i;
          if (i = un, N.flags |= 32768, z !== null && typeof z == "object" && typeof z.then == "function") {
            var oe = z, ye = N, we = ye.tag;
            if ((ye.mode & 1) === 0 && (we === 0 || we === 11 || we === 15)) {
              var ve = ye.alternate;
              ve ? (ye.updateQueue = ve.updateQueue, ye.memoizedState = ve.memoizedState, ye.lanes = ve.lanes) : (ye.updateQueue = null, ye.memoizedState = null);
            }
            var Oe = nh(E);
            if (Oe !== null) {
              Oe.flags &= -257, ih(Oe, E, N, p, i), Oe.mode & 1 && th(p, oe, i), i = Oe, z = oe;
              var Ve = i.updateQueue;
              if (Ve === null) {
                var We = /* @__PURE__ */ new Set();
                We.add(z), i.updateQueue = We;
              } else Ve.add(z);
              break e;
            } else {
              if ((i & 1) === 0) {
                th(p, oe, i), oc();
                break e;
              }
              z = Error(n(426));
            }
          } else if (Ht && N.mode & 1) {
            var $t = nh(E);
            if ($t !== null) {
              ($t.flags & 65536) === 0 && ($t.flags |= 256), ih($t, E, N, p, i), _u(Ss(z, N));
              break e;
            }
          }
          p = z = Ss(z, N), Jt !== 4 && (Jt = 2), Lo === null ? Lo = [p] : Lo.push(p), p = E;
          do {
            switch (p.tag) {
              case 3:
                p.flags |= 65536, i &= -i, p.lanes |= i;
                var Z = Jf(p, z, i);
                Af(p, Z);
                break e;
              case 1:
                N = z;
                var V = p.type, J = p.stateNode;
                if ((p.flags & 128) === 0 && (typeof V.getDerivedStateFromError == "function" || J !== null && typeof J.componentDidCatch == "function" && (lr === null || !lr.has(J)))) {
                  p.flags |= 65536, i &= -i, p.lanes |= i;
                  var Re = eh(p, N, i);
                  Af(p, Re);
                  break e;
                }
            }
            p = p.return;
          } while (p !== null);
        }
        Uh(o);
      } catch ($e) {
        i = $e, Kt === o && o !== null && (Kt = o = o.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Dh() {
    var t = Ia.current;
    return Ia.current = Ca, t === null ? Ca : t;
  }
  function oc() {
    (Jt === 0 || Jt === 3 || Jt === 2) && (Jt = 4), rn === null || (Or & 268435455) === 0 && (Fa & 268435455) === 0 || dr(rn, un);
  }
  function Ga(t, i) {
    var o = Tt;
    Tt |= 2;
    var l = Dh();
    (rn !== t || un !== i) && (Ii = null, zr(t, i));
    do
      try {
        C_();
        break;
      } catch (d) {
        Lh(t, d);
      }
    while (!0);
    if (xu(), Tt = o, Ia.current = l, Kt !== null) throw Error(n(261));
    return rn = null, un = 0, Jt;
  }
  function C_() {
    for (; Kt !== null; ) Nh(Kt);
  }
  function P_() {
    for (; Kt !== null && !Ye(); ) Nh(Kt);
  }
  function Nh(t) {
    var i = Oh(t.alternate, t, On);
    t.memoizedProps = t.pendingProps, i === null ? Uh(t) : Kt = i, Zu.current = null;
  }
  function Uh(t) {
    var i = t;
    do {
      var o = i.alternate;
      if (t = i.return, (i.flags & 32768) === 0) {
        if (o = M_(o, i, On), o !== null) {
          Kt = o;
          return;
        }
      } else {
        if (o = E_(o, i), o !== null) {
          o.flags &= 32767, Kt = o;
          return;
        }
        if (t !== null) t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null;
        else {
          Jt = 6, Kt = null;
          return;
        }
      }
      if (i = i.sibling, i !== null) {
        Kt = i;
        return;
      }
      Kt = i = t;
    } while (i !== null);
    Jt === 0 && (Jt = 5);
  }
  function Br(t, i, o) {
    var l = Dt, d = $n.transition;
    try {
      $n.transition = null, Dt = 1, L_(t, i, o, l);
    } finally {
      $n.transition = d, Dt = l;
    }
    return null;
  }
  function L_(t, i, o, l) {
    do
      Ts();
    while (ur !== null);
    if ((Tt & 6) !== 0) throw Error(n(327));
    o = t.finishedWork;
    var d = t.finishedLanes;
    if (o === null) return null;
    if (t.finishedWork = null, t.finishedLanes = 0, o === t.current) throw Error(n(177));
    t.callbackNode = null, t.callbackPriority = 0;
    var p = o.lanes | o.childLanes;
    if (dg(t, p), t === rn && (Kt = rn = null, un = 0), (o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0 || ka || (ka = !0, kh(Fe, function() {
      return Ts(), null;
    })), p = (o.flags & 15990) !== 0, (o.subtreeFlags & 15990) !== 0 || p) {
      p = $n.transition, $n.transition = null;
      var E = Dt;
      Dt = 1;
      var N = Tt;
      Tt |= 4, Zu.current = null, T_(t, o), wh(o, t), Zg(ou), Jo = !!su, ou = su = null, t.current = o, A_(o), Je(), Tt = N, Dt = E, $n.transition = p;
    } else t.current = o;
    if (ka && (ka = !1, ur = t, za = d), p = t.pendingLanes, p === 0 && (lr = null), it(o.stateNode), Rn(t, Ie()), i !== null) for (l = t.onRecoverableError, o = 0; o < i.length; o++) d = i[o], l(d.value, { componentStack: d.stack, digest: d.digest });
    if (Oa) throw Oa = !1, t = ec, ec = null, t;
    return (za & 1) !== 0 && t.tag !== 0 && Ts(), p = t.pendingLanes, (p & 1) !== 0 ? t === tc ? Do++ : (Do = 0, tc = t) : Do = 0, rr(), null;
  }
  function Ts() {
    if (ur !== null) {
      var t = Sd(za), i = $n.transition, o = Dt;
      try {
        if ($n.transition = null, Dt = 16 > t ? 16 : t, ur === null) var l = !1;
        else {
          if (t = ur, ur = null, za = 0, (Tt & 6) !== 0) throw Error(n(331));
          var d = Tt;
          for (Tt |= 4, He = t.current; He !== null; ) {
            var p = He, E = p.child;
            if ((He.flags & 16) !== 0) {
              var N = p.deletions;
              if (N !== null) {
                for (var z = 0; z < N.length; z++) {
                  var oe = N[z];
                  for (He = oe; He !== null; ) {
                    var ye = He;
                    switch (ye.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Co(8, ye, p);
                    }
                    var we = ye.child;
                    if (we !== null) we.return = ye, He = we;
                    else for (; He !== null; ) {
                      ye = He;
                      var ve = ye.sibling, Oe = ye.return;
                      if (xh(ye), ye === oe) {
                        He = null;
                        break;
                      }
                      if (ve !== null) {
                        ve.return = Oe, He = ve;
                        break;
                      }
                      He = Oe;
                    }
                  }
                }
                var Ve = p.alternate;
                if (Ve !== null) {
                  var We = Ve.child;
                  if (We !== null) {
                    Ve.child = null;
                    do {
                      var $t = We.sibling;
                      We.sibling = null, We = $t;
                    } while (We !== null);
                  }
                }
                He = p;
              }
            }
            if ((p.subtreeFlags & 2064) !== 0 && E !== null) E.return = p, He = E;
            else e: for (; He !== null; ) {
              if (p = He, (p.flags & 2048) !== 0) switch (p.tag) {
                case 0:
                case 11:
                case 15:
                  Co(9, p, p.return);
              }
              var Z = p.sibling;
              if (Z !== null) {
                Z.return = p.return, He = Z;
                break e;
              }
              He = p.return;
            }
          }
          var V = t.current;
          for (He = V; He !== null; ) {
            E = He;
            var J = E.child;
            if ((E.subtreeFlags & 2064) !== 0 && J !== null) J.return = E, He = J;
            else e: for (E = V; He !== null; ) {
              if (N = He, (N.flags & 2048) !== 0) try {
                switch (N.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ua(9, N);
                }
              } catch ($e) {
                qt(N, N.return, $e);
              }
              if (N === E) {
                He = null;
                break e;
              }
              var Re = N.sibling;
              if (Re !== null) {
                Re.return = N.return, He = Re;
                break e;
              }
              He = N.return;
            }
          }
          if (Tt = d, rr(), ft && typeof ft.onPostCommitFiberRoot == "function") try {
            ft.onPostCommitFiberRoot(Et, t);
          } catch {
          }
          l = !0;
        }
        return l;
      } finally {
        Dt = o, $n.transition = i;
      }
    }
    return !1;
  }
  function Ih(t, i, o) {
    i = Ss(o, i), i = Jf(t, i, 1), t = or(t, i, 1), i = yn(), t !== null && (to(t, 1, i), Rn(t, i));
  }
  function qt(t, i, o) {
    if (t.tag === 3) Ih(t, t, o);
    else for (; i !== null; ) {
      if (i.tag === 3) {
        Ih(i, t, o);
        break;
      } else if (i.tag === 1) {
        var l = i.stateNode;
        if (typeof i.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (lr === null || !lr.has(l))) {
          t = Ss(o, t), t = eh(i, t, 1), i = or(i, t, 1), t = yn(), i !== null && (to(i, 1, t), Rn(i, t));
          break;
        }
      }
      i = i.return;
    }
  }
  function D_(t, i, o) {
    var l = t.pingCache;
    l !== null && l.delete(i), i = yn(), t.pingedLanes |= t.suspendedLanes & o, rn === t && (un & o) === o && (Jt === 4 || Jt === 3 && (un & 130023424) === un && 500 > Ie() - Ju ? zr(t, 0) : Qu |= o), Rn(t, i);
  }
  function Fh(t, i) {
    i === 0 && ((t.mode & 1) === 0 ? i = 1 : (i = ri, ri <<= 1, (ri & 130023424) === 0 && (ri = 4194304)));
    var o = yn();
    t = Di(t, i), t !== null && (to(t, i, o), Rn(t, o));
  }
  function N_(t) {
    var i = t.memoizedState, o = 0;
    i !== null && (o = i.retryLane), Fh(t, o);
  }
  function U_(t, i) {
    var o = 0;
    switch (t.tag) {
      case 13:
        var l = t.stateNode, d = t.memoizedState;
        d !== null && (o = d.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      default:
        throw Error(n(314));
    }
    l !== null && l.delete(i), Fh(t, o);
  }
  var Oh;
  Oh = function(t, i, o) {
    if (t !== null) if (t.memoizedProps !== i.pendingProps || wn.current) An = !0;
    else {
      if ((t.lanes & o) === 0 && (i.flags & 128) === 0) return An = !1, S_(t, i, o);
      An = (t.flags & 131072) !== 0;
    }
    else An = !1, Ht && (i.flags & 1048576) !== 0 && gf(i, _a, i.index);
    switch (i.lanes = 0, i.tag) {
      case 2:
        var l = i.type;
        Da(t, i), t = i.pendingProps;
        var d = hs(i, fn.current);
        xs(i, o), d = Pu(null, i, l, t, d, o);
        var p = Lu();
        return i.flags |= 1, typeof d == "object" && d !== null && typeof d.render == "function" && d.$$typeof === void 0 ? (i.tag = 1, i.memoizedState = null, i.updateQueue = null, Tn(l) ? (p = !0, pa(i)) : p = !1, i.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, Eu(i), d.updater = Pa, i.stateNode = d, d._reactInternals = i, Ou(i, l, t, o), i = Hu(null, i, l, !0, p, o)) : (i.tag = 0, Ht && p && hu(i), xn(null, i, d, o), i = i.child), i;
      case 16:
        l = i.elementType;
        e: {
          switch (Da(t, i), t = i.pendingProps, d = l._init, l = d(l._payload), i.type = l, d = i.tag = F_(l), t = ai(l, t), d) {
            case 0:
              i = Bu(null, i, l, t, o);
              break e;
            case 1:
              i = uh(null, i, l, t, o);
              break e;
            case 11:
              i = rh(null, i, l, t, o);
              break e;
            case 14:
              i = sh(null, i, l, ai(l.type, t), o);
              break e;
          }
          throw Error(n(
            306,
            l,
            ""
          ));
        }
        return i;
      case 0:
        return l = i.type, d = i.pendingProps, d = i.elementType === l ? d : ai(l, d), Bu(t, i, l, d, o);
      case 1:
        return l = i.type, d = i.pendingProps, d = i.elementType === l ? d : ai(l, d), uh(t, i, l, d, o);
      case 3:
        e: {
          if (ch(i), t === null) throw Error(n(387));
          l = i.pendingProps, p = i.memoizedState, d = p.element, Tf(t, i), Ea(i, l, null, o);
          var E = i.memoizedState;
          if (l = E.element, p.isDehydrated) if (p = { element: l, isDehydrated: !1, cache: E.cache, pendingSuspenseBoundaries: E.pendingSuspenseBoundaries, transitions: E.transitions }, i.updateQueue.baseState = p, i.memoizedState = p, i.flags & 256) {
            d = Ss(Error(n(423)), i), i = dh(t, i, l, o, d);
            break e;
          } else if (l !== d) {
            d = Ss(Error(n(424)), i), i = dh(t, i, l, o, d);
            break e;
          } else for (Fn = tr(i.stateNode.containerInfo.firstChild), In = i, Ht = !0, oi = null, o = Ef(i, null, l, o), i.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (gs(), l === d) {
              i = Ui(t, i, o);
              break e;
            }
            xn(t, i, l, o);
          }
          i = i.child;
        }
        return i;
      case 5:
        return Rf(i), t === null && gu(i), l = i.type, d = i.pendingProps, p = t !== null ? t.memoizedProps : null, E = d.children, au(l, d) ? E = null : p !== null && au(l, p) && (i.flags |= 32), lh(t, i), xn(t, i, E, o), i.child;
      case 6:
        return t === null && gu(i), null;
      case 13:
        return fh(t, i, o);
      case 4:
        return wu(i, i.stateNode.containerInfo), l = i.pendingProps, t === null ? i.child = _s(i, null, l, o) : xn(t, i, l, o), i.child;
      case 11:
        return l = i.type, d = i.pendingProps, d = i.elementType === l ? d : ai(l, d), rh(t, i, l, d, o);
      case 7:
        return xn(t, i, i.pendingProps, o), i.child;
      case 8:
        return xn(t, i, i.pendingProps.children, o), i.child;
      case 12:
        return xn(t, i, i.pendingProps.children, o), i.child;
      case 10:
        e: {
          if (l = i.type._context, d = i.pendingProps, p = i.memoizedProps, E = d.value, It(ya, l._currentValue), l._currentValue = E, p !== null) if (si(p.value, E)) {
            if (p.children === d.children && !wn.current) {
              i = Ui(t, i, o);
              break e;
            }
          } else for (p = i.child, p !== null && (p.return = i); p !== null; ) {
            var N = p.dependencies;
            if (N !== null) {
              E = p.child;
              for (var z = N.firstContext; z !== null; ) {
                if (z.context === l) {
                  if (p.tag === 1) {
                    z = Ni(-1, o & -o), z.tag = 2;
                    var oe = p.updateQueue;
                    if (oe !== null) {
                      oe = oe.shared;
                      var ye = oe.pending;
                      ye === null ? z.next = z : (z.next = ye.next, ye.next = z), oe.pending = z;
                    }
                  }
                  p.lanes |= o, z = p.alternate, z !== null && (z.lanes |= o), Su(
                    p.return,
                    o,
                    i
                  ), N.lanes |= o;
                  break;
                }
                z = z.next;
              }
            } else if (p.tag === 10) E = p.type === i.type ? null : p.child;
            else if (p.tag === 18) {
              if (E = p.return, E === null) throw Error(n(341));
              E.lanes |= o, N = E.alternate, N !== null && (N.lanes |= o), Su(E, o, i), E = p.sibling;
            } else E = p.child;
            if (E !== null) E.return = p;
            else for (E = p; E !== null; ) {
              if (E === i) {
                E = null;
                break;
              }
              if (p = E.sibling, p !== null) {
                p.return = E.return, E = p;
                break;
              }
              E = E.return;
            }
            p = E;
          }
          xn(t, i, d.children, o), i = i.child;
        }
        return i;
      case 9:
        return d = i.type, l = i.pendingProps.children, xs(i, o), d = qn(d), l = l(d), i.flags |= 1, xn(t, i, l, o), i.child;
      case 14:
        return l = i.type, d = ai(l, i.pendingProps), d = ai(l.type, d), sh(t, i, l, d, o);
      case 15:
        return oh(t, i, i.type, i.pendingProps, o);
      case 17:
        return l = i.type, d = i.pendingProps, d = i.elementType === l ? d : ai(l, d), Da(t, i), i.tag = 1, Tn(l) ? (t = !0, pa(i)) : t = !1, xs(i, o), Zf(i, l, d), Ou(i, l, d, o), Hu(null, i, l, !0, t, o);
      case 19:
        return ph(t, i, o);
      case 22:
        return ah(t, i, o);
    }
    throw Error(n(156, i.tag));
  };
  function kh(t, i) {
    return re(t, i);
  }
  function I_(t, i, o, l) {
    this.tag = t, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = i, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Kn(t, i, o, l) {
    return new I_(t, i, o, l);
  }
  function ac(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function F_(t) {
    if (typeof t == "function") return ac(t) ? 1 : 0;
    if (t != null) {
      if (t = t.$$typeof, t === K) return 11;
      if (t === q) return 14;
    }
    return 2;
  }
  function fr(t, i) {
    var o = t.alternate;
    return o === null ? (o = Kn(t.tag, i, t.key, t.mode), o.elementType = t.elementType, o.type = t.type, o.stateNode = t.stateNode, o.alternate = t, t.alternate = o) : (o.pendingProps = i, o.type = t.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = t.flags & 14680064, o.childLanes = t.childLanes, o.lanes = t.lanes, o.child = t.child, o.memoizedProps = t.memoizedProps, o.memoizedState = t.memoizedState, o.updateQueue = t.updateQueue, i = t.dependencies, o.dependencies = i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }, o.sibling = t.sibling, o.index = t.index, o.ref = t.ref, o;
  }
  function Va(t, i, o, l, d, p) {
    var E = 2;
    if (l = t, typeof t == "function") ac(t) && (E = 1);
    else if (typeof t == "string") E = 5;
    else e: switch (t) {
      case I:
        return Hr(o.children, d, p, i);
      case ue:
        E = 8, d |= 8;
        break;
      case b:
        return t = Kn(12, o, i, d | 2), t.elementType = b, t.lanes = p, t;
      case de:
        return t = Kn(13, o, i, d), t.elementType = de, t.lanes = p, t;
      case k:
        return t = Kn(19, o, i, d), t.elementType = k, t.lanes = p, t;
      case ce:
        return Wa(o, d, p, i);
      default:
        if (typeof t == "object" && t !== null) switch (t.$$typeof) {
          case C:
            E = 10;
            break e;
          case X:
            E = 9;
            break e;
          case K:
            E = 11;
            break e;
          case q:
            E = 14;
            break e;
          case ne:
            E = 16, l = null;
            break e;
        }
        throw Error(n(130, t == null ? t : typeof t, ""));
    }
    return i = Kn(E, o, i, d), i.elementType = t, i.type = l, i.lanes = p, i;
  }
  function Hr(t, i, o, l) {
    return t = Kn(7, t, l, i), t.lanes = o, t;
  }
  function Wa(t, i, o, l) {
    return t = Kn(22, t, l, i), t.elementType = ce, t.lanes = o, t.stateNode = { isHidden: !1 }, t;
  }
  function lc(t, i, o) {
    return t = Kn(6, t, null, i), t.lanes = o, t;
  }
  function uc(t, i, o) {
    return i = Kn(4, t.children !== null ? t.children : [], t.key, i), i.lanes = o, i.stateNode = { containerInfo: t.containerInfo, pendingChildren: null, implementation: t.implementation }, i;
  }
  function O_(t, i, o, l, d) {
    this.tag = i, this.containerInfo = t, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = is(0), this.expirationTimes = is(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = is(0), this.identifierPrefix = l, this.onRecoverableError = d, this.mutableSourceEagerHydrationData = null;
  }
  function cc(t, i, o, l, d, p, E, N, z) {
    return t = new O_(t, i, o, N, z), i === 1 ? (i = 1, p === !0 && (i |= 8)) : i = 0, p = Kn(3, null, null, i), t.current = p, p.stateNode = t, p.memoizedState = { element: l, isDehydrated: o, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Eu(p), t;
  }
  function k_(t, i, o) {
    var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: O, key: l == null ? null : "" + l, children: t, containerInfo: i, implementation: o };
  }
  function zh(t) {
    if (!t) return ir;
    t = t._reactInternals;
    e: {
      if (ii(t) !== t || t.tag !== 1) throw Error(n(170));
      var i = t;
      do {
        switch (i.tag) {
          case 3:
            i = i.stateNode.context;
            break e;
          case 1:
            if (Tn(i.type)) {
              i = i.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        i = i.return;
      } while (i !== null);
      throw Error(n(171));
    }
    if (t.tag === 1) {
      var o = t.type;
      if (Tn(o)) return hf(t, o, i);
    }
    return i;
  }
  function Bh(t, i, o, l, d, p, E, N, z) {
    return t = cc(o, l, !0, t, d, p, E, N, z), t.context = zh(null), o = t.current, l = yn(), d = cr(o), p = Ni(l, d), p.callback = i ?? null, or(o, p, d), t.current.lanes = d, to(t, d, l), Rn(t, l), t;
  }
  function Xa(t, i, o, l) {
    var d = i.current, p = yn(), E = cr(d);
    return o = zh(o), i.context === null ? i.context = o : i.pendingContext = o, i = Ni(p, E), i.payload = { element: t }, l = l === void 0 ? null : l, l !== null && (i.callback = l), t = or(d, i, E), t !== null && (ci(t, d, E, p), Ma(t, d, E)), E;
  }
  function ja(t) {
    if (t = t.current, !t.child) return null;
    switch (t.child.tag) {
      case 5:
        return t.child.stateNode;
      default:
        return t.child.stateNode;
    }
  }
  function Hh(t, i) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var o = t.retryLane;
      t.retryLane = o !== 0 && o < i ? o : i;
    }
  }
  function dc(t, i) {
    Hh(t, i), (t = t.alternate) && Hh(t, i);
  }
  function z_() {
    return null;
  }
  var Gh = typeof reportError == "function" ? reportError : function(t) {
    console.error(t);
  };
  function fc(t) {
    this._internalRoot = t;
  }
  qa.prototype.render = fc.prototype.render = function(t) {
    var i = this._internalRoot;
    if (i === null) throw Error(n(409));
    Xa(t, i, null, null);
  }, qa.prototype.unmount = fc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var i = t.containerInfo;
      kr(function() {
        Xa(null, t, null, null);
      }), i[Ri] = null;
    }
  };
  function qa(t) {
    this._internalRoot = t;
  }
  qa.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var i = wd();
      t = { blockedOn: null, target: t, priority: i };
      for (var o = 0; o < Qi.length && i !== 0 && i < Qi[o].priority; o++) ;
      Qi.splice(o, 0, t), o === 0 && bd(t);
    }
  };
  function hc(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function Ya(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11 && (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "));
  }
  function Vh() {
  }
  function B_(t, i, o, l, d) {
    if (d) {
      if (typeof l == "function") {
        var p = l;
        l = function() {
          var oe = ja(E);
          p.call(oe);
        };
      }
      var E = Bh(i, l, t, 0, null, !1, !1, "", Vh);
      return t._reactRootContainer = E, t[Ri] = E.current, go(t.nodeType === 8 ? t.parentNode : t), kr(), E;
    }
    for (; d = t.lastChild; ) t.removeChild(d);
    if (typeof l == "function") {
      var N = l;
      l = function() {
        var oe = ja(z);
        N.call(oe);
      };
    }
    var z = cc(t, 0, !1, null, null, !1, !1, "", Vh);
    return t._reactRootContainer = z, t[Ri] = z.current, go(t.nodeType === 8 ? t.parentNode : t), kr(function() {
      Xa(i, z, o, l);
    }), z;
  }
  function $a(t, i, o, l, d) {
    var p = o._reactRootContainer;
    if (p) {
      var E = p;
      if (typeof d == "function") {
        var N = d;
        d = function() {
          var z = ja(E);
          N.call(z);
        };
      }
      Xa(i, E, t, d);
    } else E = B_(o, i, t, d, l);
    return ja(E);
  }
  Md = function(t) {
    switch (t.tag) {
      case 3:
        var i = t.stateNode;
        if (i.current.memoizedState.isDehydrated) {
          var o = jt(i.pendingLanes);
          o !== 0 && (Ol(i, o | 1), Rn(i, Ie()), (Tt & 6) === 0 && (ws = Ie() + 500, rr()));
        }
        break;
      case 13:
        kr(function() {
          var l = Di(t, 1);
          if (l !== null) {
            var d = yn();
            ci(l, t, 1, d);
          }
        }), dc(t, 1);
    }
  }, kl = function(t) {
    if (t.tag === 13) {
      var i = Di(t, 134217728);
      if (i !== null) {
        var o = yn();
        ci(i, t, 134217728, o);
      }
      dc(t, 134217728);
    }
  }, Ed = function(t) {
    if (t.tag === 13) {
      var i = cr(t), o = Di(t, i);
      if (o !== null) {
        var l = yn();
        ci(o, t, i, l);
      }
      dc(t, i);
    }
  }, wd = function() {
    return Dt;
  }, Td = function(t, i) {
    var o = Dt;
    try {
      return Dt = t, i();
    } finally {
      Dt = o;
    }
  }, _e = function(t, i, o) {
    switch (i) {
      case "input":
        if (At(t, o), i = o.name, o.type === "radio" && i != null) {
          for (o = t; o.parentNode; ) o = o.parentNode;
          for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + i) + '][type="radio"]'), i = 0; i < o.length; i++) {
            var l = o[i];
            if (l !== t && l.form === t.form) {
              var d = fa(l);
              if (!d) throw Error(n(90));
              te(l), At(l, d);
            }
          }
        }
        break;
      case "textarea":
        Ae(t, o);
        break;
      case "select":
        i = o.value, i != null && ie(t, !!o.multiple, i, !1);
    }
  }, St = rc, wt = kr;
  var H_ = { usingClientEntryPoint: !1, Events: [xo, ds, fa, et, Qe, rc] }, No = { findFiberByHostInstance: Pr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, G_ = { bundleType: No.bundleType, version: No.version, rendererPackageName: No.rendererPackageName, rendererConfig: No.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: U.ReactCurrentDispatcher, findHostInstanceByFiber: function(t) {
    return t = se(t), t === null ? null : t.stateNode;
  }, findFiberByHostInstance: No.findFiberByHostInstance || z_, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ka = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ka.isDisabled && Ka.supportsFiber) try {
      Et = Ka.inject(G_), ft = Ka;
    } catch {
    }
  }
  return Cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = H_, Cn.createPortal = function(t, i) {
    var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!hc(i)) throw Error(n(200));
    return k_(t, i, null, o);
  }, Cn.createRoot = function(t, i) {
    if (!hc(t)) throw Error(n(299));
    var o = !1, l = "", d = Gh;
    return i != null && (i.unstable_strictMode === !0 && (o = !0), i.identifierPrefix !== void 0 && (l = i.identifierPrefix), i.onRecoverableError !== void 0 && (d = i.onRecoverableError)), i = cc(t, 1, !1, null, null, o, !1, l, d), t[Ri] = i.current, go(t.nodeType === 8 ? t.parentNode : t), new fc(i);
  }, Cn.findDOMNode = function(t) {
    if (t == null) return null;
    if (t.nodeType === 1) return t;
    var i = t._reactInternals;
    if (i === void 0)
      throw typeof t.render == "function" ? Error(n(188)) : (t = Object.keys(t).join(","), Error(n(268, t)));
    return t = se(i), t = t === null ? null : t.stateNode, t;
  }, Cn.flushSync = function(t) {
    return kr(t);
  }, Cn.hydrate = function(t, i, o) {
    if (!Ya(i)) throw Error(n(200));
    return $a(null, t, i, !0, o);
  }, Cn.hydrateRoot = function(t, i, o) {
    if (!hc(t)) throw Error(n(405));
    var l = o != null && o.hydratedSources || null, d = !1, p = "", E = Gh;
    if (o != null && (o.unstable_strictMode === !0 && (d = !0), o.identifierPrefix !== void 0 && (p = o.identifierPrefix), o.onRecoverableError !== void 0 && (E = o.onRecoverableError)), i = Bh(i, null, t, 1, o ?? null, d, !1, p, E), t[Ri] = i.current, go(t), l) for (t = 0; t < l.length; t++) o = l[t], d = o._getVersion, d = d(o._source), i.mutableSourceEagerHydrationData == null ? i.mutableSourceEagerHydrationData = [o, d] : i.mutableSourceEagerHydrationData.push(
      o,
      d
    );
    return new qa(i);
  }, Cn.render = function(t, i, o) {
    if (!Ya(i)) throw Error(n(200));
    return $a(null, t, i, !1, o);
  }, Cn.unmountComponentAtNode = function(t) {
    if (!Ya(t)) throw Error(n(40));
    return t._reactRootContainer ? (kr(function() {
      $a(null, null, t, !1, function() {
        t._reactRootContainer = null, t[Ri] = null;
      });
    }), !0) : !1;
  }, Cn.unstable_batchedUpdates = rc, Cn.unstable_renderSubtreeIntoContainer = function(t, i, o, l) {
    if (!Ya(o)) throw Error(n(200));
    if (t == null || t._reactInternals === void 0) throw Error(n(38));
    return $a(t, i, o, !1, l);
  }, Cn.version = "18.3.1-next-f1338f8080-20240426", Cn;
}
var Zh;
function J_() {
  if (Zh) return _c.exports;
  Zh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (e) {
        console.error(e);
      }
  }
  return r(), _c.exports = Q_(), _c.exports;
}
var Qh;
function ev() {
  if (Qh) return Za;
  Qh = 1;
  var r = J_();
  return Za.createRoot = r.createRoot, Za.hydrateRoot = r.hydrateRoot, Za;
}
var tv = ev();
const nv = void 0, iv = !!nv;
function rv() {
  return null;
}
const dd = {
  playerColor: "#E8C547",
  autoplay: !1,
  muted: !0,
  loop: !1,
  controlsVisible: !0,
  bigPlayButton: !0,
  playbar: !0,
  volumeControl: !0,
  fullscreenControl: !0,
  playbackRateControl: !0,
  captionsDefault: !1,
  endBehavior: "stop",
  aspectRatio: "16:9",
  borderRadius: 16,
  borderWidth: 1,
  borderColor: "rgba(232, 197, 71, 0.28)"
}, bm = {
  bg: "#0A0A0A",
  surface: "#141318",
  accent: "#E8C547",
  ink: "#F4F2EE",
  radius: 16,
  displayFont: "Oswald",
  bodyFont: "DM Sans",
  monoFont: "DM Mono",
  animationsEnabled: !0
};
function Rm() {
  const r = "2026-12-18T12:00:00.000Z";
  return {
    version: 2,
    projects: [
      { id: "k9326t4uxn", name: "Professional's first folder", media_count: 2 },
      { id: "wistia_reels", name: "Client Reels & Clinics", media_count: 3 }
    ],
    videos: [
      {
        id: "vid-reel-showreel",
        wistia_hashed_id: "s3e8x2k9m1",
        title: "Naveen Elite Media — 2026 Master Showreel",
        description: "High-retention promotional cuts, clinic brand films, and speed-ramped commercials.",
        duration: 48,
        thumbnail_url: "https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg",
        custom_thumbnail_url: "",
        status: "ready",
        project_id: "k9326t4uxn",
        project_name: "Professional's first folder",
        tags: ["showreel", "featured", "commercial"],
        player_config: {},
        published: !0,
        created_at: r,
        external_url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
      },
      {
        id: "vid-sabari-clinic",
        wistia_hashed_id: "k8v2m4p9q1",
        title: "Dr. Sabari — Signature Clinic Educational Reel",
        description: "Crisp medical awareness short-form edit with motion captions.",
        duration: 36,
        thumbnail_url: "https://i.ytimg.com/vi/YE7VzlLtp-4/hqdefault.jpg",
        custom_thumbnail_url: "",
        status: "ready",
        project_id: "wistia_reels",
        project_name: "Client Reels & Clinics",
        tags: ["medical", "reels"],
        player_config: {},
        published: !0,
        created_at: r,
        external_url: "https://www.youtube.com/watch?v=YE7VzlLtp-4"
      },
      {
        id: "vid-surya-hospital",
        wistia_hashed_id: "m4n7b2v5c8",
        title: "Surya & Pluro Hospitals — Patient Trust Campaign",
        description: "16 monthly doctor-led reels driving local patient inquiries.",
        duration: 42,
        thumbnail_url: "https://i.ytimg.com/vi/LXb3EKWsInQ/hqdefault.jpg",
        custom_thumbnail_url: "",
        status: "ready",
        project_id: "wistia_reels",
        project_name: "Client Reels & Clinics",
        tags: ["hospital", "promo"],
        player_config: { aspectRatio: "9:16" },
        published: !0,
        created_at: r,
        external_url: "https://www.youtube.com/watch?v=LXb3EKWsInQ"
      },
      {
        id: "vid-fasa-products",
        wistia_hashed_id: "p9o3i7u1y4",
        title: "Fasa Products — Commercial Launch Edit",
        description: "Dynamic product showcase with sound design & beat-synced transitions.",
        duration: 31,
        thumbnail_url: "https://i.ytimg.com/vi/ScMzIvxBSi4/hqdefault.jpg",
        custom_thumbnail_url: "",
        status: "ready",
        project_id: "wistia_reels",
        project_name: "Client Reels & Clinics",
        tags: ["ecommerce", "product"],
        player_config: { aspectRatio: "9:16" },
        published: !0,
        created_at: r,
        external_url: "https://www.youtube.com/watch?v=ScMzIvxBSi4"
      },
      {
        id: "vid-chord-recital",
        wistia_hashed_id: "q2w5e8r1t6",
        title: "Chord Music Academy — 4K Recital Film",
        description: "Documentary-grade 4K event edit with warm film grading.",
        duration: 95,
        thumbnail_url: "https://i.ytimg.com/vi/M7lc1UVf-VE/hqdefault.jpg",
        custom_thumbnail_url: "",
        status: "ready",
        project_id: "k9326t4uxn",
        project_name: "Professional's first folder",
        tags: ["event", "4k", "documentary"],
        player_config: { aspectRatio: "16:9" },
        published: !0,
        created_at: r,
        external_url: "https://www.youtube.com/watch?v=M7lc1UVf-VE"
      }
    ],
    image_assets: [
      {
        id: "img-portrait",
        name: "naveen-portrait.jpg",
        url: "/naveen-portrait.jpg",
        storage_path: "",
        width: 800,
        height: 800,
        size_bytes: 120400,
        tags: ["avatar", "brand"],
        published: !0,
        created_at: r
      },
      {
        id: "img-suriya",
        name: "clinic-1-suriya.png",
        url: "/brands/clinic-1-suriya.png",
        storage_path: "",
        width: 512,
        height: 512,
        size_bytes: 64e3,
        tags: ["client", "clinic"],
        published: !0,
        created_at: r
      }
    ],
    site_settings: {
      id: "main",
      site_name: "Naveen Elite Media",
      tagline: "Promotional Video Editing Studio",
      logo_url: "/naveen-portrait.jpg",
      favicon_url: "",
      hero_eyebrow: "Video Editing",
      hero_title_html: "Videos that make your brand <em>impossible to scroll past.</em>",
      hero_sub: "Promotional reels, brand videos and cinematic edits — built to hook in the first second.",
      hero_btn1: "See My Work",
      hero_btn2: "Hear From Clients",
      hero_video_id: null,
      showreel_eyebrow: "EditNSpot",
      showreel_title: "Naveen's Work Pedia",
      showreel_sub: "Drag the ring, tap any card, and watch it play right here.",
      portfolio_eyebrow: "The full collection",
      portfolio_title: "Entire Portfolio",
      clients_sub: "49+ clients across India, Singapore and Malaysia",
      cta_eyebrow: "Let's work together",
      cta_title: "Ready to turn your next video into your best one?",
      cta_sub: "Tell me about your brand. You'll get a quote and a delivery time on the same day.",
      phone: "+919363931694",
      whatsapp: "919363931694",
      whatsapp_text: "Hi Naveen, I saw your portfolio and want a quote.",
      email: "professionaleditor152@gmail.com",
      footer_text: "© 2026 Naveen Elite Media · Precision Video Editing",
      seo_title: "Naveen Elite Media — Promotional Video Editor",
      seo_description: "Promotional reels, clinic commercials, event films and high-retention edits.",
      seo_image: "/naveen-portrait.jpg",
      canva_url: "https://naveenefx2024.my.canva.site/copy-of-copy-of-2000",
      show_sections: {
        hero: !0,
        stats: !0,
        works: !0,
        skills: !0,
        testimonials: !0,
        packages: !0,
        cta: !0
      },
      global_player_config: { ...dd },
      theme: { ...bm },
      published: !0
    },
    skill_categories: [
      { id: "scat-editing", name: "Retention Editing", slug: "retention-editing", active: !0, sort_order: 0 },
      { id: "scat-finishing", name: "Colour & Motion", slug: "colour-motion", active: !0, sort_order: 1 },
      { id: "scat-audio", name: "Sound & Finishing", slug: "sound-finishing", active: !0, sort_order: 2 }
    ],
    skills: [
      {
        id: "skill-1",
        category_id: "scat-editing",
        name: "Hook & Pacing Architecture",
        level: "99%",
        description: "3-second scroll-stopping intros, pattern interrupts, and retention-driven story flow.",
        icon: "⚡",
        video_id: "vid-reel-showreel",
        tags: ["Reels", "Shorts", "Retention"],
        featured: !0,
        published: !0,
        sort_order: 0
      },
      {
        id: "skill-2",
        category_id: "scat-editing",
        name: "Speed Ramping & Transitions",
        level: "96%",
        description: "Beat-matched velocity curves, whip pans, and seamless match cuts for promos & events.",
        icon: "🎞️",
        video_id: "vid-fasa-products",
        tags: ["Premiere Pro", "After Effects"],
        featured: !0,
        published: !0,
        sort_order: 1
      },
      {
        id: "skill-3",
        category_id: "scat-finishing",
        name: "DaVinci Colour Grading",
        level: "95%",
        description: "Skin-tone accurate clinic lighting fixes and cinematic brand LUT pipelines.",
        icon: "🎨",
        video_id: "vid-chord-recital",
        tags: ["DaVinci Resolve", "4K"],
        featured: !0,
        published: !0,
        sort_order: 2
      },
      {
        id: "skill-4",
        category_id: "scat-finishing",
        name: "Kinetic Typography & UI Callouts",
        level: "94%",
        description: "Bespoke lower-thirds, medical diagrams, and bilingual caption systems.",
        icon: "✨",
        video_id: "vid-sabari-clinic",
        tags: ["After Effects", "Captions"],
        featured: !1,
        published: !0,
        sort_order: 3
      },
      {
        id: "skill-5",
        category_id: "scat-audio",
        name: "Sound Design & Audio Sync",
        level: "97%",
        description: "Dialogue mastering, whoosh risers, foley layering, and music bed ducking.",
        icon: "🎧",
        video_id: "vid-surya-hospital",
        tags: ["Dialogue", "SFX"],
        featured: !1,
        published: !0,
        sort_order: 4
      }
    ],
    work_categories: [
      { id: "cat-social-media-reels", name: "Social Media Reels", slug: "social-media-reels", vertical: !0, featured: !0, published: !0, sort_order: 0 },
      { id: "cat-event-reels", name: "Event Reels", slug: "event-reels", vertical: !0, featured: !0, published: !0, sort_order: 1 },
      { id: "cat-cinema-stars", name: "Cinema Stars", slug: "cinema-stars", vertical: !1, featured: !0, published: !0, sort_order: 2 },
      { id: "cat-food-restaurant", name: "Food & Restaurant", slug: "food-restaurant", vertical: !0, featured: !1, published: !0, sort_order: 3 },
      { id: "cat-ai-videos", name: "AI Videos", slug: "ai-videos", vertical: !1, featured: !1, published: !0, sort_order: 4 },
      { id: "cat-vlog-shop-promo", name: "Vlog & Shop Promo", slug: "vlog-shop-promo", vertical: !0, featured: !1, published: !0, sort_order: 5 },
      { id: "cat-promotions", name: "Promotions", slug: "promotions", vertical: !1, featured: !0, published: !0, sort_order: 6 },
      { id: "cat-photo-shoot", name: "Photo Shoot", slug: "photo-shoot", vertical: !0, featured: !1, published: !0, sort_order: 7 },
      { id: "cat-business-marketing", name: "Business Marketing", slug: "business-marketing", vertical: !1, featured: !0, published: !0, sort_order: 8 },
      { id: "cat-speed-ramp", name: "Speed Ramp", slug: "speed-ramp", vertical: !0, featured: !1, published: !0, sort_order: 9 },
      { id: "cat-pro-reels", name: "Pro Reels", slug: "pro-reels", vertical: !0, featured: !1, published: !0, sort_order: 10 },
      { id: "cat-package-basics", name: "Package Basics", slug: "package-basics", vertical: !1, featured: !1, published: !0, sort_order: 11 }
    ],
    works: [
      {
        id: "work-sm-1",
        category_id: "cat-social-media-reels",
        title: "Dr. Sabari — Patient Awareness Hook",
        client_name: "Signature Clinic",
        description: "High-retention vertical reel tailored for clinic discovery.",
        video_id: "vid-sabari-clinic",
        custom_thumbnail_url: "",
        vertical: !0,
        aspect_ratio: "9:16",
        player_config: {},
        featured: !0,
        published: !0,
        sort_order: 0
      },
      {
        id: "work-sm-2",
        category_id: "cat-social-media-reels",
        title: "Surya Hospital — Doctor Trust Reel",
        client_name: "Surya & Pluro Hospitals",
        description: "16 monthly doctor-led reels driving local patient inquiries.",
        video_id: "vid-surya-hospital",
        custom_thumbnail_url: "",
        vertical: !0,
        aspect_ratio: "9:16",
        player_config: {},
        featured: !0,
        published: !0,
        sort_order: 1
      },
      {
        id: "work-sm-3",
        category_id: "cat-social-media-reels",
        title: "Fasa Products — High-ROAS Launch",
        client_name: "Fasa Products (Sri Lanka)",
        description: "Fast-paced commercial showcase for paid social ads.",
        video_id: "vid-fasa-products",
        custom_thumbnail_url: "",
        vertical: !0,
        aspect_ratio: "9:16",
        player_config: {},
        featured: !0,
        published: !0,
        sort_order: 2
      },
      {
        id: "work-sm-4",
        category_id: "cat-social-media-reels",
        title: "Signature Promo — Retention Cut",
        client_name: "Naveen Elite Media",
        description: "Fast speed-ramp & colour-graded vertical showreel highlight.",
        video_id: "vid-reel-showreel",
        custom_thumbnail_url: "",
        vertical: !0,
        aspect_ratio: "9:16",
        player_config: {},
        featured: !0,
        published: !0,
        sort_order: 3
      },
      {
        id: "work-2",
        category_id: "cat-business-marketing",
        title: "Surya Hospital Monthly Campaign",
        client_name: "Surya & Pluro Hospitals",
        description: "Full-funnel awareness & doctor credibility promo.",
        video_id: "vid-surya-hospital",
        custom_thumbnail_url: "",
        vertical: !0,
        aspect_ratio: "9:16",
        player_config: {},
        featured: !0,
        published: !0,
        sort_order: 4
      },
      {
        id: "work-3",
        category_id: "cat-promotions",
        title: "Fasa Products — High-ROAS Launch",
        client_name: "Fasa Products (Sri Lanka)",
        description: "Fast-paced commercial showcase for paid social ads.",
        video_id: "vid-fasa-products",
        custom_thumbnail_url: "",
        vertical: !0,
        aspect_ratio: "9:16",
        player_config: {},
        featured: !0,
        published: !0,
        sort_order: 5
      },
      {
        id: "work-4",
        category_id: "cat-event-reels",
        title: "Chord Music Academy — 4K Recital Aftermovie",
        client_name: "Chord Music Academy",
        description: "Emotional 4K event film with spatial audio polish.",
        video_id: "vid-chord-recital",
        custom_thumbnail_url: "",
        vertical: !1,
        aspect_ratio: "16:9",
        player_config: {},
        featured: !0,
        published: !0,
        sort_order: 6
      }
    ],
    packages: [
      {
        id: "pkg-starter",
        name: "Starter Growth Pack",
        price_label: "₹12,000",
        billing_note: "/ 8 Reels per month",
        description: "Ideal for clinics, doctors, and solo founders building consistent authority.",
        features: ["8 vertical reels (up to 60s)", "Clean motion captions & colour grade", "48h turnaround per batch", "Royalty-free sound design"],
        video_id: "vid-sabari-clinic",
        cta_label: "Book Starter Pack",
        featured: !1,
        published: !0,
        sort_order: 0
      },
      {
        id: "pkg-pro",
        name: "Agency & Clinic Scale",
        price_label: "₹24,000",
        billing_note: "/ 16 Reels + 2 Promos",
        description: "Our signature monthly retainer used by Surya Hospital & Super Traffic.",
        features: ["16 high-retention reels / month", "2 widescreen brand promos", "Custom animated callouts & thumbnails", "Priority WhatsApp feedback lane"],
        video_id: "vid-surya-hospital",
        cta_label: "Scale Your Brand",
        featured: !0,
        published: !0,
        sort_order: 1
      },
      {
        id: "pkg-bespoke",
        name: "Commercial & 4K Film",
        price_label: "Custom Quote",
        billing_note: "Per project",
        description: "Dedicated flagship launch films, events, and high-budget ad creatives.",
        features: ["Multi-cam 4K DaVinci Resolve finish", "Custom SFX + motion graphics suite", "All aspect ratios (16:9, 9:16, 1:1)", "Same-day delivery option"],
        video_id: "vid-chord-recital",
        cta_label: "Request Custom Quote",
        featured: !1,
        published: !0,
        sort_order: 2
      }
    ],
    testimonials: [
      {
        id: "seed-super-traffic",
        client_name: "Super Traffic",
        client_role: "Agency Partner",
        brand: "Super Traffic",
        quote: "Naveen enoda videos-ai pudhusa oru level ku kondu poittaaru. Editing quality super, viewers response romba nalla iruku!",
        video_id: "vid-reel-showreel",
        video_type: "youtube",
        video_url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        thumbnail_url: "https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg",
        year: 2025,
        rating: 5,
        featured: !0,
        published: !0,
        sort_order: 0,
        player_config: {},
        created_at: r
      },
      {
        id: "seed-dr-sabari",
        client_name: "Dr. Sabari",
        client_role: "Gynaecologist",
        brand: "Signature Clinic",
        quote: "Every patient-education reel hits the exact tone we wanted—clear, warm, and crisp pacing in the first three seconds.",
        video_id: "vid-sabari-clinic",
        video_type: "youtube",
        video_url: "https://www.youtube.com/watch?v=YE7VzlLtp-4",
        thumbnail_url: "https://i.ytimg.com/vi/YE7VzlLtp-4/hqdefault.jpg",
        year: 2025,
        rating: 5,
        featured: !1,
        published: !0,
        sort_order: 1,
        player_config: {},
        created_at: r
      },
      {
        id: "seed-surya-hospital",
        client_name: "Surya Hospital",
        client_role: "Medical Marketing",
        brand: "Surya & Pluro Hospitals",
        quote: "Delivering 16 reels a month on schedule without dropping colour or sound quality transformed our local reach.",
        video_id: "vid-surya-hospital",
        video_type: "youtube",
        video_url: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
        thumbnail_url: "https://i.ytimg.com/vi/LXb3EKWsInQ/hqdefault.jpg",
        year: 2025,
        rating: 5,
        featured: !1,
        published: !0,
        sort_order: 2,
        player_config: {},
        created_at: r
      },
      {
        id: "seed-fasa-products",
        client_name: "Fasa Products",
        client_role: "Founder",
        brand: "Fasa Products (Sri Lanka)",
        quote: "Our 10 monthly product reels look sharper and hold attention far better than any agency edit we tried before.",
        video_id: "vid-fasa-products",
        video_type: "youtube",
        video_url: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
        thumbnail_url: "https://i.ytimg.com/vi/ScMzIvxBSi4/hqdefault.jpg",
        year: 2024,
        rating: 5,
        featured: !1,
        published: !0,
        sort_order: 3,
        player_config: {},
        created_at: r
      },
      {
        id: "seed-chord-academy",
        client_name: "Chord Music Academy",
        client_role: "Director",
        brand: "Chord Music Academy",
        quote: "The documentary-style 4K edit captured the soul of our recital and drove record inquiries the week it launched.",
        video_id: "vid-chord-recital",
        video_type: "youtube",
        video_url: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
        thumbnail_url: "https://i.ytimg.com/vi/M7lc1UVf-VE/hqdefault.jpg",
        year: 2024,
        rating: 5,
        featured: !1,
        published: !0,
        sort_order: 4,
        player_config: {},
        created_at: r
      }
    ],
    about_blocks: [
      {
        id: "exp-1",
        kind: "experience",
        role: "Professional Video Editor",
        company: "Freelance / Naveen Elite Media",
        dates: "2023–Present",
        summary: "Lead promotional editor & creative director for 49+ clinics and consumer brands.",
        bullets: [
          "2700+ videos edited with 98% client satisfaction",
          "Reels, YouTube edits, promos, event films and brand videos"
        ],
        tools: ["DaVinci Resolve", "Adobe Premiere Pro", "After Effects", "CapCut"],
        image_url: "/naveen-portrait.jpg",
        video_id: "vid-reel-showreel",
        published: !0,
        sort_order: 0
      },
      {
        id: "exp-2",
        kind: "experience",
        role: "Creator Collaborator",
        company: "",
        dates: "2023–Present",
        summary: "Long-term growth editing partner generating organic viral momentum.",
        bullets: ["200%+ growth for creators I edit for", "1M+ viral views across collaborations"],
        tools: ["CapCut", "Photoshop"],
        image_url: "",
        video_id: null,
        published: !0,
        sort_order: 1
      },
      {
        id: "exp-3",
        kind: "experience",
        role: "Production @ Super Traffic (Agency)",
        company: "",
        dates: "2024–2025",
        summary: "High-volume performance video editing for paid campaigns.",
        bullets: ["50+ commercial projects delivered", "Brand and performance videos for agency clients"],
        tools: ["Premiere Pro", "After Effects"],
        image_url: "",
        video_id: null,
        published: !0,
        sort_order: 2
      }
    ],
    stats: [
      { id: "num-1", value: 2700, suffix: "+", label: "Videos Edited", published: !0, sort_order: 0 },
      { id: "num-2", value: 49, suffix: "+", label: "Clients", published: !0, sort_order: 1 },
      { id: "num-3", value: 2, suffix: "+", label: "Years", published: !0, sort_order: 2 },
      { id: "num-4", value: 98, suffix: "%", label: "Satisfaction", published: !0, sort_order: 3 },
      { id: "num-5", value: 1, suffix: "M+", label: "Viral Views", published: !0, sort_order: 4 },
      { id: "num-6", value: 50, suffix: "+", label: "Commercial Projects", published: !0, sort_order: 5 }
    ],
    social_links: [
      {
        id: "soc-ig1",
        platform: "Instagram",
        label: "@naveen_pedia",
        url: "https://www.instagram.com/naveen_pedia?jplx=cGlsNjBuYXJ2bnBv",
        icon_type: "instagram",
        published: !0,
        sort_order: 0
      },
      {
        id: "soc-ig2",
        platform: "Instagram",
        label: "@_naveen_.efx_",
        url: "https://www.instagram.com/_naveen_.efx_/",
        icon_type: "instagram",
        published: !0,
        sort_order: 1
      },
      {
        id: "soc-li",
        platform: "LinkedIn",
        label: "naveen-kumar-68206531b",
        url: "https://www.linkedin.com/in/naveen-kumar-68206531b",
        icon_type: "linkedin",
        published: !0,
        sort_order: 2
      },
      {
        id: "soc-gp",
        platform: "Google Profile",
        label: "Google Business Profile",
        url: "https://share.google/IHpr5hmpfZlv3T0eA",
        icon_type: "google",
        published: !0,
        sort_order: 3
      }
    ],
    pages: [
      { id: "page-home", slug: "home", title: "Home", seo_title: "Naveen Elite Media — Video Editing Portfolio", seo_description: "Promotional video editing studio", published: !0, sort_order: 0 },
      { id: "page-portfolio", slug: "portfolio", title: "Portfolio", seo_title: "Portfolio — Naveen Elite Media", seo_description: "Full collection of edited videos", published: !0, sort_order: 1 },
      { id: "page-testimonials", slug: "testimonials", title: "Testimonials", seo_title: "Testimonials — Naveen Elite Media", seo_description: "3D Testimonial Hall & Client Reviews", published: !0, sort_order: 2 },
      { id: "page-services", slug: "services", title: "Services & Skills", seo_title: "Services, Skills & Packages", seo_description: "Editing capabilities and monthly packages", published: !0, sort_order: 3 },
      { id: "page-contact", slug: "contact", title: "Contact", seo_title: "Contact Naveen Elite Media", seo_description: "Get a quote today", published: !0, sort_order: 4 }
    ],
    sections: [
      { id: "sec-home-hero", page_id: "page-home", type: "hero", eyebrow: "Video Editing", title: "Hero Banner", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 0 },
      { id: "sec-home-stats", page_id: "page-home", type: "stats", eyebrow: "Impact", title: "Proven Numbers", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 1 },
      { id: "sec-home-works", page_id: "page-home", type: "works_grid", eyebrow: "The full collection", title: "Entire Portfolio", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 2 },
      { id: "sec-home-skills", page_id: "page-home", type: "skills_grid", eyebrow: "Craft & Stack", title: "Experience & Skills", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 3 },
      { id: "sec-home-testimonials", page_id: "page-home", type: "testimonials_hall", eyebrow: "Client Feedback", title: "Hear it from them", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 4 },
      { id: "sec-home-cta", page_id: "page-home", type: "cta", eyebrow: "Let's work together", title: "Ready to turn your next video into your best one?", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 5 },
      { id: "sec-port-works", page_id: "page-portfolio", type: "works_grid", eyebrow: "The full collection", title: "Entire Portfolio", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 0 },
      { id: "sec-test-hall", page_id: "page-testimonials", type: "testimonials_hall", eyebrow: "Client Feedback", title: "Testimonial Hall", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 0 },
      { id: "sec-serv-skills", page_id: "page-services", type: "skills_grid", eyebrow: "Capabilities", title: "Services & Skills", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 0 },
      { id: "sec-contact-cta", page_id: "page-contact", type: "cta", eyebrow: "Direct Connect", title: "Book Your Edit", subtitle: "", content: {}, image_url: "", video_id: null, visible: !0, sort_order: 0 }
    ],
    messages: [
      {
        id: "msg-1",
        name: "Dr. Karthik Raja",
        email: "karthik.clinic@example.com",
        phone: "+91 98765 43210",
        subject: "Monthly 16 Reels Retainer Inquiry",
        body: "Hi Naveen, loved your Signature Clinic reels. Can we start a monthly retainer next week?",
        read: !1,
        source: "contact_form",
        created_at: r
      }
    ],
    admins: [
      {
        id: "adm-owner",
        email: "demo@naveenvideoeditor.com",
        role: "owner",
        invited_by: "system",
        created_at: r
      }
    ],
    audit_logs: [
      {
        id: "log-init",
        actor_email: "system",
        action: "cms_initialized",
        entity_type: "system",
        entity_id: "v2",
        summary: "Initialized Naveen Elite Media Full CMS schema",
        created_at: r
      }
    ]
  };
}
const fd = "ne_full_cms_demo_v4", Ml = "ne-full-cms-updated";
let Ws = null, Kr = null;
const Vo = typeof BroadcastChannel < "u" ? new BroadcastChannel("naveen-cms-sync") : null;
Vo && (Vo.onmessage = (r) => {
  var e;
  if (((e = r == null ? void 0 : r.data) == null ? void 0 : e.type) === "snapshot-updated" && r.data.snapshot) {
    Ws = r.data.snapshot;
    try {
      window.localStorage.setItem(fd, JSON.stringify(Ws));
    } catch {
    }
    window.dispatchEvent(new CustomEvent(Ml));
  }
});
function yc(r) {
  if (Ws = r, typeof window < "u") {
    try {
      window.localStorage.setItem(fd, JSON.stringify(r));
    } catch {
    }
    window.dispatchEvent(new CustomEvent(Ml));
  }
  try {
    Vo == null || Vo.postMessage({ type: "snapshot-updated", snapshot: r });
  } catch {
  }
}
function Cm(r) {
  if (typeof window > "u") return () => {
  };
  const e = () => r();
  return window.addEventListener(Ml, e), window.addEventListener("storage", e), () => {
    window.removeEventListener(Ml, e), window.removeEventListener("storage", e);
  };
}
async function sv() {
  if (typeof window > "u" || Kr === !1) return null;
  try {
    const r = await fetch("/__cms_api/snapshot", { cache: "no-store" });
    if (r.status === 200)
      return Kr = !0, await r.json();
    if (r.status === 204)
      return Kr = !0, null;
    r.status === 404 && (Kr = !1);
  } catch {
  }
  return null;
}
async function ov(r) {
  if (!(typeof window > "u" || Kr === !1))
    try {
      const e = await fetch("/__cms_api/snapshot", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(r)
      });
      e.ok ? Kr = !0 : e.status === 404 && (Kr = !1);
    } catch {
    }
}
function Pm() {
  if (typeof window > "u") return null;
  try {
    const r = window.localStorage.getItem(fd);
    if (!r) return null;
    const e = JSON.parse(r);
    return e && typeof e == "object" ? e : null;
  } catch {
    return null;
  }
}
function El(r) {
  var n, s;
  const e = Rm();
  return {
    ...e,
    ...r,
    site_settings: {
      ...e.site_settings,
      ...r.site_settings || {},
      global_player_config: {
        ...dd,
        ...((n = r.site_settings) == null ? void 0 : n.global_player_config) || {}
      },
      theme: {
        ...bm,
        ...((s = r.site_settings) == null ? void 0 : s.theme) || {}
      }
    }
  };
}
function Lm() {
  return Ws || (Ws = El(Pm() || {})), Ws;
}
async function av() {
  var T, U, j, O, I, ue, b, C, X, K, de;
  const r = rv();
  if (!r) return Lm();
  const [
    e,
    n,
    s,
    a,
    u,
    f,
    c,
    h,
    m,
    v,
    x,
    y,
    S,
    w,
    M,
    g,
    _
  ] = await Promise.all([
    r.from("videos").select("*").order("created_at", { ascending: !1 }),
    r.from("image_assets").select("*").order("created_at", { ascending: !1 }),
    r.from("site_settings").select("*").eq("id", "main").maybeSingle(),
    r.from("skill_categories").select("*").order("sort_order", { ascending: !0 }),
    r.from("skills").select("*").order("sort_order", { ascending: !0 }),
    r.from("work_categories").select("*").order("sort_order", { ascending: !0 }),
    r.from("works").select("*").order("sort_order", { ascending: !0 }),
    r.from("packages").select("*").order("sort_order", { ascending: !0 }),
    r.from("testimonials").select("*").order("sort_order", { ascending: !0 }),
    r.from("about_blocks").select("*").order("sort_order", { ascending: !0 }),
    r.from("stats").select("*").order("sort_order", { ascending: !0 }),
    r.from("social_links").select("*").order("sort_order", { ascending: !0 }),
    r.from("pages").select("*").order("sort_order", { ascending: !0 }),
    r.from("sections").select("*").order("sort_order", { ascending: !0 }),
    r.from("messages").select("*").order("created_at", { ascending: !1 }),
    r.from("admins").select("*").order("created_at", { ascending: !0 }),
    r.from("audit_logs").select("*").order("created_at", { ascending: !1 }).limit(80)
  ]), D = Rm();
  return El({
    videos: e.data || D.videos,
    image_assets: n.data || D.image_assets,
    site_settings: s.data || D.site_settings,
    skill_categories: (T = a.data) != null && T.length ? a.data : D.skill_categories,
    skills: (U = u.data) != null && U.length ? u.data : D.skills,
    work_categories: (j = f.data) != null && j.length ? f.data : D.work_categories,
    works: (O = c.data) != null && O.length ? c.data : D.works,
    packages: (I = h.data) != null && I.length ? h.data : D.packages,
    testimonials: (ue = m.data) != null && ue.length ? m.data : D.testimonials,
    about_blocks: (b = v.data) != null && b.length ? v.data : D.about_blocks,
    stats: (C = x.data) != null && C.length ? x.data : D.stats,
    social_links: (X = y.data) != null && X.length ? y.data : D.social_links,
    pages: (K = S.data) != null && K.length ? S.data : D.pages,
    sections: (de = w.data) != null && de.length ? w.data : D.sections,
    messages: M.data || [],
    admins: g.data || D.admins,
    audit_logs: _.data || []
  });
}
async function lv() {
  if (iv) {
    const s = await av();
    return yc(s), s;
  }
  const r = await sv();
  if (r) {
    const s = El(r);
    return yc(s), s;
  }
  const e = Pm(), n = El(e || {});
  return await ov(n), yc(n), n;
}
Promise.resolve();
function uv(r) {
  return Cm(r);
}
async function cv() {
  const r = await lv(), e = new Map(r.videos.map((n) => [n.id, n]));
  return [...r.testimonials].filter((n) => n.published).sort((n, s) => (n.sort_order ?? 0) - (s.sort_order ?? 0)).map((n) => {
    const s = n.video_id ? e.get(n.video_id) : void 0, a = (s == null ? void 0 : s.local_url) || (s == null ? void 0 : s.external_url) || n.video_url || "", u = n.thumbnail_url || (s == null ? void 0 : s.custom_thumbnail_url) || (s == null ? void 0 : s.thumbnail_url) || "";
    return {
      ...n,
      video_type: n.video_type || (s != null && s.local_url ? "upload" : "url"),
      video_url: a,
      thumbnail_url: u,
      player_config: {
        ...(s == null ? void 0 : s.player_config) || {},
        ...n.player_config || {}
      }
    };
  });
}
const dv = "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Oswald:wght@500;600&display=swap";
function hd() {
  if (typeof document > "u") return Promise.resolve();
  if (!document.querySelector(
    'link[data-ne-testimonials-fonts="true"], link[href*="family=Oswald"]'
  )) {
    const e = document.createElement("link");
    e.rel = "stylesheet", e.href = dv, e.setAttribute("data-ne-testimonials-fonts", "true"), document.head.appendChild(e);
  }
  return document.fonts && document.fonts.ready ? document.fonts.ready.then(() => {
  }).catch(() => {
  }) : Promise.resolve();
}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const pd = "160", fv = 0, Jh = 1, hv = 2, Dm = 1, pv = 2, Hi = 3, ji = 0, vn = 1, Vi = 2, Mr = 0, Xs = 1, ep = 2, tp = 3, np = 4, mv = 5, Yr = 100, gv = 101, _v = 102, ip = 103, rp = 104, vv = 200, xv = 201, yv = 202, Sv = 203, Qc = 204, Jc = 205, Mv = 206, Ev = 207, wv = 208, Tv = 209, Av = 210, bv = 211, Rv = 212, Cv = 213, Pv = 214, Lv = 0, Dv = 1, Nv = 2, wl = 3, Uv = 4, Iv = 5, Fv = 6, Ov = 7, Nm = 0, kv = 1, zv = 2, Xi = 0, Bv = 1, Hv = 2, Gv = 3, Vv = 4, Wv = 5, Xv = 6, Um = 300, qs = 301, Ys = 302, ed = 303, td = 304, Dl = 306, nd = 1e3, gi = 1001, id = 1002, Mn = 1003, sp = 1004, Sc = 1005, Jn = 1006, jv = 1007, Xo = 1008, Er = 1009, qv = 1010, Yv = 1011, md = 1012, Im = 1013, yr = 1014, Sr = 1015, jo = 1016, Fm = 1017, Om = 1018, Zr = 1020, $v = 1021, _i = 1023, Kv = 1024, Zv = 1025, Qr = 1026, $s = 1027, Qv = 1028, km = 1029, Jv = 1030, zm = 1031, Bm = 1033, Mc = 33776, Ec = 33777, wc = 33778, Tc = 33779, op = 35840, ap = 35841, lp = 35842, up = 35843, Hm = 36196, cp = 37492, dp = 37496, fp = 37808, hp = 37809, pp = 37810, mp = 37811, gp = 37812, _p = 37813, vp = 37814, xp = 37815, yp = 37816, Sp = 37817, Mp = 37818, Ep = 37819, wp = 37820, Tp = 37821, Ac = 36492, Ap = 36494, bp = 36495, e0 = 36283, Rp = 36284, Cp = 36285, Pp = 36286, Gm = 3e3, Jr = 3001, t0 = 3200, n0 = 3201, i0 = 0, r0 = 1, ti = "", Ft = "srgb", qi = "srgb-linear", gd = "display-p3", Nl = "display-p3-linear", Tl = "linear", Bt = "srgb", Al = "rec709", bl = "p3", As = 7680, Lp = 519, s0 = 512, o0 = 513, a0 = 514, Vm = 515, l0 = 516, u0 = 517, c0 = 518, d0 = 519, Dp = 35044, Np = "300 es", rd = 1035, Wi = 2e3, Rl = 2001;
class Zs {
  addEventListener(e, n) {
    this._listeners === void 0 && (this._listeners = {});
    const s = this._listeners;
    s[e] === void 0 && (s[e] = []), s[e].indexOf(n) === -1 && s[e].push(n);
  }
  hasEventListener(e, n) {
    if (this._listeners === void 0) return !1;
    const s = this._listeners;
    return s[e] !== void 0 && s[e].indexOf(n) !== -1;
  }
  removeEventListener(e, n) {
    if (this._listeners === void 0) return;
    const a = this._listeners[e];
    if (a !== void 0) {
      const u = a.indexOf(n);
      u !== -1 && a.splice(u, 1);
    }
  }
  dispatchEvent(e) {
    if (this._listeners === void 0) return;
    const s = this._listeners[e.type];
    if (s !== void 0) {
      e.target = this;
      const a = s.slice(0);
      for (let u = 0, f = a.length; u < f; u++)
        a[u].call(this, e);
      e.target = null;
    }
  }
}
const gn = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], bc = Math.PI / 180, sd = 180 / Math.PI;
function qo() {
  const r = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0, s = Math.random() * 4294967295 | 0;
  return (gn[r & 255] + gn[r >> 8 & 255] + gn[r >> 16 & 255] + gn[r >> 24 & 255] + "-" + gn[e & 255] + gn[e >> 8 & 255] + "-" + gn[e >> 16 & 15 | 64] + gn[e >> 24 & 255] + "-" + gn[n & 63 | 128] + gn[n >> 8 & 255] + "-" + gn[n >> 16 & 255] + gn[n >> 24 & 255] + gn[s & 255] + gn[s >> 8 & 255] + gn[s >> 16 & 255] + gn[s >> 24 & 255]).toLowerCase();
}
function Ln(r, e, n) {
  return Math.max(e, Math.min(n, r));
}
function f0(r, e) {
  return (r % e + e) % e;
}
function Rc(r, e, n) {
  return (1 - n) * r + n * e;
}
function Up(r) {
  return (r & r - 1) === 0 && r !== 0;
}
function od(r) {
  return Math.pow(2, Math.floor(Math.log(r) / Math.LN2));
}
function Io(r, e) {
  switch (e.constructor) {
    case Float32Array:
      return r;
    case Uint32Array:
      return r / 4294967295;
    case Uint16Array:
      return r / 65535;
    case Uint8Array:
      return r / 255;
    case Int32Array:
      return Math.max(r / 2147483647, -1);
    case Int16Array:
      return Math.max(r / 32767, -1);
    case Int8Array:
      return Math.max(r / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Pn(r, e) {
  switch (e.constructor) {
    case Float32Array:
      return r;
    case Uint32Array:
      return Math.round(r * 4294967295);
    case Uint16Array:
      return Math.round(r * 65535);
    case Uint8Array:
      return Math.round(r * 255);
    case Int32Array:
      return Math.round(r * 2147483647);
    case Int16Array:
      return Math.round(r * 32767);
    case Int8Array:
      return Math.round(r * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
class Pt {
  constructor(e = 0, n = 0) {
    Pt.prototype.isVector2 = !0, this.x = e, this.y = n;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, n) {
    return this.x = e, this.y = n, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, n) {
    switch (e) {
      case 0:
        this.x = n;
        break;
      case 1:
        this.y = n;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, n) {
    return this.x = e.x + n.x, this.y = e.y + n.y, this;
  }
  addScaledVector(e, n) {
    return this.x += e.x * n, this.y += e.y * n, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, n) {
    return this.x = e.x - n.x, this.y = e.y - n.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const n = this.x, s = this.y, a = e.elements;
    return this.x = a[0] * n + a[3] * s + a[6], this.y = a[1] * n + a[4] * s + a[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, n) {
    return this.x = Math.max(e.x, Math.min(n.x, this.x)), this.y = Math.max(e.y, Math.min(n.y, this.y)), this;
  }
  clampScalar(e, n) {
    return this.x = Math.max(e, Math.min(n, this.x)), this.y = Math.max(e, Math.min(n, this.y)), this;
  }
  clampLength(e, n) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(Math.max(e, Math.min(n, s)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const n = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (n === 0) return Math.PI / 2;
    const s = this.dot(e) / n;
    return Math.acos(Ln(s, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const n = this.x - e.x, s = this.y - e.y;
    return n * n + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, n) {
    return this.x += (e.x - this.x) * n, this.y += (e.y - this.y) * n, this;
  }
  lerpVectors(e, n, s) {
    return this.x = e.x + (n.x - e.x) * s, this.y = e.y + (n.y - e.y) * s, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, n = 0) {
    return this.x = e[n], this.y = e[n + 1], this;
  }
  toArray(e = [], n = 0) {
    return e[n] = this.x, e[n + 1] = this.y, e;
  }
  fromBufferAttribute(e, n) {
    return this.x = e.getX(n), this.y = e.getY(n), this;
  }
  rotateAround(e, n) {
    const s = Math.cos(n), a = Math.sin(n), u = this.x - e.x, f = this.y - e.y;
    return this.x = u * s - f * a + e.x, this.y = u * a + f * s + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class vt {
  constructor(e, n, s, a, u, f, c, h, m) {
    vt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, n, s, a, u, f, c, h, m);
  }
  set(e, n, s, a, u, f, c, h, m) {
    const v = this.elements;
    return v[0] = e, v[1] = a, v[2] = c, v[3] = n, v[4] = u, v[5] = h, v[6] = s, v[7] = f, v[8] = m, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(e) {
    const n = this.elements, s = e.elements;
    return n[0] = s[0], n[1] = s[1], n[2] = s[2], n[3] = s[3], n[4] = s[4], n[5] = s[5], n[6] = s[6], n[7] = s[7], n[8] = s[8], this;
  }
  extractBasis(e, n, s) {
    return e.setFromMatrix3Column(this, 0), n.setFromMatrix3Column(this, 1), s.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const n = e.elements;
    return this.set(
      n[0],
      n[4],
      n[8],
      n[1],
      n[5],
      n[9],
      n[2],
      n[6],
      n[10]
    ), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, n) {
    const s = e.elements, a = n.elements, u = this.elements, f = s[0], c = s[3], h = s[6], m = s[1], v = s[4], x = s[7], y = s[2], S = s[5], w = s[8], M = a[0], g = a[3], _ = a[6], D = a[1], T = a[4], U = a[7], j = a[2], O = a[5], I = a[8];
    return u[0] = f * M + c * D + h * j, u[3] = f * g + c * T + h * O, u[6] = f * _ + c * U + h * I, u[1] = m * M + v * D + x * j, u[4] = m * g + v * T + x * O, u[7] = m * _ + v * U + x * I, u[2] = y * M + S * D + w * j, u[5] = y * g + S * T + w * O, u[8] = y * _ + S * U + w * I, this;
  }
  multiplyScalar(e) {
    const n = this.elements;
    return n[0] *= e, n[3] *= e, n[6] *= e, n[1] *= e, n[4] *= e, n[7] *= e, n[2] *= e, n[5] *= e, n[8] *= e, this;
  }
  determinant() {
    const e = this.elements, n = e[0], s = e[1], a = e[2], u = e[3], f = e[4], c = e[5], h = e[6], m = e[7], v = e[8];
    return n * f * v - n * c * m - s * u * v + s * c * h + a * u * m - a * f * h;
  }
  invert() {
    const e = this.elements, n = e[0], s = e[1], a = e[2], u = e[3], f = e[4], c = e[5], h = e[6], m = e[7], v = e[8], x = v * f - c * m, y = c * h - v * u, S = m * u - f * h, w = n * x + s * y + a * S;
    if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const M = 1 / w;
    return e[0] = x * M, e[1] = (a * m - v * s) * M, e[2] = (c * s - a * f) * M, e[3] = y * M, e[4] = (v * n - a * h) * M, e[5] = (a * u - c * n) * M, e[6] = S * M, e[7] = (s * h - m * n) * M, e[8] = (f * n - s * u) * M, this;
  }
  transpose() {
    let e;
    const n = this.elements;
    return e = n[1], n[1] = n[3], n[3] = e, e = n[2], n[2] = n[6], n[6] = e, e = n[5], n[5] = n[7], n[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const n = this.elements;
    return e[0] = n[0], e[1] = n[3], e[2] = n[6], e[3] = n[1], e[4] = n[4], e[5] = n[7], e[6] = n[2], e[7] = n[5], e[8] = n[8], this;
  }
  setUvTransform(e, n, s, a, u, f, c) {
    const h = Math.cos(u), m = Math.sin(u);
    return this.set(
      s * h,
      s * m,
      -s * (h * f + m * c) + f + e,
      -a * m,
      a * h,
      -a * (-m * f + h * c) + c + n,
      0,
      0,
      1
    ), this;
  }
  //
  scale(e, n) {
    return this.premultiply(Cc.makeScale(e, n)), this;
  }
  rotate(e) {
    return this.premultiply(Cc.makeRotation(-e)), this;
  }
  translate(e, n) {
    return this.premultiply(Cc.makeTranslation(e, n)), this;
  }
  // for 2D Transforms
  makeTranslation(e, n) {
    return e.isVector2 ? this.set(
      1,
      0,
      e.x,
      0,
      1,
      e.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      e,
      0,
      1,
      n,
      0,
      0,
      1
    ), this;
  }
  makeRotation(e) {
    const n = Math.cos(e), s = Math.sin(e);
    return this.set(
      n,
      -s,
      0,
      s,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(e, n) {
    return this.set(
      e,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(e) {
    const n = this.elements, s = e.elements;
    for (let a = 0; a < 9; a++)
      if (n[a] !== s[a]) return !1;
    return !0;
  }
  fromArray(e, n = 0) {
    for (let s = 0; s < 9; s++)
      this.elements[s] = e[s + n];
    return this;
  }
  toArray(e = [], n = 0) {
    const s = this.elements;
    return e[n] = s[0], e[n + 1] = s[1], e[n + 2] = s[2], e[n + 3] = s[3], e[n + 4] = s[4], e[n + 5] = s[5], e[n + 6] = s[6], e[n + 7] = s[7], e[n + 8] = s[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Cc = /* @__PURE__ */ new vt();
function Wm(r) {
  for (let e = r.length - 1; e >= 0; --e)
    if (r[e] >= 65535) return !0;
  return !1;
}
function Cl(r) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", r);
}
function h0() {
  const r = Cl("canvas");
  return r.style.display = "block", r;
}
const Ip = {};
function Wo(r) {
  r in Ip || (Ip[r] = !0, console.warn(r));
}
const Fp = /* @__PURE__ */ new vt().set(
  0.8224621,
  0.177538,
  0,
  0.0331941,
  0.9668058,
  0,
  0.0170827,
  0.0723974,
  0.9105199
), Op = /* @__PURE__ */ new vt().set(
  1.2249401,
  -0.2249404,
  0,
  -0.0420569,
  1.0420571,
  0,
  -0.0196376,
  -0.0786361,
  1.0982735
), Qa = {
  [qi]: {
    transfer: Tl,
    primaries: Al,
    toReference: (r) => r,
    fromReference: (r) => r
  },
  [Ft]: {
    transfer: Bt,
    primaries: Al,
    toReference: (r) => r.convertSRGBToLinear(),
    fromReference: (r) => r.convertLinearToSRGB()
  },
  [Nl]: {
    transfer: Tl,
    primaries: bl,
    toReference: (r) => r.applyMatrix3(Op),
    fromReference: (r) => r.applyMatrix3(Fp)
  },
  [gd]: {
    transfer: Bt,
    primaries: bl,
    toReference: (r) => r.convertSRGBToLinear().applyMatrix3(Op),
    fromReference: (r) => r.applyMatrix3(Fp).convertLinearToSRGB()
  }
}, p0 = /* @__PURE__ */ new Set([qi, Nl]), Nt = {
  enabled: !0,
  _workingColorSpace: qi,
  get workingColorSpace() {
    return this._workingColorSpace;
  },
  set workingColorSpace(r) {
    if (!p0.has(r))
      throw new Error(`Unsupported working color space, "${r}".`);
    this._workingColorSpace = r;
  },
  convert: function(r, e, n) {
    if (this.enabled === !1 || e === n || !e || !n)
      return r;
    const s = Qa[e].toReference, a = Qa[n].fromReference;
    return a(s(r));
  },
  fromWorkingColorSpace: function(r, e) {
    return this.convert(r, this._workingColorSpace, e);
  },
  toWorkingColorSpace: function(r, e) {
    return this.convert(r, e, this._workingColorSpace);
  },
  getPrimaries: function(r) {
    return Qa[r].primaries;
  },
  getTransfer: function(r) {
    return r === ti ? Tl : Qa[r].transfer;
  }
};
function js(r) {
  return r < 0.04045 ? r * 0.0773993808 : Math.pow(r * 0.9478672986 + 0.0521327014, 2.4);
}
function Pc(r) {
  return r < 31308e-7 ? r * 12.92 : 1.055 * Math.pow(r, 0.41666) - 0.055;
}
let bs;
class Xm {
  static getDataURL(e) {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
      return e.src;
    let n;
    if (e instanceof HTMLCanvasElement)
      n = e;
    else {
      bs === void 0 && (bs = Cl("canvas")), bs.width = e.width, bs.height = e.height;
      const s = bs.getContext("2d");
      e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), n = bs;
    }
    return n.width > 2048 || n.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e), n.toDataURL("image/jpeg", 0.6)) : n.toDataURL("image/png");
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const n = Cl("canvas");
      n.width = e.width, n.height = e.height;
      const s = n.getContext("2d");
      s.drawImage(e, 0, 0, e.width, e.height);
      const a = s.getImageData(0, 0, e.width, e.height), u = a.data;
      for (let f = 0; f < u.length; f++)
        u[f] = js(u[f] / 255) * 255;
      return s.putImageData(a, 0, 0), n;
    } else if (e.data) {
      const n = e.data.slice(0);
      for (let s = 0; s < n.length; s++)
        n instanceof Uint8Array || n instanceof Uint8ClampedArray ? n[s] = Math.floor(js(n[s] / 255) * 255) : n[s] = js(n[s]);
      return {
        data: n,
        width: e.width,
        height: e.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let m0 = 0;
class jm {
  constructor(e = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: m0++ }), this.uuid = qo(), this.data = e, this.version = 0;
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  toJSON(e) {
    const n = e === void 0 || typeof e == "string";
    if (!n && e.images[this.uuid] !== void 0)
      return e.images[this.uuid];
    const s = {
      uuid: this.uuid,
      url: ""
    }, a = this.data;
    if (a !== null) {
      let u;
      if (Array.isArray(a)) {
        u = [];
        for (let f = 0, c = a.length; f < c; f++)
          a[f].isDataTexture ? u.push(Lc(a[f].image)) : u.push(Lc(a[f]));
      } else
        u = Lc(a);
      s.url = u;
    }
    return n || (e.images[this.uuid] = s), s;
  }
}
function Lc(r) {
  return typeof HTMLImageElement < "u" && r instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && r instanceof ImageBitmap ? Xm.getDataURL(r) : r.data ? {
    data: Array.from(r.data),
    width: r.width,
    height: r.height,
    type: r.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let g0 = 0;
class Dn extends Zs {
  constructor(e = Dn.DEFAULT_IMAGE, n = Dn.DEFAULT_MAPPING, s = gi, a = gi, u = Jn, f = Xo, c = _i, h = Er, m = Dn.DEFAULT_ANISOTROPY, v = ti) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: g0++ }), this.uuid = qo(), this.name = "", this.source = new jm(e), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = s, this.wrapT = a, this.magFilter = u, this.minFilter = f, this.anisotropy = m, this.format = c, this.internalFormat = null, this.type = h, this.offset = new Pt(0, 0), this.repeat = new Pt(1, 1), this.center = new Pt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new vt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, typeof v == "string" ? this.colorSpace = v : (Wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."), this.colorSpace = v === Jr ? Ft : ti), this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.needsPMREMUpdate = !1;
  }
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
  }
  toJSON(e) {
    const n = e === void 0 || typeof e == "string";
    if (!n && e.textures[this.uuid] !== void 0)
      return e.textures[this.uuid];
    const s = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (s.userData = this.userData), n || (e.textures[this.uuid] = s), s;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== Um) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
      switch (this.wrapS) {
        case nd:
          e.x = e.x - Math.floor(e.x);
          break;
        case gi:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case id:
          Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case nd:
          e.y = e.y - Math.floor(e.y);
          break;
        case gi:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case id:
          Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
          break;
      }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  get encoding() {
    return Wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."), this.colorSpace === Ft ? Jr : Gm;
  }
  set encoding(e) {
    Wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."), this.colorSpace = e === Jr ? Ft : ti;
  }
}
Dn.DEFAULT_IMAGE = null;
Dn.DEFAULT_MAPPING = Um;
Dn.DEFAULT_ANISOTROPY = 1;
class cn {
  constructor(e = 0, n = 0, s = 0, a = 1) {
    cn.prototype.isVector4 = !0, this.x = e, this.y = n, this.z = s, this.w = a;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, n, s, a) {
    return this.x = e, this.y = n, this.z = s, this.w = a, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, n) {
    switch (e) {
      case 0:
        this.x = n;
        break;
      case 1:
        this.y = n;
        break;
      case 2:
        this.z = n;
        break;
      case 3:
        this.w = n;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, n) {
    return this.x = e.x + n.x, this.y = e.y + n.y, this.z = e.z + n.z, this.w = e.w + n.w, this;
  }
  addScaledVector(e, n) {
    return this.x += e.x * n, this.y += e.y * n, this.z += e.z * n, this.w += e.w * n, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, n) {
    return this.x = e.x - n.x, this.y = e.y - n.y, this.z = e.z - n.z, this.w = e.w - n.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    const n = this.x, s = this.y, a = this.z, u = this.w, f = e.elements;
    return this.x = f[0] * n + f[4] * s + f[8] * a + f[12] * u, this.y = f[1] * n + f[5] * s + f[9] * a + f[13] * u, this.z = f[2] * n + f[6] * s + f[10] * a + f[14] * u, this.w = f[3] * n + f[7] * s + f[11] * a + f[15] * u, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const n = Math.sqrt(1 - e.w * e.w);
    return n < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / n, this.y = e.y / n, this.z = e.z / n), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let n, s, a, u;
    const h = e.elements, m = h[0], v = h[4], x = h[8], y = h[1], S = h[5], w = h[9], M = h[2], g = h[6], _ = h[10];
    if (Math.abs(v - y) < 0.01 && Math.abs(x - M) < 0.01 && Math.abs(w - g) < 0.01) {
      if (Math.abs(v + y) < 0.1 && Math.abs(x + M) < 0.1 && Math.abs(w + g) < 0.1 && Math.abs(m + S + _ - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      n = Math.PI;
      const T = (m + 1) / 2, U = (S + 1) / 2, j = (_ + 1) / 2, O = (v + y) / 4, I = (x + M) / 4, ue = (w + g) / 4;
      return T > U && T > j ? T < 0.01 ? (s = 0, a = 0.707106781, u = 0.707106781) : (s = Math.sqrt(T), a = O / s, u = I / s) : U > j ? U < 0.01 ? (s = 0.707106781, a = 0, u = 0.707106781) : (a = Math.sqrt(U), s = O / a, u = ue / a) : j < 0.01 ? (s = 0.707106781, a = 0.707106781, u = 0) : (u = Math.sqrt(j), s = I / u, a = ue / u), this.set(s, a, u, n), this;
    }
    let D = Math.sqrt((g - w) * (g - w) + (x - M) * (x - M) + (y - v) * (y - v));
    return Math.abs(D) < 1e-3 && (D = 1), this.x = (g - w) / D, this.y = (x - M) / D, this.z = (y - v) / D, this.w = Math.acos((m + S + _ - 1) / 2), this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, n) {
    return this.x = Math.max(e.x, Math.min(n.x, this.x)), this.y = Math.max(e.y, Math.min(n.y, this.y)), this.z = Math.max(e.z, Math.min(n.z, this.z)), this.w = Math.max(e.w, Math.min(n.w, this.w)), this;
  }
  clampScalar(e, n) {
    return this.x = Math.max(e, Math.min(n, this.x)), this.y = Math.max(e, Math.min(n, this.y)), this.z = Math.max(e, Math.min(n, this.z)), this.w = Math.max(e, Math.min(n, this.w)), this;
  }
  clampLength(e, n) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(Math.max(e, Math.min(n, s)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, n) {
    return this.x += (e.x - this.x) * n, this.y += (e.y - this.y) * n, this.z += (e.z - this.z) * n, this.w += (e.w - this.w) * n, this;
  }
  lerpVectors(e, n, s) {
    return this.x = e.x + (n.x - e.x) * s, this.y = e.y + (n.y - e.y) * s, this.z = e.z + (n.z - e.z) * s, this.w = e.w + (n.w - e.w) * s, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, n = 0) {
    return this.x = e[n], this.y = e[n + 1], this.z = e[n + 2], this.w = e[n + 3], this;
  }
  toArray(e = [], n = 0) {
    return e[n] = this.x, e[n + 1] = this.y, e[n + 2] = this.z, e[n + 3] = this.w, e;
  }
  fromBufferAttribute(e, n) {
    return this.x = e.getX(n), this.y = e.getY(n), this.z = e.getZ(n), this.w = e.getW(n), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class _0 extends Zs {
  constructor(e = 1, n = 1, s = {}) {
    super(), this.isRenderTarget = !0, this.width = e, this.height = n, this.depth = 1, this.scissor = new cn(0, 0, e, n), this.scissorTest = !1, this.viewport = new cn(0, 0, e, n);
    const a = { width: e, height: n, depth: 1 };
    s.encoding !== void 0 && (Wo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."), s.colorSpace = s.encoding === Jr ? Ft : ti), s = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: Jn,
      depthBuffer: !0,
      stencilBuffer: !1,
      depthTexture: null,
      samples: 0
    }, s), this.texture = new Dn(a, s.mapping, s.wrapS, s.wrapT, s.magFilter, s.minFilter, s.format, s.type, s.anisotropy, s.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.flipY = !1, this.texture.generateMipmaps = s.generateMipmaps, this.texture.internalFormat = s.internalFormat, this.depthBuffer = s.depthBuffer, this.stencilBuffer = s.stencilBuffer, this.depthTexture = s.depthTexture, this.samples = s.samples;
  }
  setSize(e, n, s = 1) {
    (this.width !== e || this.height !== n || this.depth !== s) && (this.width = e, this.height = n, this.depth = s, this.texture.image.width = e, this.texture.image.height = n, this.texture.image.depth = s, this.dispose()), this.viewport.set(0, 0, e, n), this.scissor.set(0, 0, e, n);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.texture = e.texture.clone(), this.texture.isRenderTargetTexture = !0;
    const n = Object.assign({}, e.texture.image);
    return this.texture.source = new jm(n), this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class es extends _0 {
  constructor(e = 1, n = 1, s = {}) {
    super(e, n, s), this.isWebGLRenderTarget = !0;
  }
}
class qm extends Dn {
  constructor(e = null, n = 1, s = 1, a = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: e, width: n, height: s, depth: a }, this.magFilter = Mn, this.minFilter = Mn, this.wrapR = gi, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class v0 extends Dn {
  constructor(e = null, n = 1, s = 1, a = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: e, width: n, height: s, depth: a }, this.magFilter = Mn, this.minFilter = Mn, this.wrapR = gi, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Yo {
  constructor(e = 0, n = 0, s = 0, a = 1) {
    this.isQuaternion = !0, this._x = e, this._y = n, this._z = s, this._w = a;
  }
  static slerpFlat(e, n, s, a, u, f, c) {
    let h = s[a + 0], m = s[a + 1], v = s[a + 2], x = s[a + 3];
    const y = u[f + 0], S = u[f + 1], w = u[f + 2], M = u[f + 3];
    if (c === 0) {
      e[n + 0] = h, e[n + 1] = m, e[n + 2] = v, e[n + 3] = x;
      return;
    }
    if (c === 1) {
      e[n + 0] = y, e[n + 1] = S, e[n + 2] = w, e[n + 3] = M;
      return;
    }
    if (x !== M || h !== y || m !== S || v !== w) {
      let g = 1 - c;
      const _ = h * y + m * S + v * w + x * M, D = _ >= 0 ? 1 : -1, T = 1 - _ * _;
      if (T > Number.EPSILON) {
        const j = Math.sqrt(T), O = Math.atan2(j, _ * D);
        g = Math.sin(g * O) / j, c = Math.sin(c * O) / j;
      }
      const U = c * D;
      if (h = h * g + y * U, m = m * g + S * U, v = v * g + w * U, x = x * g + M * U, g === 1 - c) {
        const j = 1 / Math.sqrt(h * h + m * m + v * v + x * x);
        h *= j, m *= j, v *= j, x *= j;
      }
    }
    e[n] = h, e[n + 1] = m, e[n + 2] = v, e[n + 3] = x;
  }
  static multiplyQuaternionsFlat(e, n, s, a, u, f) {
    const c = s[a], h = s[a + 1], m = s[a + 2], v = s[a + 3], x = u[f], y = u[f + 1], S = u[f + 2], w = u[f + 3];
    return e[n] = c * w + v * x + h * S - m * y, e[n + 1] = h * w + v * y + m * x - c * S, e[n + 2] = m * w + v * S + c * y - h * x, e[n + 3] = v * w - c * x - h * y - m * S, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, n, s, a) {
    return this._x = e, this._y = n, this._z = s, this._w = a, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, n = !0) {
    const s = e._x, a = e._y, u = e._z, f = e._order, c = Math.cos, h = Math.sin, m = c(s / 2), v = c(a / 2), x = c(u / 2), y = h(s / 2), S = h(a / 2), w = h(u / 2);
    switch (f) {
      case "XYZ":
        this._x = y * v * x + m * S * w, this._y = m * S * x - y * v * w, this._z = m * v * w + y * S * x, this._w = m * v * x - y * S * w;
        break;
      case "YXZ":
        this._x = y * v * x + m * S * w, this._y = m * S * x - y * v * w, this._z = m * v * w - y * S * x, this._w = m * v * x + y * S * w;
        break;
      case "ZXY":
        this._x = y * v * x - m * S * w, this._y = m * S * x + y * v * w, this._z = m * v * w + y * S * x, this._w = m * v * x - y * S * w;
        break;
      case "ZYX":
        this._x = y * v * x - m * S * w, this._y = m * S * x + y * v * w, this._z = m * v * w - y * S * x, this._w = m * v * x + y * S * w;
        break;
      case "YZX":
        this._x = y * v * x + m * S * w, this._y = m * S * x + y * v * w, this._z = m * v * w - y * S * x, this._w = m * v * x - y * S * w;
        break;
      case "XZY":
        this._x = y * v * x - m * S * w, this._y = m * S * x - y * v * w, this._z = m * v * w + y * S * x, this._w = m * v * x + y * S * w;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + f);
    }
    return n === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, n) {
    const s = n / 2, a = Math.sin(s);
    return this._x = e.x * a, this._y = e.y * a, this._z = e.z * a, this._w = Math.cos(s), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const n = e.elements, s = n[0], a = n[4], u = n[8], f = n[1], c = n[5], h = n[9], m = n[2], v = n[6], x = n[10], y = s + c + x;
    if (y > 0) {
      const S = 0.5 / Math.sqrt(y + 1);
      this._w = 0.25 / S, this._x = (v - h) * S, this._y = (u - m) * S, this._z = (f - a) * S;
    } else if (s > c && s > x) {
      const S = 2 * Math.sqrt(1 + s - c - x);
      this._w = (v - h) / S, this._x = 0.25 * S, this._y = (a + f) / S, this._z = (u + m) / S;
    } else if (c > x) {
      const S = 2 * Math.sqrt(1 + c - s - x);
      this._w = (u - m) / S, this._x = (a + f) / S, this._y = 0.25 * S, this._z = (h + v) / S;
    } else {
      const S = 2 * Math.sqrt(1 + x - s - c);
      this._w = (f - a) / S, this._x = (u + m) / S, this._y = (h + v) / S, this._z = 0.25 * S;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, n) {
    let s = e.dot(n) + 1;
    return s < Number.EPSILON ? (s = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = s) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = s)) : (this._x = e.y * n.z - e.z * n.y, this._y = e.z * n.x - e.x * n.z, this._z = e.x * n.y - e.y * n.x, this._w = s), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Ln(this.dot(e), -1, 1)));
  }
  rotateTowards(e, n) {
    const s = this.angleTo(e);
    if (s === 0) return this;
    const a = Math.min(1, n / s);
    return this.slerp(e, a), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, n) {
    const s = e._x, a = e._y, u = e._z, f = e._w, c = n._x, h = n._y, m = n._z, v = n._w;
    return this._x = s * v + f * c + a * m - u * h, this._y = a * v + f * h + u * c - s * m, this._z = u * v + f * m + s * h - a * c, this._w = f * v - s * c - a * h - u * m, this._onChangeCallback(), this;
  }
  slerp(e, n) {
    if (n === 0) return this;
    if (n === 1) return this.copy(e);
    const s = this._x, a = this._y, u = this._z, f = this._w;
    let c = f * e._w + s * e._x + a * e._y + u * e._z;
    if (c < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, c = -c) : this.copy(e), c >= 1)
      return this._w = f, this._x = s, this._y = a, this._z = u, this;
    const h = 1 - c * c;
    if (h <= Number.EPSILON) {
      const S = 1 - n;
      return this._w = S * f + n * this._w, this._x = S * s + n * this._x, this._y = S * a + n * this._y, this._z = S * u + n * this._z, this.normalize(), this;
    }
    const m = Math.sqrt(h), v = Math.atan2(m, c), x = Math.sin((1 - n) * v) / m, y = Math.sin(n * v) / m;
    return this._w = f * x + this._w * y, this._x = s * x + this._x * y, this._y = a * x + this._y * y, this._z = u * x + this._z * y, this._onChangeCallback(), this;
  }
  slerpQuaternions(e, n, s) {
    return this.copy(e).slerp(n, s);
  }
  random() {
    const e = Math.random(), n = Math.sqrt(1 - e), s = Math.sqrt(e), a = 2 * Math.PI * Math.random(), u = 2 * Math.PI * Math.random();
    return this.set(
      n * Math.cos(a),
      s * Math.sin(u),
      s * Math.cos(u),
      n * Math.sin(a)
    );
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, n = 0) {
    return this._x = e[n], this._y = e[n + 1], this._z = e[n + 2], this._w = e[n + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], n = 0) {
    return e[n] = this._x, e[n + 1] = this._y, e[n + 2] = this._z, e[n + 3] = this._w, e;
  }
  fromBufferAttribute(e, n) {
    return this._x = e.getX(n), this._y = e.getY(n), this._z = e.getZ(n), this._w = e.getW(n), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class ae {
  constructor(e = 0, n = 0, s = 0) {
    ae.prototype.isVector3 = !0, this.x = e, this.y = n, this.z = s;
  }
  set(e, n, s) {
    return s === void 0 && (s = this.z), this.x = e, this.y = n, this.z = s, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, n) {
    switch (e) {
      case 0:
        this.x = n;
        break;
      case 1:
        this.y = n;
        break;
      case 2:
        this.z = n;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, n) {
    return this.x = e.x + n.x, this.y = e.y + n.y, this.z = e.z + n.z, this;
  }
  addScaledVector(e, n) {
    return this.x += e.x * n, this.y += e.y * n, this.z += e.z * n, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, n) {
    return this.x = e.x - n.x, this.y = e.y - n.y, this.z = e.z - n.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, n) {
    return this.x = e.x * n.x, this.y = e.y * n.y, this.z = e.z * n.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(kp.setFromEuler(e));
  }
  applyAxisAngle(e, n) {
    return this.applyQuaternion(kp.setFromAxisAngle(e, n));
  }
  applyMatrix3(e) {
    const n = this.x, s = this.y, a = this.z, u = e.elements;
    return this.x = u[0] * n + u[3] * s + u[6] * a, this.y = u[1] * n + u[4] * s + u[7] * a, this.z = u[2] * n + u[5] * s + u[8] * a, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const n = this.x, s = this.y, a = this.z, u = e.elements, f = 1 / (u[3] * n + u[7] * s + u[11] * a + u[15]);
    return this.x = (u[0] * n + u[4] * s + u[8] * a + u[12]) * f, this.y = (u[1] * n + u[5] * s + u[9] * a + u[13]) * f, this.z = (u[2] * n + u[6] * s + u[10] * a + u[14]) * f, this;
  }
  applyQuaternion(e) {
    const n = this.x, s = this.y, a = this.z, u = e.x, f = e.y, c = e.z, h = e.w, m = 2 * (f * a - c * s), v = 2 * (c * n - u * a), x = 2 * (u * s - f * n);
    return this.x = n + h * m + f * x - c * v, this.y = s + h * v + c * m - u * x, this.z = a + h * x + u * v - f * m, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const n = this.x, s = this.y, a = this.z, u = e.elements;
    return this.x = u[0] * n + u[4] * s + u[8] * a, this.y = u[1] * n + u[5] * s + u[9] * a, this.z = u[2] * n + u[6] * s + u[10] * a, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, n) {
    return this.x = Math.max(e.x, Math.min(n.x, this.x)), this.y = Math.max(e.y, Math.min(n.y, this.y)), this.z = Math.max(e.z, Math.min(n.z, this.z)), this;
  }
  clampScalar(e, n) {
    return this.x = Math.max(e, Math.min(n, this.x)), this.y = Math.max(e, Math.min(n, this.y)), this.z = Math.max(e, Math.min(n, this.z)), this;
  }
  clampLength(e, n) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(Math.max(e, Math.min(n, s)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, n) {
    return this.x += (e.x - this.x) * n, this.y += (e.y - this.y) * n, this.z += (e.z - this.z) * n, this;
  }
  lerpVectors(e, n, s) {
    return this.x = e.x + (n.x - e.x) * s, this.y = e.y + (n.y - e.y) * s, this.z = e.z + (n.z - e.z) * s, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, n) {
    const s = e.x, a = e.y, u = e.z, f = n.x, c = n.y, h = n.z;
    return this.x = a * h - u * c, this.y = u * f - s * h, this.z = s * c - a * f, this;
  }
  projectOnVector(e) {
    const n = e.lengthSq();
    if (n === 0) return this.set(0, 0, 0);
    const s = e.dot(this) / n;
    return this.copy(e).multiplyScalar(s);
  }
  projectOnPlane(e) {
    return Dc.copy(this).projectOnVector(e), this.sub(Dc);
  }
  reflect(e) {
    return this.sub(Dc.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const n = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (n === 0) return Math.PI / 2;
    const s = this.dot(e) / n;
    return Math.acos(Ln(s, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const n = this.x - e.x, s = this.y - e.y, a = this.z - e.z;
    return n * n + s * s + a * a;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, n, s) {
    const a = Math.sin(n) * e;
    return this.x = a * Math.sin(s), this.y = Math.cos(n) * e, this.z = a * Math.cos(s), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, n, s) {
    return this.x = e * Math.sin(n), this.y = s, this.z = e * Math.cos(n), this;
  }
  setFromMatrixPosition(e) {
    const n = e.elements;
    return this.x = n[12], this.y = n[13], this.z = n[14], this;
  }
  setFromMatrixScale(e) {
    const n = this.setFromMatrixColumn(e, 0).length(), s = this.setFromMatrixColumn(e, 1).length(), a = this.setFromMatrixColumn(e, 2).length();
    return this.x = n, this.y = s, this.z = a, this;
  }
  setFromMatrixColumn(e, n) {
    return this.fromArray(e.elements, n * 4);
  }
  setFromMatrix3Column(e, n) {
    return this.fromArray(e.elements, n * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, n = 0) {
    return this.x = e[n], this.y = e[n + 1], this.z = e[n + 2], this;
  }
  toArray(e = [], n = 0) {
    return e[n] = this.x, e[n + 1] = this.y, e[n + 2] = this.z, e;
  }
  fromBufferAttribute(e, n) {
    return this.x = e.getX(n), this.y = e.getY(n), this.z = e.getZ(n), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const e = (Math.random() - 0.5) * 2, n = Math.random() * Math.PI * 2, s = Math.sqrt(1 - e ** 2);
    return this.x = s * Math.cos(n), this.y = s * Math.sin(n), this.z = e, this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const Dc = /* @__PURE__ */ new ae(), kp = /* @__PURE__ */ new Yo();
class $o {
  constructor(e = new ae(1 / 0, 1 / 0, 1 / 0), n = new ae(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = e, this.max = n;
  }
  set(e, n) {
    return this.min.copy(e), this.max.copy(n), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let n = 0, s = e.length; n < s; n += 3)
      this.expandByPoint(di.fromArray(e, n));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let n = 0, s = e.count; n < s; n++)
      this.expandByPoint(di.fromBufferAttribute(e, n));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let n = 0, s = e.length; n < s; n++)
      this.expandByPoint(e[n]);
    return this;
  }
  setFromCenterAndSize(e, n) {
    const s = di.copy(n).multiplyScalar(0.5);
    return this.min.copy(e).sub(s), this.max.copy(e).add(s), this;
  }
  setFromObject(e, n = !1) {
    return this.makeEmpty(), this.expandByObject(e, n);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, n = !1) {
    e.updateWorldMatrix(!1, !1);
    const s = e.geometry;
    if (s !== void 0) {
      const u = s.getAttribute("position");
      if (n === !0 && u !== void 0 && e.isInstancedMesh !== !0)
        for (let f = 0, c = u.count; f < c; f++)
          e.isMesh === !0 ? e.getVertexPosition(f, di) : di.fromBufferAttribute(u, f), di.applyMatrix4(e.matrixWorld), this.expandByPoint(di);
      else
        e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Ja.copy(e.boundingBox)) : (s.boundingBox === null && s.computeBoundingBox(), Ja.copy(s.boundingBox)), Ja.applyMatrix4(e.matrixWorld), this.union(Ja);
    }
    const a = e.children;
    for (let u = 0, f = a.length; u < f; u++)
      this.expandByObject(a[u], n);
    return this;
  }
  containsPoint(e) {
    return !(e.x < this.min.x || e.x > this.max.x || e.y < this.min.y || e.y > this.max.y || e.z < this.min.z || e.z > this.max.z);
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, n) {
    return n.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(e) {
    return !(e.max.x < this.min.x || e.min.x > this.max.x || e.max.y < this.min.y || e.min.y > this.max.y || e.max.z < this.min.z || e.min.z > this.max.z);
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, di), di.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let n, s;
    return e.normal.x > 0 ? (n = e.normal.x * this.min.x, s = e.normal.x * this.max.x) : (n = e.normal.x * this.max.x, s = e.normal.x * this.min.x), e.normal.y > 0 ? (n += e.normal.y * this.min.y, s += e.normal.y * this.max.y) : (n += e.normal.y * this.max.y, s += e.normal.y * this.min.y), e.normal.z > 0 ? (n += e.normal.z * this.min.z, s += e.normal.z * this.max.z) : (n += e.normal.z * this.max.z, s += e.normal.z * this.min.z), n <= -e.constant && s >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Fo), el.subVectors(this.max, Fo), Rs.subVectors(e.a, Fo), Cs.subVectors(e.b, Fo), Ps.subVectors(e.c, Fo), pr.subVectors(Cs, Rs), mr.subVectors(Ps, Cs), Gr.subVectors(Rs, Ps);
    let n = [
      0,
      -pr.z,
      pr.y,
      0,
      -mr.z,
      mr.y,
      0,
      -Gr.z,
      Gr.y,
      pr.z,
      0,
      -pr.x,
      mr.z,
      0,
      -mr.x,
      Gr.z,
      0,
      -Gr.x,
      -pr.y,
      pr.x,
      0,
      -mr.y,
      mr.x,
      0,
      -Gr.y,
      Gr.x,
      0
    ];
    return !Nc(n, Rs, Cs, Ps, el) || (n = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Nc(n, Rs, Cs, Ps, el)) ? !1 : (tl.crossVectors(pr, mr), n = [tl.x, tl.y, tl.z], Nc(n, Rs, Cs, Ps, el));
  }
  clampPoint(e, n) {
    return n.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, di).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(di).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Fi[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Fi[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Fi[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Fi[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Fi[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Fi[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Fi[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Fi[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Fi), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
}
const Fi = [
  /* @__PURE__ */ new ae(),
  /* @__PURE__ */ new ae(),
  /* @__PURE__ */ new ae(),
  /* @__PURE__ */ new ae(),
  /* @__PURE__ */ new ae(),
  /* @__PURE__ */ new ae(),
  /* @__PURE__ */ new ae(),
  /* @__PURE__ */ new ae()
], di = /* @__PURE__ */ new ae(), Ja = /* @__PURE__ */ new $o(), Rs = /* @__PURE__ */ new ae(), Cs = /* @__PURE__ */ new ae(), Ps = /* @__PURE__ */ new ae(), pr = /* @__PURE__ */ new ae(), mr = /* @__PURE__ */ new ae(), Gr = /* @__PURE__ */ new ae(), Fo = /* @__PURE__ */ new ae(), el = /* @__PURE__ */ new ae(), tl = /* @__PURE__ */ new ae(), Vr = /* @__PURE__ */ new ae();
function Nc(r, e, n, s, a) {
  for (let u = 0, f = r.length - 3; u <= f; u += 3) {
    Vr.fromArray(r, u);
    const c = a.x * Math.abs(Vr.x) + a.y * Math.abs(Vr.y) + a.z * Math.abs(Vr.z), h = e.dot(Vr), m = n.dot(Vr), v = s.dot(Vr);
    if (Math.max(-Math.max(h, m, v), Math.min(h, m, v)) > c)
      return !1;
  }
  return !0;
}
const x0 = /* @__PURE__ */ new $o(), Oo = /* @__PURE__ */ new ae(), Uc = /* @__PURE__ */ new ae();
class _d {
  constructor(e = new ae(), n = -1) {
    this.isSphere = !0, this.center = e, this.radius = n;
  }
  set(e, n) {
    return this.center.copy(e), this.radius = n, this;
  }
  setFromPoints(e, n) {
    const s = this.center;
    n !== void 0 ? s.copy(n) : x0.setFromPoints(e).getCenter(s);
    let a = 0;
    for (let u = 0, f = e.length; u < f; u++)
      a = Math.max(a, s.distanceToSquared(e[u]));
    return this.radius = Math.sqrt(a), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const n = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= n * n;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, n) {
    const s = this.center.distanceToSquared(e);
    return n.copy(e), s > this.radius * this.radius && (n.sub(this.center).normalize(), n.multiplyScalar(this.radius).add(this.center)), n;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty())
      return this.center.copy(e), this.radius = 0, this;
    Oo.subVectors(e, this.center);
    const n = Oo.lengthSq();
    if (n > this.radius * this.radius) {
      const s = Math.sqrt(n), a = (s - this.radius) * 0.5;
      this.center.addScaledVector(Oo, a / s), this.radius += a;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Uc.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Oo.copy(e.center).add(Uc)), this.expandByPoint(Oo.copy(e.center).sub(Uc))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Oi = /* @__PURE__ */ new ae(), Ic = /* @__PURE__ */ new ae(), nl = /* @__PURE__ */ new ae(), gr = /* @__PURE__ */ new ae(), Fc = /* @__PURE__ */ new ae(), il = /* @__PURE__ */ new ae(), Oc = /* @__PURE__ */ new ae();
class Ym {
  constructor(e = new ae(), n = new ae(0, 0, -1)) {
    this.origin = e, this.direction = n;
  }
  set(e, n) {
    return this.origin.copy(e), this.direction.copy(n), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, n) {
    return n.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Oi)), this;
  }
  closestPointToPoint(e, n) {
    n.subVectors(e, this.origin);
    const s = n.dot(this.direction);
    return s < 0 ? n.copy(this.origin) : n.copy(this.origin).addScaledVector(this.direction, s);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const n = Oi.subVectors(e, this.origin).dot(this.direction);
    return n < 0 ? this.origin.distanceToSquared(e) : (Oi.copy(this.origin).addScaledVector(this.direction, n), Oi.distanceToSquared(e));
  }
  distanceSqToSegment(e, n, s, a) {
    Ic.copy(e).add(n).multiplyScalar(0.5), nl.copy(n).sub(e).normalize(), gr.copy(this.origin).sub(Ic);
    const u = e.distanceTo(n) * 0.5, f = -this.direction.dot(nl), c = gr.dot(this.direction), h = -gr.dot(nl), m = gr.lengthSq(), v = Math.abs(1 - f * f);
    let x, y, S, w;
    if (v > 0)
      if (x = f * h - c, y = f * c - h, w = u * v, x >= 0)
        if (y >= -w)
          if (y <= w) {
            const M = 1 / v;
            x *= M, y *= M, S = x * (x + f * y + 2 * c) + y * (f * x + y + 2 * h) + m;
          } else
            y = u, x = Math.max(0, -(f * y + c)), S = -x * x + y * (y + 2 * h) + m;
        else
          y = -u, x = Math.max(0, -(f * y + c)), S = -x * x + y * (y + 2 * h) + m;
      else
        y <= -w ? (x = Math.max(0, -(-f * u + c)), y = x > 0 ? -u : Math.min(Math.max(-u, -h), u), S = -x * x + y * (y + 2 * h) + m) : y <= w ? (x = 0, y = Math.min(Math.max(-u, -h), u), S = y * (y + 2 * h) + m) : (x = Math.max(0, -(f * u + c)), y = x > 0 ? u : Math.min(Math.max(-u, -h), u), S = -x * x + y * (y + 2 * h) + m);
    else
      y = f > 0 ? -u : u, x = Math.max(0, -(f * y + c)), S = -x * x + y * (y + 2 * h) + m;
    return s && s.copy(this.origin).addScaledVector(this.direction, x), a && a.copy(Ic).addScaledVector(nl, y), S;
  }
  intersectSphere(e, n) {
    Oi.subVectors(e.center, this.origin);
    const s = Oi.dot(this.direction), a = Oi.dot(Oi) - s * s, u = e.radius * e.radius;
    if (a > u) return null;
    const f = Math.sqrt(u - a), c = s - f, h = s + f;
    return h < 0 ? null : c < 0 ? this.at(h, n) : this.at(c, n);
  }
  intersectsSphere(e) {
    return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const n = e.normal.dot(this.direction);
    if (n === 0)
      return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const s = -(this.origin.dot(e.normal) + e.constant) / n;
    return s >= 0 ? s : null;
  }
  intersectPlane(e, n) {
    const s = this.distanceToPlane(e);
    return s === null ? null : this.at(s, n);
  }
  intersectsPlane(e) {
    const n = e.distanceToPoint(this.origin);
    return n === 0 || e.normal.dot(this.direction) * n < 0;
  }
  intersectBox(e, n) {
    let s, a, u, f, c, h;
    const m = 1 / this.direction.x, v = 1 / this.direction.y, x = 1 / this.direction.z, y = this.origin;
    return m >= 0 ? (s = (e.min.x - y.x) * m, a = (e.max.x - y.x) * m) : (s = (e.max.x - y.x) * m, a = (e.min.x - y.x) * m), v >= 0 ? (u = (e.min.y - y.y) * v, f = (e.max.y - y.y) * v) : (u = (e.max.y - y.y) * v, f = (e.min.y - y.y) * v), s > f || u > a || ((u > s || isNaN(s)) && (s = u), (f < a || isNaN(a)) && (a = f), x >= 0 ? (c = (e.min.z - y.z) * x, h = (e.max.z - y.z) * x) : (c = (e.max.z - y.z) * x, h = (e.min.z - y.z) * x), s > h || c > a) || ((c > s || s !== s) && (s = c), (h < a || a !== a) && (a = h), a < 0) ? null : this.at(s >= 0 ? s : a, n);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Oi) !== null;
  }
  intersectTriangle(e, n, s, a, u) {
    Fc.subVectors(n, e), il.subVectors(s, e), Oc.crossVectors(Fc, il);
    let f = this.direction.dot(Oc), c;
    if (f > 0) {
      if (a) return null;
      c = 1;
    } else if (f < 0)
      c = -1, f = -f;
    else
      return null;
    gr.subVectors(this.origin, e);
    const h = c * this.direction.dot(il.crossVectors(gr, il));
    if (h < 0)
      return null;
    const m = c * this.direction.dot(Fc.cross(gr));
    if (m < 0 || h + m > f)
      return null;
    const v = -c * gr.dot(Oc);
    return v < 0 ? null : this.at(v / f, u);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class dn {
  constructor(e, n, s, a, u, f, c, h, m, v, x, y, S, w, M, g) {
    dn.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], e !== void 0 && this.set(e, n, s, a, u, f, c, h, m, v, x, y, S, w, M, g);
  }
  set(e, n, s, a, u, f, c, h, m, v, x, y, S, w, M, g) {
    const _ = this.elements;
    return _[0] = e, _[4] = n, _[8] = s, _[12] = a, _[1] = u, _[5] = f, _[9] = c, _[13] = h, _[2] = m, _[6] = v, _[10] = x, _[14] = y, _[3] = S, _[7] = w, _[11] = M, _[15] = g, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new dn().fromArray(this.elements);
  }
  copy(e) {
    const n = this.elements, s = e.elements;
    return n[0] = s[0], n[1] = s[1], n[2] = s[2], n[3] = s[3], n[4] = s[4], n[5] = s[5], n[6] = s[6], n[7] = s[7], n[8] = s[8], n[9] = s[9], n[10] = s[10], n[11] = s[11], n[12] = s[12], n[13] = s[13], n[14] = s[14], n[15] = s[15], this;
  }
  copyPosition(e) {
    const n = this.elements, s = e.elements;
    return n[12] = s[12], n[13] = s[13], n[14] = s[14], this;
  }
  setFromMatrix3(e) {
    const n = e.elements;
    return this.set(
      n[0],
      n[3],
      n[6],
      0,
      n[1],
      n[4],
      n[7],
      0,
      n[2],
      n[5],
      n[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(e, n, s) {
    return e.setFromMatrixColumn(this, 0), n.setFromMatrixColumn(this, 1), s.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(e, n, s) {
    return this.set(
      e.x,
      n.x,
      s.x,
      0,
      e.y,
      n.y,
      s.y,
      0,
      e.z,
      n.z,
      s.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(e) {
    const n = this.elements, s = e.elements, a = 1 / Ls.setFromMatrixColumn(e, 0).length(), u = 1 / Ls.setFromMatrixColumn(e, 1).length(), f = 1 / Ls.setFromMatrixColumn(e, 2).length();
    return n[0] = s[0] * a, n[1] = s[1] * a, n[2] = s[2] * a, n[3] = 0, n[4] = s[4] * u, n[5] = s[5] * u, n[6] = s[6] * u, n[7] = 0, n[8] = s[8] * f, n[9] = s[9] * f, n[10] = s[10] * f, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const n = this.elements, s = e.x, a = e.y, u = e.z, f = Math.cos(s), c = Math.sin(s), h = Math.cos(a), m = Math.sin(a), v = Math.cos(u), x = Math.sin(u);
    if (e.order === "XYZ") {
      const y = f * v, S = f * x, w = c * v, M = c * x;
      n[0] = h * v, n[4] = -h * x, n[8] = m, n[1] = S + w * m, n[5] = y - M * m, n[9] = -c * h, n[2] = M - y * m, n[6] = w + S * m, n[10] = f * h;
    } else if (e.order === "YXZ") {
      const y = h * v, S = h * x, w = m * v, M = m * x;
      n[0] = y + M * c, n[4] = w * c - S, n[8] = f * m, n[1] = f * x, n[5] = f * v, n[9] = -c, n[2] = S * c - w, n[6] = M + y * c, n[10] = f * h;
    } else if (e.order === "ZXY") {
      const y = h * v, S = h * x, w = m * v, M = m * x;
      n[0] = y - M * c, n[4] = -f * x, n[8] = w + S * c, n[1] = S + w * c, n[5] = f * v, n[9] = M - y * c, n[2] = -f * m, n[6] = c, n[10] = f * h;
    } else if (e.order === "ZYX") {
      const y = f * v, S = f * x, w = c * v, M = c * x;
      n[0] = h * v, n[4] = w * m - S, n[8] = y * m + M, n[1] = h * x, n[5] = M * m + y, n[9] = S * m - w, n[2] = -m, n[6] = c * h, n[10] = f * h;
    } else if (e.order === "YZX") {
      const y = f * h, S = f * m, w = c * h, M = c * m;
      n[0] = h * v, n[4] = M - y * x, n[8] = w * x + S, n[1] = x, n[5] = f * v, n[9] = -c * v, n[2] = -m * v, n[6] = S * x + w, n[10] = y - M * x;
    } else if (e.order === "XZY") {
      const y = f * h, S = f * m, w = c * h, M = c * m;
      n[0] = h * v, n[4] = -x, n[8] = m * v, n[1] = y * x + M, n[5] = f * v, n[9] = S * x - w, n[2] = w * x - S, n[6] = c * v, n[10] = M * x + y;
    }
    return n[3] = 0, n[7] = 0, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(y0, e, S0);
  }
  lookAt(e, n, s) {
    const a = this.elements;
    return kn.subVectors(e, n), kn.lengthSq() === 0 && (kn.z = 1), kn.normalize(), _r.crossVectors(s, kn), _r.lengthSq() === 0 && (Math.abs(s.z) === 1 ? kn.x += 1e-4 : kn.z += 1e-4, kn.normalize(), _r.crossVectors(s, kn)), _r.normalize(), rl.crossVectors(kn, _r), a[0] = _r.x, a[4] = rl.x, a[8] = kn.x, a[1] = _r.y, a[5] = rl.y, a[9] = kn.y, a[2] = _r.z, a[6] = rl.z, a[10] = kn.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, n) {
    const s = e.elements, a = n.elements, u = this.elements, f = s[0], c = s[4], h = s[8], m = s[12], v = s[1], x = s[5], y = s[9], S = s[13], w = s[2], M = s[6], g = s[10], _ = s[14], D = s[3], T = s[7], U = s[11], j = s[15], O = a[0], I = a[4], ue = a[8], b = a[12], C = a[1], X = a[5], K = a[9], de = a[13], k = a[2], q = a[6], ne = a[10], ce = a[14], W = a[3], Y = a[7], H = a[11], L = a[15];
    return u[0] = f * O + c * C + h * k + m * W, u[4] = f * I + c * X + h * q + m * Y, u[8] = f * ue + c * K + h * ne + m * H, u[12] = f * b + c * de + h * ce + m * L, u[1] = v * O + x * C + y * k + S * W, u[5] = v * I + x * X + y * q + S * Y, u[9] = v * ue + x * K + y * ne + S * H, u[13] = v * b + x * de + y * ce + S * L, u[2] = w * O + M * C + g * k + _ * W, u[6] = w * I + M * X + g * q + _ * Y, u[10] = w * ue + M * K + g * ne + _ * H, u[14] = w * b + M * de + g * ce + _ * L, u[3] = D * O + T * C + U * k + j * W, u[7] = D * I + T * X + U * q + j * Y, u[11] = D * ue + T * K + U * ne + j * H, u[15] = D * b + T * de + U * ce + j * L, this;
  }
  multiplyScalar(e) {
    const n = this.elements;
    return n[0] *= e, n[4] *= e, n[8] *= e, n[12] *= e, n[1] *= e, n[5] *= e, n[9] *= e, n[13] *= e, n[2] *= e, n[6] *= e, n[10] *= e, n[14] *= e, n[3] *= e, n[7] *= e, n[11] *= e, n[15] *= e, this;
  }
  determinant() {
    const e = this.elements, n = e[0], s = e[4], a = e[8], u = e[12], f = e[1], c = e[5], h = e[9], m = e[13], v = e[2], x = e[6], y = e[10], S = e[14], w = e[3], M = e[7], g = e[11], _ = e[15];
    return w * (+u * h * x - a * m * x - u * c * y + s * m * y + a * c * S - s * h * S) + M * (+n * h * S - n * m * y + u * f * y - a * f * S + a * m * v - u * h * v) + g * (+n * m * x - n * c * S - u * f * x + s * f * S + u * c * v - s * m * v) + _ * (-a * c * v - n * h * x + n * c * y + a * f * x - s * f * y + s * h * v);
  }
  transpose() {
    const e = this.elements;
    let n;
    return n = e[1], e[1] = e[4], e[4] = n, n = e[2], e[2] = e[8], e[8] = n, n = e[6], e[6] = e[9], e[9] = n, n = e[3], e[3] = e[12], e[12] = n, n = e[7], e[7] = e[13], e[13] = n, n = e[11], e[11] = e[14], e[14] = n, this;
  }
  setPosition(e, n, s) {
    const a = this.elements;
    return e.isVector3 ? (a[12] = e.x, a[13] = e.y, a[14] = e.z) : (a[12] = e, a[13] = n, a[14] = s), this;
  }
  invert() {
    const e = this.elements, n = e[0], s = e[1], a = e[2], u = e[3], f = e[4], c = e[5], h = e[6], m = e[7], v = e[8], x = e[9], y = e[10], S = e[11], w = e[12], M = e[13], g = e[14], _ = e[15], D = x * g * m - M * y * m + M * h * S - c * g * S - x * h * _ + c * y * _, T = w * y * m - v * g * m - w * h * S + f * g * S + v * h * _ - f * y * _, U = v * M * m - w * x * m + w * c * S - f * M * S - v * c * _ + f * x * _, j = w * x * h - v * M * h - w * c * y + f * M * y + v * c * g - f * x * g, O = n * D + s * T + a * U + u * j;
    if (O === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const I = 1 / O;
    return e[0] = D * I, e[1] = (M * y * u - x * g * u - M * a * S + s * g * S + x * a * _ - s * y * _) * I, e[2] = (c * g * u - M * h * u + M * a * m - s * g * m - c * a * _ + s * h * _) * I, e[3] = (x * h * u - c * y * u - x * a * m + s * y * m + c * a * S - s * h * S) * I, e[4] = T * I, e[5] = (v * g * u - w * y * u + w * a * S - n * g * S - v * a * _ + n * y * _) * I, e[6] = (w * h * u - f * g * u - w * a * m + n * g * m + f * a * _ - n * h * _) * I, e[7] = (f * y * u - v * h * u + v * a * m - n * y * m - f * a * S + n * h * S) * I, e[8] = U * I, e[9] = (w * x * u - v * M * u - w * s * S + n * M * S + v * s * _ - n * x * _) * I, e[10] = (f * M * u - w * c * u + w * s * m - n * M * m - f * s * _ + n * c * _) * I, e[11] = (v * c * u - f * x * u - v * s * m + n * x * m + f * s * S - n * c * S) * I, e[12] = j * I, e[13] = (v * M * a - w * x * a + w * s * y - n * M * y - v * s * g + n * x * g) * I, e[14] = (w * c * a - f * M * a - w * s * h + n * M * h + f * s * g - n * c * g) * I, e[15] = (f * x * a - v * c * a + v * s * h - n * x * h - f * s * y + n * c * y) * I, this;
  }
  scale(e) {
    const n = this.elements, s = e.x, a = e.y, u = e.z;
    return n[0] *= s, n[4] *= a, n[8] *= u, n[1] *= s, n[5] *= a, n[9] *= u, n[2] *= s, n[6] *= a, n[10] *= u, n[3] *= s, n[7] *= a, n[11] *= u, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, n = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], s = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], a = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(n, s, a));
  }
  makeTranslation(e, n, s) {
    return e.isVector3 ? this.set(
      1,
      0,
      0,
      e.x,
      0,
      1,
      0,
      e.y,
      0,
      0,
      1,
      e.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      e,
      0,
      1,
      0,
      n,
      0,
      0,
      1,
      s,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(e) {
    const n = Math.cos(e), s = Math.sin(e);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      n,
      -s,
      0,
      0,
      s,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(e) {
    const n = Math.cos(e), s = Math.sin(e);
    return this.set(
      n,
      0,
      s,
      0,
      0,
      1,
      0,
      0,
      -s,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(e) {
    const n = Math.cos(e), s = Math.sin(e);
    return this.set(
      n,
      -s,
      0,
      0,
      s,
      n,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(e, n) {
    const s = Math.cos(n), a = Math.sin(n), u = 1 - s, f = e.x, c = e.y, h = e.z, m = u * f, v = u * c;
    return this.set(
      m * f + s,
      m * c - a * h,
      m * h + a * c,
      0,
      m * c + a * h,
      v * c + s,
      v * h - a * f,
      0,
      m * h - a * c,
      v * h + a * f,
      u * h * h + s,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(e, n, s) {
    return this.set(
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      s,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(e, n, s, a, u, f) {
    return this.set(
      1,
      s,
      u,
      0,
      e,
      1,
      f,
      0,
      n,
      a,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(e, n, s) {
    const a = this.elements, u = n._x, f = n._y, c = n._z, h = n._w, m = u + u, v = f + f, x = c + c, y = u * m, S = u * v, w = u * x, M = f * v, g = f * x, _ = c * x, D = h * m, T = h * v, U = h * x, j = s.x, O = s.y, I = s.z;
    return a[0] = (1 - (M + _)) * j, a[1] = (S + U) * j, a[2] = (w - T) * j, a[3] = 0, a[4] = (S - U) * O, a[5] = (1 - (y + _)) * O, a[6] = (g + D) * O, a[7] = 0, a[8] = (w + T) * I, a[9] = (g - D) * I, a[10] = (1 - (y + M)) * I, a[11] = 0, a[12] = e.x, a[13] = e.y, a[14] = e.z, a[15] = 1, this;
  }
  decompose(e, n, s) {
    const a = this.elements;
    let u = Ls.set(a[0], a[1], a[2]).length();
    const f = Ls.set(a[4], a[5], a[6]).length(), c = Ls.set(a[8], a[9], a[10]).length();
    this.determinant() < 0 && (u = -u), e.x = a[12], e.y = a[13], e.z = a[14], fi.copy(this);
    const m = 1 / u, v = 1 / f, x = 1 / c;
    return fi.elements[0] *= m, fi.elements[1] *= m, fi.elements[2] *= m, fi.elements[4] *= v, fi.elements[5] *= v, fi.elements[6] *= v, fi.elements[8] *= x, fi.elements[9] *= x, fi.elements[10] *= x, n.setFromRotationMatrix(fi), s.x = u, s.y = f, s.z = c, this;
  }
  makePerspective(e, n, s, a, u, f, c = Wi) {
    const h = this.elements, m = 2 * u / (n - e), v = 2 * u / (s - a), x = (n + e) / (n - e), y = (s + a) / (s - a);
    let S, w;
    if (c === Wi)
      S = -(f + u) / (f - u), w = -2 * f * u / (f - u);
    else if (c === Rl)
      S = -f / (f - u), w = -f * u / (f - u);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + c);
    return h[0] = m, h[4] = 0, h[8] = x, h[12] = 0, h[1] = 0, h[5] = v, h[9] = y, h[13] = 0, h[2] = 0, h[6] = 0, h[10] = S, h[14] = w, h[3] = 0, h[7] = 0, h[11] = -1, h[15] = 0, this;
  }
  makeOrthographic(e, n, s, a, u, f, c = Wi) {
    const h = this.elements, m = 1 / (n - e), v = 1 / (s - a), x = 1 / (f - u), y = (n + e) * m, S = (s + a) * v;
    let w, M;
    if (c === Wi)
      w = (f + u) * x, M = -2 * x;
    else if (c === Rl)
      w = u * x, M = -1 * x;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + c);
    return h[0] = 2 * m, h[4] = 0, h[8] = 0, h[12] = -y, h[1] = 0, h[5] = 2 * v, h[9] = 0, h[13] = -S, h[2] = 0, h[6] = 0, h[10] = M, h[14] = -w, h[3] = 0, h[7] = 0, h[11] = 0, h[15] = 1, this;
  }
  equals(e) {
    const n = this.elements, s = e.elements;
    for (let a = 0; a < 16; a++)
      if (n[a] !== s[a]) return !1;
    return !0;
  }
  fromArray(e, n = 0) {
    for (let s = 0; s < 16; s++)
      this.elements[s] = e[s + n];
    return this;
  }
  toArray(e = [], n = 0) {
    const s = this.elements;
    return e[n] = s[0], e[n + 1] = s[1], e[n + 2] = s[2], e[n + 3] = s[3], e[n + 4] = s[4], e[n + 5] = s[5], e[n + 6] = s[6], e[n + 7] = s[7], e[n + 8] = s[8], e[n + 9] = s[9], e[n + 10] = s[10], e[n + 11] = s[11], e[n + 12] = s[12], e[n + 13] = s[13], e[n + 14] = s[14], e[n + 15] = s[15], e;
  }
}
const Ls = /* @__PURE__ */ new ae(), fi = /* @__PURE__ */ new dn(), y0 = /* @__PURE__ */ new ae(0, 0, 0), S0 = /* @__PURE__ */ new ae(1, 1, 1), _r = /* @__PURE__ */ new ae(), rl = /* @__PURE__ */ new ae(), kn = /* @__PURE__ */ new ae(), zp = /* @__PURE__ */ new dn(), Bp = /* @__PURE__ */ new Yo();
class Ul {
  constructor(e = 0, n = 0, s = 0, a = Ul.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = e, this._y = n, this._z = s, this._order = a;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, n, s, a = this._order) {
    return this._x = e, this._y = n, this._z = s, this._order = a, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, n = this._order, s = !0) {
    const a = e.elements, u = a[0], f = a[4], c = a[8], h = a[1], m = a[5], v = a[9], x = a[2], y = a[6], S = a[10];
    switch (n) {
      case "XYZ":
        this._y = Math.asin(Ln(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-v, S), this._z = Math.atan2(-f, u)) : (this._x = Math.atan2(y, m), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ln(v, -1, 1)), Math.abs(v) < 0.9999999 ? (this._y = Math.atan2(c, S), this._z = Math.atan2(h, m)) : (this._y = Math.atan2(-x, u), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ln(y, -1, 1)), Math.abs(y) < 0.9999999 ? (this._y = Math.atan2(-x, S), this._z = Math.atan2(-f, m)) : (this._y = 0, this._z = Math.atan2(h, u));
        break;
      case "ZYX":
        this._y = Math.asin(-Ln(x, -1, 1)), Math.abs(x) < 0.9999999 ? (this._x = Math.atan2(y, S), this._z = Math.atan2(h, u)) : (this._x = 0, this._z = Math.atan2(-f, m));
        break;
      case "YZX":
        this._z = Math.asin(Ln(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(-v, m), this._y = Math.atan2(-x, u)) : (this._x = 0, this._y = Math.atan2(c, S));
        break;
      case "XZY":
        this._z = Math.asin(-Ln(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._x = Math.atan2(y, m), this._y = Math.atan2(c, u)) : (this._x = Math.atan2(-v, S), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + n);
    }
    return this._order = n, s === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, n, s) {
    return zp.makeRotationFromQuaternion(e), this.setFromRotationMatrix(zp, n, s);
  }
  setFromVector3(e, n = this._order) {
    return this.set(e.x, e.y, e.z, n);
  }
  reorder(e) {
    return Bp.setFromEuler(this), this.setFromQuaternion(Bp, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], n = 0) {
    return e[n] = this._x, e[n + 1] = this._y, e[n + 2] = this._z, e[n + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
Ul.DEFAULT_ORDER = "XYZ";
class vd {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let M0 = 0;
const Hp = /* @__PURE__ */ new ae(), Ds = /* @__PURE__ */ new Yo(), ki = /* @__PURE__ */ new dn(), sl = /* @__PURE__ */ new ae(), ko = /* @__PURE__ */ new ae(), E0 = /* @__PURE__ */ new ae(), w0 = /* @__PURE__ */ new Yo(), Gp = /* @__PURE__ */ new ae(1, 0, 0), Vp = /* @__PURE__ */ new ae(0, 1, 0), Wp = /* @__PURE__ */ new ae(0, 0, 1), T0 = { type: "added" }, A0 = { type: "removed" };
class Bn extends Zs {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: M0++ }), this.uuid = qo(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Bn.DEFAULT_UP.clone();
    const e = new ae(), n = new Ul(), s = new Yo(), a = new ae(1, 1, 1);
    function u() {
      s.setFromEuler(n, !1);
    }
    function f() {
      n.setFromQuaternion(s, void 0, !1);
    }
    n._onChange(u), s._onChange(f), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: a
      },
      modelViewMatrix: {
        value: new dn()
      },
      normalMatrix: {
        value: new vt()
      }
    }), this.matrix = new dn(), this.matrixWorld = new dn(), this.matrixAutoUpdate = Bn.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new vd(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, n) {
    this.quaternion.setFromAxisAngle(e, n);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, n) {
    return Ds.setFromAxisAngle(e, n), this.quaternion.multiply(Ds), this;
  }
  rotateOnWorldAxis(e, n) {
    return Ds.setFromAxisAngle(e, n), this.quaternion.premultiply(Ds), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Gp, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Vp, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Wp, e);
  }
  translateOnAxis(e, n) {
    return Hp.copy(e).applyQuaternion(this.quaternion), this.position.add(Hp.multiplyScalar(n)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Gp, e);
  }
  translateY(e) {
    return this.translateOnAxis(Vp, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Wp, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(!0, !1), e.applyMatrix4(ki.copy(this.matrixWorld).invert());
  }
  lookAt(e, n, s) {
    e.isVector3 ? sl.copy(e) : sl.set(e, n, s);
    const a = this.parent;
    this.updateWorldMatrix(!0, !1), ko.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? ki.lookAt(ko, sl, this.up) : ki.lookAt(sl, ko, this.up), this.quaternion.setFromRotationMatrix(ki), a && (ki.extractRotation(a.matrixWorld), Ds.setFromRotationMatrix(ki), this.quaternion.premultiply(Ds.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.add(arguments[n]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.parent !== null && e.parent.remove(e), e.parent = this, this.children.push(e), e.dispatchEvent(T0)) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let s = 0; s < arguments.length; s++)
        this.remove(arguments[s]);
      return this;
    }
    const n = this.children.indexOf(e);
    return n !== -1 && (e.parent = null, this.children.splice(n, 1), e.dispatchEvent(A0)), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(!0, !1), ki.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), ki.multiply(e.parent.matrixWorld)), e.applyMatrix4(ki), this.add(e), e.updateWorldMatrix(!1, !0), this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, n) {
    if (this[e] === n) return this;
    for (let s = 0, a = this.children.length; s < a; s++) {
      const f = this.children[s].getObjectByProperty(e, n);
      if (f !== void 0)
        return f;
    }
  }
  getObjectsByProperty(e, n, s = []) {
    this[e] === n && s.push(this);
    const a = this.children;
    for (let u = 0, f = a.length; u < f; u++)
      a[u].getObjectsByProperty(e, n, s);
    return s;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ko, e, E0), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ko, w0, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const n = this.matrixWorld.elements;
    return e.set(n[8], n[9], n[10]).normalize();
  }
  raycast() {
  }
  traverse(e) {
    e(this);
    const n = this.children;
    for (let s = 0, a = n.length; s < a; s++)
      n[s].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const n = this.children;
    for (let s = 0, a = n.length; s < a; s++)
      n[s].traverseVisible(e);
  }
  traverseAncestors(e) {
    const n = this.parent;
    n !== null && (e(n), n.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = !1, e = !0);
    const n = this.children;
    for (let s = 0, a = n.length; s < a; s++) {
      const u = n[s];
      (u.matrixWorldAutoUpdate === !0 || e === !0) && u.updateMatrixWorld(e);
    }
  }
  updateWorldMatrix(e, n) {
    const s = this.parent;
    if (e === !0 && s !== null && s.matrixWorldAutoUpdate === !0 && s.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), n === !0) {
      const a = this.children;
      for (let u = 0, f = a.length; u < f; u++) {
        const c = a[u];
        c.matrixWorldAutoUpdate === !0 && c.updateWorldMatrix(!1, !0);
      }
    }
  }
  toJSON(e) {
    const n = e === void 0 || typeof e == "string", s = {};
    n && (e = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, s.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const a = {};
    a.uuid = this.uuid, a.type = this.type, this.name !== "" && (a.name = this.name), this.castShadow === !0 && (a.castShadow = !0), this.receiveShadow === !0 && (a.receiveShadow = !0), this.visible === !1 && (a.visible = !1), this.frustumCulled === !1 && (a.frustumCulled = !1), this.renderOrder !== 0 && (a.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (a.userData = this.userData), a.layers = this.layers.mask, a.matrix = this.matrix.toArray(), a.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (a.matrixAutoUpdate = !1), this.isInstancedMesh && (a.type = "InstancedMesh", a.count = this.count, a.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (a.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (a.type = "BatchedMesh", a.perObjectFrustumCulled = this.perObjectFrustumCulled, a.sortObjects = this.sortObjects, a.drawRanges = this._drawRanges, a.reservedRanges = this._reservedRanges, a.visibility = this._visibility, a.active = this._active, a.bounds = this._bounds.map((c) => ({
      boxInitialized: c.boxInitialized,
      boxMin: c.box.min.toArray(),
      boxMax: c.box.max.toArray(),
      sphereInitialized: c.sphereInitialized,
      sphereRadius: c.sphere.radius,
      sphereCenter: c.sphere.center.toArray()
    })), a.maxGeometryCount = this._maxGeometryCount, a.maxVertexCount = this._maxVertexCount, a.maxIndexCount = this._maxIndexCount, a.geometryInitialized = this._geometryInitialized, a.geometryCount = this._geometryCount, a.matricesTexture = this._matricesTexture.toJSON(e), this.boundingSphere !== null && (a.boundingSphere = {
      center: a.boundingSphere.center.toArray(),
      radius: a.boundingSphere.radius
    }), this.boundingBox !== null && (a.boundingBox = {
      min: a.boundingBox.min.toArray(),
      max: a.boundingBox.max.toArray()
    }));
    function u(c, h) {
      return c[h.uuid] === void 0 && (c[h.uuid] = h.toJSON(e)), h.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? a.background = this.background.toJSON() : this.background.isTexture && (a.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (a.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      a.geometry = u(e.geometries, this.geometry);
      const c = this.geometry.parameters;
      if (c !== void 0 && c.shapes !== void 0) {
        const h = c.shapes;
        if (Array.isArray(h))
          for (let m = 0, v = h.length; m < v; m++) {
            const x = h[m];
            u(e.shapes, x);
          }
        else
          u(e.shapes, h);
      }
    }
    if (this.isSkinnedMesh && (a.bindMode = this.bindMode, a.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (u(e.skeletons, this.skeleton), a.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const c = [];
        for (let h = 0, m = this.material.length; h < m; h++)
          c.push(u(e.materials, this.material[h]));
        a.material = c;
      } else
        a.material = u(e.materials, this.material);
    if (this.children.length > 0) {
      a.children = [];
      for (let c = 0; c < this.children.length; c++)
        a.children.push(this.children[c].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      a.animations = [];
      for (let c = 0; c < this.animations.length; c++) {
        const h = this.animations[c];
        a.animations.push(u(e.animations, h));
      }
    }
    if (n) {
      const c = f(e.geometries), h = f(e.materials), m = f(e.textures), v = f(e.images), x = f(e.shapes), y = f(e.skeletons), S = f(e.animations), w = f(e.nodes);
      c.length > 0 && (s.geometries = c), h.length > 0 && (s.materials = h), m.length > 0 && (s.textures = m), v.length > 0 && (s.images = v), x.length > 0 && (s.shapes = x), y.length > 0 && (s.skeletons = y), S.length > 0 && (s.animations = S), w.length > 0 && (s.nodes = w);
    }
    return s.object = a, s;
    function f(c) {
      const h = [];
      for (const m in c) {
        const v = c[m];
        delete v.metadata, h.push(v);
      }
      return h;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, n = !0) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), n === !0)
      for (let s = 0; s < e.children.length; s++) {
        const a = e.children[s];
        this.add(a.clone());
      }
    return this;
  }
}
Bn.DEFAULT_UP = /* @__PURE__ */ new ae(0, 1, 0);
Bn.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const hi = /* @__PURE__ */ new ae(), zi = /* @__PURE__ */ new ae(), kc = /* @__PURE__ */ new ae(), Bi = /* @__PURE__ */ new ae(), Ns = /* @__PURE__ */ new ae(), Us = /* @__PURE__ */ new ae(), Xp = /* @__PURE__ */ new ae(), zc = /* @__PURE__ */ new ae(), Bc = /* @__PURE__ */ new ae(), Hc = /* @__PURE__ */ new ae();
let ol = !1;
class mi {
  constructor(e = new ae(), n = new ae(), s = new ae()) {
    this.a = e, this.b = n, this.c = s;
  }
  static getNormal(e, n, s, a) {
    a.subVectors(s, n), hi.subVectors(e, n), a.cross(hi);
    const u = a.lengthSq();
    return u > 0 ? a.multiplyScalar(1 / Math.sqrt(u)) : a.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(e, n, s, a, u) {
    hi.subVectors(a, n), zi.subVectors(s, n), kc.subVectors(e, n);
    const f = hi.dot(hi), c = hi.dot(zi), h = hi.dot(kc), m = zi.dot(zi), v = zi.dot(kc), x = f * m - c * c;
    if (x === 0)
      return u.set(0, 0, 0), null;
    const y = 1 / x, S = (m * h - c * v) * y, w = (f * v - c * h) * y;
    return u.set(1 - S - w, w, S);
  }
  static containsPoint(e, n, s, a) {
    return this.getBarycoord(e, n, s, a, Bi) === null ? !1 : Bi.x >= 0 && Bi.y >= 0 && Bi.x + Bi.y <= 1;
  }
  static getUV(e, n, s, a, u, f, c, h) {
    return ol === !1 && (console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."), ol = !0), this.getInterpolation(e, n, s, a, u, f, c, h);
  }
  static getInterpolation(e, n, s, a, u, f, c, h) {
    return this.getBarycoord(e, n, s, a, Bi) === null ? (h.x = 0, h.y = 0, "z" in h && (h.z = 0), "w" in h && (h.w = 0), null) : (h.setScalar(0), h.addScaledVector(u, Bi.x), h.addScaledVector(f, Bi.y), h.addScaledVector(c, Bi.z), h);
  }
  static isFrontFacing(e, n, s, a) {
    return hi.subVectors(s, n), zi.subVectors(e, n), hi.cross(zi).dot(a) < 0;
  }
  set(e, n, s) {
    return this.a.copy(e), this.b.copy(n), this.c.copy(s), this;
  }
  setFromPointsAndIndices(e, n, s, a) {
    return this.a.copy(e[n]), this.b.copy(e[s]), this.c.copy(e[a]), this;
  }
  setFromAttributeAndIndices(e, n, s, a) {
    return this.a.fromBufferAttribute(e, n), this.b.fromBufferAttribute(e, s), this.c.fromBufferAttribute(e, a), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return hi.subVectors(this.c, this.b), zi.subVectors(this.a, this.b), hi.cross(zi).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return mi.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, n) {
    return mi.getBarycoord(e, this.a, this.b, this.c, n);
  }
  getUV(e, n, s, a, u) {
    return ol === !1 && (console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."), ol = !0), mi.getInterpolation(e, this.a, this.b, this.c, n, s, a, u);
  }
  getInterpolation(e, n, s, a, u) {
    return mi.getInterpolation(e, this.a, this.b, this.c, n, s, a, u);
  }
  containsPoint(e) {
    return mi.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return mi.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, n) {
    const s = this.a, a = this.b, u = this.c;
    let f, c;
    Ns.subVectors(a, s), Us.subVectors(u, s), zc.subVectors(e, s);
    const h = Ns.dot(zc), m = Us.dot(zc);
    if (h <= 0 && m <= 0)
      return n.copy(s);
    Bc.subVectors(e, a);
    const v = Ns.dot(Bc), x = Us.dot(Bc);
    if (v >= 0 && x <= v)
      return n.copy(a);
    const y = h * x - v * m;
    if (y <= 0 && h >= 0 && v <= 0)
      return f = h / (h - v), n.copy(s).addScaledVector(Ns, f);
    Hc.subVectors(e, u);
    const S = Ns.dot(Hc), w = Us.dot(Hc);
    if (w >= 0 && S <= w)
      return n.copy(u);
    const M = S * m - h * w;
    if (M <= 0 && m >= 0 && w <= 0)
      return c = m / (m - w), n.copy(s).addScaledVector(Us, c);
    const g = v * w - S * x;
    if (g <= 0 && x - v >= 0 && S - w >= 0)
      return Xp.subVectors(u, a), c = (x - v) / (x - v + (S - w)), n.copy(a).addScaledVector(Xp, c);
    const _ = 1 / (g + M + y);
    return f = M * _, c = y * _, n.copy(s).addScaledVector(Ns, f).addScaledVector(Us, c);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const $m = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, vr = { h: 0, s: 0, l: 0 }, al = { h: 0, s: 0, l: 0 };
function Gc(r, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? r + (e - r) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? r + (e - r) * 6 * (2 / 3 - n) : r;
}
class Lt {
  constructor(e, n, s) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, n, s);
  }
  set(e, n, s) {
    if (n === void 0 && s === void 0) {
      const a = e;
      a && a.isColor ? this.copy(a) : typeof a == "number" ? this.setHex(a) : typeof a == "string" && this.setStyle(a);
    } else
      this.setRGB(e, n, s);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, n = Ft) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Nt.toWorkingColorSpace(this, n), this;
  }
  setRGB(e, n, s, a = Nt.workingColorSpace) {
    return this.r = e, this.g = n, this.b = s, Nt.toWorkingColorSpace(this, a), this;
  }
  setHSL(e, n, s, a = Nt.workingColorSpace) {
    if (e = f0(e, 1), n = Ln(n, 0, 1), s = Ln(s, 0, 1), n === 0)
      this.r = this.g = this.b = s;
    else {
      const u = s <= 0.5 ? s * (1 + n) : s + n - s * n, f = 2 * s - u;
      this.r = Gc(f, u, e + 1 / 3), this.g = Gc(f, u, e), this.b = Gc(f, u, e - 1 / 3);
    }
    return Nt.toWorkingColorSpace(this, a), this;
  }
  setStyle(e, n = Ft) {
    function s(u) {
      u !== void 0 && parseFloat(u) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let a;
    if (a = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let u;
      const f = a[1], c = a[2];
      switch (f) {
        case "rgb":
        case "rgba":
          if (u = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))
            return s(u[4]), this.setRGB(
              Math.min(255, parseInt(u[1], 10)) / 255,
              Math.min(255, parseInt(u[2], 10)) / 255,
              Math.min(255, parseInt(u[3], 10)) / 255,
              n
            );
          if (u = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))
            return s(u[4]), this.setRGB(
              Math.min(100, parseInt(u[1], 10)) / 100,
              Math.min(100, parseInt(u[2], 10)) / 100,
              Math.min(100, parseInt(u[3], 10)) / 100,
              n
            );
          break;
        case "hsl":
        case "hsla":
          if (u = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))
            return s(u[4]), this.setHSL(
              parseFloat(u[1]) / 360,
              parseFloat(u[2]) / 100,
              parseFloat(u[3]) / 100,
              n
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (a = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const u = a[1], f = u.length;
      if (f === 3)
        return this.setRGB(
          parseInt(u.charAt(0), 16) / 15,
          parseInt(u.charAt(1), 16) / 15,
          parseInt(u.charAt(2), 16) / 15,
          n
        );
      if (f === 6)
        return this.setHex(parseInt(u, 16), n);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0)
      return this.setColorName(e, n);
    return this;
  }
  setColorName(e, n = Ft) {
    const s = $m[e.toLowerCase()];
    return s !== void 0 ? this.setHex(s, n) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = js(e.r), this.g = js(e.g), this.b = js(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = Pc(e.r), this.g = Pc(e.g), this.b = Pc(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Ft) {
    return Nt.fromWorkingColorSpace(_n.copy(this), e), Math.round(Ln(_n.r * 255, 0, 255)) * 65536 + Math.round(Ln(_n.g * 255, 0, 255)) * 256 + Math.round(Ln(_n.b * 255, 0, 255));
  }
  getHexString(e = Ft) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, n = Nt.workingColorSpace) {
    Nt.fromWorkingColorSpace(_n.copy(this), n);
    const s = _n.r, a = _n.g, u = _n.b, f = Math.max(s, a, u), c = Math.min(s, a, u);
    let h, m;
    const v = (c + f) / 2;
    if (c === f)
      h = 0, m = 0;
    else {
      const x = f - c;
      switch (m = v <= 0.5 ? x / (f + c) : x / (2 - f - c), f) {
        case s:
          h = (a - u) / x + (a < u ? 6 : 0);
          break;
        case a:
          h = (u - s) / x + 2;
          break;
        case u:
          h = (s - a) / x + 4;
          break;
      }
      h /= 6;
    }
    return e.h = h, e.s = m, e.l = v, e;
  }
  getRGB(e, n = Nt.workingColorSpace) {
    return Nt.fromWorkingColorSpace(_n.copy(this), n), e.r = _n.r, e.g = _n.g, e.b = _n.b, e;
  }
  getStyle(e = Ft) {
    Nt.fromWorkingColorSpace(_n.copy(this), e);
    const n = _n.r, s = _n.g, a = _n.b;
    return e !== Ft ? `color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})` : `rgb(${Math.round(n * 255)},${Math.round(s * 255)},${Math.round(a * 255)})`;
  }
  offsetHSL(e, n, s) {
    return this.getHSL(vr), this.setHSL(vr.h + e, vr.s + n, vr.l + s);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, n) {
    return this.r = e.r + n.r, this.g = e.g + n.g, this.b = e.b + n.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, n) {
    return this.r += (e.r - this.r) * n, this.g += (e.g - this.g) * n, this.b += (e.b - this.b) * n, this;
  }
  lerpColors(e, n, s) {
    return this.r = e.r + (n.r - e.r) * s, this.g = e.g + (n.g - e.g) * s, this.b = e.b + (n.b - e.b) * s, this;
  }
  lerpHSL(e, n) {
    this.getHSL(vr), e.getHSL(al);
    const s = Rc(vr.h, al.h, n), a = Rc(vr.s, al.s, n), u = Rc(vr.l, al.l, n);
    return this.setHSL(s, a, u), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const n = this.r, s = this.g, a = this.b, u = e.elements;
    return this.r = u[0] * n + u[3] * s + u[6] * a, this.g = u[1] * n + u[4] * s + u[7] * a, this.b = u[2] * n + u[5] * s + u[8] * a, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, n = 0) {
    return this.r = e[n], this.g = e[n + 1], this.b = e[n + 2], this;
  }
  toArray(e = [], n = 0) {
    return e[n] = this.r, e[n + 1] = this.g, e[n + 2] = this.b, e;
  }
  fromBufferAttribute(e, n) {
    return this.r = e.getX(n), this.g = e.getY(n), this.b = e.getZ(n), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const _n = /* @__PURE__ */ new Lt();
Lt.NAMES = $m;
let b0 = 0;
class Il extends Zs {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: b0++ }), this.uuid = qo(), this.name = "", this.type = "Material", this.blending = Xs, this.side = ji, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Qc, this.blendDst = Jc, this.blendEquation = Yr, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Lt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = wl, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Lp, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = As, this.stencilZFail = As, this.stencilZPass = As, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBuild() {
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0)
      for (const n in e) {
        const s = e[n];
        if (s === void 0) {
          console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);
          continue;
        }
        const a = this[n];
        if (a === void 0) {
          console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);
          continue;
        }
        a && a.isColor ? a.set(s) : a && a.isVector3 && s && s.isVector3 ? a.copy(s) : this[n] = s;
      }
  }
  toJSON(e) {
    const n = e === void 0 || typeof e == "string";
    n && (e = {
      textures: {},
      images: {}
    });
    const s = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.color && this.color.isColor && (s.color = this.color.getHex()), this.roughness !== void 0 && (s.roughness = this.roughness), this.metalness !== void 0 && (s.metalness = this.metalness), this.sheen !== void 0 && (s.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (s.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (s.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (s.emissive = this.emissive.getHex()), this.emissiveIntensity && this.emissiveIntensity !== 1 && (s.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (s.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (s.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (s.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (s.shininess = this.shininess), this.clearcoat !== void 0 && (s.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (s.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (s.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (s.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (s.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, s.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.iridescence !== void 0 && (s.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (s.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (s.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (s.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (s.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (s.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (s.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (s.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (s.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (s.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (s.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (s.lightMap = this.lightMap.toJSON(e).uuid, s.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (s.aoMap = this.aoMap.toJSON(e).uuid, s.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (s.bumpMap = this.bumpMap.toJSON(e).uuid, s.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (s.normalMap = this.normalMap.toJSON(e).uuid, s.normalMapType = this.normalMapType, s.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (s.displacementMap = this.displacementMap.toJSON(e).uuid, s.displacementScale = this.displacementScale, s.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (s.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (s.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (s.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (s.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (s.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (s.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (s.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (s.combine = this.combine)), this.envMapIntensity !== void 0 && (s.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (s.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (s.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (s.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (s.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (s.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (s.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (s.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (s.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (s.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (s.size = this.size), this.shadowSide !== null && (s.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (s.sizeAttenuation = this.sizeAttenuation), this.blending !== Xs && (s.blending = this.blending), this.side !== ji && (s.side = this.side), this.vertexColors === !0 && (s.vertexColors = !0), this.opacity < 1 && (s.opacity = this.opacity), this.transparent === !0 && (s.transparent = !0), this.blendSrc !== Qc && (s.blendSrc = this.blendSrc), this.blendDst !== Jc && (s.blendDst = this.blendDst), this.blendEquation !== Yr && (s.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (s.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (s.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (s.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (s.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (s.blendAlpha = this.blendAlpha), this.depthFunc !== wl && (s.depthFunc = this.depthFunc), this.depthTest === !1 && (s.depthTest = this.depthTest), this.depthWrite === !1 && (s.depthWrite = this.depthWrite), this.colorWrite === !1 && (s.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (s.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Lp && (s.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (s.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (s.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== As && (s.stencilFail = this.stencilFail), this.stencilZFail !== As && (s.stencilZFail = this.stencilZFail), this.stencilZPass !== As && (s.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (s.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (s.rotation = this.rotation), this.polygonOffset === !0 && (s.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (s.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (s.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (s.linewidth = this.linewidth), this.dashSize !== void 0 && (s.dashSize = this.dashSize), this.gapSize !== void 0 && (s.gapSize = this.gapSize), this.scale !== void 0 && (s.scale = this.scale), this.dithering === !0 && (s.dithering = !0), this.alphaTest > 0 && (s.alphaTest = this.alphaTest), this.alphaHash === !0 && (s.alphaHash = !0), this.alphaToCoverage === !0 && (s.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (s.premultipliedAlpha = !0), this.forceSinglePass === !0 && (s.forceSinglePass = !0), this.wireframe === !0 && (s.wireframe = !0), this.wireframeLinewidth > 1 && (s.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (s.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (s.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (s.flatShading = !0), this.visible === !1 && (s.visible = !1), this.toneMapped === !1 && (s.toneMapped = !1), this.fog === !1 && (s.fog = !1), Object.keys(this.userData).length > 0 && (s.userData = this.userData);
    function a(u) {
      const f = [];
      for (const c in u) {
        const h = u[c];
        delete h.metadata, f.push(h);
      }
      return f;
    }
    if (n) {
      const u = a(e.textures), f = a(e.images);
      u.length > 0 && (s.textures = u), f.length > 0 && (s.images = f);
    }
    return s;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const n = e.clippingPlanes;
    let s = null;
    if (n !== null) {
      const a = n.length;
      s = new Array(a);
      for (let u = 0; u !== a; ++u)
        s[u] = n[u].clone();
    }
    return this.clippingPlanes = s, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
class Qn extends Il {
  constructor(e) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Lt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = Nm, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const Zt = /* @__PURE__ */ new ae(), ll = /* @__PURE__ */ new Pt();
class bi {
  constructor(e, n, s = !1) {
    if (Array.isArray(e))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = e, this.itemSize = n, this.count = e !== void 0 ? e.length / n : 0, this.normalized = s, this.usage = Dp, this._updateRange = { offset: 0, count: -1 }, this.updateRanges = [], this.gpuType = Sr, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  get updateRange() {
    return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."), this._updateRange;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, n) {
    this.updateRanges.push({ start: e, count: n });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  copyAt(e, n, s) {
    e *= this.itemSize, s *= n.itemSize;
    for (let a = 0, u = this.itemSize; a < u; a++)
      this.array[e + a] = n.array[s + a];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let n = 0, s = this.count; n < s; n++)
        ll.fromBufferAttribute(this, n), ll.applyMatrix3(e), this.setXY(n, ll.x, ll.y);
    else if (this.itemSize === 3)
      for (let n = 0, s = this.count; n < s; n++)
        Zt.fromBufferAttribute(this, n), Zt.applyMatrix3(e), this.setXYZ(n, Zt.x, Zt.y, Zt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let n = 0, s = this.count; n < s; n++)
      Zt.fromBufferAttribute(this, n), Zt.applyMatrix4(e), this.setXYZ(n, Zt.x, Zt.y, Zt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let n = 0, s = this.count; n < s; n++)
      Zt.fromBufferAttribute(this, n), Zt.applyNormalMatrix(e), this.setXYZ(n, Zt.x, Zt.y, Zt.z);
    return this;
  }
  transformDirection(e) {
    for (let n = 0, s = this.count; n < s; n++)
      Zt.fromBufferAttribute(this, n), Zt.transformDirection(e), this.setXYZ(n, Zt.x, Zt.y, Zt.z);
    return this;
  }
  set(e, n = 0) {
    return this.array.set(e, n), this;
  }
  getComponent(e, n) {
    let s = this.array[e * this.itemSize + n];
    return this.normalized && (s = Io(s, this.array)), s;
  }
  setComponent(e, n, s) {
    return this.normalized && (s = Pn(s, this.array)), this.array[e * this.itemSize + n] = s, this;
  }
  getX(e) {
    let n = this.array[e * this.itemSize];
    return this.normalized && (n = Io(n, this.array)), n;
  }
  setX(e, n) {
    return this.normalized && (n = Pn(n, this.array)), this.array[e * this.itemSize] = n, this;
  }
  getY(e) {
    let n = this.array[e * this.itemSize + 1];
    return this.normalized && (n = Io(n, this.array)), n;
  }
  setY(e, n) {
    return this.normalized && (n = Pn(n, this.array)), this.array[e * this.itemSize + 1] = n, this;
  }
  getZ(e) {
    let n = this.array[e * this.itemSize + 2];
    return this.normalized && (n = Io(n, this.array)), n;
  }
  setZ(e, n) {
    return this.normalized && (n = Pn(n, this.array)), this.array[e * this.itemSize + 2] = n, this;
  }
  getW(e) {
    let n = this.array[e * this.itemSize + 3];
    return this.normalized && (n = Io(n, this.array)), n;
  }
  setW(e, n) {
    return this.normalized && (n = Pn(n, this.array)), this.array[e * this.itemSize + 3] = n, this;
  }
  setXY(e, n, s) {
    return e *= this.itemSize, this.normalized && (n = Pn(n, this.array), s = Pn(s, this.array)), this.array[e + 0] = n, this.array[e + 1] = s, this;
  }
  setXYZ(e, n, s, a) {
    return e *= this.itemSize, this.normalized && (n = Pn(n, this.array), s = Pn(s, this.array), a = Pn(a, this.array)), this.array[e + 0] = n, this.array[e + 1] = s, this.array[e + 2] = a, this;
  }
  setXYZW(e, n, s, a, u) {
    return e *= this.itemSize, this.normalized && (n = Pn(n, this.array), s = Pn(s, this.array), a = Pn(a, this.array), u = Pn(u, this.array)), this.array[e + 0] = n, this.array[e + 1] = s, this.array[e + 2] = a, this.array[e + 3] = u, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (e.name = this.name), this.usage !== Dp && (e.usage = this.usage), e;
  }
}
class Km extends bi {
  constructor(e, n, s) {
    super(new Uint16Array(e), n, s);
  }
}
class Zm extends bi {
  constructor(e, n, s) {
    super(new Uint32Array(e), n, s);
  }
}
class Hn extends bi {
  constructor(e, n, s) {
    super(new Float32Array(e), n, s);
  }
}
let R0 = 0;
const Zn = /* @__PURE__ */ new dn(), Vc = /* @__PURE__ */ new Bn(), Is = /* @__PURE__ */ new ae(), zn = /* @__PURE__ */ new $o(), zo = /* @__PURE__ */ new $o(), on = /* @__PURE__ */ new ae();
class Yi extends Zs {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: R0++ }), this.uuid = qo(), this.name = "", this.type = "BufferGeometry", this.index = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Wm(e) ? Zm : Km)(e, 1) : this.index = e, this;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, n) {
    return this.attributes[e] = n, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, n, s = 0) {
    this.groups.push({
      start: e,
      count: n,
      materialIndex: s
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, n) {
    this.drawRange.start = e, this.drawRange.count = n;
  }
  applyMatrix4(e) {
    const n = this.attributes.position;
    n !== void 0 && (n.applyMatrix4(e), n.needsUpdate = !0);
    const s = this.attributes.normal;
    if (s !== void 0) {
      const u = new vt().getNormalMatrix(e);
      s.applyNormalMatrix(u), s.needsUpdate = !0;
    }
    const a = this.attributes.tangent;
    return a !== void 0 && (a.transformDirection(e), a.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(e) {
    return Zn.makeRotationFromQuaternion(e), this.applyMatrix4(Zn), this;
  }
  rotateX(e) {
    return Zn.makeRotationX(e), this.applyMatrix4(Zn), this;
  }
  rotateY(e) {
    return Zn.makeRotationY(e), this.applyMatrix4(Zn), this;
  }
  rotateZ(e) {
    return Zn.makeRotationZ(e), this.applyMatrix4(Zn), this;
  }
  translate(e, n, s) {
    return Zn.makeTranslation(e, n, s), this.applyMatrix4(Zn), this;
  }
  scale(e, n, s) {
    return Zn.makeScale(e, n, s), this.applyMatrix4(Zn), this;
  }
  lookAt(e) {
    return Vc.lookAt(e), Vc.updateMatrix(), this.applyMatrix4(Vc.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Is).negate(), this.translate(Is.x, Is.y, Is.z), this;
  }
  setFromPoints(e) {
    const n = [];
    for (let s = 0, a = e.length; s < a; s++) {
      const u = e[s];
      n.push(u.x, u.y, u.z || 0);
    }
    return this.setAttribute("position", new Hn(n, 3)), this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new $o());
    const e = this.attributes.position, n = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingBox.set(
        new ae(-1 / 0, -1 / 0, -1 / 0),
        new ae(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), n)
        for (let s = 0, a = n.length; s < a; s++) {
          const u = n[s];
          zn.setFromBufferAttribute(u), this.morphTargetsRelative ? (on.addVectors(this.boundingBox.min, zn.min), this.boundingBox.expandByPoint(on), on.addVectors(this.boundingBox.max, zn.max), this.boundingBox.expandByPoint(on)) : (this.boundingBox.expandByPoint(zn.min), this.boundingBox.expandByPoint(zn.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new _d());
    const e = this.attributes.position, n = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingSphere.set(new ae(), 1 / 0);
      return;
    }
    if (e) {
      const s = this.boundingSphere.center;
      if (zn.setFromBufferAttribute(e), n)
        for (let u = 0, f = n.length; u < f; u++) {
          const c = n[u];
          zo.setFromBufferAttribute(c), this.morphTargetsRelative ? (on.addVectors(zn.min, zo.min), zn.expandByPoint(on), on.addVectors(zn.max, zo.max), zn.expandByPoint(on)) : (zn.expandByPoint(zo.min), zn.expandByPoint(zo.max));
        }
      zn.getCenter(s);
      let a = 0;
      for (let u = 0, f = e.count; u < f; u++)
        on.fromBufferAttribute(e, u), a = Math.max(a, s.distanceToSquared(on));
      if (n)
        for (let u = 0, f = n.length; u < f; u++) {
          const c = n[u], h = this.morphTargetsRelative;
          for (let m = 0, v = c.count; m < v; m++)
            on.fromBufferAttribute(c, m), h && (Is.fromBufferAttribute(e, m), on.add(Is)), a = Math.max(a, s.distanceToSquared(on));
        }
      this.boundingSphere.radius = Math.sqrt(a), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, n = this.attributes;
    if (e === null || n.position === void 0 || n.normal === void 0 || n.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const s = e.array, a = n.position.array, u = n.normal.array, f = n.uv.array, c = a.length / 3;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new bi(new Float32Array(4 * c), 4));
    const h = this.getAttribute("tangent").array, m = [], v = [];
    for (let C = 0; C < c; C++)
      m[C] = new ae(), v[C] = new ae();
    const x = new ae(), y = new ae(), S = new ae(), w = new Pt(), M = new Pt(), g = new Pt(), _ = new ae(), D = new ae();
    function T(C, X, K) {
      x.fromArray(a, C * 3), y.fromArray(a, X * 3), S.fromArray(a, K * 3), w.fromArray(f, C * 2), M.fromArray(f, X * 2), g.fromArray(f, K * 2), y.sub(x), S.sub(x), M.sub(w), g.sub(w);
      const de = 1 / (M.x * g.y - g.x * M.y);
      isFinite(de) && (_.copy(y).multiplyScalar(g.y).addScaledVector(S, -M.y).multiplyScalar(de), D.copy(S).multiplyScalar(M.x).addScaledVector(y, -g.x).multiplyScalar(de), m[C].add(_), m[X].add(_), m[K].add(_), v[C].add(D), v[X].add(D), v[K].add(D));
    }
    let U = this.groups;
    U.length === 0 && (U = [{
      start: 0,
      count: s.length
    }]);
    for (let C = 0, X = U.length; C < X; ++C) {
      const K = U[C], de = K.start, k = K.count;
      for (let q = de, ne = de + k; q < ne; q += 3)
        T(
          s[q + 0],
          s[q + 1],
          s[q + 2]
        );
    }
    const j = new ae(), O = new ae(), I = new ae(), ue = new ae();
    function b(C) {
      I.fromArray(u, C * 3), ue.copy(I);
      const X = m[C];
      j.copy(X), j.sub(I.multiplyScalar(I.dot(X))).normalize(), O.crossVectors(ue, X);
      const de = O.dot(v[C]) < 0 ? -1 : 1;
      h[C * 4] = j.x, h[C * 4 + 1] = j.y, h[C * 4 + 2] = j.z, h[C * 4 + 3] = de;
    }
    for (let C = 0, X = U.length; C < X; ++C) {
      const K = U[C], de = K.start, k = K.count;
      for (let q = de, ne = de + k; q < ne; q += 3)
        b(s[q + 0]), b(s[q + 1]), b(s[q + 2]);
    }
  }
  computeVertexNormals() {
    const e = this.index, n = this.getAttribute("position");
    if (n !== void 0) {
      let s = this.getAttribute("normal");
      if (s === void 0)
        s = new bi(new Float32Array(n.count * 3), 3), this.setAttribute("normal", s);
      else
        for (let y = 0, S = s.count; y < S; y++)
          s.setXYZ(y, 0, 0, 0);
      const a = new ae(), u = new ae(), f = new ae(), c = new ae(), h = new ae(), m = new ae(), v = new ae(), x = new ae();
      if (e)
        for (let y = 0, S = e.count; y < S; y += 3) {
          const w = e.getX(y + 0), M = e.getX(y + 1), g = e.getX(y + 2);
          a.fromBufferAttribute(n, w), u.fromBufferAttribute(n, M), f.fromBufferAttribute(n, g), v.subVectors(f, u), x.subVectors(a, u), v.cross(x), c.fromBufferAttribute(s, w), h.fromBufferAttribute(s, M), m.fromBufferAttribute(s, g), c.add(v), h.add(v), m.add(v), s.setXYZ(w, c.x, c.y, c.z), s.setXYZ(M, h.x, h.y, h.z), s.setXYZ(g, m.x, m.y, m.z);
        }
      else
        for (let y = 0, S = n.count; y < S; y += 3)
          a.fromBufferAttribute(n, y + 0), u.fromBufferAttribute(n, y + 1), f.fromBufferAttribute(n, y + 2), v.subVectors(f, u), x.subVectors(a, u), v.cross(x), s.setXYZ(y + 0, v.x, v.y, v.z), s.setXYZ(y + 1, v.x, v.y, v.z), s.setXYZ(y + 2, v.x, v.y, v.z);
      this.normalizeNormals(), s.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let n = 0, s = e.count; n < s; n++)
      on.fromBufferAttribute(e, n), on.normalize(), e.setXYZ(n, on.x, on.y, on.z);
  }
  toNonIndexed() {
    function e(c, h) {
      const m = c.array, v = c.itemSize, x = c.normalized, y = new m.constructor(h.length * v);
      let S = 0, w = 0;
      for (let M = 0, g = h.length; M < g; M++) {
        c.isInterleavedBufferAttribute ? S = h[M] * c.data.stride + c.offset : S = h[M] * v;
        for (let _ = 0; _ < v; _++)
          y[w++] = m[S++];
      }
      return new bi(y, v, x);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const n = new Yi(), s = this.index.array, a = this.attributes;
    for (const c in a) {
      const h = a[c], m = e(h, s);
      n.setAttribute(c, m);
    }
    const u = this.morphAttributes;
    for (const c in u) {
      const h = [], m = u[c];
      for (let v = 0, x = m.length; v < x; v++) {
        const y = m[v], S = e(y, s);
        h.push(S);
      }
      n.morphAttributes[c] = h;
    }
    n.morphTargetsRelative = this.morphTargetsRelative;
    const f = this.groups;
    for (let c = 0, h = f.length; c < h; c++) {
      const m = f[c];
      n.addGroup(m.start, m.count, m.materialIndex);
    }
    return n;
  }
  toJSON() {
    const e = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
      const h = this.parameters;
      for (const m in h)
        h[m] !== void 0 && (e[m] = h[m]);
      return e;
    }
    e.data = { attributes: {} };
    const n = this.index;
    n !== null && (e.data.index = {
      type: n.array.constructor.name,
      array: Array.prototype.slice.call(n.array)
    });
    const s = this.attributes;
    for (const h in s) {
      const m = s[h];
      e.data.attributes[h] = m.toJSON(e.data);
    }
    const a = {};
    let u = !1;
    for (const h in this.morphAttributes) {
      const m = this.morphAttributes[h], v = [];
      for (let x = 0, y = m.length; x < y; x++) {
        const S = m[x];
        v.push(S.toJSON(e.data));
      }
      v.length > 0 && (a[h] = v, u = !0);
    }
    u && (e.data.morphAttributes = a, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const f = this.groups;
    f.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(f)));
    const c = this.boundingSphere;
    return c !== null && (e.data.boundingSphere = {
      center: c.center.toArray(),
      radius: c.radius
    }), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const n = {};
    this.name = e.name;
    const s = e.index;
    s !== null && this.setIndex(s.clone(n));
    const a = e.attributes;
    for (const m in a) {
      const v = a[m];
      this.setAttribute(m, v.clone(n));
    }
    const u = e.morphAttributes;
    for (const m in u) {
      const v = [], x = u[m];
      for (let y = 0, S = x.length; y < S; y++)
        v.push(x[y].clone(n));
      this.morphAttributes[m] = v;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const f = e.groups;
    for (let m = 0, v = f.length; m < v; m++) {
      const x = f[m];
      this.addGroup(x.start, x.count, x.materialIndex);
    }
    const c = e.boundingBox;
    c !== null && (this.boundingBox = c.clone());
    const h = e.boundingSphere;
    return h !== null && (this.boundingSphere = h.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const jp = /* @__PURE__ */ new dn(), Wr = /* @__PURE__ */ new Ym(), ul = /* @__PURE__ */ new _d(), qp = /* @__PURE__ */ new ae(), Fs = /* @__PURE__ */ new ae(), Os = /* @__PURE__ */ new ae(), ks = /* @__PURE__ */ new ae(), Wc = /* @__PURE__ */ new ae(), cl = /* @__PURE__ */ new ae(), dl = /* @__PURE__ */ new Pt(), fl = /* @__PURE__ */ new Pt(), hl = /* @__PURE__ */ new Pt(), Yp = /* @__PURE__ */ new ae(), $p = /* @__PURE__ */ new ae(), Kp = /* @__PURE__ */ new ae(), pl = /* @__PURE__ */ new ae(), ml = /* @__PURE__ */ new ae();
class an extends Bn {
  constructor(e = new Yi(), n = new Qn()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = n, this.updateMorphTargets();
  }
  copy(e, n) {
    return super.copy(e, n), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const n = this.geometry.morphAttributes, s = Object.keys(n);
    if (s.length > 0) {
      const a = n[s[0]];
      if (a !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let u = 0, f = a.length; u < f; u++) {
          const c = a[u].name || String(u);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[c] = u;
        }
      }
    }
  }
  getVertexPosition(e, n) {
    const s = this.geometry, a = s.attributes.position, u = s.morphAttributes.position, f = s.morphTargetsRelative;
    n.fromBufferAttribute(a, e);
    const c = this.morphTargetInfluences;
    if (u && c) {
      cl.set(0, 0, 0);
      for (let h = 0, m = u.length; h < m; h++) {
        const v = c[h], x = u[h];
        v !== 0 && (Wc.fromBufferAttribute(x, e), f ? cl.addScaledVector(Wc, v) : cl.addScaledVector(Wc.sub(n), v));
      }
      n.add(cl);
    }
    return n;
  }
  raycast(e, n) {
    const s = this.geometry, a = this.material, u = this.matrixWorld;
    a !== void 0 && (s.boundingSphere === null && s.computeBoundingSphere(), ul.copy(s.boundingSphere), ul.applyMatrix4(u), Wr.copy(e.ray).recast(e.near), !(ul.containsPoint(Wr.origin) === !1 && (Wr.intersectSphere(ul, qp) === null || Wr.origin.distanceToSquared(qp) > (e.far - e.near) ** 2)) && (jp.copy(u).invert(), Wr.copy(e.ray).applyMatrix4(jp), !(s.boundingBox !== null && Wr.intersectsBox(s.boundingBox) === !1) && this._computeIntersections(e, n, Wr)));
  }
  _computeIntersections(e, n, s) {
    let a;
    const u = this.geometry, f = this.material, c = u.index, h = u.attributes.position, m = u.attributes.uv, v = u.attributes.uv1, x = u.attributes.normal, y = u.groups, S = u.drawRange;
    if (c !== null)
      if (Array.isArray(f))
        for (let w = 0, M = y.length; w < M; w++) {
          const g = y[w], _ = f[g.materialIndex], D = Math.max(g.start, S.start), T = Math.min(c.count, Math.min(g.start + g.count, S.start + S.count));
          for (let U = D, j = T; U < j; U += 3) {
            const O = c.getX(U), I = c.getX(U + 1), ue = c.getX(U + 2);
            a = gl(this, _, e, s, m, v, x, O, I, ue), a && (a.faceIndex = Math.floor(U / 3), a.face.materialIndex = g.materialIndex, n.push(a));
          }
        }
      else {
        const w = Math.max(0, S.start), M = Math.min(c.count, S.start + S.count);
        for (let g = w, _ = M; g < _; g += 3) {
          const D = c.getX(g), T = c.getX(g + 1), U = c.getX(g + 2);
          a = gl(this, f, e, s, m, v, x, D, T, U), a && (a.faceIndex = Math.floor(g / 3), n.push(a));
        }
      }
    else if (h !== void 0)
      if (Array.isArray(f))
        for (let w = 0, M = y.length; w < M; w++) {
          const g = y[w], _ = f[g.materialIndex], D = Math.max(g.start, S.start), T = Math.min(h.count, Math.min(g.start + g.count, S.start + S.count));
          for (let U = D, j = T; U < j; U += 3) {
            const O = U, I = U + 1, ue = U + 2;
            a = gl(this, _, e, s, m, v, x, O, I, ue), a && (a.faceIndex = Math.floor(U / 3), a.face.materialIndex = g.materialIndex, n.push(a));
          }
        }
      else {
        const w = Math.max(0, S.start), M = Math.min(h.count, S.start + S.count);
        for (let g = w, _ = M; g < _; g += 3) {
          const D = g, T = g + 1, U = g + 2;
          a = gl(this, f, e, s, m, v, x, D, T, U), a && (a.faceIndex = Math.floor(g / 3), n.push(a));
        }
      }
  }
}
function C0(r, e, n, s, a, u, f, c) {
  let h;
  if (e.side === vn ? h = s.intersectTriangle(f, u, a, !0, c) : h = s.intersectTriangle(a, u, f, e.side === ji, c), h === null) return null;
  ml.copy(c), ml.applyMatrix4(r.matrixWorld);
  const m = n.ray.origin.distanceTo(ml);
  return m < n.near || m > n.far ? null : {
    distance: m,
    point: ml.clone(),
    object: r
  };
}
function gl(r, e, n, s, a, u, f, c, h, m) {
  r.getVertexPosition(c, Fs), r.getVertexPosition(h, Os), r.getVertexPosition(m, ks);
  const v = C0(r, e, n, s, Fs, Os, ks, pl);
  if (v) {
    a && (dl.fromBufferAttribute(a, c), fl.fromBufferAttribute(a, h), hl.fromBufferAttribute(a, m), v.uv = mi.getInterpolation(pl, Fs, Os, ks, dl, fl, hl, new Pt())), u && (dl.fromBufferAttribute(u, c), fl.fromBufferAttribute(u, h), hl.fromBufferAttribute(u, m), v.uv1 = mi.getInterpolation(pl, Fs, Os, ks, dl, fl, hl, new Pt()), v.uv2 = v.uv1), f && (Yp.fromBufferAttribute(f, c), $p.fromBufferAttribute(f, h), Kp.fromBufferAttribute(f, m), v.normal = mi.getInterpolation(pl, Fs, Os, ks, Yp, $p, Kp, new ae()), v.normal.dot(s.direction) > 0 && v.normal.multiplyScalar(-1));
    const x = {
      a: c,
      b: h,
      c: m,
      normal: new ae(),
      materialIndex: 0
    };
    mi.getNormal(Fs, Os, ks, x.normal), v.face = x;
  }
  return v;
}
class Qs extends Yi {
  constructor(e = 1, n = 1, s = 1, a = 1, u = 1, f = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: e,
      height: n,
      depth: s,
      widthSegments: a,
      heightSegments: u,
      depthSegments: f
    };
    const c = this;
    a = Math.floor(a), u = Math.floor(u), f = Math.floor(f);
    const h = [], m = [], v = [], x = [];
    let y = 0, S = 0;
    w("z", "y", "x", -1, -1, s, n, e, f, u, 0), w("z", "y", "x", 1, -1, s, n, -e, f, u, 1), w("x", "z", "y", 1, 1, e, s, n, a, f, 2), w("x", "z", "y", 1, -1, e, s, -n, a, f, 3), w("x", "y", "z", 1, -1, e, n, s, a, u, 4), w("x", "y", "z", -1, -1, e, n, -s, a, u, 5), this.setIndex(h), this.setAttribute("position", new Hn(m, 3)), this.setAttribute("normal", new Hn(v, 3)), this.setAttribute("uv", new Hn(x, 2));
    function w(M, g, _, D, T, U, j, O, I, ue, b) {
      const C = U / I, X = j / ue, K = U / 2, de = j / 2, k = O / 2, q = I + 1, ne = ue + 1;
      let ce = 0, W = 0;
      const Y = new ae();
      for (let H = 0; H < ne; H++) {
        const L = H * X - de;
        for (let F = 0; F < q; F++) {
          const G = F * C - K;
          Y[M] = G * D, Y[g] = L * T, Y[_] = k, m.push(Y.x, Y.y, Y.z), Y[M] = 0, Y[g] = 0, Y[_] = O > 0 ? 1 : -1, v.push(Y.x, Y.y, Y.z), x.push(F / I), x.push(1 - H / ue), ce += 1;
        }
      }
      for (let H = 0; H < ue; H++)
        for (let L = 0; L < I; L++) {
          const F = y + L + q * H, G = y + L + q * (H + 1), ee = y + (L + 1) + q * (H + 1), pe = y + (L + 1) + q * H;
          h.push(F, G, pe), h.push(G, ee, pe), W += 6;
        }
      c.addGroup(S, W, b), S += W, y += ce;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Qs(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
function Ks(r) {
  const e = {};
  for (const n in r) {
    e[n] = {};
    for (const s in r[n]) {
      const a = r[n][s];
      a && (a.isColor || a.isMatrix3 || a.isMatrix4 || a.isVector2 || a.isVector3 || a.isVector4 || a.isTexture || a.isQuaternion) ? a.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[n][s] = null) : e[n][s] = a.clone() : Array.isArray(a) ? e[n][s] = a.slice() : e[n][s] = a;
    }
  }
  return e;
}
function Sn(r) {
  const e = {};
  for (let n = 0; n < r.length; n++) {
    const s = Ks(r[n]);
    for (const a in s)
      e[a] = s[a];
  }
  return e;
}
function P0(r) {
  const e = [];
  for (let n = 0; n < r.length; n++)
    e.push(r[n].clone());
  return e;
}
function Qm(r) {
  return r.getRenderTarget() === null ? r.outputColorSpace : Nt.workingColorSpace;
}
const L0 = { clone: Ks, merge: Sn };
var D0 = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, N0 = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class ts extends Il {
  constructor(e) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = D0, this.fragmentShader = N0, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      derivatives: !1,
      // set to use derivatives
      fragDepth: !1,
      // set to use fragment depth values
      drawBuffers: !1,
      // set to use draw buffers
      shaderTextureLOD: !1,
      // set to use shader texture LOD
      clipCullDistance: !1
      // set to use vertex shader clipping
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Ks(e.uniforms), this.uniformsGroups = P0(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    const n = super.toJSON(e);
    n.glslVersion = this.glslVersion, n.uniforms = {};
    for (const a in this.uniforms) {
      const f = this.uniforms[a].value;
      f && f.isTexture ? n.uniforms[a] = {
        type: "t",
        value: f.toJSON(e).uuid
      } : f && f.isColor ? n.uniforms[a] = {
        type: "c",
        value: f.getHex()
      } : f && f.isVector2 ? n.uniforms[a] = {
        type: "v2",
        value: f.toArray()
      } : f && f.isVector3 ? n.uniforms[a] = {
        type: "v3",
        value: f.toArray()
      } : f && f.isVector4 ? n.uniforms[a] = {
        type: "v4",
        value: f.toArray()
      } : f && f.isMatrix3 ? n.uniforms[a] = {
        type: "m3",
        value: f.toArray()
      } : f && f.isMatrix4 ? n.uniforms[a] = {
        type: "m4",
        value: f.toArray()
      } : n.uniforms[a] = {
        value: f
      };
    }
    Object.keys(this.defines).length > 0 && (n.defines = this.defines), n.vertexShader = this.vertexShader, n.fragmentShader = this.fragmentShader, n.lights = this.lights, n.clipping = this.clipping;
    const s = {};
    for (const a in this.extensions)
      this.extensions[a] === !0 && (s[a] = !0);
    return Object.keys(s).length > 0 && (n.extensions = s), n;
  }
}
class Jm extends Bn {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new dn(), this.projectionMatrix = new dn(), this.projectionMatrixInverse = new dn(), this.coordinateSystem = Wi;
  }
  copy(e, n) {
    return super.copy(e, n), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(e, n) {
    super.updateWorldMatrix(e, n), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class ei extends Jm {
  constructor(e = 50, n = 1, s = 0.1, a = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = s, this.far = a, this.focus = 10, this.aspect = n, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, n) {
    return super.copy(e, n), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(e) {
    const n = 0.5 * this.getFilmHeight() / e;
    this.fov = sd * 2 * Math.atan(n), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const e = Math.tan(bc * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return sd * 2 * Math.atan(
      Math.tan(bc * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   */
  setViewOffset(e, n, s, a, u, f) {
    this.aspect = e / n, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = n, this.view.offsetX = s, this.view.offsetY = a, this.view.width = u, this.view.height = f, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let n = e * Math.tan(bc * 0.5 * this.fov) / this.zoom, s = 2 * n, a = this.aspect * s, u = -0.5 * a;
    const f = this.view;
    if (this.view !== null && this.view.enabled) {
      const h = f.fullWidth, m = f.fullHeight;
      u += f.offsetX * a / h, n -= f.offsetY * s / m, a *= f.width / h, s *= f.height / m;
    }
    const c = this.filmOffset;
    c !== 0 && (u += e * c / this.getFilmWidth()), this.projectionMatrix.makePerspective(u, u + a, n, n - s, e, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const n = super.toJSON(e);
    return n.object.fov = this.fov, n.object.zoom = this.zoom, n.object.near = this.near, n.object.far = this.far, n.object.focus = this.focus, n.object.aspect = this.aspect, this.view !== null && (n.object.view = Object.assign({}, this.view)), n.object.filmGauge = this.filmGauge, n.object.filmOffset = this.filmOffset, n;
  }
}
const zs = -90, Bs = 1;
class U0 extends Bn {
  constructor(e, n, s) {
    super(), this.type = "CubeCamera", this.renderTarget = s, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const a = new ei(zs, Bs, e, n);
    a.layers = this.layers, this.add(a);
    const u = new ei(zs, Bs, e, n);
    u.layers = this.layers, this.add(u);
    const f = new ei(zs, Bs, e, n);
    f.layers = this.layers, this.add(f);
    const c = new ei(zs, Bs, e, n);
    c.layers = this.layers, this.add(c);
    const h = new ei(zs, Bs, e, n);
    h.layers = this.layers, this.add(h);
    const m = new ei(zs, Bs, e, n);
    m.layers = this.layers, this.add(m);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, n = this.children.concat(), [s, a, u, f, c, h] = n;
    for (const m of n) this.remove(m);
    if (e === Wi)
      s.up.set(0, 1, 0), s.lookAt(1, 0, 0), a.up.set(0, 1, 0), a.lookAt(-1, 0, 0), u.up.set(0, 0, -1), u.lookAt(0, 1, 0), f.up.set(0, 0, 1), f.lookAt(0, -1, 0), c.up.set(0, 1, 0), c.lookAt(0, 0, 1), h.up.set(0, 1, 0), h.lookAt(0, 0, -1);
    else if (e === Rl)
      s.up.set(0, -1, 0), s.lookAt(-1, 0, 0), a.up.set(0, -1, 0), a.lookAt(1, 0, 0), u.up.set(0, 0, 1), u.lookAt(0, 1, 0), f.up.set(0, 0, -1), f.lookAt(0, -1, 0), c.up.set(0, -1, 0), c.lookAt(0, 0, 1), h.up.set(0, -1, 0), h.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const m of n)
      this.add(m), m.updateMatrixWorld();
  }
  update(e, n) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: s, activeMipmapLevel: a } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [u, f, c, h, m, v] = this.children, x = e.getRenderTarget(), y = e.getActiveCubeFace(), S = e.getActiveMipmapLevel(), w = e.xr.enabled;
    e.xr.enabled = !1;
    const M = s.texture.generateMipmaps;
    s.texture.generateMipmaps = !1, e.setRenderTarget(s, 0, a), e.render(n, u), e.setRenderTarget(s, 1, a), e.render(n, f), e.setRenderTarget(s, 2, a), e.render(n, c), e.setRenderTarget(s, 3, a), e.render(n, h), e.setRenderTarget(s, 4, a), e.render(n, m), s.texture.generateMipmaps = M, e.setRenderTarget(s, 5, a), e.render(n, v), e.setRenderTarget(x, y, S), e.xr.enabled = w, s.texture.needsPMREMUpdate = !0;
  }
}
class eg extends Dn {
  constructor(e, n, s, a, u, f, c, h, m, v) {
    e = e !== void 0 ? e : [], n = n !== void 0 ? n : qs, super(e, n, s, a, u, f, c, h, m, v), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class I0 extends es {
  constructor(e = 1, n = {}) {
    super(e, e, n), this.isWebGLCubeRenderTarget = !0;
    const s = { width: e, height: e, depth: 1 }, a = [s, s, s, s, s, s];
    n.encoding !== void 0 && (Wo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."), n.colorSpace = n.encoding === Jr ? Ft : ti), this.texture = new eg(a, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = n.generateMipmaps !== void 0 ? n.generateMipmaps : !1, this.texture.minFilter = n.minFilter !== void 0 ? n.minFilter : Jn;
  }
  fromEquirectangularTexture(e, n) {
    this.texture.type = n.type, this.texture.colorSpace = n.colorSpace, this.texture.generateMipmaps = n.generateMipmaps, this.texture.minFilter = n.minFilter, this.texture.magFilter = n.magFilter;
    const s = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, a = new Qs(5, 5, 5), u = new ts({
      name: "CubemapFromEquirect",
      uniforms: Ks(s.uniforms),
      vertexShader: s.vertexShader,
      fragmentShader: s.fragmentShader,
      side: vn,
      blending: Mr
    });
    u.uniforms.tEquirect.value = n;
    const f = new an(a, u), c = n.minFilter;
    return n.minFilter === Xo && (n.minFilter = Jn), new U0(1, 10, this).update(e, f), n.minFilter = c, f.geometry.dispose(), f.material.dispose(), this;
  }
  clear(e, n, s, a) {
    const u = e.getRenderTarget();
    for (let f = 0; f < 6; f++)
      e.setRenderTarget(this, f), e.clear(n, s, a);
    e.setRenderTarget(u);
  }
}
const Xc = /* @__PURE__ */ new ae(), F0 = /* @__PURE__ */ new ae(), O0 = /* @__PURE__ */ new vt();
class jr {
  constructor(e = new ae(1, 0, 0), n = 0) {
    this.isPlane = !0, this.normal = e, this.constant = n;
  }
  set(e, n) {
    return this.normal.copy(e), this.constant = n, this;
  }
  setComponents(e, n, s, a) {
    return this.normal.set(e, n, s), this.constant = a, this;
  }
  setFromNormalAndCoplanarPoint(e, n) {
    return this.normal.copy(e), this.constant = -n.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, n, s) {
    const a = Xc.subVectors(s, n).cross(F0.subVectors(e, n)).normalize();
    return this.setFromNormalAndCoplanarPoint(a, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, n) {
    return n.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, n) {
    const s = e.delta(Xc), a = this.normal.dot(s);
    if (a === 0)
      return this.distanceToPoint(e.start) === 0 ? n.copy(e.start) : null;
    const u = -(e.start.dot(this.normal) + this.constant) / a;
    return u < 0 || u > 1 ? null : n.copy(e.start).addScaledVector(s, u);
  }
  intersectsLine(e) {
    const n = this.distanceToPoint(e.start), s = this.distanceToPoint(e.end);
    return n < 0 && s > 0 || s < 0 && n > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, n) {
    const s = n || O0.getNormalMatrix(e), a = this.coplanarPoint(Xc).applyMatrix4(e), u = this.normal.applyMatrix3(s).normalize();
    return this.constant = -a.dot(u), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Xr = /* @__PURE__ */ new _d(), _l = /* @__PURE__ */ new ae();
class tg {
  constructor(e = new jr(), n = new jr(), s = new jr(), a = new jr(), u = new jr(), f = new jr()) {
    this.planes = [e, n, s, a, u, f];
  }
  set(e, n, s, a, u, f) {
    const c = this.planes;
    return c[0].copy(e), c[1].copy(n), c[2].copy(s), c[3].copy(a), c[4].copy(u), c[5].copy(f), this;
  }
  copy(e) {
    const n = this.planes;
    for (let s = 0; s < 6; s++)
      n[s].copy(e.planes[s]);
    return this;
  }
  setFromProjectionMatrix(e, n = Wi) {
    const s = this.planes, a = e.elements, u = a[0], f = a[1], c = a[2], h = a[3], m = a[4], v = a[5], x = a[6], y = a[7], S = a[8], w = a[9], M = a[10], g = a[11], _ = a[12], D = a[13], T = a[14], U = a[15];
    if (s[0].setComponents(h - u, y - m, g - S, U - _).normalize(), s[1].setComponents(h + u, y + m, g + S, U + _).normalize(), s[2].setComponents(h + f, y + v, g + w, U + D).normalize(), s[3].setComponents(h - f, y - v, g - w, U - D).normalize(), s[4].setComponents(h - c, y - x, g - M, U - T).normalize(), n === Wi)
      s[5].setComponents(h + c, y + x, g + M, U + T).normalize();
    else if (n === Rl)
      s[5].setComponents(c, x, M, T).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + n);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      e.boundingSphere === null && e.computeBoundingSphere(), Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const n = e.geometry;
      n.boundingSphere === null && n.computeBoundingSphere(), Xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(Xr);
  }
  intersectsSprite(e) {
    return Xr.center.set(0, 0, 0), Xr.radius = 0.7071067811865476, Xr.applyMatrix4(e.matrixWorld), this.intersectsSphere(Xr);
  }
  intersectsSphere(e) {
    const n = this.planes, s = e.center, a = -e.radius;
    for (let u = 0; u < 6; u++)
      if (n[u].distanceToPoint(s) < a)
        return !1;
    return !0;
  }
  intersectsBox(e) {
    const n = this.planes;
    for (let s = 0; s < 6; s++) {
      const a = n[s];
      if (_l.x = a.normal.x > 0 ? e.max.x : e.min.x, _l.y = a.normal.y > 0 ? e.max.y : e.min.y, _l.z = a.normal.z > 0 ? e.max.z : e.min.z, a.distanceToPoint(_l) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const n = this.planes;
    for (let s = 0; s < 6; s++)
      if (n[s].distanceToPoint(e) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function ng() {
  let r = null, e = !1, n = null, s = null;
  function a(u, f) {
    n(u, f), s = r.requestAnimationFrame(a);
  }
  return {
    start: function() {
      e !== !0 && n !== null && (s = r.requestAnimationFrame(a), e = !0);
    },
    stop: function() {
      r.cancelAnimationFrame(s), e = !1;
    },
    setAnimationLoop: function(u) {
      n = u;
    },
    setContext: function(u) {
      r = u;
    }
  };
}
function k0(r, e) {
  const n = e.isWebGL2, s = /* @__PURE__ */ new WeakMap();
  function a(m, v) {
    const x = m.array, y = m.usage, S = x.byteLength, w = r.createBuffer();
    r.bindBuffer(v, w), r.bufferData(v, x, y), m.onUploadCallback();
    let M;
    if (x instanceof Float32Array)
      M = r.FLOAT;
    else if (x instanceof Uint16Array)
      if (m.isFloat16BufferAttribute)
        if (n)
          M = r.HALF_FLOAT;
        else
          throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");
      else
        M = r.UNSIGNED_SHORT;
    else if (x instanceof Int16Array)
      M = r.SHORT;
    else if (x instanceof Uint32Array)
      M = r.UNSIGNED_INT;
    else if (x instanceof Int32Array)
      M = r.INT;
    else if (x instanceof Int8Array)
      M = r.BYTE;
    else if (x instanceof Uint8Array)
      M = r.UNSIGNED_BYTE;
    else if (x instanceof Uint8ClampedArray)
      M = r.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + x);
    return {
      buffer: w,
      type: M,
      bytesPerElement: x.BYTES_PER_ELEMENT,
      version: m.version,
      size: S
    };
  }
  function u(m, v, x) {
    const y = v.array, S = v._updateRange, w = v.updateRanges;
    if (r.bindBuffer(x, m), S.count === -1 && w.length === 0 && r.bufferSubData(x, 0, y), w.length !== 0) {
      for (let M = 0, g = w.length; M < g; M++) {
        const _ = w[M];
        n ? r.bufferSubData(
          x,
          _.start * y.BYTES_PER_ELEMENT,
          y,
          _.start,
          _.count
        ) : r.bufferSubData(
          x,
          _.start * y.BYTES_PER_ELEMENT,
          y.subarray(_.start, _.start + _.count)
        );
      }
      v.clearUpdateRanges();
    }
    S.count !== -1 && (n ? r.bufferSubData(
      x,
      S.offset * y.BYTES_PER_ELEMENT,
      y,
      S.offset,
      S.count
    ) : r.bufferSubData(
      x,
      S.offset * y.BYTES_PER_ELEMENT,
      y.subarray(S.offset, S.offset + S.count)
    ), S.count = -1), v.onUploadCallback();
  }
  function f(m) {
    return m.isInterleavedBufferAttribute && (m = m.data), s.get(m);
  }
  function c(m) {
    m.isInterleavedBufferAttribute && (m = m.data);
    const v = s.get(m);
    v && (r.deleteBuffer(v.buffer), s.delete(m));
  }
  function h(m, v) {
    if (m.isGLBufferAttribute) {
      const y = s.get(m);
      (!y || y.version < m.version) && s.set(m, {
        buffer: m.buffer,
        type: m.type,
        bytesPerElement: m.elementSize,
        version: m.version
      });
      return;
    }
    m.isInterleavedBufferAttribute && (m = m.data);
    const x = s.get(m);
    if (x === void 0)
      s.set(m, a(m, v));
    else if (x.version < m.version) {
      if (x.size !== m.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      u(x.buffer, m, v), x.version = m.version;
    }
  }
  return {
    get: f,
    remove: c,
    update: h
  };
}
class Gi extends Yi {
  constructor(e = 1, n = 1, s = 1, a = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: e,
      height: n,
      widthSegments: s,
      heightSegments: a
    };
    const u = e / 2, f = n / 2, c = Math.floor(s), h = Math.floor(a), m = c + 1, v = h + 1, x = e / c, y = n / h, S = [], w = [], M = [], g = [];
    for (let _ = 0; _ < v; _++) {
      const D = _ * y - f;
      for (let T = 0; T < m; T++) {
        const U = T * x - u;
        w.push(U, -D, 0), M.push(0, 0, 1), g.push(T / c), g.push(1 - _ / h);
      }
    }
    for (let _ = 0; _ < h; _++)
      for (let D = 0; D < c; D++) {
        const T = D + m * _, U = D + m * (_ + 1), j = D + 1 + m * (_ + 1), O = D + 1 + m * _;
        S.push(T, U, O), S.push(U, j, O);
      }
    this.setIndex(S), this.setAttribute("position", new Hn(w, 3)), this.setAttribute("normal", new Hn(M, 3)), this.setAttribute("uv", new Hn(g, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Gi(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
var z0 = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, B0 = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, H0 = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, G0 = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, V0 = `#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`, W0 = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, X0 = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, j0 = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, q0 = `#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Y0 = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`, $0 = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, K0 = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Z0 = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Q0 = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, J0 = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, ex = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`, tx = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, nx = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, ix = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, rx = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, sx = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, ox = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`, ax = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`, lx = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, ux = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, cx = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, dx = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, fx = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, hx = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, px = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, mx = "gl_FragColor = linearToOutputTexel( gl_FragColor );", gx = `
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`, _x = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, vx = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, xx = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, yx = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Sx = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Mx = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Ex = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, wx = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Tx = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Ax = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, bx = `#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`, Rx = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Cx = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Px = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Lx = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, Dx = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Nx = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Ux = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Ix = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Fx = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Ox = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, kx = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, zx = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Bx = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Hx = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Gx = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Vx = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Wx = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`, Xx = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`, jx = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, qx = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Yx = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, $x = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Kx = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Zx = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Qx = `#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Jx = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`, ey = `#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`, ty = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`, ny = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, iy = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, ry = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, sy = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, oy = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, ay = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, ly = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, uy = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, cy = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, dy = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, fy = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, hy = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, py = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, my = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, gy = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, _y = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, vy = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, xy = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, yy = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`, Sy = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, My = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Ey = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, wy = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Ty = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Ay = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, by = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Ry = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Cy = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Py = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Ly = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Dy = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, Ny = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, Uy = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Iy = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Fy = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Oy = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const ky = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, zy = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, By = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Hy = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Gy = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Vy = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Wy = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Xy = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`, jy = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, qy = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Yy = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, $y = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Ky = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Zy = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Qy = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Jy = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, eS = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, tS = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, nS = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, iS = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, rS = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, sS = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, oS = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, aS = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, lS = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, uS = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, cS = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, dS = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, fS = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, hS = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, pS = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, mS = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, gS = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, _S = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, mt = {
  alphahash_fragment: z0,
  alphahash_pars_fragment: B0,
  alphamap_fragment: H0,
  alphamap_pars_fragment: G0,
  alphatest_fragment: V0,
  alphatest_pars_fragment: W0,
  aomap_fragment: X0,
  aomap_pars_fragment: j0,
  batching_pars_vertex: q0,
  batching_vertex: Y0,
  begin_vertex: $0,
  beginnormal_vertex: K0,
  bsdfs: Z0,
  iridescence_fragment: Q0,
  bumpmap_pars_fragment: J0,
  clipping_planes_fragment: ex,
  clipping_planes_pars_fragment: tx,
  clipping_planes_pars_vertex: nx,
  clipping_planes_vertex: ix,
  color_fragment: rx,
  color_pars_fragment: sx,
  color_pars_vertex: ox,
  color_vertex: ax,
  common: lx,
  cube_uv_reflection_fragment: ux,
  defaultnormal_vertex: cx,
  displacementmap_pars_vertex: dx,
  displacementmap_vertex: fx,
  emissivemap_fragment: hx,
  emissivemap_pars_fragment: px,
  colorspace_fragment: mx,
  colorspace_pars_fragment: gx,
  envmap_fragment: _x,
  envmap_common_pars_fragment: vx,
  envmap_pars_fragment: xx,
  envmap_pars_vertex: yx,
  envmap_physical_pars_fragment: Dx,
  envmap_vertex: Sx,
  fog_vertex: Mx,
  fog_pars_vertex: Ex,
  fog_fragment: wx,
  fog_pars_fragment: Tx,
  gradientmap_pars_fragment: Ax,
  lightmap_fragment: bx,
  lightmap_pars_fragment: Rx,
  lights_lambert_fragment: Cx,
  lights_lambert_pars_fragment: Px,
  lights_pars_begin: Lx,
  lights_toon_fragment: Nx,
  lights_toon_pars_fragment: Ux,
  lights_phong_fragment: Ix,
  lights_phong_pars_fragment: Fx,
  lights_physical_fragment: Ox,
  lights_physical_pars_fragment: kx,
  lights_fragment_begin: zx,
  lights_fragment_maps: Bx,
  lights_fragment_end: Hx,
  logdepthbuf_fragment: Gx,
  logdepthbuf_pars_fragment: Vx,
  logdepthbuf_pars_vertex: Wx,
  logdepthbuf_vertex: Xx,
  map_fragment: jx,
  map_pars_fragment: qx,
  map_particle_fragment: Yx,
  map_particle_pars_fragment: $x,
  metalnessmap_fragment: Kx,
  metalnessmap_pars_fragment: Zx,
  morphcolor_vertex: Qx,
  morphnormal_vertex: Jx,
  morphtarget_pars_vertex: ey,
  morphtarget_vertex: ty,
  normal_fragment_begin: ny,
  normal_fragment_maps: iy,
  normal_pars_fragment: ry,
  normal_pars_vertex: sy,
  normal_vertex: oy,
  normalmap_pars_fragment: ay,
  clearcoat_normal_fragment_begin: ly,
  clearcoat_normal_fragment_maps: uy,
  clearcoat_pars_fragment: cy,
  iridescence_pars_fragment: dy,
  opaque_fragment: fy,
  packing: hy,
  premultiplied_alpha_fragment: py,
  project_vertex: my,
  dithering_fragment: gy,
  dithering_pars_fragment: _y,
  roughnessmap_fragment: vy,
  roughnessmap_pars_fragment: xy,
  shadowmap_pars_fragment: yy,
  shadowmap_pars_vertex: Sy,
  shadowmap_vertex: My,
  shadowmask_pars_fragment: Ey,
  skinbase_vertex: wy,
  skinning_pars_vertex: Ty,
  skinning_vertex: Ay,
  skinnormal_vertex: by,
  specularmap_fragment: Ry,
  specularmap_pars_fragment: Cy,
  tonemapping_fragment: Py,
  tonemapping_pars_fragment: Ly,
  transmission_fragment: Dy,
  transmission_pars_fragment: Ny,
  uv_pars_fragment: Uy,
  uv_pars_vertex: Iy,
  uv_vertex: Fy,
  worldpos_vertex: Oy,
  background_vert: ky,
  background_frag: zy,
  backgroundCube_vert: By,
  backgroundCube_frag: Hy,
  cube_vert: Gy,
  cube_frag: Vy,
  depth_vert: Wy,
  depth_frag: Xy,
  distanceRGBA_vert: jy,
  distanceRGBA_frag: qy,
  equirect_vert: Yy,
  equirect_frag: $y,
  linedashed_vert: Ky,
  linedashed_frag: Zy,
  meshbasic_vert: Qy,
  meshbasic_frag: Jy,
  meshlambert_vert: eS,
  meshlambert_frag: tS,
  meshmatcap_vert: nS,
  meshmatcap_frag: iS,
  meshnormal_vert: rS,
  meshnormal_frag: sS,
  meshphong_vert: oS,
  meshphong_frag: aS,
  meshphysical_vert: lS,
  meshphysical_frag: uS,
  meshtoon_vert: cS,
  meshtoon_frag: dS,
  points_vert: fS,
  points_frag: hS,
  shadow_vert: pS,
  shadow_frag: mS,
  sprite_vert: gS,
  sprite_frag: _S
}, Pe = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Lt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new vt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new vt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new vt() }
  },
  envmap: {
    envMap: { value: null },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new vt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new vt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new vt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new vt() },
    normalScale: { value: /* @__PURE__ */ new Pt(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new vt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new vt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new vt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new vt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Lt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Lt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new vt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new vt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Lt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new Pt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new vt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new vt() },
    alphaTest: { value: 0 }
  }
}, Ai = {
  basic: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.specularmap,
      Pe.envmap,
      Pe.aomap,
      Pe.lightmap,
      Pe.fog
    ]),
    vertexShader: mt.meshbasic_vert,
    fragmentShader: mt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.specularmap,
      Pe.envmap,
      Pe.aomap,
      Pe.lightmap,
      Pe.emissivemap,
      Pe.bumpmap,
      Pe.normalmap,
      Pe.displacementmap,
      Pe.fog,
      Pe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) }
      }
    ]),
    vertexShader: mt.meshlambert_vert,
    fragmentShader: mt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.specularmap,
      Pe.envmap,
      Pe.aomap,
      Pe.lightmap,
      Pe.emissivemap,
      Pe.bumpmap,
      Pe.normalmap,
      Pe.displacementmap,
      Pe.fog,
      Pe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) },
        specular: { value: /* @__PURE__ */ new Lt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: mt.meshphong_vert,
    fragmentShader: mt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.envmap,
      Pe.aomap,
      Pe.lightmap,
      Pe.emissivemap,
      Pe.bumpmap,
      Pe.normalmap,
      Pe.displacementmap,
      Pe.roughnessmap,
      Pe.metalnessmap,
      Pe.fog,
      Pe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
        // temporary
      }
    ]),
    vertexShader: mt.meshphysical_vert,
    fragmentShader: mt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.aomap,
      Pe.lightmap,
      Pe.emissivemap,
      Pe.bumpmap,
      Pe.normalmap,
      Pe.displacementmap,
      Pe.gradientmap,
      Pe.fog,
      Pe.lights,
      {
        emissive: { value: /* @__PURE__ */ new Lt(0) }
      }
    ]),
    vertexShader: mt.meshtoon_vert,
    fragmentShader: mt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.bumpmap,
      Pe.normalmap,
      Pe.displacementmap,
      Pe.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: mt.meshmatcap_vert,
    fragmentShader: mt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.points,
      Pe.fog
    ]),
    vertexShader: mt.points_vert,
    fragmentShader: mt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: mt.linedashed_vert,
    fragmentShader: mt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.displacementmap
    ]),
    vertexShader: mt.depth_vert,
    fragmentShader: mt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.bumpmap,
      Pe.normalmap,
      Pe.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: mt.meshnormal_vert,
    fragmentShader: mt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.sprite,
      Pe.fog
    ]),
    vertexShader: mt.sprite_vert,
    fragmentShader: mt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new vt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: mt.background_vert,
    fragmentShader: mt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: mt.backgroundCube_vert,
    fragmentShader: mt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: mt.cube_vert,
    fragmentShader: mt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: mt.equirect_vert,
    fragmentShader: mt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.common,
      Pe.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new ae() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: mt.distanceRGBA_vert,
    fragmentShader: mt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Sn([
      Pe.lights,
      Pe.fog,
      {
        color: { value: /* @__PURE__ */ new Lt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: mt.shadow_vert,
    fragmentShader: mt.shadow_frag
  }
};
Ai.physical = {
  uniforms: /* @__PURE__ */ Sn([
    Ai.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new vt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new vt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new Pt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new vt() },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new vt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new vt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Lt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new vt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new vt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new vt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new Pt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new vt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Lt(0) },
      specularColor: { value: /* @__PURE__ */ new Lt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new vt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new vt() },
      anisotropyVector: { value: /* @__PURE__ */ new Pt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new vt() }
    }
  ]),
  vertexShader: mt.meshphysical_vert,
  fragmentShader: mt.meshphysical_frag
};
const vl = { r: 0, b: 0, g: 0 };
function vS(r, e, n, s, a, u, f) {
  const c = new Lt(0);
  let h = u === !0 ? 0 : 1, m, v, x = null, y = 0, S = null;
  function w(g, _) {
    let D = !1, T = _.isScene === !0 ? _.background : null;
    T && T.isTexture && (T = (_.backgroundBlurriness > 0 ? n : e).get(T)), T === null ? M(c, h) : T && T.isColor && (M(T, 1), D = !0);
    const U = r.xr.getEnvironmentBlendMode();
    U === "additive" ? s.buffers.color.setClear(0, 0, 0, 1, f) : U === "alpha-blend" && s.buffers.color.setClear(0, 0, 0, 0, f), (r.autoClear || D) && r.clear(r.autoClearColor, r.autoClearDepth, r.autoClearStencil), T && (T.isCubeTexture || T.mapping === Dl) ? (v === void 0 && (v = new an(
      new Qs(1, 1, 1),
      new ts({
        name: "BackgroundCubeMaterial",
        uniforms: Ks(Ai.backgroundCube.uniforms),
        vertexShader: Ai.backgroundCube.vertexShader,
        fragmentShader: Ai.backgroundCube.fragmentShader,
        side: vn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), v.geometry.deleteAttribute("normal"), v.geometry.deleteAttribute("uv"), v.onBeforeRender = function(j, O, I) {
      this.matrixWorld.copyPosition(I.matrixWorld);
    }, Object.defineProperty(v.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), a.update(v)), v.material.uniforms.envMap.value = T, v.material.uniforms.flipEnvMap.value = T.isCubeTexture && T.isRenderTargetTexture === !1 ? -1 : 1, v.material.uniforms.backgroundBlurriness.value = _.backgroundBlurriness, v.material.uniforms.backgroundIntensity.value = _.backgroundIntensity, v.material.toneMapped = Nt.getTransfer(T.colorSpace) !== Bt, (x !== T || y !== T.version || S !== r.toneMapping) && (v.material.needsUpdate = !0, x = T, y = T.version, S = r.toneMapping), v.layers.enableAll(), g.unshift(v, v.geometry, v.material, 0, 0, null)) : T && T.isTexture && (m === void 0 && (m = new an(
      new Gi(2, 2),
      new ts({
        name: "BackgroundMaterial",
        uniforms: Ks(Ai.background.uniforms),
        vertexShader: Ai.background.vertexShader,
        fragmentShader: Ai.background.fragmentShader,
        side: ji,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), m.geometry.deleteAttribute("normal"), Object.defineProperty(m.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), a.update(m)), m.material.uniforms.t2D.value = T, m.material.uniforms.backgroundIntensity.value = _.backgroundIntensity, m.material.toneMapped = Nt.getTransfer(T.colorSpace) !== Bt, T.matrixAutoUpdate === !0 && T.updateMatrix(), m.material.uniforms.uvTransform.value.copy(T.matrix), (x !== T || y !== T.version || S !== r.toneMapping) && (m.material.needsUpdate = !0, x = T, y = T.version, S = r.toneMapping), m.layers.enableAll(), g.unshift(m, m.geometry, m.material, 0, 0, null));
  }
  function M(g, _) {
    g.getRGB(vl, Qm(r)), s.buffers.color.setClear(vl.r, vl.g, vl.b, _, f);
  }
  return {
    getClearColor: function() {
      return c;
    },
    setClearColor: function(g, _ = 1) {
      c.set(g), h = _, M(c, h);
    },
    getClearAlpha: function() {
      return h;
    },
    setClearAlpha: function(g) {
      h = g, M(c, h);
    },
    render: w
  };
}
function xS(r, e, n, s) {
  const a = r.getParameter(r.MAX_VERTEX_ATTRIBS), u = s.isWebGL2 ? null : e.get("OES_vertex_array_object"), f = s.isWebGL2 || u !== null, c = {}, h = g(null);
  let m = h, v = !1;
  function x(k, q, ne, ce, W) {
    let Y = !1;
    if (f) {
      const H = M(ce, ne, q);
      m !== H && (m = H, S(m.object)), Y = _(k, ce, ne, W), Y && D(k, ce, ne, W);
    } else {
      const H = q.wireframe === !0;
      (m.geometry !== ce.id || m.program !== ne.id || m.wireframe !== H) && (m.geometry = ce.id, m.program = ne.id, m.wireframe = H, Y = !0);
    }
    W !== null && n.update(W, r.ELEMENT_ARRAY_BUFFER), (Y || v) && (v = !1, ue(k, q, ne, ce), W !== null && r.bindBuffer(r.ELEMENT_ARRAY_BUFFER, n.get(W).buffer));
  }
  function y() {
    return s.isWebGL2 ? r.createVertexArray() : u.createVertexArrayOES();
  }
  function S(k) {
    return s.isWebGL2 ? r.bindVertexArray(k) : u.bindVertexArrayOES(k);
  }
  function w(k) {
    return s.isWebGL2 ? r.deleteVertexArray(k) : u.deleteVertexArrayOES(k);
  }
  function M(k, q, ne) {
    const ce = ne.wireframe === !0;
    let W = c[k.id];
    W === void 0 && (W = {}, c[k.id] = W);
    let Y = W[q.id];
    Y === void 0 && (Y = {}, W[q.id] = Y);
    let H = Y[ce];
    return H === void 0 && (H = g(y()), Y[ce] = H), H;
  }
  function g(k) {
    const q = [], ne = [], ce = [];
    for (let W = 0; W < a; W++)
      q[W] = 0, ne[W] = 0, ce[W] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: q,
      enabledAttributes: ne,
      attributeDivisors: ce,
      object: k,
      attributes: {},
      index: null
    };
  }
  function _(k, q, ne, ce) {
    const W = m.attributes, Y = q.attributes;
    let H = 0;
    const L = ne.getAttributes();
    for (const F in L)
      if (L[F].location >= 0) {
        const ee = W[F];
        let pe = Y[F];
        if (pe === void 0 && (F === "instanceMatrix" && k.instanceMatrix && (pe = k.instanceMatrix), F === "instanceColor" && k.instanceColor && (pe = k.instanceColor)), ee === void 0 || ee.attribute !== pe || pe && ee.data !== pe.data) return !0;
        H++;
      }
    return m.attributesNum !== H || m.index !== ce;
  }
  function D(k, q, ne, ce) {
    const W = {}, Y = q.attributes;
    let H = 0;
    const L = ne.getAttributes();
    for (const F in L)
      if (L[F].location >= 0) {
        let ee = Y[F];
        ee === void 0 && (F === "instanceMatrix" && k.instanceMatrix && (ee = k.instanceMatrix), F === "instanceColor" && k.instanceColor && (ee = k.instanceColor));
        const pe = {};
        pe.attribute = ee, ee && ee.data && (pe.data = ee.data), W[F] = pe, H++;
      }
    m.attributes = W, m.attributesNum = H, m.index = ce;
  }
  function T() {
    const k = m.newAttributes;
    for (let q = 0, ne = k.length; q < ne; q++)
      k[q] = 0;
  }
  function U(k) {
    j(k, 0);
  }
  function j(k, q) {
    const ne = m.newAttributes, ce = m.enabledAttributes, W = m.attributeDivisors;
    ne[k] = 1, ce[k] === 0 && (r.enableVertexAttribArray(k), ce[k] = 1), W[k] !== q && ((s.isWebGL2 ? r : e.get("ANGLE_instanced_arrays"))[s.isWebGL2 ? "vertexAttribDivisor" : "vertexAttribDivisorANGLE"](k, q), W[k] = q);
  }
  function O() {
    const k = m.newAttributes, q = m.enabledAttributes;
    for (let ne = 0, ce = q.length; ne < ce; ne++)
      q[ne] !== k[ne] && (r.disableVertexAttribArray(ne), q[ne] = 0);
  }
  function I(k, q, ne, ce, W, Y, H) {
    H === !0 ? r.vertexAttribIPointer(k, q, ne, W, Y) : r.vertexAttribPointer(k, q, ne, ce, W, Y);
  }
  function ue(k, q, ne, ce) {
    if (s.isWebGL2 === !1 && (k.isInstancedMesh || ce.isInstancedBufferGeometry) && e.get("ANGLE_instanced_arrays") === null)
      return;
    T();
    const W = ce.attributes, Y = ne.getAttributes(), H = q.defaultAttributeValues;
    for (const L in Y) {
      const F = Y[L];
      if (F.location >= 0) {
        let G = W[L];
        if (G === void 0 && (L === "instanceMatrix" && k.instanceMatrix && (G = k.instanceMatrix), L === "instanceColor" && k.instanceColor && (G = k.instanceColor)), G !== void 0) {
          const ee = G.normalized, pe = G.itemSize, Me = n.get(G);
          if (Me === void 0) continue;
          const Te = Me.buffer, Ce = Me.type, Ue = Me.bytesPerElement, ke = s.isWebGL2 === !0 && (Ce === r.INT || Ce === r.UNSIGNED_INT || G.gpuType === Im);
          if (G.isInterleavedBufferAttribute) {
            const ut = G.data, te = ut.stride, Ot = G.offset;
            if (ut.isInstancedInterleavedBuffer) {
              for (let Ke = 0; Ke < F.locationSize; Ke++)
                j(F.location + Ke, ut.meshPerAttribute);
              k.isInstancedMesh !== !0 && ce._maxInstanceCount === void 0 && (ce._maxInstanceCount = ut.meshPerAttribute * ut.count);
            } else
              for (let Ke = 0; Ke < F.locationSize; Ke++)
                U(F.location + Ke);
            r.bindBuffer(r.ARRAY_BUFFER, Te);
            for (let Ke = 0; Ke < F.locationSize; Ke++)
              I(
                F.location + Ke,
                pe / F.locationSize,
                Ce,
                ee,
                te * Ue,
                (Ot + pe / F.locationSize * Ke) * Ue,
                ke
              );
          } else {
            if (G.isInstancedBufferAttribute) {
              for (let ut = 0; ut < F.locationSize; ut++)
                j(F.location + ut, G.meshPerAttribute);
              k.isInstancedMesh !== !0 && ce._maxInstanceCount === void 0 && (ce._maxInstanceCount = G.meshPerAttribute * G.count);
            } else
              for (let ut = 0; ut < F.locationSize; ut++)
                U(F.location + ut);
            r.bindBuffer(r.ARRAY_BUFFER, Te);
            for (let ut = 0; ut < F.locationSize; ut++)
              I(
                F.location + ut,
                pe / F.locationSize,
                Ce,
                ee,
                pe * Ue,
                pe / F.locationSize * ut * Ue,
                ke
              );
          }
        } else if (H !== void 0) {
          const ee = H[L];
          if (ee !== void 0)
            switch (ee.length) {
              case 2:
                r.vertexAttrib2fv(F.location, ee);
                break;
              case 3:
                r.vertexAttrib3fv(F.location, ee);
                break;
              case 4:
                r.vertexAttrib4fv(F.location, ee);
                break;
              default:
                r.vertexAttrib1fv(F.location, ee);
            }
        }
      }
    }
    O();
  }
  function b() {
    K();
    for (const k in c) {
      const q = c[k];
      for (const ne in q) {
        const ce = q[ne];
        for (const W in ce)
          w(ce[W].object), delete ce[W];
        delete q[ne];
      }
      delete c[k];
    }
  }
  function C(k) {
    if (c[k.id] === void 0) return;
    const q = c[k.id];
    for (const ne in q) {
      const ce = q[ne];
      for (const W in ce)
        w(ce[W].object), delete ce[W];
      delete q[ne];
    }
    delete c[k.id];
  }
  function X(k) {
    for (const q in c) {
      const ne = c[q];
      if (ne[k.id] === void 0) continue;
      const ce = ne[k.id];
      for (const W in ce)
        w(ce[W].object), delete ce[W];
      delete ne[k.id];
    }
  }
  function K() {
    de(), v = !0, m !== h && (m = h, S(m.object));
  }
  function de() {
    h.geometry = null, h.program = null, h.wireframe = !1;
  }
  return {
    setup: x,
    reset: K,
    resetDefaultState: de,
    dispose: b,
    releaseStatesOfGeometry: C,
    releaseStatesOfProgram: X,
    initAttributes: T,
    enableAttribute: U,
    disableUnusedAttributes: O
  };
}
function yS(r, e, n, s) {
  const a = s.isWebGL2;
  let u;
  function f(v) {
    u = v;
  }
  function c(v, x) {
    r.drawArrays(u, v, x), n.update(x, u, 1);
  }
  function h(v, x, y) {
    if (y === 0) return;
    let S, w;
    if (a)
      S = r, w = "drawArraysInstanced";
    else if (S = e.get("ANGLE_instanced_arrays"), w = "drawArraysInstancedANGLE", S === null) {
      console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
      return;
    }
    S[w](u, v, x, y), n.update(x, u, y);
  }
  function m(v, x, y) {
    if (y === 0) return;
    const S = e.get("WEBGL_multi_draw");
    if (S === null)
      for (let w = 0; w < y; w++)
        this.render(v[w], x[w]);
    else {
      S.multiDrawArraysWEBGL(u, v, 0, x, 0, y);
      let w = 0;
      for (let M = 0; M < y; M++)
        w += x[M];
      n.update(w, u, 1);
    }
  }
  this.setMode = f, this.render = c, this.renderInstances = h, this.renderMultiDraw = m;
}
function SS(r, e, n) {
  let s;
  function a() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const I = e.get("EXT_texture_filter_anisotropic");
      s = r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function u(I) {
    if (I === "highp") {
      if (r.getShaderPrecisionFormat(r.VERTEX_SHADER, r.HIGH_FLOAT).precision > 0 && r.getShaderPrecisionFormat(r.FRAGMENT_SHADER, r.HIGH_FLOAT).precision > 0)
        return "highp";
      I = "mediump";
    }
    return I === "mediump" && r.getShaderPrecisionFormat(r.VERTEX_SHADER, r.MEDIUM_FLOAT).precision > 0 && r.getShaderPrecisionFormat(r.FRAGMENT_SHADER, r.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  const f = typeof WebGL2RenderingContext < "u" && r.constructor.name === "WebGL2RenderingContext";
  let c = n.precision !== void 0 ? n.precision : "highp";
  const h = u(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const m = f || e.has("WEBGL_draw_buffers"), v = n.logarithmicDepthBuffer === !0, x = r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS), y = r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS), S = r.getParameter(r.MAX_TEXTURE_SIZE), w = r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE), M = r.getParameter(r.MAX_VERTEX_ATTRIBS), g = r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS), _ = r.getParameter(r.MAX_VARYING_VECTORS), D = r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS), T = y > 0, U = f || e.has("OES_texture_float"), j = T && U, O = f ? r.getParameter(r.MAX_SAMPLES) : 0;
  return {
    isWebGL2: f,
    drawBuffers: m,
    getMaxAnisotropy: a,
    getMaxPrecision: u,
    precision: c,
    logarithmicDepthBuffer: v,
    maxTextures: x,
    maxVertexTextures: y,
    maxTextureSize: S,
    maxCubemapSize: w,
    maxAttributes: M,
    maxVertexUniforms: g,
    maxVaryings: _,
    maxFragmentUniforms: D,
    vertexTextures: T,
    floatFragmentTextures: U,
    floatVertexTextures: j,
    maxSamples: O
  };
}
function MS(r) {
  const e = this;
  let n = null, s = 0, a = !1, u = !1;
  const f = new jr(), c = new vt(), h = { value: null, needsUpdate: !1 };
  this.uniform = h, this.numPlanes = 0, this.numIntersection = 0, this.init = function(x, y) {
    const S = x.length !== 0 || y || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    s !== 0 || a;
    return a = y, s = x.length, S;
  }, this.beginShadows = function() {
    u = !0, v(null);
  }, this.endShadows = function() {
    u = !1;
  }, this.setGlobalState = function(x, y) {
    n = v(x, y, 0);
  }, this.setState = function(x, y, S) {
    const w = x.clippingPlanes, M = x.clipIntersection, g = x.clipShadows, _ = r.get(x);
    if (!a || w === null || w.length === 0 || u && !g)
      u ? v(null) : m();
    else {
      const D = u ? 0 : s, T = D * 4;
      let U = _.clippingState || null;
      h.value = U, U = v(w, y, T, S);
      for (let j = 0; j !== T; ++j)
        U[j] = n[j];
      _.clippingState = U, this.numIntersection = M ? this.numPlanes : 0, this.numPlanes += D;
    }
  };
  function m() {
    h.value !== n && (h.value = n, h.needsUpdate = s > 0), e.numPlanes = s, e.numIntersection = 0;
  }
  function v(x, y, S, w) {
    const M = x !== null ? x.length : 0;
    let g = null;
    if (M !== 0) {
      if (g = h.value, w !== !0 || g === null) {
        const _ = S + M * 4, D = y.matrixWorldInverse;
        c.getNormalMatrix(D), (g === null || g.length < _) && (g = new Float32Array(_));
        for (let T = 0, U = S; T !== M; ++T, U += 4)
          f.copy(x[T]).applyMatrix4(D, c), f.normal.toArray(g, U), g[U + 3] = f.constant;
      }
      h.value = g, h.needsUpdate = !0;
    }
    return e.numPlanes = M, e.numIntersection = 0, g;
  }
}
function ES(r) {
  let e = /* @__PURE__ */ new WeakMap();
  function n(f, c) {
    return c === ed ? f.mapping = qs : c === td && (f.mapping = Ys), f;
  }
  function s(f) {
    if (f && f.isTexture) {
      const c = f.mapping;
      if (c === ed || c === td)
        if (e.has(f)) {
          const h = e.get(f).texture;
          return n(h, f.mapping);
        } else {
          const h = f.image;
          if (h && h.height > 0) {
            const m = new I0(h.height / 2);
            return m.fromEquirectangularTexture(r, f), e.set(f, m), f.addEventListener("dispose", a), n(m.texture, f.mapping);
          } else
            return null;
        }
    }
    return f;
  }
  function a(f) {
    const c = f.target;
    c.removeEventListener("dispose", a);
    const h = e.get(c);
    h !== void 0 && (e.delete(c), h.dispose());
  }
  function u() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: s,
    dispose: u
  };
}
class wS extends Jm {
  constructor(e = -1, n = 1, s = 1, a = -1, u = 0.1, f = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = n, this.top = s, this.bottom = a, this.near = u, this.far = f, this.updateProjectionMatrix();
  }
  copy(e, n) {
    return super.copy(e, n), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, n, s, a, u, f) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = n, this.view.offsetX = s, this.view.offsetY = a, this.view.width = u, this.view.height = f, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), n = (this.top - this.bottom) / (2 * this.zoom), s = (this.right + this.left) / 2, a = (this.top + this.bottom) / 2;
    let u = s - e, f = s + e, c = a + n, h = a - n;
    if (this.view !== null && this.view.enabled) {
      const m = (this.right - this.left) / this.view.fullWidth / this.zoom, v = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      u += m * this.view.offsetX, f = u + m * this.view.width, c -= v * this.view.offsetY, h = c - v * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(u, f, c, h, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const n = super.toJSON(e);
    return n.object.zoom = this.zoom, n.object.left = this.left, n.object.right = this.right, n.object.top = this.top, n.object.bottom = this.bottom, n.object.near = this.near, n.object.far = this.far, this.view !== null && (n.object.view = Object.assign({}, this.view)), n;
  }
}
const Gs = 4, Zp = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], $r = 20, jc = /* @__PURE__ */ new wS(), Qp = /* @__PURE__ */ new Lt();
let qc = null, Yc = 0, $c = 0;
const qr = (1 + Math.sqrt(5)) / 2, Hs = 1 / qr, Jp = [
  /* @__PURE__ */ new ae(1, 1, 1),
  /* @__PURE__ */ new ae(-1, 1, 1),
  /* @__PURE__ */ new ae(1, 1, -1),
  /* @__PURE__ */ new ae(-1, 1, -1),
  /* @__PURE__ */ new ae(0, qr, Hs),
  /* @__PURE__ */ new ae(0, qr, -Hs),
  /* @__PURE__ */ new ae(Hs, 0, qr),
  /* @__PURE__ */ new ae(-Hs, 0, qr),
  /* @__PURE__ */ new ae(qr, Hs, 0),
  /* @__PURE__ */ new ae(-qr, Hs, 0)
];
class em {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   */
  fromScene(e, n = 0, s = 0.1, a = 100) {
    qc = this._renderer.getRenderTarget(), Yc = this._renderer.getActiveCubeFace(), $c = this._renderer.getActiveMipmapLevel(), this._setSize(256);
    const u = this._allocateTargets();
    return u.depthBuffer = !0, this._sceneToCubeUV(e, s, a, u), n > 0 && this._blur(u, 0, 0, n), this._applyPMREM(u), this._cleanup(u), u;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   */
  fromEquirectangular(e, n = null) {
    return this._fromTexture(e, n);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   */
  fromCubemap(e, n = null) {
    return this._fromTexture(e, n);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = im(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = nm(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodPlanes.length; e++)
      this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(qc, Yc, $c), e.scissorTest = !1, xl(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, n) {
    e.mapping === qs || e.mapping === Ys ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), qc = this._renderer.getRenderTarget(), Yc = this._renderer.getActiveCubeFace(), $c = this._renderer.getActiveMipmapLevel();
    const s = n || this._allocateTargets();
    return this._textureToCubeUV(e, s), this._applyPMREM(s), this._cleanup(s), s;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), n = 4 * this._cubeSize, s = {
      magFilter: Jn,
      minFilter: Jn,
      generateMipmaps: !1,
      type: jo,
      format: _i,
      colorSpace: qi,
      depthBuffer: !1
    }, a = tm(e, n, s);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== n) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = tm(e, n, s);
      const { _lodMax: u } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = TS(u)), this._blurMaterial = AS(u, e, n);
    }
    return a;
  }
  _compileMaterial(e) {
    const n = new an(this._lodPlanes[0], e);
    this._renderer.compile(n, jc);
  }
  _sceneToCubeUV(e, n, s, a) {
    const c = new ei(90, 1, n, s), h = [1, -1, 1, 1, 1, 1], m = [1, 1, 1, -1, -1, -1], v = this._renderer, x = v.autoClear, y = v.toneMapping;
    v.getClearColor(Qp), v.toneMapping = Xi, v.autoClear = !1;
    const S = new Qn({
      name: "PMREM.Background",
      side: vn,
      depthWrite: !1,
      depthTest: !1
    }), w = new an(new Qs(), S);
    let M = !1;
    const g = e.background;
    g ? g.isColor && (S.color.copy(g), e.background = null, M = !0) : (S.color.copy(Qp), M = !0);
    for (let _ = 0; _ < 6; _++) {
      const D = _ % 3;
      D === 0 ? (c.up.set(0, h[_], 0), c.lookAt(m[_], 0, 0)) : D === 1 ? (c.up.set(0, 0, h[_]), c.lookAt(0, m[_], 0)) : (c.up.set(0, h[_], 0), c.lookAt(0, 0, m[_]));
      const T = this._cubeSize;
      xl(a, D * T, _ > 2 ? T : 0, T, T), v.setRenderTarget(a), M && v.render(w, c), v.render(e, c);
    }
    w.geometry.dispose(), w.material.dispose(), v.toneMapping = y, v.autoClear = x, e.background = g;
  }
  _textureToCubeUV(e, n) {
    const s = this._renderer, a = e.mapping === qs || e.mapping === Ys;
    a ? (this._cubemapMaterial === null && (this._cubemapMaterial = im()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = nm());
    const u = a ? this._cubemapMaterial : this._equirectMaterial, f = new an(this._lodPlanes[0], u), c = u.uniforms;
    c.envMap.value = e;
    const h = this._cubeSize;
    xl(n, 0, 0, 3 * h, 2 * h), s.setRenderTarget(n), s.render(f, jc);
  }
  _applyPMREM(e) {
    const n = this._renderer, s = n.autoClear;
    n.autoClear = !1;
    for (let a = 1; a < this._lodPlanes.length; a++) {
      const u = Math.sqrt(this._sigmas[a] * this._sigmas[a] - this._sigmas[a - 1] * this._sigmas[a - 1]), f = Jp[(a - 1) % Jp.length];
      this._blur(e, a - 1, a, u, f);
    }
    n.autoClear = s;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   */
  _blur(e, n, s, a, u) {
    const f = this._pingPongRenderTarget;
    this._halfBlur(
      e,
      f,
      n,
      s,
      a,
      "latitudinal",
      u
    ), this._halfBlur(
      f,
      e,
      s,
      s,
      a,
      "longitudinal",
      u
    );
  }
  _halfBlur(e, n, s, a, u, f, c) {
    const h = this._renderer, m = this._blurMaterial;
    f !== "latitudinal" && f !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const v = 3, x = new an(this._lodPlanes[a], m), y = m.uniforms, S = this._sizeLods[s] - 1, w = isFinite(u) ? Math.PI / (2 * S) : 2 * Math.PI / (2 * $r - 1), M = u / w, g = isFinite(u) ? 1 + Math.floor(v * M) : $r;
    g > $r && console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$r}`);
    const _ = [];
    let D = 0;
    for (let I = 0; I < $r; ++I) {
      const ue = I / M, b = Math.exp(-ue * ue / 2);
      _.push(b), I === 0 ? D += b : I < g && (D += 2 * b);
    }
    for (let I = 0; I < _.length; I++)
      _[I] = _[I] / D;
    y.envMap.value = e.texture, y.samples.value = g, y.weights.value = _, y.latitudinal.value = f === "latitudinal", c && (y.poleAxis.value = c);
    const { _lodMax: T } = this;
    y.dTheta.value = w, y.mipInt.value = T - s;
    const U = this._sizeLods[a], j = 3 * U * (a > T - Gs ? a - T + Gs : 0), O = 4 * (this._cubeSize - U);
    xl(n, j, O, 3 * U, 2 * U), h.setRenderTarget(n), h.render(x, jc);
  }
}
function TS(r) {
  const e = [], n = [], s = [];
  let a = r;
  const u = r - Gs + 1 + Zp.length;
  for (let f = 0; f < u; f++) {
    const c = Math.pow(2, a);
    n.push(c);
    let h = 1 / c;
    f > r - Gs ? h = Zp[f - r + Gs - 1] : f === 0 && (h = 0), s.push(h);
    const m = 1 / (c - 2), v = -m, x = 1 + m, y = [v, v, x, v, x, x, v, v, x, x, v, x], S = 6, w = 6, M = 3, g = 2, _ = 1, D = new Float32Array(M * w * S), T = new Float32Array(g * w * S), U = new Float32Array(_ * w * S);
    for (let O = 0; O < S; O++) {
      const I = O % 3 * 2 / 3 - 1, ue = O > 2 ? 0 : -1, b = [
        I,
        ue,
        0,
        I + 2 / 3,
        ue,
        0,
        I + 2 / 3,
        ue + 1,
        0,
        I,
        ue,
        0,
        I + 2 / 3,
        ue + 1,
        0,
        I,
        ue + 1,
        0
      ];
      D.set(b, M * w * O), T.set(y, g * w * O);
      const C = [O, O, O, O, O, O];
      U.set(C, _ * w * O);
    }
    const j = new Yi();
    j.setAttribute("position", new bi(D, M)), j.setAttribute("uv", new bi(T, g)), j.setAttribute("faceIndex", new bi(U, _)), e.push(j), a > Gs && a--;
  }
  return { lodPlanes: e, sizeLods: n, sigmas: s };
}
function tm(r, e, n) {
  const s = new es(r, e, n);
  return s.texture.mapping = Dl, s.texture.name = "PMREM.cubeUv", s.scissorTest = !0, s;
}
function xl(r, e, n, s, a) {
  r.viewport.set(e, n, s, a), r.scissor.set(e, n, s, a);
}
function AS(r, e, n) {
  const s = new Float32Array($r), a = new ae(0, 1, 0);
  return new ts({
    name: "SphericalGaussianBlur",
    defines: {
      n: $r,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / n,
      CUBEUV_MAX_MIP: `${r}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: s },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: a }
    },
    vertexShader: xd(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: Mr,
    depthTest: !1,
    depthWrite: !1
  });
}
function nm() {
  return new ts({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: xd(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: Mr,
    depthTest: !1,
    depthWrite: !1
  });
}
function im() {
  return new ts({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: xd(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: Mr,
    depthTest: !1,
    depthWrite: !1
  });
}
function xd() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function bS(r) {
  let e = /* @__PURE__ */ new WeakMap(), n = null;
  function s(c) {
    if (c && c.isTexture) {
      const h = c.mapping, m = h === ed || h === td, v = h === qs || h === Ys;
      if (m || v)
        if (c.isRenderTargetTexture && c.needsPMREMUpdate === !0) {
          c.needsPMREMUpdate = !1;
          let x = e.get(c);
          return n === null && (n = new em(r)), x = m ? n.fromEquirectangular(c, x) : n.fromCubemap(c, x), e.set(c, x), x.texture;
        } else {
          if (e.has(c))
            return e.get(c).texture;
          {
            const x = c.image;
            if (m && x && x.height > 0 || v && x && a(x)) {
              n === null && (n = new em(r));
              const y = m ? n.fromEquirectangular(c) : n.fromCubemap(c);
              return e.set(c, y), c.addEventListener("dispose", u), y.texture;
            } else
              return null;
          }
        }
    }
    return c;
  }
  function a(c) {
    let h = 0;
    const m = 6;
    for (let v = 0; v < m; v++)
      c[v] !== void 0 && h++;
    return h === m;
  }
  function u(c) {
    const h = c.target;
    h.removeEventListener("dispose", u);
    const m = e.get(h);
    m !== void 0 && (e.delete(h), m.dispose());
  }
  function f() {
    e = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
  }
  return {
    get: s,
    dispose: f
  };
}
function RS(r) {
  const e = {};
  function n(s) {
    if (e[s] !== void 0)
      return e[s];
    let a;
    switch (s) {
      case "WEBGL_depth_texture":
        a = r.getExtension("WEBGL_depth_texture") || r.getExtension("MOZ_WEBGL_depth_texture") || r.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        a = r.getExtension("EXT_texture_filter_anisotropic") || r.getExtension("MOZ_EXT_texture_filter_anisotropic") || r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        a = r.getExtension("WEBGL_compressed_texture_s3tc") || r.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        a = r.getExtension("WEBGL_compressed_texture_pvrtc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        a = r.getExtension(s);
    }
    return e[s] = a, a;
  }
  return {
    has: function(s) {
      return n(s) !== null;
    },
    init: function(s) {
      s.isWebGL2 ? (n("EXT_color_buffer_float"), n("WEBGL_clip_cull_distance")) : (n("WEBGL_depth_texture"), n("OES_texture_float"), n("OES_texture_half_float"), n("OES_texture_half_float_linear"), n("OES_standard_derivatives"), n("OES_element_index_uint"), n("OES_vertex_array_object"), n("ANGLE_instanced_arrays")), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float"), n("WEBGL_multisampled_render_to_texture");
    },
    get: function(s) {
      const a = n(s);
      return a === null && console.warn("THREE.WebGLRenderer: " + s + " extension not supported."), a;
    }
  };
}
function CS(r, e, n, s) {
  const a = {}, u = /* @__PURE__ */ new WeakMap();
  function f(x) {
    const y = x.target;
    y.index !== null && e.remove(y.index);
    for (const w in y.attributes)
      e.remove(y.attributes[w]);
    for (const w in y.morphAttributes) {
      const M = y.morphAttributes[w];
      for (let g = 0, _ = M.length; g < _; g++)
        e.remove(M[g]);
    }
    y.removeEventListener("dispose", f), delete a[y.id];
    const S = u.get(y);
    S && (e.remove(S), u.delete(y)), s.releaseStatesOfGeometry(y), y.isInstancedBufferGeometry === !0 && delete y._maxInstanceCount, n.memory.geometries--;
  }
  function c(x, y) {
    return a[y.id] === !0 || (y.addEventListener("dispose", f), a[y.id] = !0, n.memory.geometries++), y;
  }
  function h(x) {
    const y = x.attributes;
    for (const w in y)
      e.update(y[w], r.ARRAY_BUFFER);
    const S = x.morphAttributes;
    for (const w in S) {
      const M = S[w];
      for (let g = 0, _ = M.length; g < _; g++)
        e.update(M[g], r.ARRAY_BUFFER);
    }
  }
  function m(x) {
    const y = [], S = x.index, w = x.attributes.position;
    let M = 0;
    if (S !== null) {
      const D = S.array;
      M = S.version;
      for (let T = 0, U = D.length; T < U; T += 3) {
        const j = D[T + 0], O = D[T + 1], I = D[T + 2];
        y.push(j, O, O, I, I, j);
      }
    } else if (w !== void 0) {
      const D = w.array;
      M = w.version;
      for (let T = 0, U = D.length / 3 - 1; T < U; T += 3) {
        const j = T + 0, O = T + 1, I = T + 2;
        y.push(j, O, O, I, I, j);
      }
    } else
      return;
    const g = new (Wm(y) ? Zm : Km)(y, 1);
    g.version = M;
    const _ = u.get(x);
    _ && e.remove(_), u.set(x, g);
  }
  function v(x) {
    const y = u.get(x);
    if (y) {
      const S = x.index;
      S !== null && y.version < S.version && m(x);
    } else
      m(x);
    return u.get(x);
  }
  return {
    get: c,
    update: h,
    getWireframeAttribute: v
  };
}
function PS(r, e, n, s) {
  const a = s.isWebGL2;
  let u;
  function f(S) {
    u = S;
  }
  let c, h;
  function m(S) {
    c = S.type, h = S.bytesPerElement;
  }
  function v(S, w) {
    r.drawElements(u, w, c, S * h), n.update(w, u, 1);
  }
  function x(S, w, M) {
    if (M === 0) return;
    let g, _;
    if (a)
      g = r, _ = "drawElementsInstanced";
    else if (g = e.get("ANGLE_instanced_arrays"), _ = "drawElementsInstancedANGLE", g === null) {
      console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
      return;
    }
    g[_](u, w, c, S * h, M), n.update(w, u, M);
  }
  function y(S, w, M) {
    if (M === 0) return;
    const g = e.get("WEBGL_multi_draw");
    if (g === null)
      for (let _ = 0; _ < M; _++)
        this.render(S[_] / h, w[_]);
    else {
      g.multiDrawElementsWEBGL(u, w, 0, c, S, 0, M);
      let _ = 0;
      for (let D = 0; D < M; D++)
        _ += w[D];
      n.update(_, u, 1);
    }
  }
  this.setMode = f, this.setIndex = m, this.render = v, this.renderInstances = x, this.renderMultiDraw = y;
}
function LS(r) {
  const e = {
    geometries: 0,
    textures: 0
  }, n = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function s(u, f, c) {
    switch (n.calls++, f) {
      case r.TRIANGLES:
        n.triangles += c * (u / 3);
        break;
      case r.LINES:
        n.lines += c * (u / 2);
        break;
      case r.LINE_STRIP:
        n.lines += c * (u - 1);
        break;
      case r.LINE_LOOP:
        n.lines += c * u;
        break;
      case r.POINTS:
        n.points += c * u;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", f);
        break;
    }
  }
  function a() {
    n.calls = 0, n.triangles = 0, n.points = 0, n.lines = 0;
  }
  return {
    memory: e,
    render: n,
    programs: null,
    autoReset: !0,
    reset: a,
    update: s
  };
}
function DS(r, e) {
  return r[0] - e[0];
}
function NS(r, e) {
  return Math.abs(e[1]) - Math.abs(r[1]);
}
function US(r, e, n) {
  const s = {}, a = new Float32Array(8), u = /* @__PURE__ */ new WeakMap(), f = new cn(), c = [];
  for (let m = 0; m < 8; m++)
    c[m] = [m, 0];
  function h(m, v, x) {
    const y = m.morphTargetInfluences;
    if (e.isWebGL2 === !0) {
      const S = v.morphAttributes.position || v.morphAttributes.normal || v.morphAttributes.color, w = S !== void 0 ? S.length : 0;
      let M = u.get(v);
      if (M === void 0 || M.count !== w) {
        let k = function() {
          K.dispose(), u.delete(v), v.removeEventListener("dispose", k);
        };
        M !== void 0 && M.texture.dispose();
        const D = v.morphAttributes.position !== void 0, T = v.morphAttributes.normal !== void 0, U = v.morphAttributes.color !== void 0, j = v.morphAttributes.position || [], O = v.morphAttributes.normal || [], I = v.morphAttributes.color || [];
        let ue = 0;
        D === !0 && (ue = 1), T === !0 && (ue = 2), U === !0 && (ue = 3);
        let b = v.attributes.position.count * ue, C = 1;
        b > e.maxTextureSize && (C = Math.ceil(b / e.maxTextureSize), b = e.maxTextureSize);
        const X = new Float32Array(b * C * 4 * w), K = new qm(X, b, C, w);
        K.type = Sr, K.needsUpdate = !0;
        const de = ue * 4;
        for (let q = 0; q < w; q++) {
          const ne = j[q], ce = O[q], W = I[q], Y = b * C * 4 * q;
          for (let H = 0; H < ne.count; H++) {
            const L = H * de;
            D === !0 && (f.fromBufferAttribute(ne, H), X[Y + L + 0] = f.x, X[Y + L + 1] = f.y, X[Y + L + 2] = f.z, X[Y + L + 3] = 0), T === !0 && (f.fromBufferAttribute(ce, H), X[Y + L + 4] = f.x, X[Y + L + 5] = f.y, X[Y + L + 6] = f.z, X[Y + L + 7] = 0), U === !0 && (f.fromBufferAttribute(W, H), X[Y + L + 8] = f.x, X[Y + L + 9] = f.y, X[Y + L + 10] = f.z, X[Y + L + 11] = W.itemSize === 4 ? f.w : 1);
          }
        }
        M = {
          count: w,
          texture: K,
          size: new Pt(b, C)
        }, u.set(v, M), v.addEventListener("dispose", k);
      }
      let g = 0;
      for (let D = 0; D < y.length; D++)
        g += y[D];
      const _ = v.morphTargetsRelative ? 1 : 1 - g;
      x.getUniforms().setValue(r, "morphTargetBaseInfluence", _), x.getUniforms().setValue(r, "morphTargetInfluences", y), x.getUniforms().setValue(r, "morphTargetsTexture", M.texture, n), x.getUniforms().setValue(r, "morphTargetsTextureSize", M.size);
    } else {
      const S = y === void 0 ? 0 : y.length;
      let w = s[v.id];
      if (w === void 0 || w.length !== S) {
        w = [];
        for (let T = 0; T < S; T++)
          w[T] = [T, 0];
        s[v.id] = w;
      }
      for (let T = 0; T < S; T++) {
        const U = w[T];
        U[0] = T, U[1] = y[T];
      }
      w.sort(NS);
      for (let T = 0; T < 8; T++)
        T < S && w[T][1] ? (c[T][0] = w[T][0], c[T][1] = w[T][1]) : (c[T][0] = Number.MAX_SAFE_INTEGER, c[T][1] = 0);
      c.sort(DS);
      const M = v.morphAttributes.position, g = v.morphAttributes.normal;
      let _ = 0;
      for (let T = 0; T < 8; T++) {
        const U = c[T], j = U[0], O = U[1];
        j !== Number.MAX_SAFE_INTEGER && O ? (M && v.getAttribute("morphTarget" + T) !== M[j] && v.setAttribute("morphTarget" + T, M[j]), g && v.getAttribute("morphNormal" + T) !== g[j] && v.setAttribute("morphNormal" + T, g[j]), a[T] = O, _ += O) : (M && v.hasAttribute("morphTarget" + T) === !0 && v.deleteAttribute("morphTarget" + T), g && v.hasAttribute("morphNormal" + T) === !0 && v.deleteAttribute("morphNormal" + T), a[T] = 0);
      }
      const D = v.morphTargetsRelative ? 1 : 1 - _;
      x.getUniforms().setValue(r, "morphTargetBaseInfluence", D), x.getUniforms().setValue(r, "morphTargetInfluences", a);
    }
  }
  return {
    update: h
  };
}
function IS(r, e, n, s) {
  let a = /* @__PURE__ */ new WeakMap();
  function u(h) {
    const m = s.render.frame, v = h.geometry, x = e.get(h, v);
    if (a.get(x) !== m && (e.update(x), a.set(x, m)), h.isInstancedMesh && (h.hasEventListener("dispose", c) === !1 && h.addEventListener("dispose", c), a.get(h) !== m && (n.update(h.instanceMatrix, r.ARRAY_BUFFER), h.instanceColor !== null && n.update(h.instanceColor, r.ARRAY_BUFFER), a.set(h, m))), h.isSkinnedMesh) {
      const y = h.skeleton;
      a.get(y) !== m && (y.update(), a.set(y, m));
    }
    return x;
  }
  function f() {
    a = /* @__PURE__ */ new WeakMap();
  }
  function c(h) {
    const m = h.target;
    m.removeEventListener("dispose", c), n.remove(m.instanceMatrix), m.instanceColor !== null && n.remove(m.instanceColor);
  }
  return {
    update: u,
    dispose: f
  };
}
class ig extends Dn {
  constructor(e, n, s, a, u, f, c, h, m, v) {
    if (v = v !== void 0 ? v : Qr, v !== Qr && v !== $s)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    s === void 0 && v === Qr && (s = yr), s === void 0 && v === $s && (s = Zr), super(null, a, u, f, c, h, v, s, m), this.isDepthTexture = !0, this.image = { width: e, height: n }, this.magFilter = c !== void 0 ? c : Mn, this.minFilter = h !== void 0 ? h : Mn, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const n = super.toJSON(e);
    return this.compareFunction !== null && (n.compareFunction = this.compareFunction), n;
  }
}
const rg = /* @__PURE__ */ new Dn(), sg = /* @__PURE__ */ new ig(1, 1);
sg.compareFunction = Vm;
const og = /* @__PURE__ */ new qm(), ag = /* @__PURE__ */ new v0(), lg = /* @__PURE__ */ new eg(), rm = [], sm = [], om = new Float32Array(16), am = new Float32Array(9), lm = new Float32Array(4);
function Js(r, e, n) {
  const s = r[0];
  if (s <= 0 || s > 0) return r;
  const a = e * n;
  let u = rm[a];
  if (u === void 0 && (u = new Float32Array(a), rm[a] = u), e !== 0) {
    s.toArray(u, 0);
    for (let f = 1, c = 0; f !== e; ++f)
      c += n, r[f].toArray(u, c);
  }
  return u;
}
function en(r, e) {
  if (r.length !== e.length) return !1;
  for (let n = 0, s = r.length; n < s; n++)
    if (r[n] !== e[n]) return !1;
  return !0;
}
function tn(r, e) {
  for (let n = 0, s = e.length; n < s; n++)
    r[n] = e[n];
}
function Fl(r, e) {
  let n = sm[e];
  n === void 0 && (n = new Int32Array(e), sm[e] = n);
  for (let s = 0; s !== e; ++s)
    n[s] = r.allocateTextureUnit();
  return n;
}
function FS(r, e) {
  const n = this.cache;
  n[0] !== e && (r.uniform1f(this.addr, e), n[0] = e);
}
function OS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y) && (r.uniform2f(this.addr, e.x, e.y), n[0] = e.x, n[1] = e.y);
  else {
    if (en(n, e)) return;
    r.uniform2fv(this.addr, e), tn(n, e);
  }
}
function kS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y || n[2] !== e.z) && (r.uniform3f(this.addr, e.x, e.y, e.z), n[0] = e.x, n[1] = e.y, n[2] = e.z);
  else if (e.r !== void 0)
    (n[0] !== e.r || n[1] !== e.g || n[2] !== e.b) && (r.uniform3f(this.addr, e.r, e.g, e.b), n[0] = e.r, n[1] = e.g, n[2] = e.b);
  else {
    if (en(n, e)) return;
    r.uniform3fv(this.addr, e), tn(n, e);
  }
}
function zS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y || n[2] !== e.z || n[3] !== e.w) && (r.uniform4f(this.addr, e.x, e.y, e.z, e.w), n[0] = e.x, n[1] = e.y, n[2] = e.z, n[3] = e.w);
  else {
    if (en(n, e)) return;
    r.uniform4fv(this.addr, e), tn(n, e);
  }
}
function BS(r, e) {
  const n = this.cache, s = e.elements;
  if (s === void 0) {
    if (en(n, e)) return;
    r.uniformMatrix2fv(this.addr, !1, e), tn(n, e);
  } else {
    if (en(n, s)) return;
    lm.set(s), r.uniformMatrix2fv(this.addr, !1, lm), tn(n, s);
  }
}
function HS(r, e) {
  const n = this.cache, s = e.elements;
  if (s === void 0) {
    if (en(n, e)) return;
    r.uniformMatrix3fv(this.addr, !1, e), tn(n, e);
  } else {
    if (en(n, s)) return;
    am.set(s), r.uniformMatrix3fv(this.addr, !1, am), tn(n, s);
  }
}
function GS(r, e) {
  const n = this.cache, s = e.elements;
  if (s === void 0) {
    if (en(n, e)) return;
    r.uniformMatrix4fv(this.addr, !1, e), tn(n, e);
  } else {
    if (en(n, s)) return;
    om.set(s), r.uniformMatrix4fv(this.addr, !1, om), tn(n, s);
  }
}
function VS(r, e) {
  const n = this.cache;
  n[0] !== e && (r.uniform1i(this.addr, e), n[0] = e);
}
function WS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y) && (r.uniform2i(this.addr, e.x, e.y), n[0] = e.x, n[1] = e.y);
  else {
    if (en(n, e)) return;
    r.uniform2iv(this.addr, e), tn(n, e);
  }
}
function XS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y || n[2] !== e.z) && (r.uniform3i(this.addr, e.x, e.y, e.z), n[0] = e.x, n[1] = e.y, n[2] = e.z);
  else {
    if (en(n, e)) return;
    r.uniform3iv(this.addr, e), tn(n, e);
  }
}
function jS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y || n[2] !== e.z || n[3] !== e.w) && (r.uniform4i(this.addr, e.x, e.y, e.z, e.w), n[0] = e.x, n[1] = e.y, n[2] = e.z, n[3] = e.w);
  else {
    if (en(n, e)) return;
    r.uniform4iv(this.addr, e), tn(n, e);
  }
}
function qS(r, e) {
  const n = this.cache;
  n[0] !== e && (r.uniform1ui(this.addr, e), n[0] = e);
}
function YS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y) && (r.uniform2ui(this.addr, e.x, e.y), n[0] = e.x, n[1] = e.y);
  else {
    if (en(n, e)) return;
    r.uniform2uiv(this.addr, e), tn(n, e);
  }
}
function $S(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y || n[2] !== e.z) && (r.uniform3ui(this.addr, e.x, e.y, e.z), n[0] = e.x, n[1] = e.y, n[2] = e.z);
  else {
    if (en(n, e)) return;
    r.uniform3uiv(this.addr, e), tn(n, e);
  }
}
function KS(r, e) {
  const n = this.cache;
  if (e.x !== void 0)
    (n[0] !== e.x || n[1] !== e.y || n[2] !== e.z || n[3] !== e.w) && (r.uniform4ui(this.addr, e.x, e.y, e.z, e.w), n[0] = e.x, n[1] = e.y, n[2] = e.z, n[3] = e.w);
  else {
    if (en(n, e)) return;
    r.uniform4uiv(this.addr, e), tn(n, e);
  }
}
function ZS(r, e, n) {
  const s = this.cache, a = n.allocateTextureUnit();
  s[0] !== a && (r.uniform1i(this.addr, a), s[0] = a);
  const u = this.type === r.SAMPLER_2D_SHADOW ? sg : rg;
  n.setTexture2D(e || u, a);
}
function QS(r, e, n) {
  const s = this.cache, a = n.allocateTextureUnit();
  s[0] !== a && (r.uniform1i(this.addr, a), s[0] = a), n.setTexture3D(e || ag, a);
}
function JS(r, e, n) {
  const s = this.cache, a = n.allocateTextureUnit();
  s[0] !== a && (r.uniform1i(this.addr, a), s[0] = a), n.setTextureCube(e || lg, a);
}
function eM(r, e, n) {
  const s = this.cache, a = n.allocateTextureUnit();
  s[0] !== a && (r.uniform1i(this.addr, a), s[0] = a), n.setTexture2DArray(e || og, a);
}
function tM(r) {
  switch (r) {
    case 5126:
      return FS;
    // FLOAT
    case 35664:
      return OS;
    // _VEC2
    case 35665:
      return kS;
    // _VEC3
    case 35666:
      return zS;
    // _VEC4
    case 35674:
      return BS;
    // _MAT2
    case 35675:
      return HS;
    // _MAT3
    case 35676:
      return GS;
    // _MAT4
    case 5124:
    case 35670:
      return VS;
    // INT, BOOL
    case 35667:
    case 35671:
      return WS;
    // _VEC2
    case 35668:
    case 35672:
      return XS;
    // _VEC3
    case 35669:
    case 35673:
      return jS;
    // _VEC4
    case 5125:
      return qS;
    // UINT
    case 36294:
      return YS;
    // _VEC2
    case 36295:
      return $S;
    // _VEC3
    case 36296:
      return KS;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return ZS;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return QS;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return JS;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return eM;
  }
}
function nM(r, e) {
  r.uniform1fv(this.addr, e);
}
function iM(r, e) {
  const n = Js(e, this.size, 2);
  r.uniform2fv(this.addr, n);
}
function rM(r, e) {
  const n = Js(e, this.size, 3);
  r.uniform3fv(this.addr, n);
}
function sM(r, e) {
  const n = Js(e, this.size, 4);
  r.uniform4fv(this.addr, n);
}
function oM(r, e) {
  const n = Js(e, this.size, 4);
  r.uniformMatrix2fv(this.addr, !1, n);
}
function aM(r, e) {
  const n = Js(e, this.size, 9);
  r.uniformMatrix3fv(this.addr, !1, n);
}
function lM(r, e) {
  const n = Js(e, this.size, 16);
  r.uniformMatrix4fv(this.addr, !1, n);
}
function uM(r, e) {
  r.uniform1iv(this.addr, e);
}
function cM(r, e) {
  r.uniform2iv(this.addr, e);
}
function dM(r, e) {
  r.uniform3iv(this.addr, e);
}
function fM(r, e) {
  r.uniform4iv(this.addr, e);
}
function hM(r, e) {
  r.uniform1uiv(this.addr, e);
}
function pM(r, e) {
  r.uniform2uiv(this.addr, e);
}
function mM(r, e) {
  r.uniform3uiv(this.addr, e);
}
function gM(r, e) {
  r.uniform4uiv(this.addr, e);
}
function _M(r, e, n) {
  const s = this.cache, a = e.length, u = Fl(n, a);
  en(s, u) || (r.uniform1iv(this.addr, u), tn(s, u));
  for (let f = 0; f !== a; ++f)
    n.setTexture2D(e[f] || rg, u[f]);
}
function vM(r, e, n) {
  const s = this.cache, a = e.length, u = Fl(n, a);
  en(s, u) || (r.uniform1iv(this.addr, u), tn(s, u));
  for (let f = 0; f !== a; ++f)
    n.setTexture3D(e[f] || ag, u[f]);
}
function xM(r, e, n) {
  const s = this.cache, a = e.length, u = Fl(n, a);
  en(s, u) || (r.uniform1iv(this.addr, u), tn(s, u));
  for (let f = 0; f !== a; ++f)
    n.setTextureCube(e[f] || lg, u[f]);
}
function yM(r, e, n) {
  const s = this.cache, a = e.length, u = Fl(n, a);
  en(s, u) || (r.uniform1iv(this.addr, u), tn(s, u));
  for (let f = 0; f !== a; ++f)
    n.setTexture2DArray(e[f] || og, u[f]);
}
function SM(r) {
  switch (r) {
    case 5126:
      return nM;
    // FLOAT
    case 35664:
      return iM;
    // _VEC2
    case 35665:
      return rM;
    // _VEC3
    case 35666:
      return sM;
    // _VEC4
    case 35674:
      return oM;
    // _MAT2
    case 35675:
      return aM;
    // _MAT3
    case 35676:
      return lM;
    // _MAT4
    case 5124:
    case 35670:
      return uM;
    // INT, BOOL
    case 35667:
    case 35671:
      return cM;
    // _VEC2
    case 35668:
    case 35672:
      return dM;
    // _VEC3
    case 35669:
    case 35673:
      return fM;
    // _VEC4
    case 5125:
      return hM;
    // UINT
    case 36294:
      return pM;
    // _VEC2
    case 36295:
      return mM;
    // _VEC3
    case 36296:
      return gM;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return _M;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return vM;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return xM;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return yM;
  }
}
class MM {
  constructor(e, n, s) {
    this.id = e, this.addr = s, this.cache = [], this.type = n.type, this.setValue = tM(n.type);
  }
}
class EM {
  constructor(e, n, s) {
    this.id = e, this.addr = s, this.cache = [], this.type = n.type, this.size = n.size, this.setValue = SM(n.type);
  }
}
class wM {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, n, s) {
    const a = this.seq;
    for (let u = 0, f = a.length; u !== f; ++u) {
      const c = a[u];
      c.setValue(e, n[c.id], s);
    }
  }
}
const Kc = /(\w+)(\])?(\[|\.)?/g;
function um(r, e) {
  r.seq.push(e), r.map[e.id] = e;
}
function TM(r, e, n) {
  const s = r.name, a = s.length;
  for (Kc.lastIndex = 0; ; ) {
    const u = Kc.exec(s), f = Kc.lastIndex;
    let c = u[1];
    const h = u[2] === "]", m = u[3];
    if (h && (c = c | 0), m === void 0 || m === "[" && f + 2 === a) {
      um(n, m === void 0 ? new MM(c, r, e) : new EM(c, r, e));
      break;
    } else {
      let x = n.map[c];
      x === void 0 && (x = new wM(c), um(n, x)), n = x;
    }
  }
}
class Sl {
  constructor(e, n) {
    this.seq = [], this.map = {};
    const s = e.getProgramParameter(n, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < s; ++a) {
      const u = e.getActiveUniform(n, a), f = e.getUniformLocation(n, u.name);
      TM(u, f, this);
    }
  }
  setValue(e, n, s, a) {
    const u = this.map[n];
    u !== void 0 && u.setValue(e, s, a);
  }
  setOptional(e, n, s) {
    const a = n[s];
    a !== void 0 && this.setValue(e, s, a);
  }
  static upload(e, n, s, a) {
    for (let u = 0, f = n.length; u !== f; ++u) {
      const c = n[u], h = s[c.id];
      h.needsUpdate !== !1 && c.setValue(e, h.value, a);
    }
  }
  static seqWithValue(e, n) {
    const s = [];
    for (let a = 0, u = e.length; a !== u; ++a) {
      const f = e[a];
      f.id in n && s.push(f);
    }
    return s;
  }
}
function cm(r, e, n) {
  const s = r.createShader(e);
  return r.shaderSource(s, n), r.compileShader(s), s;
}
const AM = 37297;
let bM = 0;
function RM(r, e) {
  const n = r.split(`
`), s = [], a = Math.max(e - 6, 0), u = Math.min(e + 6, n.length);
  for (let f = a; f < u; f++) {
    const c = f + 1;
    s.push(`${c === e ? ">" : " "} ${c}: ${n[f]}`);
  }
  return s.join(`
`);
}
function CM(r) {
  const e = Nt.getPrimaries(Nt.workingColorSpace), n = Nt.getPrimaries(r);
  let s;
  switch (e === n ? s = "" : e === bl && n === Al ? s = "LinearDisplayP3ToLinearSRGB" : e === Al && n === bl && (s = "LinearSRGBToLinearDisplayP3"), r) {
    case qi:
    case Nl:
      return [s, "LinearTransferOETF"];
    case Ft:
    case gd:
      return [s, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space:", r), [s, "LinearTransferOETF"];
  }
}
function dm(r, e, n) {
  const s = r.getShaderParameter(e, r.COMPILE_STATUS), a = r.getShaderInfoLog(e).trim();
  if (s && a === "") return "";
  const u = /ERROR: 0:(\d+)/.exec(a);
  if (u) {
    const f = parseInt(u[1]);
    return n.toUpperCase() + `

` + a + `

` + RM(r.getShaderSource(e), f);
  } else
    return a;
}
function PM(r, e) {
  const n = CM(e);
  return `vec4 ${r}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`;
}
function LM(r, e) {
  let n;
  switch (e) {
    case Bv:
      n = "Linear";
      break;
    case Hv:
      n = "Reinhard";
      break;
    case Gv:
      n = "OptimizedCineon";
      break;
    case Vv:
      n = "ACESFilmic";
      break;
    case Xv:
      n = "AgX";
      break;
    case Wv:
      n = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), n = "Linear";
  }
  return "vec3 " + r + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
function DM(r) {
  return [
    r.extensionDerivatives || r.envMapCubeUVHeight || r.bumpMap || r.normalMapTangentSpace || r.clearcoatNormalMap || r.flatShading || r.shaderID === "physical" ? "#extension GL_OES_standard_derivatives : enable" : "",
    (r.extensionFragDepth || r.logarithmicDepthBuffer) && r.rendererExtensionFragDepth ? "#extension GL_EXT_frag_depth : enable" : "",
    r.extensionDrawBuffers && r.rendererExtensionDrawBuffers ? "#extension GL_EXT_draw_buffers : require" : "",
    (r.extensionShaderTextureLOD || r.envMap || r.transmission) && r.rendererExtensionShaderTextureLod ? "#extension GL_EXT_shader_texture_lod : enable" : ""
  ].filter(Vs).join(`
`);
}
function NM(r) {
  return [
    r.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : ""
  ].filter(Vs).join(`
`);
}
function UM(r) {
  const e = [];
  for (const n in r) {
    const s = r[n];
    s !== !1 && e.push("#define " + n + " " + s);
  }
  return e.join(`
`);
}
function IM(r, e) {
  const n = {}, s = r.getProgramParameter(e, r.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < s; a++) {
    const u = r.getActiveAttrib(e, a), f = u.name;
    let c = 1;
    u.type === r.FLOAT_MAT2 && (c = 2), u.type === r.FLOAT_MAT3 && (c = 3), u.type === r.FLOAT_MAT4 && (c = 4), n[f] = {
      type: u.type,
      location: r.getAttribLocation(e, f),
      locationSize: c
    };
  }
  return n;
}
function Vs(r) {
  return r !== "";
}
function fm(r, e) {
  const n = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return r.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function hm(r, e) {
  return r.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const FM = /^[ \t]*#include +<([\w\d./]+)>/gm;
function ad(r) {
  return r.replace(FM, kM);
}
const OM = /* @__PURE__ */ new Map([
  ["encodings_fragment", "colorspace_fragment"],
  // @deprecated, r154
  ["encodings_pars_fragment", "colorspace_pars_fragment"],
  // @deprecated, r154
  ["output_fragment", "opaque_fragment"]
  // @deprecated, r154
]);
function kM(r, e) {
  let n = mt[e];
  if (n === void 0) {
    const s = OM.get(e);
    if (s !== void 0)
      n = mt[s], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, s);
    else
      throw new Error("Can not resolve #include <" + e + ">");
  }
  return ad(n);
}
const zM = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function pm(r) {
  return r.replace(zM, BM);
}
function BM(r, e, n, s) {
  let a = "";
  for (let u = parseInt(e); u < parseInt(n); u++)
    a += s.replace(/\[\s*i\s*\]/g, "[ " + u + " ]").replace(/UNROLLED_LOOP_INDEX/g, u);
  return a;
}
function mm(r) {
  let e = "precision " + r.precision + ` float;
precision ` + r.precision + " int;";
  return r.precision === "highp" ? e += `
#define HIGH_PRECISION` : r.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : r.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function HM(r) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return r.shadowMapType === Dm ? e = "SHADOWMAP_TYPE_PCF" : r.shadowMapType === pv ? e = "SHADOWMAP_TYPE_PCF_SOFT" : r.shadowMapType === Hi && (e = "SHADOWMAP_TYPE_VSM"), e;
}
function GM(r) {
  let e = "ENVMAP_TYPE_CUBE";
  if (r.envMap)
    switch (r.envMapMode) {
      case qs:
      case Ys:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case Dl:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}
function VM(r) {
  let e = "ENVMAP_MODE_REFLECTION";
  if (r.envMap)
    switch (r.envMapMode) {
      case Ys:
        e = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return e;
}
function WM(r) {
  let e = "ENVMAP_BLENDING_NONE";
  if (r.envMap)
    switch (r.combine) {
      case Nm:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case kv:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case zv:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}
function XM(r) {
  const e = r.envMapCubeUVHeight;
  if (e === null) return null;
  const n = Math.log2(e) - 2, s = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, n), 112)), texelHeight: s, maxMip: n };
}
function jM(r, e, n, s) {
  const a = r.getContext(), u = n.defines;
  let f = n.vertexShader, c = n.fragmentShader;
  const h = HM(n), m = GM(n), v = VM(n), x = WM(n), y = XM(n), S = n.isWebGL2 ? "" : DM(n), w = NM(n), M = UM(u), g = a.createProgram();
  let _, D, T = n.glslVersion ? "#version " + n.glslVersion + `
` : "";
  n.isRawShaderMaterial ? (_ = [
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    M
  ].filter(Vs).join(`
`), _.length > 0 && (_ += `
`), D = [
    S,
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    M
  ].filter(Vs).join(`
`), D.length > 0 && (D += `
`)) : (_ = [
    mm(n),
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    M,
    n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    n.batching ? "#define USE_BATCHING" : "",
    n.instancing ? "#define USE_INSTANCING" : "",
    n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    n.useFog && n.fog ? "#define USE_FOG" : "",
    n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
    n.map ? "#define USE_MAP" : "",
    n.envMap ? "#define USE_ENVMAP" : "",
    n.envMap ? "#define " + v : "",
    n.lightMap ? "#define USE_LIGHTMAP" : "",
    n.aoMap ? "#define USE_AOMAP" : "",
    n.bumpMap ? "#define USE_BUMPMAP" : "",
    n.normalMap ? "#define USE_NORMALMAP" : "",
    n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    n.anisotropy ? "#define USE_ANISOTROPY" : "",
    n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    n.specularMap ? "#define USE_SPECULARMAP" : "",
    n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    n.metalnessMap ? "#define USE_METALNESSMAP" : "",
    n.alphaMap ? "#define USE_ALPHAMAP" : "",
    n.alphaHash ? "#define USE_ALPHAHASH" : "",
    n.transmission ? "#define USE_TRANSMISSION" : "",
    n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    n.mapUv ? "#define MAP_UV " + n.mapUv : "",
    n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "",
    n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "",
    n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "",
    n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "",
    n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "",
    n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "",
    n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "",
    n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "",
    n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "",
    n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "",
    n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "",
    n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "",
    n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "",
    n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "",
    n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "",
    n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "",
    n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "",
    n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "",
    n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "",
    n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "",
    n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "",
    n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "",
    //
    n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
    n.vertexColors ? "#define USE_COLOR" : "",
    n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    n.vertexUv1s ? "#define USE_UV1" : "",
    n.vertexUv2s ? "#define USE_UV2" : "",
    n.vertexUv3s ? "#define USE_UV3" : "",
    n.pointsUvs ? "#define USE_POINTS_UV" : "",
    n.flatShading ? "#define FLAT_SHADED" : "",
    n.skinning ? "#define USE_SKINNING" : "",
    n.morphTargets ? "#define USE_MORPHTARGETS" : "",
    n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    n.morphColors && n.isWebGL2 ? "#define USE_MORPHCOLORS" : "",
    n.morphTargetsCount > 0 && n.isWebGL2 ? "#define MORPHTARGETS_TEXTURE" : "",
    n.morphTargetsCount > 0 && n.isWebGL2 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "",
    n.morphTargetsCount > 0 && n.isWebGL2 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "",
    n.doubleSided ? "#define DOUBLE_SIDED" : "",
    n.flipSided ? "#define FLIP_SIDED" : "",
    n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    n.shadowMapEnabled ? "#define " + h : "",
    n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    n.useLegacyLights ? "#define LEGACY_LIGHTS" : "",
    n.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    n.logarithmicDepthBuffer && n.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )",
    "	attribute vec3 morphTarget0;",
    "	attribute vec3 morphTarget1;",
    "	attribute vec3 morphTarget2;",
    "	attribute vec3 morphTarget3;",
    "	#ifdef USE_MORPHNORMALS",
    "		attribute vec3 morphNormal0;",
    "		attribute vec3 morphNormal1;",
    "		attribute vec3 morphNormal2;",
    "		attribute vec3 morphNormal3;",
    "	#else",
    "		attribute vec3 morphTarget4;",
    "		attribute vec3 morphTarget5;",
    "		attribute vec3 morphTarget6;",
    "		attribute vec3 morphTarget7;",
    "	#endif",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(Vs).join(`
`), D = [
    S,
    mm(n),
    "#define SHADER_TYPE " + n.shaderType,
    "#define SHADER_NAME " + n.shaderName,
    M,
    n.useFog && n.fog ? "#define USE_FOG" : "",
    n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
    n.map ? "#define USE_MAP" : "",
    n.matcap ? "#define USE_MATCAP" : "",
    n.envMap ? "#define USE_ENVMAP" : "",
    n.envMap ? "#define " + m : "",
    n.envMap ? "#define " + v : "",
    n.envMap ? "#define " + x : "",
    y ? "#define CUBEUV_TEXEL_WIDTH " + y.texelWidth : "",
    y ? "#define CUBEUV_TEXEL_HEIGHT " + y.texelHeight : "",
    y ? "#define CUBEUV_MAX_MIP " + y.maxMip + ".0" : "",
    n.lightMap ? "#define USE_LIGHTMAP" : "",
    n.aoMap ? "#define USE_AOMAP" : "",
    n.bumpMap ? "#define USE_BUMPMAP" : "",
    n.normalMap ? "#define USE_NORMALMAP" : "",
    n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    n.anisotropy ? "#define USE_ANISOTROPY" : "",
    n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    n.clearcoat ? "#define USE_CLEARCOAT" : "",
    n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    n.iridescence ? "#define USE_IRIDESCENCE" : "",
    n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    n.specularMap ? "#define USE_SPECULARMAP" : "",
    n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    n.metalnessMap ? "#define USE_METALNESSMAP" : "",
    n.alphaMap ? "#define USE_ALPHAMAP" : "",
    n.alphaTest ? "#define USE_ALPHATEST" : "",
    n.alphaHash ? "#define USE_ALPHAHASH" : "",
    n.sheen ? "#define USE_SHEEN" : "",
    n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    n.transmission ? "#define USE_TRANSMISSION" : "",
    n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
    n.vertexColors || n.instancingColor ? "#define USE_COLOR" : "",
    n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    n.vertexUv1s ? "#define USE_UV1" : "",
    n.vertexUv2s ? "#define USE_UV2" : "",
    n.vertexUv3s ? "#define USE_UV3" : "",
    n.pointsUvs ? "#define USE_POINTS_UV" : "",
    n.gradientMap ? "#define USE_GRADIENTMAP" : "",
    n.flatShading ? "#define FLAT_SHADED" : "",
    n.doubleSided ? "#define DOUBLE_SIDED" : "",
    n.flipSided ? "#define FLIP_SIDED" : "",
    n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    n.shadowMapEnabled ? "#define " + h : "",
    n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    n.useLegacyLights ? "#define LEGACY_LIGHTS" : "",
    n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    n.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    n.logarithmicDepthBuffer && n.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    n.toneMapping !== Xi ? "#define TONE_MAPPING" : "",
    n.toneMapping !== Xi ? mt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    n.toneMapping !== Xi ? LM("toneMapping", n.toneMapping) : "",
    n.dithering ? "#define DITHERING" : "",
    n.opaque ? "#define OPAQUE" : "",
    mt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    PM("linearToOutputTexel", n.outputColorSpace),
    n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
    `
`
  ].filter(Vs).join(`
`)), f = ad(f), f = fm(f, n), f = hm(f, n), c = ad(c), c = fm(c, n), c = hm(c, n), f = pm(f), c = pm(c), n.isWebGL2 && n.isRawShaderMaterial !== !0 && (T = `#version 300 es
`, _ = [
    w,
    "precision mediump sampler2DArray;",
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + _, D = [
    "precision mediump sampler2DArray;",
    "#define varying in",
    n.glslVersion === Np ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    n.glslVersion === Np ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + D);
  const U = T + _ + f, j = T + D + c, O = cm(a, a.VERTEX_SHADER, U), I = cm(a, a.FRAGMENT_SHADER, j);
  a.attachShader(g, O), a.attachShader(g, I), n.index0AttributeName !== void 0 ? a.bindAttribLocation(g, 0, n.index0AttributeName) : n.morphTargets === !0 && a.bindAttribLocation(g, 0, "position"), a.linkProgram(g);
  function ue(K) {
    if (r.debug.checkShaderErrors) {
      const de = a.getProgramInfoLog(g).trim(), k = a.getShaderInfoLog(O).trim(), q = a.getShaderInfoLog(I).trim();
      let ne = !0, ce = !0;
      if (a.getProgramParameter(g, a.LINK_STATUS) === !1)
        if (ne = !1, typeof r.debug.onShaderError == "function")
          r.debug.onShaderError(a, g, O, I);
        else {
          const W = dm(a, O, "vertex"), Y = dm(a, I, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + a.getError() + " - VALIDATE_STATUS " + a.getProgramParameter(g, a.VALIDATE_STATUS) + `

Program Info Log: ` + de + `
` + W + `
` + Y
          );
        }
      else de !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", de) : (k === "" || q === "") && (ce = !1);
      ce && (K.diagnostics = {
        runnable: ne,
        programLog: de,
        vertexShader: {
          log: k,
          prefix: _
        },
        fragmentShader: {
          log: q,
          prefix: D
        }
      });
    }
    a.deleteShader(O), a.deleteShader(I), b = new Sl(a, g), C = IM(a, g);
  }
  let b;
  this.getUniforms = function() {
    return b === void 0 && ue(this), b;
  };
  let C;
  this.getAttributes = function() {
    return C === void 0 && ue(this), C;
  };
  let X = n.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return X === !1 && (X = a.getProgramParameter(g, AM)), X;
  }, this.destroy = function() {
    s.releaseStatesOfProgram(this), a.deleteProgram(g), this.program = void 0;
  }, this.type = n.shaderType, this.name = n.shaderName, this.id = bM++, this.cacheKey = e, this.usedTimes = 1, this.program = g, this.vertexShader = O, this.fragmentShader = I, this;
}
let qM = 0;
class YM {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    const n = e.vertexShader, s = e.fragmentShader, a = this._getShaderStage(n), u = this._getShaderStage(s), f = this._getShaderCacheForMaterial(e);
    return f.has(a) === !1 && (f.add(a), a.usedTimes++), f.has(u) === !1 && (f.add(u), u.usedTimes++), this;
  }
  remove(e) {
    const n = this.materialCache.get(e);
    for (const s of n)
      s.usedTimes--, s.usedTimes === 0 && this.shaderCache.delete(s.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const n = this.materialCache;
    let s = n.get(e);
    return s === void 0 && (s = /* @__PURE__ */ new Set(), n.set(e, s)), s;
  }
  _getShaderStage(e) {
    const n = this.shaderCache;
    let s = n.get(e);
    return s === void 0 && (s = new $M(e), n.set(e, s)), s;
  }
}
class $M {
  constructor(e) {
    this.id = qM++, this.code = e, this.usedTimes = 0;
  }
}
function KM(r, e, n, s, a, u, f) {
  const c = new vd(), h = new YM(), m = [], v = a.isWebGL2, x = a.logarithmicDepthBuffer, y = a.vertexTextures;
  let S = a.precision;
  const w = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function M(b) {
    return b === 0 ? "uv" : `uv${b}`;
  }
  function g(b, C, X, K, de) {
    const k = K.fog, q = de.geometry, ne = b.isMeshStandardMaterial ? K.environment : null, ce = (b.isMeshStandardMaterial ? n : e).get(b.envMap || ne), W = ce && ce.mapping === Dl ? ce.image.height : null, Y = w[b.type];
    b.precision !== null && (S = a.getMaxPrecision(b.precision), S !== b.precision && console.warn("THREE.WebGLProgram.getParameters:", b.precision, "not supported, using", S, "instead."));
    const H = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color, L = H !== void 0 ? H.length : 0;
    let F = 0;
    q.morphAttributes.position !== void 0 && (F = 1), q.morphAttributes.normal !== void 0 && (F = 2), q.morphAttributes.color !== void 0 && (F = 3);
    let G, ee, pe, Me;
    if (Y) {
      const Yt = Ai[Y];
      G = Yt.vertexShader, ee = Yt.fragmentShader;
    } else
      G = b.vertexShader, ee = b.fragmentShader, h.update(b), pe = h.getVertexShaderID(b), Me = h.getFragmentShaderID(b);
    const Te = r.getRenderTarget(), Ce = de.isInstancedMesh === !0, Ue = de.isBatchedMesh === !0, ke = !!b.map, ut = !!b.matcap, te = !!ce, Ot = !!b.aoMap, Ke = !!b.lightMap, rt = !!b.bumpMap, Ge = !!b.normalMap, At = !!b.displacementMap, ot = !!b.emissiveMap, P = !!b.metalnessMap, A = !!b.roughnessMap, ie = b.anisotropy > 0, Ee = b.clearcoat > 0, Se = b.iridescence > 0, Ae = b.sheen > 0, je = b.transmission > 0, Le = ie && !!b.anisotropyMap, ze = Ee && !!b.clearcoatMap, qe = Ee && !!b.clearcoatNormalMap, at = Ee && !!b.clearcoatRoughnessMap, ge = Se && !!b.iridescenceMap, xt = Se && !!b.iridescenceThicknessMap, ht = Ae && !!b.sheenColorMap, st = Ae && !!b.sheenRoughnessMap, Xe = !!b.specularMap, Be = !!b.specularColorMap, ct = !!b.specularIntensityMap, pt = je && !!b.transmissionMap, yt = je && !!b.thicknessMap, De = !!b.gradientMap, _e = !!b.alphaMap, B = b.alphaTest > 0, me = !!b.alphaHash, be = !!b.extensions, et = !!q.attributes.uv1, Qe = !!q.attributes.uv2, St = !!q.attributes.uv3;
    let wt = Xi;
    return b.toneMapped && (Te === null || Te.isXRRenderTarget === !0) && (wt = r.toneMapping), {
      isWebGL2: v,
      shaderID: Y,
      shaderType: b.type,
      shaderName: b.name,
      vertexShader: G,
      fragmentShader: ee,
      defines: b.defines,
      customVertexShaderID: pe,
      customFragmentShaderID: Me,
      isRawShaderMaterial: b.isRawShaderMaterial === !0,
      glslVersion: b.glslVersion,
      precision: S,
      batching: Ue,
      instancing: Ce,
      instancingColor: Ce && de.instanceColor !== null,
      supportsVertexTextures: y,
      outputColorSpace: Te === null ? r.outputColorSpace : Te.isXRRenderTarget === !0 ? Te.texture.colorSpace : qi,
      map: ke,
      matcap: ut,
      envMap: te,
      envMapMode: te && ce.mapping,
      envMapCubeUVHeight: W,
      aoMap: Ot,
      lightMap: Ke,
      bumpMap: rt,
      normalMap: Ge,
      displacementMap: y && At,
      emissiveMap: ot,
      normalMapObjectSpace: Ge && b.normalMapType === r0,
      normalMapTangentSpace: Ge && b.normalMapType === i0,
      metalnessMap: P,
      roughnessMap: A,
      anisotropy: ie,
      anisotropyMap: Le,
      clearcoat: Ee,
      clearcoatMap: ze,
      clearcoatNormalMap: qe,
      clearcoatRoughnessMap: at,
      iridescence: Se,
      iridescenceMap: ge,
      iridescenceThicknessMap: xt,
      sheen: Ae,
      sheenColorMap: ht,
      sheenRoughnessMap: st,
      specularMap: Xe,
      specularColorMap: Be,
      specularIntensityMap: ct,
      transmission: je,
      transmissionMap: pt,
      thicknessMap: yt,
      gradientMap: De,
      opaque: b.transparent === !1 && b.blending === Xs,
      alphaMap: _e,
      alphaTest: B,
      alphaHash: me,
      combine: b.combine,
      //
      mapUv: ke && M(b.map.channel),
      aoMapUv: Ot && M(b.aoMap.channel),
      lightMapUv: Ke && M(b.lightMap.channel),
      bumpMapUv: rt && M(b.bumpMap.channel),
      normalMapUv: Ge && M(b.normalMap.channel),
      displacementMapUv: At && M(b.displacementMap.channel),
      emissiveMapUv: ot && M(b.emissiveMap.channel),
      metalnessMapUv: P && M(b.metalnessMap.channel),
      roughnessMapUv: A && M(b.roughnessMap.channel),
      anisotropyMapUv: Le && M(b.anisotropyMap.channel),
      clearcoatMapUv: ze && M(b.clearcoatMap.channel),
      clearcoatNormalMapUv: qe && M(b.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: at && M(b.clearcoatRoughnessMap.channel),
      iridescenceMapUv: ge && M(b.iridescenceMap.channel),
      iridescenceThicknessMapUv: xt && M(b.iridescenceThicknessMap.channel),
      sheenColorMapUv: ht && M(b.sheenColorMap.channel),
      sheenRoughnessMapUv: st && M(b.sheenRoughnessMap.channel),
      specularMapUv: Xe && M(b.specularMap.channel),
      specularColorMapUv: Be && M(b.specularColorMap.channel),
      specularIntensityMapUv: ct && M(b.specularIntensityMap.channel),
      transmissionMapUv: pt && M(b.transmissionMap.channel),
      thicknessMapUv: yt && M(b.thicknessMap.channel),
      alphaMapUv: _e && M(b.alphaMap.channel),
      //
      vertexTangents: !!q.attributes.tangent && (Ge || ie),
      vertexColors: b.vertexColors,
      vertexAlphas: b.vertexColors === !0 && !!q.attributes.color && q.attributes.color.itemSize === 4,
      vertexUv1s: et,
      vertexUv2s: Qe,
      vertexUv3s: St,
      pointsUvs: de.isPoints === !0 && !!q.attributes.uv && (ke || _e),
      fog: !!k,
      useFog: b.fog === !0,
      fogExp2: k && k.isFogExp2,
      flatShading: b.flatShading === !0,
      sizeAttenuation: b.sizeAttenuation === !0,
      logarithmicDepthBuffer: x,
      skinning: de.isSkinnedMesh === !0,
      morphTargets: q.morphAttributes.position !== void 0,
      morphNormals: q.morphAttributes.normal !== void 0,
      morphColors: q.morphAttributes.color !== void 0,
      morphTargetsCount: L,
      morphTextureStride: F,
      numDirLights: C.directional.length,
      numPointLights: C.point.length,
      numSpotLights: C.spot.length,
      numSpotLightMaps: C.spotLightMap.length,
      numRectAreaLights: C.rectArea.length,
      numHemiLights: C.hemi.length,
      numDirLightShadows: C.directionalShadowMap.length,
      numPointLightShadows: C.pointShadowMap.length,
      numSpotLightShadows: C.spotShadowMap.length,
      numSpotLightShadowsWithMaps: C.numSpotLightShadowsWithMaps,
      numLightProbes: C.numLightProbes,
      numClippingPlanes: f.numPlanes,
      numClipIntersection: f.numIntersection,
      dithering: b.dithering,
      shadowMapEnabled: r.shadowMap.enabled && X.length > 0,
      shadowMapType: r.shadowMap.type,
      toneMapping: wt,
      useLegacyLights: r._useLegacyLights,
      decodeVideoTexture: ke && b.map.isVideoTexture === !0 && Nt.getTransfer(b.map.colorSpace) === Bt,
      premultipliedAlpha: b.premultipliedAlpha,
      doubleSided: b.side === Vi,
      flipSided: b.side === vn,
      useDepthPacking: b.depthPacking >= 0,
      depthPacking: b.depthPacking || 0,
      index0AttributeName: b.index0AttributeName,
      extensionDerivatives: be && b.extensions.derivatives === !0,
      extensionFragDepth: be && b.extensions.fragDepth === !0,
      extensionDrawBuffers: be && b.extensions.drawBuffers === !0,
      extensionShaderTextureLOD: be && b.extensions.shaderTextureLOD === !0,
      extensionClipCullDistance: be && b.extensions.clipCullDistance && s.has("WEBGL_clip_cull_distance"),
      rendererExtensionFragDepth: v || s.has("EXT_frag_depth"),
      rendererExtensionDrawBuffers: v || s.has("WEBGL_draw_buffers"),
      rendererExtensionShaderTextureLod: v || s.has("EXT_shader_texture_lod"),
      rendererExtensionParallelShaderCompile: s.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: b.customProgramCacheKey()
    };
  }
  function _(b) {
    const C = [];
    if (b.shaderID ? C.push(b.shaderID) : (C.push(b.customVertexShaderID), C.push(b.customFragmentShaderID)), b.defines !== void 0)
      for (const X in b.defines)
        C.push(X), C.push(b.defines[X]);
    return b.isRawShaderMaterial === !1 && (D(C, b), T(C, b), C.push(r.outputColorSpace)), C.push(b.customProgramCacheKey), C.join();
  }
  function D(b, C) {
    b.push(C.precision), b.push(C.outputColorSpace), b.push(C.envMapMode), b.push(C.envMapCubeUVHeight), b.push(C.mapUv), b.push(C.alphaMapUv), b.push(C.lightMapUv), b.push(C.aoMapUv), b.push(C.bumpMapUv), b.push(C.normalMapUv), b.push(C.displacementMapUv), b.push(C.emissiveMapUv), b.push(C.metalnessMapUv), b.push(C.roughnessMapUv), b.push(C.anisotropyMapUv), b.push(C.clearcoatMapUv), b.push(C.clearcoatNormalMapUv), b.push(C.clearcoatRoughnessMapUv), b.push(C.iridescenceMapUv), b.push(C.iridescenceThicknessMapUv), b.push(C.sheenColorMapUv), b.push(C.sheenRoughnessMapUv), b.push(C.specularMapUv), b.push(C.specularColorMapUv), b.push(C.specularIntensityMapUv), b.push(C.transmissionMapUv), b.push(C.thicknessMapUv), b.push(C.combine), b.push(C.fogExp2), b.push(C.sizeAttenuation), b.push(C.morphTargetsCount), b.push(C.morphAttributeCount), b.push(C.numDirLights), b.push(C.numPointLights), b.push(C.numSpotLights), b.push(C.numSpotLightMaps), b.push(C.numHemiLights), b.push(C.numRectAreaLights), b.push(C.numDirLightShadows), b.push(C.numPointLightShadows), b.push(C.numSpotLightShadows), b.push(C.numSpotLightShadowsWithMaps), b.push(C.numLightProbes), b.push(C.shadowMapType), b.push(C.toneMapping), b.push(C.numClippingPlanes), b.push(C.numClipIntersection), b.push(C.depthPacking);
  }
  function T(b, C) {
    c.disableAll(), C.isWebGL2 && c.enable(0), C.supportsVertexTextures && c.enable(1), C.instancing && c.enable(2), C.instancingColor && c.enable(3), C.matcap && c.enable(4), C.envMap && c.enable(5), C.normalMapObjectSpace && c.enable(6), C.normalMapTangentSpace && c.enable(7), C.clearcoat && c.enable(8), C.iridescence && c.enable(9), C.alphaTest && c.enable(10), C.vertexColors && c.enable(11), C.vertexAlphas && c.enable(12), C.vertexUv1s && c.enable(13), C.vertexUv2s && c.enable(14), C.vertexUv3s && c.enable(15), C.vertexTangents && c.enable(16), C.anisotropy && c.enable(17), C.alphaHash && c.enable(18), C.batching && c.enable(19), b.push(c.mask), c.disableAll(), C.fog && c.enable(0), C.useFog && c.enable(1), C.flatShading && c.enable(2), C.logarithmicDepthBuffer && c.enable(3), C.skinning && c.enable(4), C.morphTargets && c.enable(5), C.morphNormals && c.enable(6), C.morphColors && c.enable(7), C.premultipliedAlpha && c.enable(8), C.shadowMapEnabled && c.enable(9), C.useLegacyLights && c.enable(10), C.doubleSided && c.enable(11), C.flipSided && c.enable(12), C.useDepthPacking && c.enable(13), C.dithering && c.enable(14), C.transmission && c.enable(15), C.sheen && c.enable(16), C.opaque && c.enable(17), C.pointsUvs && c.enable(18), C.decodeVideoTexture && c.enable(19), b.push(c.mask);
  }
  function U(b) {
    const C = w[b.type];
    let X;
    if (C) {
      const K = Ai[C];
      X = L0.clone(K.uniforms);
    } else
      X = b.uniforms;
    return X;
  }
  function j(b, C) {
    let X;
    for (let K = 0, de = m.length; K < de; K++) {
      const k = m[K];
      if (k.cacheKey === C) {
        X = k, ++X.usedTimes;
        break;
      }
    }
    return X === void 0 && (X = new jM(r, C, b, u), m.push(X)), X;
  }
  function O(b) {
    if (--b.usedTimes === 0) {
      const C = m.indexOf(b);
      m[C] = m[m.length - 1], m.pop(), b.destroy();
    }
  }
  function I(b) {
    h.remove(b);
  }
  function ue() {
    h.dispose();
  }
  return {
    getParameters: g,
    getProgramCacheKey: _,
    getUniforms: U,
    acquireProgram: j,
    releaseProgram: O,
    releaseShaderCache: I,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: m,
    dispose: ue
  };
}
function ZM() {
  let r = /* @__PURE__ */ new WeakMap();
  function e(u) {
    let f = r.get(u);
    return f === void 0 && (f = {}, r.set(u, f)), f;
  }
  function n(u) {
    r.delete(u);
  }
  function s(u, f, c) {
    r.get(u)[f] = c;
  }
  function a() {
    r = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    remove: n,
    update: s,
    dispose: a
  };
}
function QM(r, e) {
  return r.groupOrder !== e.groupOrder ? r.groupOrder - e.groupOrder : r.renderOrder !== e.renderOrder ? r.renderOrder - e.renderOrder : r.material.id !== e.material.id ? r.material.id - e.material.id : r.z !== e.z ? r.z - e.z : r.id - e.id;
}
function gm(r, e) {
  return r.groupOrder !== e.groupOrder ? r.groupOrder - e.groupOrder : r.renderOrder !== e.renderOrder ? r.renderOrder - e.renderOrder : r.z !== e.z ? e.z - r.z : r.id - e.id;
}
function _m() {
  const r = [];
  let e = 0;
  const n = [], s = [], a = [];
  function u() {
    e = 0, n.length = 0, s.length = 0, a.length = 0;
  }
  function f(x, y, S, w, M, g) {
    let _ = r[e];
    return _ === void 0 ? (_ = {
      id: x.id,
      object: x,
      geometry: y,
      material: S,
      groupOrder: w,
      renderOrder: x.renderOrder,
      z: M,
      group: g
    }, r[e] = _) : (_.id = x.id, _.object = x, _.geometry = y, _.material = S, _.groupOrder = w, _.renderOrder = x.renderOrder, _.z = M, _.group = g), e++, _;
  }
  function c(x, y, S, w, M, g) {
    const _ = f(x, y, S, w, M, g);
    S.transmission > 0 ? s.push(_) : S.transparent === !0 ? a.push(_) : n.push(_);
  }
  function h(x, y, S, w, M, g) {
    const _ = f(x, y, S, w, M, g);
    S.transmission > 0 ? s.unshift(_) : S.transparent === !0 ? a.unshift(_) : n.unshift(_);
  }
  function m(x, y) {
    n.length > 1 && n.sort(x || QM), s.length > 1 && s.sort(y || gm), a.length > 1 && a.sort(y || gm);
  }
  function v() {
    for (let x = e, y = r.length; x < y; x++) {
      const S = r[x];
      if (S.id === null) break;
      S.id = null, S.object = null, S.geometry = null, S.material = null, S.group = null;
    }
  }
  return {
    opaque: n,
    transmissive: s,
    transparent: a,
    init: u,
    push: c,
    unshift: h,
    finish: v,
    sort: m
  };
}
function JM() {
  let r = /* @__PURE__ */ new WeakMap();
  function e(s, a) {
    const u = r.get(s);
    let f;
    return u === void 0 ? (f = new _m(), r.set(s, [f])) : a >= u.length ? (f = new _m(), u.push(f)) : f = u[a], f;
  }
  function n() {
    r = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
function eE() {
  const r = {};
  return {
    get: function(e) {
      if (r[e.id] !== void 0)
        return r[e.id];
      let n;
      switch (e.type) {
        case "DirectionalLight":
          n = {
            direction: new ae(),
            color: new Lt()
          };
          break;
        case "SpotLight":
          n = {
            position: new ae(),
            direction: new ae(),
            color: new Lt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          n = {
            position: new ae(),
            color: new Lt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          n = {
            direction: new ae(),
            skyColor: new Lt(),
            groundColor: new Lt()
          };
          break;
        case "RectAreaLight":
          n = {
            color: new Lt(),
            position: new ae(),
            halfWidth: new ae(),
            halfHeight: new ae()
          };
          break;
      }
      return r[e.id] = n, n;
    }
  };
}
function tE() {
  const r = {};
  return {
    get: function(e) {
      if (r[e.id] !== void 0)
        return r[e.id];
      let n;
      switch (e.type) {
        case "DirectionalLight":
          n = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Pt()
          };
          break;
        case "SpotLight":
          n = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Pt()
          };
          break;
        case "PointLight":
          n = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Pt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return r[e.id] = n, n;
    }
  };
}
let nE = 0;
function iE(r, e) {
  return (e.castShadow ? 2 : 0) - (r.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (r.map ? 1 : 0);
}
function rE(r, e) {
  const n = new eE(), s = tE(), a = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let v = 0; v < 9; v++) a.probe.push(new ae());
  const u = new ae(), f = new dn(), c = new dn();
  function h(v, x) {
    let y = 0, S = 0, w = 0;
    for (let K = 0; K < 9; K++) a.probe[K].set(0, 0, 0);
    let M = 0, g = 0, _ = 0, D = 0, T = 0, U = 0, j = 0, O = 0, I = 0, ue = 0, b = 0;
    v.sort(iE);
    const C = x === !0 ? Math.PI : 1;
    for (let K = 0, de = v.length; K < de; K++) {
      const k = v[K], q = k.color, ne = k.intensity, ce = k.distance, W = k.shadow && k.shadow.map ? k.shadow.map.texture : null;
      if (k.isAmbientLight)
        y += q.r * ne * C, S += q.g * ne * C, w += q.b * ne * C;
      else if (k.isLightProbe) {
        for (let Y = 0; Y < 9; Y++)
          a.probe[Y].addScaledVector(k.sh.coefficients[Y], ne);
        b++;
      } else if (k.isDirectionalLight) {
        const Y = n.get(k);
        if (Y.color.copy(k.color).multiplyScalar(k.intensity * C), k.castShadow) {
          const H = k.shadow, L = s.get(k);
          L.shadowBias = H.bias, L.shadowNormalBias = H.normalBias, L.shadowRadius = H.radius, L.shadowMapSize = H.mapSize, a.directionalShadow[M] = L, a.directionalShadowMap[M] = W, a.directionalShadowMatrix[M] = k.shadow.matrix, U++;
        }
        a.directional[M] = Y, M++;
      } else if (k.isSpotLight) {
        const Y = n.get(k);
        Y.position.setFromMatrixPosition(k.matrixWorld), Y.color.copy(q).multiplyScalar(ne * C), Y.distance = ce, Y.coneCos = Math.cos(k.angle), Y.penumbraCos = Math.cos(k.angle * (1 - k.penumbra)), Y.decay = k.decay, a.spot[_] = Y;
        const H = k.shadow;
        if (k.map && (a.spotLightMap[I] = k.map, I++, H.updateMatrices(k), k.castShadow && ue++), a.spotLightMatrix[_] = H.matrix, k.castShadow) {
          const L = s.get(k);
          L.shadowBias = H.bias, L.shadowNormalBias = H.normalBias, L.shadowRadius = H.radius, L.shadowMapSize = H.mapSize, a.spotShadow[_] = L, a.spotShadowMap[_] = W, O++;
        }
        _++;
      } else if (k.isRectAreaLight) {
        const Y = n.get(k);
        Y.color.copy(q).multiplyScalar(ne), Y.halfWidth.set(k.width * 0.5, 0, 0), Y.halfHeight.set(0, k.height * 0.5, 0), a.rectArea[D] = Y, D++;
      } else if (k.isPointLight) {
        const Y = n.get(k);
        if (Y.color.copy(k.color).multiplyScalar(k.intensity * C), Y.distance = k.distance, Y.decay = k.decay, k.castShadow) {
          const H = k.shadow, L = s.get(k);
          L.shadowBias = H.bias, L.shadowNormalBias = H.normalBias, L.shadowRadius = H.radius, L.shadowMapSize = H.mapSize, L.shadowCameraNear = H.camera.near, L.shadowCameraFar = H.camera.far, a.pointShadow[g] = L, a.pointShadowMap[g] = W, a.pointShadowMatrix[g] = k.shadow.matrix, j++;
        }
        a.point[g] = Y, g++;
      } else if (k.isHemisphereLight) {
        const Y = n.get(k);
        Y.skyColor.copy(k.color).multiplyScalar(ne * C), Y.groundColor.copy(k.groundColor).multiplyScalar(ne * C), a.hemi[T] = Y, T++;
      }
    }
    D > 0 && (e.isWebGL2 ? r.has("OES_texture_float_linear") === !0 ? (a.rectAreaLTC1 = Pe.LTC_FLOAT_1, a.rectAreaLTC2 = Pe.LTC_FLOAT_2) : (a.rectAreaLTC1 = Pe.LTC_HALF_1, a.rectAreaLTC2 = Pe.LTC_HALF_2) : r.has("OES_texture_float_linear") === !0 ? (a.rectAreaLTC1 = Pe.LTC_FLOAT_1, a.rectAreaLTC2 = Pe.LTC_FLOAT_2) : r.has("OES_texture_half_float_linear") === !0 ? (a.rectAreaLTC1 = Pe.LTC_HALF_1, a.rectAreaLTC2 = Pe.LTC_HALF_2) : console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")), a.ambient[0] = y, a.ambient[1] = S, a.ambient[2] = w;
    const X = a.hash;
    (X.directionalLength !== M || X.pointLength !== g || X.spotLength !== _ || X.rectAreaLength !== D || X.hemiLength !== T || X.numDirectionalShadows !== U || X.numPointShadows !== j || X.numSpotShadows !== O || X.numSpotMaps !== I || X.numLightProbes !== b) && (a.directional.length = M, a.spot.length = _, a.rectArea.length = D, a.point.length = g, a.hemi.length = T, a.directionalShadow.length = U, a.directionalShadowMap.length = U, a.pointShadow.length = j, a.pointShadowMap.length = j, a.spotShadow.length = O, a.spotShadowMap.length = O, a.directionalShadowMatrix.length = U, a.pointShadowMatrix.length = j, a.spotLightMatrix.length = O + I - ue, a.spotLightMap.length = I, a.numSpotLightShadowsWithMaps = ue, a.numLightProbes = b, X.directionalLength = M, X.pointLength = g, X.spotLength = _, X.rectAreaLength = D, X.hemiLength = T, X.numDirectionalShadows = U, X.numPointShadows = j, X.numSpotShadows = O, X.numSpotMaps = I, X.numLightProbes = b, a.version = nE++);
  }
  function m(v, x) {
    let y = 0, S = 0, w = 0, M = 0, g = 0;
    const _ = x.matrixWorldInverse;
    for (let D = 0, T = v.length; D < T; D++) {
      const U = v[D];
      if (U.isDirectionalLight) {
        const j = a.directional[y];
        j.direction.setFromMatrixPosition(U.matrixWorld), u.setFromMatrixPosition(U.target.matrixWorld), j.direction.sub(u), j.direction.transformDirection(_), y++;
      } else if (U.isSpotLight) {
        const j = a.spot[w];
        j.position.setFromMatrixPosition(U.matrixWorld), j.position.applyMatrix4(_), j.direction.setFromMatrixPosition(U.matrixWorld), u.setFromMatrixPosition(U.target.matrixWorld), j.direction.sub(u), j.direction.transformDirection(_), w++;
      } else if (U.isRectAreaLight) {
        const j = a.rectArea[M];
        j.position.setFromMatrixPosition(U.matrixWorld), j.position.applyMatrix4(_), c.identity(), f.copy(U.matrixWorld), f.premultiply(_), c.extractRotation(f), j.halfWidth.set(U.width * 0.5, 0, 0), j.halfHeight.set(0, U.height * 0.5, 0), j.halfWidth.applyMatrix4(c), j.halfHeight.applyMatrix4(c), M++;
      } else if (U.isPointLight) {
        const j = a.point[S];
        j.position.setFromMatrixPosition(U.matrixWorld), j.position.applyMatrix4(_), S++;
      } else if (U.isHemisphereLight) {
        const j = a.hemi[g];
        j.direction.setFromMatrixPosition(U.matrixWorld), j.direction.transformDirection(_), g++;
      }
    }
  }
  return {
    setup: h,
    setupView: m,
    state: a
  };
}
function vm(r, e) {
  const n = new rE(r, e), s = [], a = [];
  function u() {
    s.length = 0, a.length = 0;
  }
  function f(x) {
    s.push(x);
  }
  function c(x) {
    a.push(x);
  }
  function h(x) {
    n.setup(s, x);
  }
  function m(x) {
    n.setupView(s, x);
  }
  return {
    init: u,
    state: {
      lightsArray: s,
      shadowsArray: a,
      lights: n
    },
    setupLights: h,
    setupLightsView: m,
    pushLight: f,
    pushShadow: c
  };
}
function sE(r, e) {
  let n = /* @__PURE__ */ new WeakMap();
  function s(u, f = 0) {
    const c = n.get(u);
    let h;
    return c === void 0 ? (h = new vm(r, e), n.set(u, [h])) : f >= c.length ? (h = new vm(r, e), c.push(h)) : h = c[f], h;
  }
  function a() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: s,
    dispose: a
  };
}
class oE extends Il {
  constructor(e) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = t0, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class aE extends Il {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const lE = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, uE = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function cE(r, e, n) {
  let s = new tg();
  const a = new Pt(), u = new Pt(), f = new cn(), c = new oE({ depthPacking: n0 }), h = new aE(), m = {}, v = n.maxTextureSize, x = { [ji]: vn, [vn]: ji, [Vi]: Vi }, y = new ts({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new Pt() },
      radius: { value: 4 }
    },
    vertexShader: lE,
    fragmentShader: uE
  }), S = y.clone();
  S.defines.HORIZONTAL_PASS = 1;
  const w = new Yi();
  w.setAttribute(
    "position",
    new bi(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const M = new an(w, y), g = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Dm;
  let _ = this.type;
  this.render = function(O, I, ue) {
    if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || O.length === 0) return;
    const b = r.getRenderTarget(), C = r.getActiveCubeFace(), X = r.getActiveMipmapLevel(), K = r.state;
    K.setBlending(Mr), K.buffers.color.setClear(1, 1, 1, 1), K.buffers.depth.setTest(!0), K.setScissorTest(!1);
    const de = _ !== Hi && this.type === Hi, k = _ === Hi && this.type !== Hi;
    for (let q = 0, ne = O.length; q < ne; q++) {
      const ce = O[q], W = ce.shadow;
      if (W === void 0) {
        console.warn("THREE.WebGLShadowMap:", ce, "has no shadow.");
        continue;
      }
      if (W.autoUpdate === !1 && W.needsUpdate === !1) continue;
      a.copy(W.mapSize);
      const Y = W.getFrameExtents();
      if (a.multiply(Y), u.copy(W.mapSize), (a.x > v || a.y > v) && (a.x > v && (u.x = Math.floor(v / Y.x), a.x = u.x * Y.x, W.mapSize.x = u.x), a.y > v && (u.y = Math.floor(v / Y.y), a.y = u.y * Y.y, W.mapSize.y = u.y)), W.map === null || de === !0 || k === !0) {
        const L = this.type !== Hi ? { minFilter: Mn, magFilter: Mn } : {};
        W.map !== null && W.map.dispose(), W.map = new es(a.x, a.y, L), W.map.texture.name = ce.name + ".shadowMap", W.camera.updateProjectionMatrix();
      }
      r.setRenderTarget(W.map), r.clear();
      const H = W.getViewportCount();
      for (let L = 0; L < H; L++) {
        const F = W.getViewport(L);
        f.set(
          u.x * F.x,
          u.y * F.y,
          u.x * F.z,
          u.y * F.w
        ), K.viewport(f), W.updateMatrices(ce, L), s = W.getFrustum(), U(I, ue, W.camera, ce, this.type);
      }
      W.isPointLightShadow !== !0 && this.type === Hi && D(W, ue), W.needsUpdate = !1;
    }
    _ = this.type, g.needsUpdate = !1, r.setRenderTarget(b, C, X);
  };
  function D(O, I) {
    const ue = e.update(M);
    y.defines.VSM_SAMPLES !== O.blurSamples && (y.defines.VSM_SAMPLES = O.blurSamples, S.defines.VSM_SAMPLES = O.blurSamples, y.needsUpdate = !0, S.needsUpdate = !0), O.mapPass === null && (O.mapPass = new es(a.x, a.y)), y.uniforms.shadow_pass.value = O.map.texture, y.uniforms.resolution.value = O.mapSize, y.uniforms.radius.value = O.radius, r.setRenderTarget(O.mapPass), r.clear(), r.renderBufferDirect(I, null, ue, y, M, null), S.uniforms.shadow_pass.value = O.mapPass.texture, S.uniforms.resolution.value = O.mapSize, S.uniforms.radius.value = O.radius, r.setRenderTarget(O.map), r.clear(), r.renderBufferDirect(I, null, ue, S, M, null);
  }
  function T(O, I, ue, b) {
    let C = null;
    const X = ue.isPointLight === !0 ? O.customDistanceMaterial : O.customDepthMaterial;
    if (X !== void 0)
      C = X;
    else if (C = ue.isPointLight === !0 ? h : c, r.localClippingEnabled && I.clipShadows === !0 && Array.isArray(I.clippingPlanes) && I.clippingPlanes.length !== 0 || I.displacementMap && I.displacementScale !== 0 || I.alphaMap && I.alphaTest > 0 || I.map && I.alphaTest > 0) {
      const K = C.uuid, de = I.uuid;
      let k = m[K];
      k === void 0 && (k = {}, m[K] = k);
      let q = k[de];
      q === void 0 && (q = C.clone(), k[de] = q, I.addEventListener("dispose", j)), C = q;
    }
    if (C.visible = I.visible, C.wireframe = I.wireframe, b === Hi ? C.side = I.shadowSide !== null ? I.shadowSide : I.side : C.side = I.shadowSide !== null ? I.shadowSide : x[I.side], C.alphaMap = I.alphaMap, C.alphaTest = I.alphaTest, C.map = I.map, C.clipShadows = I.clipShadows, C.clippingPlanes = I.clippingPlanes, C.clipIntersection = I.clipIntersection, C.displacementMap = I.displacementMap, C.displacementScale = I.displacementScale, C.displacementBias = I.displacementBias, C.wireframeLinewidth = I.wireframeLinewidth, C.linewidth = I.linewidth, ue.isPointLight === !0 && C.isMeshDistanceMaterial === !0) {
      const K = r.properties.get(C);
      K.light = ue;
    }
    return C;
  }
  function U(O, I, ue, b, C) {
    if (O.visible === !1) return;
    if (O.layers.test(I.layers) && (O.isMesh || O.isLine || O.isPoints) && (O.castShadow || O.receiveShadow && C === Hi) && (!O.frustumCulled || s.intersectsObject(O))) {
      O.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse, O.matrixWorld);
      const de = e.update(O), k = O.material;
      if (Array.isArray(k)) {
        const q = de.groups;
        for (let ne = 0, ce = q.length; ne < ce; ne++) {
          const W = q[ne], Y = k[W.materialIndex];
          if (Y && Y.visible) {
            const H = T(O, Y, b, C);
            O.onBeforeShadow(r, O, I, ue, de, H, W), r.renderBufferDirect(ue, null, de, H, O, W), O.onAfterShadow(r, O, I, ue, de, H, W);
          }
        }
      } else if (k.visible) {
        const q = T(O, k, b, C);
        O.onBeforeShadow(r, O, I, ue, de, q, null), r.renderBufferDirect(ue, null, de, q, O, null), O.onAfterShadow(r, O, I, ue, de, q, null);
      }
    }
    const K = O.children;
    for (let de = 0, k = K.length; de < k; de++)
      U(K[de], I, ue, b, C);
  }
  function j(O) {
    O.target.removeEventListener("dispose", j);
    for (const ue in m) {
      const b = m[ue], C = O.target.uuid;
      C in b && (b[C].dispose(), delete b[C]);
    }
  }
}
function dE(r, e, n) {
  const s = n.isWebGL2;
  function a() {
    let B = !1;
    const me = new cn();
    let be = null;
    const et = new cn(0, 0, 0, 0);
    return {
      setMask: function(Qe) {
        be !== Qe && !B && (r.colorMask(Qe, Qe, Qe, Qe), be = Qe);
      },
      setLocked: function(Qe) {
        B = Qe;
      },
      setClear: function(Qe, St, wt, Ut, Yt) {
        Yt === !0 && (Qe *= Ut, St *= Ut, wt *= Ut), me.set(Qe, St, wt, Ut), et.equals(me) === !1 && (r.clearColor(Qe, St, wt, Ut), et.copy(me));
      },
      reset: function() {
        B = !1, be = null, et.set(-1, 0, 0, 0);
      }
    };
  }
  function u() {
    let B = !1, me = null, be = null, et = null;
    return {
      setTest: function(Qe) {
        Qe ? Ue(r.DEPTH_TEST) : ke(r.DEPTH_TEST);
      },
      setMask: function(Qe) {
        me !== Qe && !B && (r.depthMask(Qe), me = Qe);
      },
      setFunc: function(Qe) {
        if (be !== Qe) {
          switch (Qe) {
            case Lv:
              r.depthFunc(r.NEVER);
              break;
            case Dv:
              r.depthFunc(r.ALWAYS);
              break;
            case Nv:
              r.depthFunc(r.LESS);
              break;
            case wl:
              r.depthFunc(r.LEQUAL);
              break;
            case Uv:
              r.depthFunc(r.EQUAL);
              break;
            case Iv:
              r.depthFunc(r.GEQUAL);
              break;
            case Fv:
              r.depthFunc(r.GREATER);
              break;
            case Ov:
              r.depthFunc(r.NOTEQUAL);
              break;
            default:
              r.depthFunc(r.LEQUAL);
          }
          be = Qe;
        }
      },
      setLocked: function(Qe) {
        B = Qe;
      },
      setClear: function(Qe) {
        et !== Qe && (r.clearDepth(Qe), et = Qe);
      },
      reset: function() {
        B = !1, me = null, be = null, et = null;
      }
    };
  }
  function f() {
    let B = !1, me = null, be = null, et = null, Qe = null, St = null, wt = null, Ut = null, Yt = null;
    return {
      setTest: function(Mt) {
        B || (Mt ? Ue(r.STENCIL_TEST) : ke(r.STENCIL_TEST));
      },
      setMask: function(Mt) {
        me !== Mt && !B && (r.stencilMask(Mt), me = Mt);
      },
      setFunc: function(Mt, Gt, Ct) {
        (be !== Mt || et !== Gt || Qe !== Ct) && (r.stencilFunc(Mt, Gt, Ct), be = Mt, et = Gt, Qe = Ct);
      },
      setOp: function(Mt, Gt, Ct) {
        (St !== Mt || wt !== Gt || Ut !== Ct) && (r.stencilOp(Mt, Gt, Ct), St = Mt, wt = Gt, Ut = Ct);
      },
      setLocked: function(Mt) {
        B = Mt;
      },
      setClear: function(Mt) {
        Yt !== Mt && (r.clearStencil(Mt), Yt = Mt);
      },
      reset: function() {
        B = !1, me = null, be = null, et = null, Qe = null, St = null, wt = null, Ut = null, Yt = null;
      }
    };
  }
  const c = new a(), h = new u(), m = new f(), v = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap();
  let y = {}, S = {}, w = /* @__PURE__ */ new WeakMap(), M = [], g = null, _ = !1, D = null, T = null, U = null, j = null, O = null, I = null, ue = null, b = new Lt(0, 0, 0), C = 0, X = !1, K = null, de = null, k = null, q = null, ne = null;
  const ce = r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let W = !1, Y = 0;
  const H = r.getParameter(r.VERSION);
  H.indexOf("WebGL") !== -1 ? (Y = parseFloat(/^WebGL (\d)/.exec(H)[1]), W = Y >= 1) : H.indexOf("OpenGL ES") !== -1 && (Y = parseFloat(/^OpenGL ES (\d)/.exec(H)[1]), W = Y >= 2);
  let L = null, F = {};
  const G = r.getParameter(r.SCISSOR_BOX), ee = r.getParameter(r.VIEWPORT), pe = new cn().fromArray(G), Me = new cn().fromArray(ee);
  function Te(B, me, be, et) {
    const Qe = new Uint8Array(4), St = r.createTexture();
    r.bindTexture(B, St), r.texParameteri(B, r.TEXTURE_MIN_FILTER, r.NEAREST), r.texParameteri(B, r.TEXTURE_MAG_FILTER, r.NEAREST);
    for (let wt = 0; wt < be; wt++)
      s && (B === r.TEXTURE_3D || B === r.TEXTURE_2D_ARRAY) ? r.texImage3D(me, 0, r.RGBA, 1, 1, et, 0, r.RGBA, r.UNSIGNED_BYTE, Qe) : r.texImage2D(me + wt, 0, r.RGBA, 1, 1, 0, r.RGBA, r.UNSIGNED_BYTE, Qe);
    return St;
  }
  const Ce = {};
  Ce[r.TEXTURE_2D] = Te(r.TEXTURE_2D, r.TEXTURE_2D, 1), Ce[r.TEXTURE_CUBE_MAP] = Te(r.TEXTURE_CUBE_MAP, r.TEXTURE_CUBE_MAP_POSITIVE_X, 6), s && (Ce[r.TEXTURE_2D_ARRAY] = Te(r.TEXTURE_2D_ARRAY, r.TEXTURE_2D_ARRAY, 1, 1), Ce[r.TEXTURE_3D] = Te(r.TEXTURE_3D, r.TEXTURE_3D, 1, 1)), c.setClear(0, 0, 0, 1), h.setClear(1), m.setClear(0), Ue(r.DEPTH_TEST), h.setFunc(wl), ot(!1), P(Jh), Ue(r.CULL_FACE), Ge(Mr);
  function Ue(B) {
    y[B] !== !0 && (r.enable(B), y[B] = !0);
  }
  function ke(B) {
    y[B] !== !1 && (r.disable(B), y[B] = !1);
  }
  function ut(B, me) {
    return S[B] !== me ? (r.bindFramebuffer(B, me), S[B] = me, s && (B === r.DRAW_FRAMEBUFFER && (S[r.FRAMEBUFFER] = me), B === r.FRAMEBUFFER && (S[r.DRAW_FRAMEBUFFER] = me)), !0) : !1;
  }
  function te(B, me) {
    let be = M, et = !1;
    if (B)
      if (be = w.get(me), be === void 0 && (be = [], w.set(me, be)), B.isWebGLMultipleRenderTargets) {
        const Qe = B.texture;
        if (be.length !== Qe.length || be[0] !== r.COLOR_ATTACHMENT0) {
          for (let St = 0, wt = Qe.length; St < wt; St++)
            be[St] = r.COLOR_ATTACHMENT0 + St;
          be.length = Qe.length, et = !0;
        }
      } else
        be[0] !== r.COLOR_ATTACHMENT0 && (be[0] = r.COLOR_ATTACHMENT0, et = !0);
    else
      be[0] !== r.BACK && (be[0] = r.BACK, et = !0);
    et && (n.isWebGL2 ? r.drawBuffers(be) : e.get("WEBGL_draw_buffers").drawBuffersWEBGL(be));
  }
  function Ot(B) {
    return g !== B ? (r.useProgram(B), g = B, !0) : !1;
  }
  const Ke = {
    [Yr]: r.FUNC_ADD,
    [gv]: r.FUNC_SUBTRACT,
    [_v]: r.FUNC_REVERSE_SUBTRACT
  };
  if (s)
    Ke[ip] = r.MIN, Ke[rp] = r.MAX;
  else {
    const B = e.get("EXT_blend_minmax");
    B !== null && (Ke[ip] = B.MIN_EXT, Ke[rp] = B.MAX_EXT);
  }
  const rt = {
    [vv]: r.ZERO,
    [xv]: r.ONE,
    [yv]: r.SRC_COLOR,
    [Qc]: r.SRC_ALPHA,
    [Av]: r.SRC_ALPHA_SATURATE,
    [wv]: r.DST_COLOR,
    [Mv]: r.DST_ALPHA,
    [Sv]: r.ONE_MINUS_SRC_COLOR,
    [Jc]: r.ONE_MINUS_SRC_ALPHA,
    [Tv]: r.ONE_MINUS_DST_COLOR,
    [Ev]: r.ONE_MINUS_DST_ALPHA,
    [bv]: r.CONSTANT_COLOR,
    [Rv]: r.ONE_MINUS_CONSTANT_COLOR,
    [Cv]: r.CONSTANT_ALPHA,
    [Pv]: r.ONE_MINUS_CONSTANT_ALPHA
  };
  function Ge(B, me, be, et, Qe, St, wt, Ut, Yt, Mt) {
    if (B === Mr) {
      _ === !0 && (ke(r.BLEND), _ = !1);
      return;
    }
    if (_ === !1 && (Ue(r.BLEND), _ = !0), B !== mv) {
      if (B !== D || Mt !== X) {
        if ((T !== Yr || O !== Yr) && (r.blendEquation(r.FUNC_ADD), T = Yr, O = Yr), Mt)
          switch (B) {
            case Xs:
              r.blendFuncSeparate(r.ONE, r.ONE_MINUS_SRC_ALPHA, r.ONE, r.ONE_MINUS_SRC_ALPHA);
              break;
            case ep:
              r.blendFunc(r.ONE, r.ONE);
              break;
            case tp:
              r.blendFuncSeparate(r.ZERO, r.ONE_MINUS_SRC_COLOR, r.ZERO, r.ONE);
              break;
            case np:
              r.blendFuncSeparate(r.ZERO, r.SRC_COLOR, r.ZERO, r.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", B);
              break;
          }
        else
          switch (B) {
            case Xs:
              r.blendFuncSeparate(r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA, r.ONE, r.ONE_MINUS_SRC_ALPHA);
              break;
            case ep:
              r.blendFunc(r.SRC_ALPHA, r.ONE);
              break;
            case tp:
              r.blendFuncSeparate(r.ZERO, r.ONE_MINUS_SRC_COLOR, r.ZERO, r.ONE);
              break;
            case np:
              r.blendFunc(r.ZERO, r.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", B);
              break;
          }
        U = null, j = null, I = null, ue = null, b.set(0, 0, 0), C = 0, D = B, X = Mt;
      }
      return;
    }
    Qe = Qe || me, St = St || be, wt = wt || et, (me !== T || Qe !== O) && (r.blendEquationSeparate(Ke[me], Ke[Qe]), T = me, O = Qe), (be !== U || et !== j || St !== I || wt !== ue) && (r.blendFuncSeparate(rt[be], rt[et], rt[St], rt[wt]), U = be, j = et, I = St, ue = wt), (Ut.equals(b) === !1 || Yt !== C) && (r.blendColor(Ut.r, Ut.g, Ut.b, Yt), b.copy(Ut), C = Yt), D = B, X = !1;
  }
  function At(B, me) {
    B.side === Vi ? ke(r.CULL_FACE) : Ue(r.CULL_FACE);
    let be = B.side === vn;
    me && (be = !be), ot(be), B.blending === Xs && B.transparent === !1 ? Ge(Mr) : Ge(B.blending, B.blendEquation, B.blendSrc, B.blendDst, B.blendEquationAlpha, B.blendSrcAlpha, B.blendDstAlpha, B.blendColor, B.blendAlpha, B.premultipliedAlpha), h.setFunc(B.depthFunc), h.setTest(B.depthTest), h.setMask(B.depthWrite), c.setMask(B.colorWrite);
    const et = B.stencilWrite;
    m.setTest(et), et && (m.setMask(B.stencilWriteMask), m.setFunc(B.stencilFunc, B.stencilRef, B.stencilFuncMask), m.setOp(B.stencilFail, B.stencilZFail, B.stencilZPass)), ie(B.polygonOffset, B.polygonOffsetFactor, B.polygonOffsetUnits), B.alphaToCoverage === !0 ? Ue(r.SAMPLE_ALPHA_TO_COVERAGE) : ke(r.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function ot(B) {
    K !== B && (B ? r.frontFace(r.CW) : r.frontFace(r.CCW), K = B);
  }
  function P(B) {
    B !== fv ? (Ue(r.CULL_FACE), B !== de && (B === Jh ? r.cullFace(r.BACK) : B === hv ? r.cullFace(r.FRONT) : r.cullFace(r.FRONT_AND_BACK))) : ke(r.CULL_FACE), de = B;
  }
  function A(B) {
    B !== k && (W && r.lineWidth(B), k = B);
  }
  function ie(B, me, be) {
    B ? (Ue(r.POLYGON_OFFSET_FILL), (q !== me || ne !== be) && (r.polygonOffset(me, be), q = me, ne = be)) : ke(r.POLYGON_OFFSET_FILL);
  }
  function Ee(B) {
    B ? Ue(r.SCISSOR_TEST) : ke(r.SCISSOR_TEST);
  }
  function Se(B) {
    B === void 0 && (B = r.TEXTURE0 + ce - 1), L !== B && (r.activeTexture(B), L = B);
  }
  function Ae(B, me, be) {
    be === void 0 && (L === null ? be = r.TEXTURE0 + ce - 1 : be = L);
    let et = F[be];
    et === void 0 && (et = { type: void 0, texture: void 0 }, F[be] = et), (et.type !== B || et.texture !== me) && (L !== be && (r.activeTexture(be), L = be), r.bindTexture(B, me || Ce[B]), et.type = B, et.texture = me);
  }
  function je() {
    const B = F[L];
    B !== void 0 && B.type !== void 0 && (r.bindTexture(B.type, null), B.type = void 0, B.texture = void 0);
  }
  function Le() {
    try {
      r.compressedTexImage2D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function ze() {
    try {
      r.compressedTexImage3D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function qe() {
    try {
      r.texSubImage2D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function at() {
    try {
      r.texSubImage3D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function ge() {
    try {
      r.compressedTexSubImage2D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function xt() {
    try {
      r.compressedTexSubImage3D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function ht() {
    try {
      r.texStorage2D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function st() {
    try {
      r.texStorage3D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Xe() {
    try {
      r.texImage2D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function Be() {
    try {
      r.texImage3D.apply(r, arguments);
    } catch (B) {
      console.error("THREE.WebGLState:", B);
    }
  }
  function ct(B) {
    pe.equals(B) === !1 && (r.scissor(B.x, B.y, B.z, B.w), pe.copy(B));
  }
  function pt(B) {
    Me.equals(B) === !1 && (r.viewport(B.x, B.y, B.z, B.w), Me.copy(B));
  }
  function yt(B, me) {
    let be = x.get(me);
    be === void 0 && (be = /* @__PURE__ */ new WeakMap(), x.set(me, be));
    let et = be.get(B);
    et === void 0 && (et = r.getUniformBlockIndex(me, B.name), be.set(B, et));
  }
  function De(B, me) {
    const et = x.get(me).get(B);
    v.get(me) !== et && (r.uniformBlockBinding(me, et, B.__bindingPointIndex), v.set(me, et));
  }
  function _e() {
    r.disable(r.BLEND), r.disable(r.CULL_FACE), r.disable(r.DEPTH_TEST), r.disable(r.POLYGON_OFFSET_FILL), r.disable(r.SCISSOR_TEST), r.disable(r.STENCIL_TEST), r.disable(r.SAMPLE_ALPHA_TO_COVERAGE), r.blendEquation(r.FUNC_ADD), r.blendFunc(r.ONE, r.ZERO), r.blendFuncSeparate(r.ONE, r.ZERO, r.ONE, r.ZERO), r.blendColor(0, 0, 0, 0), r.colorMask(!0, !0, !0, !0), r.clearColor(0, 0, 0, 0), r.depthMask(!0), r.depthFunc(r.LESS), r.clearDepth(1), r.stencilMask(4294967295), r.stencilFunc(r.ALWAYS, 0, 4294967295), r.stencilOp(r.KEEP, r.KEEP, r.KEEP), r.clearStencil(0), r.cullFace(r.BACK), r.frontFace(r.CCW), r.polygonOffset(0, 0), r.activeTexture(r.TEXTURE0), r.bindFramebuffer(r.FRAMEBUFFER, null), s === !0 && (r.bindFramebuffer(r.DRAW_FRAMEBUFFER, null), r.bindFramebuffer(r.READ_FRAMEBUFFER, null)), r.useProgram(null), r.lineWidth(1), r.scissor(0, 0, r.canvas.width, r.canvas.height), r.viewport(0, 0, r.canvas.width, r.canvas.height), y = {}, L = null, F = {}, S = {}, w = /* @__PURE__ */ new WeakMap(), M = [], g = null, _ = !1, D = null, T = null, U = null, j = null, O = null, I = null, ue = null, b = new Lt(0, 0, 0), C = 0, X = !1, K = null, de = null, k = null, q = null, ne = null, pe.set(0, 0, r.canvas.width, r.canvas.height), Me.set(0, 0, r.canvas.width, r.canvas.height), c.reset(), h.reset(), m.reset();
  }
  return {
    buffers: {
      color: c,
      depth: h,
      stencil: m
    },
    enable: Ue,
    disable: ke,
    bindFramebuffer: ut,
    drawBuffers: te,
    useProgram: Ot,
    setBlending: Ge,
    setMaterial: At,
    setFlipSided: ot,
    setCullFace: P,
    setLineWidth: A,
    setPolygonOffset: ie,
    setScissorTest: Ee,
    activeTexture: Se,
    bindTexture: Ae,
    unbindTexture: je,
    compressedTexImage2D: Le,
    compressedTexImage3D: ze,
    texImage2D: Xe,
    texImage3D: Be,
    updateUBOMapping: yt,
    uniformBlockBinding: De,
    texStorage2D: ht,
    texStorage3D: st,
    texSubImage2D: qe,
    texSubImage3D: at,
    compressedTexSubImage2D: ge,
    compressedTexSubImage3D: xt,
    scissor: ct,
    viewport: pt,
    reset: _e
  };
}
function fE(r, e, n, s, a, u, f) {
  const c = a.isWebGL2, h = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, m = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), v = /* @__PURE__ */ new WeakMap();
  let x;
  const y = /* @__PURE__ */ new WeakMap();
  let S = !1;
  try {
    S = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function w(P, A) {
    return S ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(P, A)
    ) : Cl("canvas");
  }
  function M(P, A, ie, Ee) {
    let Se = 1;
    if ((P.width > Ee || P.height > Ee) && (Se = Ee / Math.max(P.width, P.height)), Se < 1 || A === !0)
      if (typeof HTMLImageElement < "u" && P instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && P instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && P instanceof ImageBitmap) {
        const Ae = A ? od : Math.floor, je = Ae(Se * P.width), Le = Ae(Se * P.height);
        x === void 0 && (x = w(je, Le));
        const ze = ie ? w(je, Le) : x;
        return ze.width = je, ze.height = Le, ze.getContext("2d").drawImage(P, 0, 0, je, Le), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + P.width + "x" + P.height + ") to (" + je + "x" + Le + ")."), ze;
      } else
        return "data" in P && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + P.width + "x" + P.height + ")."), P;
    return P;
  }
  function g(P) {
    return Up(P.width) && Up(P.height);
  }
  function _(P) {
    return c ? !1 : P.wrapS !== gi || P.wrapT !== gi || P.minFilter !== Mn && P.minFilter !== Jn;
  }
  function D(P, A) {
    return P.generateMipmaps && A && P.minFilter !== Mn && P.minFilter !== Jn;
  }
  function T(P) {
    r.generateMipmap(P);
  }
  function U(P, A, ie, Ee, Se = !1) {
    if (c === !1) return A;
    if (P !== null) {
      if (r[P] !== void 0) return r[P];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + P + "'");
    }
    let Ae = A;
    if (A === r.RED && (ie === r.FLOAT && (Ae = r.R32F), ie === r.HALF_FLOAT && (Ae = r.R16F), ie === r.UNSIGNED_BYTE && (Ae = r.R8)), A === r.RED_INTEGER && (ie === r.UNSIGNED_BYTE && (Ae = r.R8UI), ie === r.UNSIGNED_SHORT && (Ae = r.R16UI), ie === r.UNSIGNED_INT && (Ae = r.R32UI), ie === r.BYTE && (Ae = r.R8I), ie === r.SHORT && (Ae = r.R16I), ie === r.INT && (Ae = r.R32I)), A === r.RG && (ie === r.FLOAT && (Ae = r.RG32F), ie === r.HALF_FLOAT && (Ae = r.RG16F), ie === r.UNSIGNED_BYTE && (Ae = r.RG8)), A === r.RGBA) {
      const je = Se ? Tl : Nt.getTransfer(Ee);
      ie === r.FLOAT && (Ae = r.RGBA32F), ie === r.HALF_FLOAT && (Ae = r.RGBA16F), ie === r.UNSIGNED_BYTE && (Ae = je === Bt ? r.SRGB8_ALPHA8 : r.RGBA8), ie === r.UNSIGNED_SHORT_4_4_4_4 && (Ae = r.RGBA4), ie === r.UNSIGNED_SHORT_5_5_5_1 && (Ae = r.RGB5_A1);
    }
    return (Ae === r.R16F || Ae === r.R32F || Ae === r.RG16F || Ae === r.RG32F || Ae === r.RGBA16F || Ae === r.RGBA32F) && e.get("EXT_color_buffer_float"), Ae;
  }
  function j(P, A, ie) {
    return D(P, ie) === !0 || P.isFramebufferTexture && P.minFilter !== Mn && P.minFilter !== Jn ? Math.log2(Math.max(A.width, A.height)) + 1 : P.mipmaps !== void 0 && P.mipmaps.length > 0 ? P.mipmaps.length : P.isCompressedTexture && Array.isArray(P.image) ? A.mipmaps.length : 1;
  }
  function O(P) {
    return P === Mn || P === sp || P === Sc ? r.NEAREST : r.LINEAR;
  }
  function I(P) {
    const A = P.target;
    A.removeEventListener("dispose", I), b(A), A.isVideoTexture && v.delete(A);
  }
  function ue(P) {
    const A = P.target;
    A.removeEventListener("dispose", ue), X(A);
  }
  function b(P) {
    const A = s.get(P);
    if (A.__webglInit === void 0) return;
    const ie = P.source, Ee = y.get(ie);
    if (Ee) {
      const Se = Ee[A.__cacheKey];
      Se.usedTimes--, Se.usedTimes === 0 && C(P), Object.keys(Ee).length === 0 && y.delete(ie);
    }
    s.remove(P);
  }
  function C(P) {
    const A = s.get(P);
    r.deleteTexture(A.__webglTexture);
    const ie = P.source, Ee = y.get(ie);
    delete Ee[A.__cacheKey], f.memory.textures--;
  }
  function X(P) {
    const A = P.texture, ie = s.get(P), Ee = s.get(A);
    if (Ee.__webglTexture !== void 0 && (r.deleteTexture(Ee.__webglTexture), f.memory.textures--), P.depthTexture && P.depthTexture.dispose(), P.isWebGLCubeRenderTarget)
      for (let Se = 0; Se < 6; Se++) {
        if (Array.isArray(ie.__webglFramebuffer[Se]))
          for (let Ae = 0; Ae < ie.__webglFramebuffer[Se].length; Ae++) r.deleteFramebuffer(ie.__webglFramebuffer[Se][Ae]);
        else
          r.deleteFramebuffer(ie.__webglFramebuffer[Se]);
        ie.__webglDepthbuffer && r.deleteRenderbuffer(ie.__webglDepthbuffer[Se]);
      }
    else {
      if (Array.isArray(ie.__webglFramebuffer))
        for (let Se = 0; Se < ie.__webglFramebuffer.length; Se++) r.deleteFramebuffer(ie.__webglFramebuffer[Se]);
      else
        r.deleteFramebuffer(ie.__webglFramebuffer);
      if (ie.__webglDepthbuffer && r.deleteRenderbuffer(ie.__webglDepthbuffer), ie.__webglMultisampledFramebuffer && r.deleteFramebuffer(ie.__webglMultisampledFramebuffer), ie.__webglColorRenderbuffer)
        for (let Se = 0; Se < ie.__webglColorRenderbuffer.length; Se++)
          ie.__webglColorRenderbuffer[Se] && r.deleteRenderbuffer(ie.__webglColorRenderbuffer[Se]);
      ie.__webglDepthRenderbuffer && r.deleteRenderbuffer(ie.__webglDepthRenderbuffer);
    }
    if (P.isWebGLMultipleRenderTargets)
      for (let Se = 0, Ae = A.length; Se < Ae; Se++) {
        const je = s.get(A[Se]);
        je.__webglTexture && (r.deleteTexture(je.__webglTexture), f.memory.textures--), s.remove(A[Se]);
      }
    s.remove(A), s.remove(P);
  }
  let K = 0;
  function de() {
    K = 0;
  }
  function k() {
    const P = K;
    return P >= a.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + P + " texture units while this GPU supports only " + a.maxTextures), K += 1, P;
  }
  function q(P) {
    const A = [];
    return A.push(P.wrapS), A.push(P.wrapT), A.push(P.wrapR || 0), A.push(P.magFilter), A.push(P.minFilter), A.push(P.anisotropy), A.push(P.internalFormat), A.push(P.format), A.push(P.type), A.push(P.generateMipmaps), A.push(P.premultiplyAlpha), A.push(P.flipY), A.push(P.unpackAlignment), A.push(P.colorSpace), A.join();
  }
  function ne(P, A) {
    const ie = s.get(P);
    if (P.isVideoTexture && At(P), P.isRenderTargetTexture === !1 && P.version > 0 && ie.__version !== P.version) {
      const Ee = P.image;
      if (Ee === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (Ee.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        pe(ie, P, A);
        return;
      }
    }
    n.bindTexture(r.TEXTURE_2D, ie.__webglTexture, r.TEXTURE0 + A);
  }
  function ce(P, A) {
    const ie = s.get(P);
    if (P.version > 0 && ie.__version !== P.version) {
      pe(ie, P, A);
      return;
    }
    n.bindTexture(r.TEXTURE_2D_ARRAY, ie.__webglTexture, r.TEXTURE0 + A);
  }
  function W(P, A) {
    const ie = s.get(P);
    if (P.version > 0 && ie.__version !== P.version) {
      pe(ie, P, A);
      return;
    }
    n.bindTexture(r.TEXTURE_3D, ie.__webglTexture, r.TEXTURE0 + A);
  }
  function Y(P, A) {
    const ie = s.get(P);
    if (P.version > 0 && ie.__version !== P.version) {
      Me(ie, P, A);
      return;
    }
    n.bindTexture(r.TEXTURE_CUBE_MAP, ie.__webglTexture, r.TEXTURE0 + A);
  }
  const H = {
    [nd]: r.REPEAT,
    [gi]: r.CLAMP_TO_EDGE,
    [id]: r.MIRRORED_REPEAT
  }, L = {
    [Mn]: r.NEAREST,
    [sp]: r.NEAREST_MIPMAP_NEAREST,
    [Sc]: r.NEAREST_MIPMAP_LINEAR,
    [Jn]: r.LINEAR,
    [jv]: r.LINEAR_MIPMAP_NEAREST,
    [Xo]: r.LINEAR_MIPMAP_LINEAR
  }, F = {
    [s0]: r.NEVER,
    [d0]: r.ALWAYS,
    [o0]: r.LESS,
    [Vm]: r.LEQUAL,
    [a0]: r.EQUAL,
    [c0]: r.GEQUAL,
    [l0]: r.GREATER,
    [u0]: r.NOTEQUAL
  };
  function G(P, A, ie) {
    if (ie ? (r.texParameteri(P, r.TEXTURE_WRAP_S, H[A.wrapS]), r.texParameteri(P, r.TEXTURE_WRAP_T, H[A.wrapT]), (P === r.TEXTURE_3D || P === r.TEXTURE_2D_ARRAY) && r.texParameteri(P, r.TEXTURE_WRAP_R, H[A.wrapR]), r.texParameteri(P, r.TEXTURE_MAG_FILTER, L[A.magFilter]), r.texParameteri(P, r.TEXTURE_MIN_FILTER, L[A.minFilter])) : (r.texParameteri(P, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(P, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), (P === r.TEXTURE_3D || P === r.TEXTURE_2D_ARRAY) && r.texParameteri(P, r.TEXTURE_WRAP_R, r.CLAMP_TO_EDGE), (A.wrapS !== gi || A.wrapT !== gi) && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."), r.texParameteri(P, r.TEXTURE_MAG_FILTER, O(A.magFilter)), r.texParameteri(P, r.TEXTURE_MIN_FILTER, O(A.minFilter)), A.minFilter !== Mn && A.minFilter !== Jn && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")), A.compareFunction && (r.texParameteri(P, r.TEXTURE_COMPARE_MODE, r.COMPARE_REF_TO_TEXTURE), r.texParameteri(P, r.TEXTURE_COMPARE_FUNC, F[A.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
      const Ee = e.get("EXT_texture_filter_anisotropic");
      if (A.magFilter === Mn || A.minFilter !== Sc && A.minFilter !== Xo || A.type === Sr && e.has("OES_texture_float_linear") === !1 || c === !1 && A.type === jo && e.has("OES_texture_half_float_linear") === !1) return;
      (A.anisotropy > 1 || s.get(A).__currentAnisotropy) && (r.texParameterf(P, Ee.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(A.anisotropy, a.getMaxAnisotropy())), s.get(A).__currentAnisotropy = A.anisotropy);
    }
  }
  function ee(P, A) {
    let ie = !1;
    P.__webglInit === void 0 && (P.__webglInit = !0, A.addEventListener("dispose", I));
    const Ee = A.source;
    let Se = y.get(Ee);
    Se === void 0 && (Se = {}, y.set(Ee, Se));
    const Ae = q(A);
    if (Ae !== P.__cacheKey) {
      Se[Ae] === void 0 && (Se[Ae] = {
        texture: r.createTexture(),
        usedTimes: 0
      }, f.memory.textures++, ie = !0), Se[Ae].usedTimes++;
      const je = Se[P.__cacheKey];
      je !== void 0 && (Se[P.__cacheKey].usedTimes--, je.usedTimes === 0 && C(A)), P.__cacheKey = Ae, P.__webglTexture = Se[Ae].texture;
    }
    return ie;
  }
  function pe(P, A, ie) {
    let Ee = r.TEXTURE_2D;
    (A.isDataArrayTexture || A.isCompressedArrayTexture) && (Ee = r.TEXTURE_2D_ARRAY), A.isData3DTexture && (Ee = r.TEXTURE_3D);
    const Se = ee(P, A), Ae = A.source;
    n.bindTexture(Ee, P.__webglTexture, r.TEXTURE0 + ie);
    const je = s.get(Ae);
    if (Ae.version !== je.__version || Se === !0) {
      n.activeTexture(r.TEXTURE0 + ie);
      const Le = Nt.getPrimaries(Nt.workingColorSpace), ze = A.colorSpace === ti ? null : Nt.getPrimaries(A.colorSpace), qe = A.colorSpace === ti || Le === ze ? r.NONE : r.BROWSER_DEFAULT_WEBGL;
      r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, A.flipY), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, A.premultiplyAlpha), r.pixelStorei(r.UNPACK_ALIGNMENT, A.unpackAlignment), r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL, qe);
      const at = _(A) && g(A.image) === !1;
      let ge = M(A.image, at, !1, a.maxTextureSize);
      ge = ot(A, ge);
      const xt = g(ge) || c, ht = u.convert(A.format, A.colorSpace);
      let st = u.convert(A.type), Xe = U(A.internalFormat, ht, st, A.colorSpace, A.isVideoTexture);
      G(Ee, A, xt);
      let Be;
      const ct = A.mipmaps, pt = c && A.isVideoTexture !== !0 && Xe !== Hm, yt = je.__version === void 0 || Se === !0, De = j(A, ge, xt);
      if (A.isDepthTexture)
        Xe = r.DEPTH_COMPONENT, c ? A.type === Sr ? Xe = r.DEPTH_COMPONENT32F : A.type === yr ? Xe = r.DEPTH_COMPONENT24 : A.type === Zr ? Xe = r.DEPTH24_STENCIL8 : Xe = r.DEPTH_COMPONENT16 : A.type === Sr && console.error("WebGLRenderer: Floating point depth texture requires WebGL2."), A.format === Qr && Xe === r.DEPTH_COMPONENT && A.type !== md && A.type !== yr && (console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."), A.type = yr, st = u.convert(A.type)), A.format === $s && Xe === r.DEPTH_COMPONENT && (Xe = r.DEPTH_STENCIL, A.type !== Zr && (console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."), A.type = Zr, st = u.convert(A.type))), yt && (pt ? n.texStorage2D(r.TEXTURE_2D, 1, Xe, ge.width, ge.height) : n.texImage2D(r.TEXTURE_2D, 0, Xe, ge.width, ge.height, 0, ht, st, null));
      else if (A.isDataTexture)
        if (ct.length > 0 && xt) {
          pt && yt && n.texStorage2D(r.TEXTURE_2D, De, Xe, ct[0].width, ct[0].height);
          for (let _e = 0, B = ct.length; _e < B; _e++)
            Be = ct[_e], pt ? n.texSubImage2D(r.TEXTURE_2D, _e, 0, 0, Be.width, Be.height, ht, st, Be.data) : n.texImage2D(r.TEXTURE_2D, _e, Xe, Be.width, Be.height, 0, ht, st, Be.data);
          A.generateMipmaps = !1;
        } else
          pt ? (yt && n.texStorage2D(r.TEXTURE_2D, De, Xe, ge.width, ge.height), n.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, ge.width, ge.height, ht, st, ge.data)) : n.texImage2D(r.TEXTURE_2D, 0, Xe, ge.width, ge.height, 0, ht, st, ge.data);
      else if (A.isCompressedTexture)
        if (A.isCompressedArrayTexture) {
          pt && yt && n.texStorage3D(r.TEXTURE_2D_ARRAY, De, Xe, ct[0].width, ct[0].height, ge.depth);
          for (let _e = 0, B = ct.length; _e < B; _e++)
            Be = ct[_e], A.format !== _i ? ht !== null ? pt ? n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY, _e, 0, 0, 0, Be.width, Be.height, ge.depth, ht, Be.data, 0, 0) : n.compressedTexImage3D(r.TEXTURE_2D_ARRAY, _e, Xe, Be.width, Be.height, ge.depth, 0, Be.data, 0, 0) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : pt ? n.texSubImage3D(r.TEXTURE_2D_ARRAY, _e, 0, 0, 0, Be.width, Be.height, ge.depth, ht, st, Be.data) : n.texImage3D(r.TEXTURE_2D_ARRAY, _e, Xe, Be.width, Be.height, ge.depth, 0, ht, st, Be.data);
        } else {
          pt && yt && n.texStorage2D(r.TEXTURE_2D, De, Xe, ct[0].width, ct[0].height);
          for (let _e = 0, B = ct.length; _e < B; _e++)
            Be = ct[_e], A.format !== _i ? ht !== null ? pt ? n.compressedTexSubImage2D(r.TEXTURE_2D, _e, 0, 0, Be.width, Be.height, ht, Be.data) : n.compressedTexImage2D(r.TEXTURE_2D, _e, Xe, Be.width, Be.height, 0, Be.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : pt ? n.texSubImage2D(r.TEXTURE_2D, _e, 0, 0, Be.width, Be.height, ht, st, Be.data) : n.texImage2D(r.TEXTURE_2D, _e, Xe, Be.width, Be.height, 0, ht, st, Be.data);
        }
      else if (A.isDataArrayTexture)
        pt ? (yt && n.texStorage3D(r.TEXTURE_2D_ARRAY, De, Xe, ge.width, ge.height, ge.depth), n.texSubImage3D(r.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ge.width, ge.height, ge.depth, ht, st, ge.data)) : n.texImage3D(r.TEXTURE_2D_ARRAY, 0, Xe, ge.width, ge.height, ge.depth, 0, ht, st, ge.data);
      else if (A.isData3DTexture)
        pt ? (yt && n.texStorage3D(r.TEXTURE_3D, De, Xe, ge.width, ge.height, ge.depth), n.texSubImage3D(r.TEXTURE_3D, 0, 0, 0, 0, ge.width, ge.height, ge.depth, ht, st, ge.data)) : n.texImage3D(r.TEXTURE_3D, 0, Xe, ge.width, ge.height, ge.depth, 0, ht, st, ge.data);
      else if (A.isFramebufferTexture) {
        if (yt)
          if (pt)
            n.texStorage2D(r.TEXTURE_2D, De, Xe, ge.width, ge.height);
          else {
            let _e = ge.width, B = ge.height;
            for (let me = 0; me < De; me++)
              n.texImage2D(r.TEXTURE_2D, me, Xe, _e, B, 0, ht, st, null), _e >>= 1, B >>= 1;
          }
      } else if (ct.length > 0 && xt) {
        pt && yt && n.texStorage2D(r.TEXTURE_2D, De, Xe, ct[0].width, ct[0].height);
        for (let _e = 0, B = ct.length; _e < B; _e++)
          Be = ct[_e], pt ? n.texSubImage2D(r.TEXTURE_2D, _e, 0, 0, ht, st, Be) : n.texImage2D(r.TEXTURE_2D, _e, Xe, ht, st, Be);
        A.generateMipmaps = !1;
      } else
        pt ? (yt && n.texStorage2D(r.TEXTURE_2D, De, Xe, ge.width, ge.height), n.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, ht, st, ge)) : n.texImage2D(r.TEXTURE_2D, 0, Xe, ht, st, ge);
      D(A, xt) && T(Ee), je.__version = Ae.version, A.onUpdate && A.onUpdate(A);
    }
    P.__version = A.version;
  }
  function Me(P, A, ie) {
    if (A.image.length !== 6) return;
    const Ee = ee(P, A), Se = A.source;
    n.bindTexture(r.TEXTURE_CUBE_MAP, P.__webglTexture, r.TEXTURE0 + ie);
    const Ae = s.get(Se);
    if (Se.version !== Ae.__version || Ee === !0) {
      n.activeTexture(r.TEXTURE0 + ie);
      const je = Nt.getPrimaries(Nt.workingColorSpace), Le = A.colorSpace === ti ? null : Nt.getPrimaries(A.colorSpace), ze = A.colorSpace === ti || je === Le ? r.NONE : r.BROWSER_DEFAULT_WEBGL;
      r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, A.flipY), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, A.premultiplyAlpha), r.pixelStorei(r.UNPACK_ALIGNMENT, A.unpackAlignment), r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL, ze);
      const qe = A.isCompressedTexture || A.image[0].isCompressedTexture, at = A.image[0] && A.image[0].isDataTexture, ge = [];
      for (let _e = 0; _e < 6; _e++)
        !qe && !at ? ge[_e] = M(A.image[_e], !1, !0, a.maxCubemapSize) : ge[_e] = at ? A.image[_e].image : A.image[_e], ge[_e] = ot(A, ge[_e]);
      const xt = ge[0], ht = g(xt) || c, st = u.convert(A.format, A.colorSpace), Xe = u.convert(A.type), Be = U(A.internalFormat, st, Xe, A.colorSpace), ct = c && A.isVideoTexture !== !0, pt = Ae.__version === void 0 || Ee === !0;
      let yt = j(A, xt, ht);
      G(r.TEXTURE_CUBE_MAP, A, ht);
      let De;
      if (qe) {
        ct && pt && n.texStorage2D(r.TEXTURE_CUBE_MAP, yt, Be, xt.width, xt.height);
        for (let _e = 0; _e < 6; _e++) {
          De = ge[_e].mipmaps;
          for (let B = 0; B < De.length; B++) {
            const me = De[B];
            A.format !== _i ? st !== null ? ct ? n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B, 0, 0, me.width, me.height, st, me.data) : n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B, Be, me.width, me.height, 0, me.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : ct ? n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B, 0, 0, me.width, me.height, st, Xe, me.data) : n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B, Be, me.width, me.height, 0, st, Xe, me.data);
          }
        }
      } else {
        De = A.mipmaps, ct && pt && (De.length > 0 && yt++, n.texStorage2D(r.TEXTURE_CUBE_MAP, yt, Be, ge[0].width, ge[0].height));
        for (let _e = 0; _e < 6; _e++)
          if (at) {
            ct ? n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, 0, 0, ge[_e].width, ge[_e].height, st, Xe, ge[_e].data) : n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, Be, ge[_e].width, ge[_e].height, 0, st, Xe, ge[_e].data);
            for (let B = 0; B < De.length; B++) {
              const be = De[B].image[_e].image;
              ct ? n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B + 1, 0, 0, be.width, be.height, st, Xe, be.data) : n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B + 1, Be, be.width, be.height, 0, st, Xe, be.data);
            }
          } else {
            ct ? n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, 0, 0, st, Xe, ge[_e]) : n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, 0, Be, st, Xe, ge[_e]);
            for (let B = 0; B < De.length; B++) {
              const me = De[B];
              ct ? n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B + 1, 0, 0, st, Xe, me.image[_e]) : n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + _e, B + 1, Be, st, Xe, me.image[_e]);
            }
          }
      }
      D(A, ht) && T(r.TEXTURE_CUBE_MAP), Ae.__version = Se.version, A.onUpdate && A.onUpdate(A);
    }
    P.__version = A.version;
  }
  function Te(P, A, ie, Ee, Se, Ae) {
    const je = u.convert(ie.format, ie.colorSpace), Le = u.convert(ie.type), ze = U(ie.internalFormat, je, Le, ie.colorSpace);
    if (!s.get(A).__hasExternalTextures) {
      const at = Math.max(1, A.width >> Ae), ge = Math.max(1, A.height >> Ae);
      Se === r.TEXTURE_3D || Se === r.TEXTURE_2D_ARRAY ? n.texImage3D(Se, Ae, ze, at, ge, A.depth, 0, je, Le, null) : n.texImage2D(Se, Ae, ze, at, ge, 0, je, Le, null);
    }
    n.bindFramebuffer(r.FRAMEBUFFER, P), Ge(A) ? h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER, Ee, Se, s.get(ie).__webglTexture, 0, rt(A)) : (Se === r.TEXTURE_2D || Se >= r.TEXTURE_CUBE_MAP_POSITIVE_X && Se <= r.TEXTURE_CUBE_MAP_NEGATIVE_Z) && r.framebufferTexture2D(r.FRAMEBUFFER, Ee, Se, s.get(ie).__webglTexture, Ae), n.bindFramebuffer(r.FRAMEBUFFER, null);
  }
  function Ce(P, A, ie) {
    if (r.bindRenderbuffer(r.RENDERBUFFER, P), A.depthBuffer && !A.stencilBuffer) {
      let Ee = c === !0 ? r.DEPTH_COMPONENT24 : r.DEPTH_COMPONENT16;
      if (ie || Ge(A)) {
        const Se = A.depthTexture;
        Se && Se.isDepthTexture && (Se.type === Sr ? Ee = r.DEPTH_COMPONENT32F : Se.type === yr && (Ee = r.DEPTH_COMPONENT24));
        const Ae = rt(A);
        Ge(A) ? h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER, Ae, Ee, A.width, A.height) : r.renderbufferStorageMultisample(r.RENDERBUFFER, Ae, Ee, A.width, A.height);
      } else
        r.renderbufferStorage(r.RENDERBUFFER, Ee, A.width, A.height);
      r.framebufferRenderbuffer(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.RENDERBUFFER, P);
    } else if (A.depthBuffer && A.stencilBuffer) {
      const Ee = rt(A);
      ie && Ge(A) === !1 ? r.renderbufferStorageMultisample(r.RENDERBUFFER, Ee, r.DEPTH24_STENCIL8, A.width, A.height) : Ge(A) ? h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER, Ee, r.DEPTH24_STENCIL8, A.width, A.height) : r.renderbufferStorage(r.RENDERBUFFER, r.DEPTH_STENCIL, A.width, A.height), r.framebufferRenderbuffer(r.FRAMEBUFFER, r.DEPTH_STENCIL_ATTACHMENT, r.RENDERBUFFER, P);
    } else {
      const Ee = A.isWebGLMultipleRenderTargets === !0 ? A.texture : [A.texture];
      for (let Se = 0; Se < Ee.length; Se++) {
        const Ae = Ee[Se], je = u.convert(Ae.format, Ae.colorSpace), Le = u.convert(Ae.type), ze = U(Ae.internalFormat, je, Le, Ae.colorSpace), qe = rt(A);
        ie && Ge(A) === !1 ? r.renderbufferStorageMultisample(r.RENDERBUFFER, qe, ze, A.width, A.height) : Ge(A) ? h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER, qe, ze, A.width, A.height) : r.renderbufferStorage(r.RENDERBUFFER, ze, A.width, A.height);
      }
    }
    r.bindRenderbuffer(r.RENDERBUFFER, null);
  }
  function Ue(P, A) {
    if (A && A.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (n.bindFramebuffer(r.FRAMEBUFFER, P), !(A.depthTexture && A.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    (!s.get(A.depthTexture).__webglTexture || A.depthTexture.image.width !== A.width || A.depthTexture.image.height !== A.height) && (A.depthTexture.image.width = A.width, A.depthTexture.image.height = A.height, A.depthTexture.needsUpdate = !0), ne(A.depthTexture, 0);
    const Ee = s.get(A.depthTexture).__webglTexture, Se = rt(A);
    if (A.depthTexture.format === Qr)
      Ge(A) ? h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.TEXTURE_2D, Ee, 0, Se) : r.framebufferTexture2D(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.TEXTURE_2D, Ee, 0);
    else if (A.depthTexture.format === $s)
      Ge(A) ? h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER, r.DEPTH_STENCIL_ATTACHMENT, r.TEXTURE_2D, Ee, 0, Se) : r.framebufferTexture2D(r.FRAMEBUFFER, r.DEPTH_STENCIL_ATTACHMENT, r.TEXTURE_2D, Ee, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function ke(P) {
    const A = s.get(P), ie = P.isWebGLCubeRenderTarget === !0;
    if (P.depthTexture && !A.__autoAllocateDepthBuffer) {
      if (ie) throw new Error("target.depthTexture not supported in Cube render targets");
      Ue(A.__webglFramebuffer, P);
    } else if (ie) {
      A.__webglDepthbuffer = [];
      for (let Ee = 0; Ee < 6; Ee++)
        n.bindFramebuffer(r.FRAMEBUFFER, A.__webglFramebuffer[Ee]), A.__webglDepthbuffer[Ee] = r.createRenderbuffer(), Ce(A.__webglDepthbuffer[Ee], P, !1);
    } else
      n.bindFramebuffer(r.FRAMEBUFFER, A.__webglFramebuffer), A.__webglDepthbuffer = r.createRenderbuffer(), Ce(A.__webglDepthbuffer, P, !1);
    n.bindFramebuffer(r.FRAMEBUFFER, null);
  }
  function ut(P, A, ie) {
    const Ee = s.get(P);
    A !== void 0 && Te(Ee.__webglFramebuffer, P, P.texture, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, 0), ie !== void 0 && ke(P);
  }
  function te(P) {
    const A = P.texture, ie = s.get(P), Ee = s.get(A);
    P.addEventListener("dispose", ue), P.isWebGLMultipleRenderTargets !== !0 && (Ee.__webglTexture === void 0 && (Ee.__webglTexture = r.createTexture()), Ee.__version = A.version, f.memory.textures++);
    const Se = P.isWebGLCubeRenderTarget === !0, Ae = P.isWebGLMultipleRenderTargets === !0, je = g(P) || c;
    if (Se) {
      ie.__webglFramebuffer = [];
      for (let Le = 0; Le < 6; Le++)
        if (c && A.mipmaps && A.mipmaps.length > 0) {
          ie.__webglFramebuffer[Le] = [];
          for (let ze = 0; ze < A.mipmaps.length; ze++)
            ie.__webglFramebuffer[Le][ze] = r.createFramebuffer();
        } else
          ie.__webglFramebuffer[Le] = r.createFramebuffer();
    } else {
      if (c && A.mipmaps && A.mipmaps.length > 0) {
        ie.__webglFramebuffer = [];
        for (let Le = 0; Le < A.mipmaps.length; Le++)
          ie.__webglFramebuffer[Le] = r.createFramebuffer();
      } else
        ie.__webglFramebuffer = r.createFramebuffer();
      if (Ae)
        if (a.drawBuffers) {
          const Le = P.texture;
          for (let ze = 0, qe = Le.length; ze < qe; ze++) {
            const at = s.get(Le[ze]);
            at.__webglTexture === void 0 && (at.__webglTexture = r.createTexture(), f.memory.textures++);
          }
        } else
          console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");
      if (c && P.samples > 0 && Ge(P) === !1) {
        const Le = Ae ? A : [A];
        ie.__webglMultisampledFramebuffer = r.createFramebuffer(), ie.__webglColorRenderbuffer = [], n.bindFramebuffer(r.FRAMEBUFFER, ie.__webglMultisampledFramebuffer);
        for (let ze = 0; ze < Le.length; ze++) {
          const qe = Le[ze];
          ie.__webglColorRenderbuffer[ze] = r.createRenderbuffer(), r.bindRenderbuffer(r.RENDERBUFFER, ie.__webglColorRenderbuffer[ze]);
          const at = u.convert(qe.format, qe.colorSpace), ge = u.convert(qe.type), xt = U(qe.internalFormat, at, ge, qe.colorSpace, P.isXRRenderTarget === !0), ht = rt(P);
          r.renderbufferStorageMultisample(r.RENDERBUFFER, ht, xt, P.width, P.height), r.framebufferRenderbuffer(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + ze, r.RENDERBUFFER, ie.__webglColorRenderbuffer[ze]);
        }
        r.bindRenderbuffer(r.RENDERBUFFER, null), P.depthBuffer && (ie.__webglDepthRenderbuffer = r.createRenderbuffer(), Ce(ie.__webglDepthRenderbuffer, P, !0)), n.bindFramebuffer(r.FRAMEBUFFER, null);
      }
    }
    if (Se) {
      n.bindTexture(r.TEXTURE_CUBE_MAP, Ee.__webglTexture), G(r.TEXTURE_CUBE_MAP, A, je);
      for (let Le = 0; Le < 6; Le++)
        if (c && A.mipmaps && A.mipmaps.length > 0)
          for (let ze = 0; ze < A.mipmaps.length; ze++)
            Te(ie.__webglFramebuffer[Le][ze], P, A, r.COLOR_ATTACHMENT0, r.TEXTURE_CUBE_MAP_POSITIVE_X + Le, ze);
        else
          Te(ie.__webglFramebuffer[Le], P, A, r.COLOR_ATTACHMENT0, r.TEXTURE_CUBE_MAP_POSITIVE_X + Le, 0);
      D(A, je) && T(r.TEXTURE_CUBE_MAP), n.unbindTexture();
    } else if (Ae) {
      const Le = P.texture;
      for (let ze = 0, qe = Le.length; ze < qe; ze++) {
        const at = Le[ze], ge = s.get(at);
        n.bindTexture(r.TEXTURE_2D, ge.__webglTexture), G(r.TEXTURE_2D, at, je), Te(ie.__webglFramebuffer, P, at, r.COLOR_ATTACHMENT0 + ze, r.TEXTURE_2D, 0), D(at, je) && T(r.TEXTURE_2D);
      }
      n.unbindTexture();
    } else {
      let Le = r.TEXTURE_2D;
      if ((P.isWebGL3DRenderTarget || P.isWebGLArrayRenderTarget) && (c ? Le = P.isWebGL3DRenderTarget ? r.TEXTURE_3D : r.TEXTURE_2D_ARRAY : console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")), n.bindTexture(Le, Ee.__webglTexture), G(Le, A, je), c && A.mipmaps && A.mipmaps.length > 0)
        for (let ze = 0; ze < A.mipmaps.length; ze++)
          Te(ie.__webglFramebuffer[ze], P, A, r.COLOR_ATTACHMENT0, Le, ze);
      else
        Te(ie.__webglFramebuffer, P, A, r.COLOR_ATTACHMENT0, Le, 0);
      D(A, je) && T(Le), n.unbindTexture();
    }
    P.depthBuffer && ke(P);
  }
  function Ot(P) {
    const A = g(P) || c, ie = P.isWebGLMultipleRenderTargets === !0 ? P.texture : [P.texture];
    for (let Ee = 0, Se = ie.length; Ee < Se; Ee++) {
      const Ae = ie[Ee];
      if (D(Ae, A)) {
        const je = P.isWebGLCubeRenderTarget ? r.TEXTURE_CUBE_MAP : r.TEXTURE_2D, Le = s.get(Ae).__webglTexture;
        n.bindTexture(je, Le), T(je), n.unbindTexture();
      }
    }
  }
  function Ke(P) {
    if (c && P.samples > 0 && Ge(P) === !1) {
      const A = P.isWebGLMultipleRenderTargets ? P.texture : [P.texture], ie = P.width, Ee = P.height;
      let Se = r.COLOR_BUFFER_BIT;
      const Ae = [], je = P.stencilBuffer ? r.DEPTH_STENCIL_ATTACHMENT : r.DEPTH_ATTACHMENT, Le = s.get(P), ze = P.isWebGLMultipleRenderTargets === !0;
      if (ze)
        for (let qe = 0; qe < A.length; qe++)
          n.bindFramebuffer(r.FRAMEBUFFER, Le.__webglMultisampledFramebuffer), r.framebufferRenderbuffer(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + qe, r.RENDERBUFFER, null), n.bindFramebuffer(r.FRAMEBUFFER, Le.__webglFramebuffer), r.framebufferTexture2D(r.DRAW_FRAMEBUFFER, r.COLOR_ATTACHMENT0 + qe, r.TEXTURE_2D, null, 0);
      n.bindFramebuffer(r.READ_FRAMEBUFFER, Le.__webglMultisampledFramebuffer), n.bindFramebuffer(r.DRAW_FRAMEBUFFER, Le.__webglFramebuffer);
      for (let qe = 0; qe < A.length; qe++) {
        Ae.push(r.COLOR_ATTACHMENT0 + qe), P.depthBuffer && Ae.push(je);
        const at = Le.__ignoreDepthValues !== void 0 ? Le.__ignoreDepthValues : !1;
        if (at === !1 && (P.depthBuffer && (Se |= r.DEPTH_BUFFER_BIT), P.stencilBuffer && (Se |= r.STENCIL_BUFFER_BIT)), ze && r.framebufferRenderbuffer(r.READ_FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.RENDERBUFFER, Le.__webglColorRenderbuffer[qe]), at === !0 && (r.invalidateFramebuffer(r.READ_FRAMEBUFFER, [je]), r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER, [je])), ze) {
          const ge = s.get(A[qe]).__webglTexture;
          r.framebufferTexture2D(r.DRAW_FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, ge, 0);
        }
        r.blitFramebuffer(0, 0, ie, Ee, 0, 0, ie, Ee, Se, r.NEAREST), m && r.invalidateFramebuffer(r.READ_FRAMEBUFFER, Ae);
      }
      if (n.bindFramebuffer(r.READ_FRAMEBUFFER, null), n.bindFramebuffer(r.DRAW_FRAMEBUFFER, null), ze)
        for (let qe = 0; qe < A.length; qe++) {
          n.bindFramebuffer(r.FRAMEBUFFER, Le.__webglMultisampledFramebuffer), r.framebufferRenderbuffer(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + qe, r.RENDERBUFFER, Le.__webglColorRenderbuffer[qe]);
          const at = s.get(A[qe]).__webglTexture;
          n.bindFramebuffer(r.FRAMEBUFFER, Le.__webglFramebuffer), r.framebufferTexture2D(r.DRAW_FRAMEBUFFER, r.COLOR_ATTACHMENT0 + qe, r.TEXTURE_2D, at, 0);
        }
      n.bindFramebuffer(r.DRAW_FRAMEBUFFER, Le.__webglMultisampledFramebuffer);
    }
  }
  function rt(P) {
    return Math.min(a.maxSamples, P.samples);
  }
  function Ge(P) {
    const A = s.get(P);
    return c && P.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && A.__useRenderToTexture !== !1;
  }
  function At(P) {
    const A = f.render.frame;
    v.get(P) !== A && (v.set(P, A), P.update());
  }
  function ot(P, A) {
    const ie = P.colorSpace, Ee = P.format, Se = P.type;
    return P.isCompressedTexture === !0 || P.isVideoTexture === !0 || P.format === rd || ie !== qi && ie !== ti && (Nt.getTransfer(ie) === Bt ? c === !1 ? e.has("EXT_sRGB") === !0 && Ee === _i ? (P.format = rd, P.minFilter = Jn, P.generateMipmaps = !1) : A = Xm.sRGBToLinear(A) : (Ee !== _i || Se !== Er) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", ie)), A;
  }
  this.allocateTextureUnit = k, this.resetTextureUnits = de, this.setTexture2D = ne, this.setTexture2DArray = ce, this.setTexture3D = W, this.setTextureCube = Y, this.rebindTextures = ut, this.setupRenderTarget = te, this.updateRenderTargetMipmap = Ot, this.updateMultisampleRenderTarget = Ke, this.setupDepthRenderbuffer = ke, this.setupFrameBufferTexture = Te, this.useMultisampledRTT = Ge;
}
function hE(r, e, n) {
  const s = n.isWebGL2;
  function a(u, f = ti) {
    let c;
    const h = Nt.getTransfer(f);
    if (u === Er) return r.UNSIGNED_BYTE;
    if (u === Fm) return r.UNSIGNED_SHORT_4_4_4_4;
    if (u === Om) return r.UNSIGNED_SHORT_5_5_5_1;
    if (u === qv) return r.BYTE;
    if (u === Yv) return r.SHORT;
    if (u === md) return r.UNSIGNED_SHORT;
    if (u === Im) return r.INT;
    if (u === yr) return r.UNSIGNED_INT;
    if (u === Sr) return r.FLOAT;
    if (u === jo)
      return s ? r.HALF_FLOAT : (c = e.get("OES_texture_half_float"), c !== null ? c.HALF_FLOAT_OES : null);
    if (u === $v) return r.ALPHA;
    if (u === _i) return r.RGBA;
    if (u === Kv) return r.LUMINANCE;
    if (u === Zv) return r.LUMINANCE_ALPHA;
    if (u === Qr) return r.DEPTH_COMPONENT;
    if (u === $s) return r.DEPTH_STENCIL;
    if (u === rd)
      return c = e.get("EXT_sRGB"), c !== null ? c.SRGB_ALPHA_EXT : null;
    if (u === Qv) return r.RED;
    if (u === km) return r.RED_INTEGER;
    if (u === Jv) return r.RG;
    if (u === zm) return r.RG_INTEGER;
    if (u === Bm) return r.RGBA_INTEGER;
    if (u === Mc || u === Ec || u === wc || u === Tc)
      if (h === Bt)
        if (c = e.get("WEBGL_compressed_texture_s3tc_srgb"), c !== null) {
          if (u === Mc) return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (u === Ec) return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (u === wc) return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (u === Tc) return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (c = e.get("WEBGL_compressed_texture_s3tc"), c !== null) {
        if (u === Mc) return c.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (u === Ec) return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (u === wc) return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (u === Tc) return c.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (u === op || u === ap || u === lp || u === up)
      if (c = e.get("WEBGL_compressed_texture_pvrtc"), c !== null) {
        if (u === op) return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (u === ap) return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (u === lp) return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (u === up) return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (u === Hm)
      return c = e.get("WEBGL_compressed_texture_etc1"), c !== null ? c.COMPRESSED_RGB_ETC1_WEBGL : null;
    if (u === cp || u === dp)
      if (c = e.get("WEBGL_compressed_texture_etc"), c !== null) {
        if (u === cp) return h === Bt ? c.COMPRESSED_SRGB8_ETC2 : c.COMPRESSED_RGB8_ETC2;
        if (u === dp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : c.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (u === fp || u === hp || u === pp || u === mp || u === gp || u === _p || u === vp || u === xp || u === yp || u === Sp || u === Mp || u === Ep || u === wp || u === Tp)
      if (c = e.get("WEBGL_compressed_texture_astc"), c !== null) {
        if (u === fp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : c.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (u === hp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : c.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (u === pp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : c.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (u === mp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : c.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (u === gp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : c.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (u === _p) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : c.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (u === vp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : c.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (u === xp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : c.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (u === yp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : c.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (u === Sp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : c.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (u === Mp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : c.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (u === Ep) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : c.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (u === wp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : c.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (u === Tp) return h === Bt ? c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : c.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (u === Ac || u === Ap || u === bp)
      if (c = e.get("EXT_texture_compression_bptc"), c !== null) {
        if (u === Ac) return h === Bt ? c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : c.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (u === Ap) return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (u === bp) return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (u === e0 || u === Rp || u === Cp || u === Pp)
      if (c = e.get("EXT_texture_compression_rgtc"), c !== null) {
        if (u === Ac) return c.COMPRESSED_RED_RGTC1_EXT;
        if (u === Rp) return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (u === Cp) return c.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (u === Pp) return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return u === Zr ? s ? r.UNSIGNED_INT_24_8 : (c = e.get("WEBGL_depth_texture"), c !== null ? c.UNSIGNED_INT_24_8_WEBGL : null) : r[u] !== void 0 ? r[u] : null;
  }
  return { convert: a };
}
class pE extends ei {
  constructor(e = []) {
    super(), this.isArrayCamera = !0, this.cameras = e;
  }
}
class Go extends Bn {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const mE = { type: "move" };
class Zc {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Go(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Go(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new ae(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new ae()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Go(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new ae(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new ae()), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      const n = this._hand;
      if (n)
        for (const s of e.hand.values())
          this._getHandJoint(n, s);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(e, n, s) {
    let a = null, u = null, f = null;
    const c = this._targetRay, h = this._grip, m = this._hand;
    if (e && n.session.visibilityState !== "visible-blurred") {
      if (m && e.hand) {
        f = !0;
        for (const M of e.hand.values()) {
          const g = n.getJointPose(M, s), _ = this._getHandJoint(m, M);
          g !== null && (_.matrix.fromArray(g.transform.matrix), _.matrix.decompose(_.position, _.rotation, _.scale), _.matrixWorldNeedsUpdate = !0, _.jointRadius = g.radius), _.visible = g !== null;
        }
        const v = m.joints["index-finger-tip"], x = m.joints["thumb-tip"], y = v.position.distanceTo(x.position), S = 0.02, w = 5e-3;
        m.inputState.pinching && y > S + w ? (m.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: e.handedness,
          target: this
        })) : !m.inputState.pinching && y <= S - w && (m.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: e.handedness,
          target: this
        }));
      } else
        h !== null && e.gripSpace && (u = n.getPose(e.gripSpace, s), u !== null && (h.matrix.fromArray(u.transform.matrix), h.matrix.decompose(h.position, h.rotation, h.scale), h.matrixWorldNeedsUpdate = !0, u.linearVelocity ? (h.hasLinearVelocity = !0, h.linearVelocity.copy(u.linearVelocity)) : h.hasLinearVelocity = !1, u.angularVelocity ? (h.hasAngularVelocity = !0, h.angularVelocity.copy(u.angularVelocity)) : h.hasAngularVelocity = !1));
      c !== null && (a = n.getPose(e.targetRaySpace, s), a === null && u !== null && (a = u), a !== null && (c.matrix.fromArray(a.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, a.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(a.linearVelocity)) : c.hasLinearVelocity = !1, a.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(a.angularVelocity)) : c.hasAngularVelocity = !1, this.dispatchEvent(mE)));
    }
    return c !== null && (c.visible = a !== null), h !== null && (h.visible = u !== null), m !== null && (m.visible = f !== null), this;
  }
  // private method
  _getHandJoint(e, n) {
    if (e.joints[n.jointName] === void 0) {
      const s = new Go();
      s.matrixAutoUpdate = !1, s.visible = !1, e.joints[n.jointName] = s, e.add(s);
    }
    return e.joints[n.jointName];
  }
}
class gE extends Zs {
  constructor(e, n) {
    super();
    const s = this;
    let a = null, u = 1, f = null, c = "local-floor", h = 1, m = null, v = null, x = null, y = null, S = null, w = null;
    const M = n.getContextAttributes();
    let g = null, _ = null;
    const D = [], T = [], U = new Pt();
    let j = null;
    const O = new ei();
    O.layers.enable(1), O.viewport = new cn();
    const I = new ei();
    I.layers.enable(2), I.viewport = new cn();
    const ue = [O, I], b = new pE();
    b.layers.enable(1), b.layers.enable(2);
    let C = null, X = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(G) {
      let ee = D[G];
      return ee === void 0 && (ee = new Zc(), D[G] = ee), ee.getTargetRaySpace();
    }, this.getControllerGrip = function(G) {
      let ee = D[G];
      return ee === void 0 && (ee = new Zc(), D[G] = ee), ee.getGripSpace();
    }, this.getHand = function(G) {
      let ee = D[G];
      return ee === void 0 && (ee = new Zc(), D[G] = ee), ee.getHandSpace();
    };
    function K(G) {
      const ee = T.indexOf(G.inputSource);
      if (ee === -1)
        return;
      const pe = D[ee];
      pe !== void 0 && (pe.update(G.inputSource, G.frame, m || f), pe.dispatchEvent({ type: G.type, data: G.inputSource }));
    }
    function de() {
      a.removeEventListener("select", K), a.removeEventListener("selectstart", K), a.removeEventListener("selectend", K), a.removeEventListener("squeeze", K), a.removeEventListener("squeezestart", K), a.removeEventListener("squeezeend", K), a.removeEventListener("end", de), a.removeEventListener("inputsourceschange", k);
      for (let G = 0; G < D.length; G++) {
        const ee = T[G];
        ee !== null && (T[G] = null, D[G].disconnect(ee));
      }
      C = null, X = null, e.setRenderTarget(g), S = null, y = null, x = null, a = null, _ = null, F.stop(), s.isPresenting = !1, e.setPixelRatio(j), e.setSize(U.width, U.height, !1), s.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(G) {
      u = G, s.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(G) {
      c = G, s.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return m || f;
    }, this.setReferenceSpace = function(G) {
      m = G;
    }, this.getBaseLayer = function() {
      return y !== null ? y : S;
    }, this.getBinding = function() {
      return x;
    }, this.getFrame = function() {
      return w;
    }, this.getSession = function() {
      return a;
    }, this.setSession = async function(G) {
      if (a = G, a !== null) {
        if (g = e.getRenderTarget(), a.addEventListener("select", K), a.addEventListener("selectstart", K), a.addEventListener("selectend", K), a.addEventListener("squeeze", K), a.addEventListener("squeezestart", K), a.addEventListener("squeezeend", K), a.addEventListener("end", de), a.addEventListener("inputsourceschange", k), M.xrCompatible !== !0 && await n.makeXRCompatible(), j = e.getPixelRatio(), e.getSize(U), a.renderState.layers === void 0 || e.capabilities.isWebGL2 === !1) {
          const ee = {
            antialias: a.renderState.layers === void 0 ? M.antialias : !0,
            alpha: !0,
            depth: M.depth,
            stencil: M.stencil,
            framebufferScaleFactor: u
          };
          S = new XRWebGLLayer(a, n, ee), a.updateRenderState({ baseLayer: S }), e.setPixelRatio(1), e.setSize(S.framebufferWidth, S.framebufferHeight, !1), _ = new es(
            S.framebufferWidth,
            S.framebufferHeight,
            {
              format: _i,
              type: Er,
              colorSpace: e.outputColorSpace,
              stencilBuffer: M.stencil
            }
          );
        } else {
          let ee = null, pe = null, Me = null;
          M.depth && (Me = M.stencil ? n.DEPTH24_STENCIL8 : n.DEPTH_COMPONENT24, ee = M.stencil ? $s : Qr, pe = M.stencil ? Zr : yr);
          const Te = {
            colorFormat: n.RGBA8,
            depthFormat: Me,
            scaleFactor: u
          };
          x = new XRWebGLBinding(a, n), y = x.createProjectionLayer(Te), a.updateRenderState({ layers: [y] }), e.setPixelRatio(1), e.setSize(y.textureWidth, y.textureHeight, !1), _ = new es(
            y.textureWidth,
            y.textureHeight,
            {
              format: _i,
              type: Er,
              depthTexture: new ig(y.textureWidth, y.textureHeight, pe, void 0, void 0, void 0, void 0, void 0, void 0, ee),
              stencilBuffer: M.stencil,
              colorSpace: e.outputColorSpace,
              samples: M.antialias ? 4 : 0
            }
          );
          const Ce = e.properties.get(_);
          Ce.__ignoreDepthValues = y.ignoreDepthValues;
        }
        _.isXRRenderTarget = !0, this.setFoveation(h), m = null, f = await a.requestReferenceSpace(c), F.setContext(a), F.start(), s.isPresenting = !0, s.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (a !== null)
        return a.environmentBlendMode;
    };
    function k(G) {
      for (let ee = 0; ee < G.removed.length; ee++) {
        const pe = G.removed[ee], Me = T.indexOf(pe);
        Me >= 0 && (T[Me] = null, D[Me].disconnect(pe));
      }
      for (let ee = 0; ee < G.added.length; ee++) {
        const pe = G.added[ee];
        let Me = T.indexOf(pe);
        if (Me === -1) {
          for (let Ce = 0; Ce < D.length; Ce++)
            if (Ce >= T.length) {
              T.push(pe), Me = Ce;
              break;
            } else if (T[Ce] === null) {
              T[Ce] = pe, Me = Ce;
              break;
            }
          if (Me === -1) break;
        }
        const Te = D[Me];
        Te && Te.connect(pe);
      }
    }
    const q = new ae(), ne = new ae();
    function ce(G, ee, pe) {
      q.setFromMatrixPosition(ee.matrixWorld), ne.setFromMatrixPosition(pe.matrixWorld);
      const Me = q.distanceTo(ne), Te = ee.projectionMatrix.elements, Ce = pe.projectionMatrix.elements, Ue = Te[14] / (Te[10] - 1), ke = Te[14] / (Te[10] + 1), ut = (Te[9] + 1) / Te[5], te = (Te[9] - 1) / Te[5], Ot = (Te[8] - 1) / Te[0], Ke = (Ce[8] + 1) / Ce[0], rt = Ue * Ot, Ge = Ue * Ke, At = Me / (-Ot + Ke), ot = At * -Ot;
      ee.matrixWorld.decompose(G.position, G.quaternion, G.scale), G.translateX(ot), G.translateZ(At), G.matrixWorld.compose(G.position, G.quaternion, G.scale), G.matrixWorldInverse.copy(G.matrixWorld).invert();
      const P = Ue + At, A = ke + At, ie = rt - ot, Ee = Ge + (Me - ot), Se = ut * ke / A * P, Ae = te * ke / A * P;
      G.projectionMatrix.makePerspective(ie, Ee, Se, Ae, P, A), G.projectionMatrixInverse.copy(G.projectionMatrix).invert();
    }
    function W(G, ee) {
      ee === null ? G.matrixWorld.copy(G.matrix) : G.matrixWorld.multiplyMatrices(ee.matrixWorld, G.matrix), G.matrixWorldInverse.copy(G.matrixWorld).invert();
    }
    this.updateCamera = function(G) {
      if (a === null) return;
      b.near = I.near = O.near = G.near, b.far = I.far = O.far = G.far, (C !== b.near || X !== b.far) && (a.updateRenderState({
        depthNear: b.near,
        depthFar: b.far
      }), C = b.near, X = b.far);
      const ee = G.parent, pe = b.cameras;
      W(b, ee);
      for (let Me = 0; Me < pe.length; Me++)
        W(pe[Me], ee);
      pe.length === 2 ? ce(b, O, I) : b.projectionMatrix.copy(O.projectionMatrix), Y(G, b, ee);
    };
    function Y(G, ee, pe) {
      pe === null ? G.matrix.copy(ee.matrixWorld) : (G.matrix.copy(pe.matrixWorld), G.matrix.invert(), G.matrix.multiply(ee.matrixWorld)), G.matrix.decompose(G.position, G.quaternion, G.scale), G.updateMatrixWorld(!0), G.projectionMatrix.copy(ee.projectionMatrix), G.projectionMatrixInverse.copy(ee.projectionMatrixInverse), G.isPerspectiveCamera && (G.fov = sd * 2 * Math.atan(1 / G.projectionMatrix.elements[5]), G.zoom = 1);
    }
    this.getCamera = function() {
      return b;
    }, this.getFoveation = function() {
      if (!(y === null && S === null))
        return h;
    }, this.setFoveation = function(G) {
      h = G, y !== null && (y.fixedFoveation = G), S !== null && S.fixedFoveation !== void 0 && (S.fixedFoveation = G);
    };
    let H = null;
    function L(G, ee) {
      if (v = ee.getViewerPose(m || f), w = ee, v !== null) {
        const pe = v.views;
        S !== null && (e.setRenderTargetFramebuffer(_, S.framebuffer), e.setRenderTarget(_));
        let Me = !1;
        pe.length !== b.cameras.length && (b.cameras.length = 0, Me = !0);
        for (let Te = 0; Te < pe.length; Te++) {
          const Ce = pe[Te];
          let Ue = null;
          if (S !== null)
            Ue = S.getViewport(Ce);
          else {
            const ut = x.getViewSubImage(y, Ce);
            Ue = ut.viewport, Te === 0 && (e.setRenderTargetTextures(
              _,
              ut.colorTexture,
              y.ignoreDepthValues ? void 0 : ut.depthStencilTexture
            ), e.setRenderTarget(_));
          }
          let ke = ue[Te];
          ke === void 0 && (ke = new ei(), ke.layers.enable(Te), ke.viewport = new cn(), ue[Te] = ke), ke.matrix.fromArray(Ce.transform.matrix), ke.matrix.decompose(ke.position, ke.quaternion, ke.scale), ke.projectionMatrix.fromArray(Ce.projectionMatrix), ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(), ke.viewport.set(Ue.x, Ue.y, Ue.width, Ue.height), Te === 0 && (b.matrix.copy(ke.matrix), b.matrix.decompose(b.position, b.quaternion, b.scale)), Me === !0 && b.cameras.push(ke);
        }
      }
      for (let pe = 0; pe < D.length; pe++) {
        const Me = T[pe], Te = D[pe];
        Me !== null && Te !== void 0 && Te.update(Me, ee, m || f);
      }
      H && H(G, ee), ee.detectedPlanes && s.dispatchEvent({ type: "planesdetected", data: ee }), w = null;
    }
    const F = new ng();
    F.setAnimationLoop(L), this.setAnimationLoop = function(G) {
      H = G;
    }, this.dispose = function() {
    };
  }
}
function _E(r, e) {
  function n(g, _) {
    g.matrixAutoUpdate === !0 && g.updateMatrix(), _.value.copy(g.matrix);
  }
  function s(g, _) {
    _.color.getRGB(g.fogColor.value, Qm(r)), _.isFog ? (g.fogNear.value = _.near, g.fogFar.value = _.far) : _.isFogExp2 && (g.fogDensity.value = _.density);
  }
  function a(g, _, D, T, U) {
    _.isMeshBasicMaterial || _.isMeshLambertMaterial ? u(g, _) : _.isMeshToonMaterial ? (u(g, _), x(g, _)) : _.isMeshPhongMaterial ? (u(g, _), v(g, _)) : _.isMeshStandardMaterial ? (u(g, _), y(g, _), _.isMeshPhysicalMaterial && S(g, _, U)) : _.isMeshMatcapMaterial ? (u(g, _), w(g, _)) : _.isMeshDepthMaterial ? u(g, _) : _.isMeshDistanceMaterial ? (u(g, _), M(g, _)) : _.isMeshNormalMaterial ? u(g, _) : _.isLineBasicMaterial ? (f(g, _), _.isLineDashedMaterial && c(g, _)) : _.isPointsMaterial ? h(g, _, D, T) : _.isSpriteMaterial ? m(g, _) : _.isShadowMaterial ? (g.color.value.copy(_.color), g.opacity.value = _.opacity) : _.isShaderMaterial && (_.uniformsNeedUpdate = !1);
  }
  function u(g, _) {
    g.opacity.value = _.opacity, _.color && g.diffuse.value.copy(_.color), _.emissive && g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity), _.map && (g.map.value = _.map, n(_.map, g.mapTransform)), _.alphaMap && (g.alphaMap.value = _.alphaMap, n(_.alphaMap, g.alphaMapTransform)), _.bumpMap && (g.bumpMap.value = _.bumpMap, n(_.bumpMap, g.bumpMapTransform), g.bumpScale.value = _.bumpScale, _.side === vn && (g.bumpScale.value *= -1)), _.normalMap && (g.normalMap.value = _.normalMap, n(_.normalMap, g.normalMapTransform), g.normalScale.value.copy(_.normalScale), _.side === vn && g.normalScale.value.negate()), _.displacementMap && (g.displacementMap.value = _.displacementMap, n(_.displacementMap, g.displacementMapTransform), g.displacementScale.value = _.displacementScale, g.displacementBias.value = _.displacementBias), _.emissiveMap && (g.emissiveMap.value = _.emissiveMap, n(_.emissiveMap, g.emissiveMapTransform)), _.specularMap && (g.specularMap.value = _.specularMap, n(_.specularMap, g.specularMapTransform)), _.alphaTest > 0 && (g.alphaTest.value = _.alphaTest);
    const D = e.get(_).envMap;
    if (D && (g.envMap.value = D, g.flipEnvMap.value = D.isCubeTexture && D.isRenderTargetTexture === !1 ? -1 : 1, g.reflectivity.value = _.reflectivity, g.ior.value = _.ior, g.refractionRatio.value = _.refractionRatio), _.lightMap) {
      g.lightMap.value = _.lightMap;
      const T = r._useLegacyLights === !0 ? Math.PI : 1;
      g.lightMapIntensity.value = _.lightMapIntensity * T, n(_.lightMap, g.lightMapTransform);
    }
    _.aoMap && (g.aoMap.value = _.aoMap, g.aoMapIntensity.value = _.aoMapIntensity, n(_.aoMap, g.aoMapTransform));
  }
  function f(g, _) {
    g.diffuse.value.copy(_.color), g.opacity.value = _.opacity, _.map && (g.map.value = _.map, n(_.map, g.mapTransform));
  }
  function c(g, _) {
    g.dashSize.value = _.dashSize, g.totalSize.value = _.dashSize + _.gapSize, g.scale.value = _.scale;
  }
  function h(g, _, D, T) {
    g.diffuse.value.copy(_.color), g.opacity.value = _.opacity, g.size.value = _.size * D, g.scale.value = T * 0.5, _.map && (g.map.value = _.map, n(_.map, g.uvTransform)), _.alphaMap && (g.alphaMap.value = _.alphaMap, n(_.alphaMap, g.alphaMapTransform)), _.alphaTest > 0 && (g.alphaTest.value = _.alphaTest);
  }
  function m(g, _) {
    g.diffuse.value.copy(_.color), g.opacity.value = _.opacity, g.rotation.value = _.rotation, _.map && (g.map.value = _.map, n(_.map, g.mapTransform)), _.alphaMap && (g.alphaMap.value = _.alphaMap, n(_.alphaMap, g.alphaMapTransform)), _.alphaTest > 0 && (g.alphaTest.value = _.alphaTest);
  }
  function v(g, _) {
    g.specular.value.copy(_.specular), g.shininess.value = Math.max(_.shininess, 1e-4);
  }
  function x(g, _) {
    _.gradientMap && (g.gradientMap.value = _.gradientMap);
  }
  function y(g, _) {
    g.metalness.value = _.metalness, _.metalnessMap && (g.metalnessMap.value = _.metalnessMap, n(_.metalnessMap, g.metalnessMapTransform)), g.roughness.value = _.roughness, _.roughnessMap && (g.roughnessMap.value = _.roughnessMap, n(_.roughnessMap, g.roughnessMapTransform)), e.get(_).envMap && (g.envMapIntensity.value = _.envMapIntensity);
  }
  function S(g, _, D) {
    g.ior.value = _.ior, _.sheen > 0 && (g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen), g.sheenRoughness.value = _.sheenRoughness, _.sheenColorMap && (g.sheenColorMap.value = _.sheenColorMap, n(_.sheenColorMap, g.sheenColorMapTransform)), _.sheenRoughnessMap && (g.sheenRoughnessMap.value = _.sheenRoughnessMap, n(_.sheenRoughnessMap, g.sheenRoughnessMapTransform))), _.clearcoat > 0 && (g.clearcoat.value = _.clearcoat, g.clearcoatRoughness.value = _.clearcoatRoughness, _.clearcoatMap && (g.clearcoatMap.value = _.clearcoatMap, n(_.clearcoatMap, g.clearcoatMapTransform)), _.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = _.clearcoatRoughnessMap, n(_.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), _.clearcoatNormalMap && (g.clearcoatNormalMap.value = _.clearcoatNormalMap, n(_.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale), _.side === vn && g.clearcoatNormalScale.value.negate())), _.iridescence > 0 && (g.iridescence.value = _.iridescence, g.iridescenceIOR.value = _.iridescenceIOR, g.iridescenceThicknessMinimum.value = _.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = _.iridescenceThicknessRange[1], _.iridescenceMap && (g.iridescenceMap.value = _.iridescenceMap, n(_.iridescenceMap, g.iridescenceMapTransform)), _.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = _.iridescenceThicknessMap, n(_.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), _.transmission > 0 && (g.transmission.value = _.transmission, g.transmissionSamplerMap.value = D.texture, g.transmissionSamplerSize.value.set(D.width, D.height), _.transmissionMap && (g.transmissionMap.value = _.transmissionMap, n(_.transmissionMap, g.transmissionMapTransform)), g.thickness.value = _.thickness, _.thicknessMap && (g.thicknessMap.value = _.thicknessMap, n(_.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = _.attenuationDistance, g.attenuationColor.value.copy(_.attenuationColor)), _.anisotropy > 0 && (g.anisotropyVector.value.set(_.anisotropy * Math.cos(_.anisotropyRotation), _.anisotropy * Math.sin(_.anisotropyRotation)), _.anisotropyMap && (g.anisotropyMap.value = _.anisotropyMap, n(_.anisotropyMap, g.anisotropyMapTransform))), g.specularIntensity.value = _.specularIntensity, g.specularColor.value.copy(_.specularColor), _.specularColorMap && (g.specularColorMap.value = _.specularColorMap, n(_.specularColorMap, g.specularColorMapTransform)), _.specularIntensityMap && (g.specularIntensityMap.value = _.specularIntensityMap, n(_.specularIntensityMap, g.specularIntensityMapTransform));
  }
  function w(g, _) {
    _.matcap && (g.matcap.value = _.matcap);
  }
  function M(g, _) {
    const D = e.get(_).light;
    g.referencePosition.value.setFromMatrixPosition(D.matrixWorld), g.nearDistance.value = D.shadow.camera.near, g.farDistance.value = D.shadow.camera.far;
  }
  return {
    refreshFogUniforms: s,
    refreshMaterialUniforms: a
  };
}
function vE(r, e, n, s) {
  let a = {}, u = {}, f = [];
  const c = n.isWebGL2 ? r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS) : 0;
  function h(D, T) {
    const U = T.program;
    s.uniformBlockBinding(D, U);
  }
  function m(D, T) {
    let U = a[D.id];
    U === void 0 && (w(D), U = v(D), a[D.id] = U, D.addEventListener("dispose", g));
    const j = T.program;
    s.updateUBOMapping(D, j);
    const O = e.render.frame;
    u[D.id] !== O && (y(D), u[D.id] = O);
  }
  function v(D) {
    const T = x();
    D.__bindingPointIndex = T;
    const U = r.createBuffer(), j = D.__size, O = D.usage;
    return r.bindBuffer(r.UNIFORM_BUFFER, U), r.bufferData(r.UNIFORM_BUFFER, j, O), r.bindBuffer(r.UNIFORM_BUFFER, null), r.bindBufferBase(r.UNIFORM_BUFFER, T, U), U;
  }
  function x() {
    for (let D = 0; D < c; D++)
      if (f.indexOf(D) === -1)
        return f.push(D), D;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function y(D) {
    const T = a[D.id], U = D.uniforms, j = D.__cache;
    r.bindBuffer(r.UNIFORM_BUFFER, T);
    for (let O = 0, I = U.length; O < I; O++) {
      const ue = Array.isArray(U[O]) ? U[O] : [U[O]];
      for (let b = 0, C = ue.length; b < C; b++) {
        const X = ue[b];
        if (S(X, O, b, j) === !0) {
          const K = X.__offset, de = Array.isArray(X.value) ? X.value : [X.value];
          let k = 0;
          for (let q = 0; q < de.length; q++) {
            const ne = de[q], ce = M(ne);
            typeof ne == "number" || typeof ne == "boolean" ? (X.__data[0] = ne, r.bufferSubData(r.UNIFORM_BUFFER, K + k, X.__data)) : ne.isMatrix3 ? (X.__data[0] = ne.elements[0], X.__data[1] = ne.elements[1], X.__data[2] = ne.elements[2], X.__data[3] = 0, X.__data[4] = ne.elements[3], X.__data[5] = ne.elements[4], X.__data[6] = ne.elements[5], X.__data[7] = 0, X.__data[8] = ne.elements[6], X.__data[9] = ne.elements[7], X.__data[10] = ne.elements[8], X.__data[11] = 0) : (ne.toArray(X.__data, k), k += ce.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          r.bufferSubData(r.UNIFORM_BUFFER, K, X.__data);
        }
      }
    }
    r.bindBuffer(r.UNIFORM_BUFFER, null);
  }
  function S(D, T, U, j) {
    const O = D.value, I = T + "_" + U;
    if (j[I] === void 0)
      return typeof O == "number" || typeof O == "boolean" ? j[I] = O : j[I] = O.clone(), !0;
    {
      const ue = j[I];
      if (typeof O == "number" || typeof O == "boolean") {
        if (ue !== O)
          return j[I] = O, !0;
      } else if (ue.equals(O) === !1)
        return ue.copy(O), !0;
    }
    return !1;
  }
  function w(D) {
    const T = D.uniforms;
    let U = 0;
    const j = 16;
    for (let I = 0, ue = T.length; I < ue; I++) {
      const b = Array.isArray(T[I]) ? T[I] : [T[I]];
      for (let C = 0, X = b.length; C < X; C++) {
        const K = b[C], de = Array.isArray(K.value) ? K.value : [K.value];
        for (let k = 0, q = de.length; k < q; k++) {
          const ne = de[k], ce = M(ne), W = U % j;
          W !== 0 && j - W < ce.boundary && (U += j - W), K.__data = new Float32Array(ce.storage / Float32Array.BYTES_PER_ELEMENT), K.__offset = U, U += ce.storage;
        }
      }
    }
    const O = U % j;
    return O > 0 && (U += j - O), D.__size = U, D.__cache = {}, this;
  }
  function M(D) {
    const T = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof D == "number" || typeof D == "boolean" ? (T.boundary = 4, T.storage = 4) : D.isVector2 ? (T.boundary = 8, T.storage = 8) : D.isVector3 || D.isColor ? (T.boundary = 16, T.storage = 12) : D.isVector4 ? (T.boundary = 16, T.storage = 16) : D.isMatrix3 ? (T.boundary = 48, T.storage = 48) : D.isMatrix4 ? (T.boundary = 64, T.storage = 64) : D.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", D), T;
  }
  function g(D) {
    const T = D.target;
    T.removeEventListener("dispose", g);
    const U = f.indexOf(T.__bindingPointIndex);
    f.splice(U, 1), r.deleteBuffer(a[T.id]), delete a[T.id], delete u[T.id];
  }
  function _() {
    for (const D in a)
      r.deleteBuffer(a[D]);
    f = [], a = {}, u = {};
  }
  return {
    bind: h,
    update: m,
    dispose: _
  };
}
class ug {
  constructor(e = {}) {
    const {
      canvas: n = h0(),
      context: s = null,
      depth: a = !0,
      stencil: u = !0,
      alpha: f = !1,
      antialias: c = !1,
      premultipliedAlpha: h = !0,
      preserveDrawingBuffer: m = !1,
      powerPreference: v = "default",
      failIfMajorPerformanceCaveat: x = !1
    } = e;
    this.isWebGLRenderer = !0;
    let y;
    s !== null ? y = s.getContextAttributes().alpha : y = f;
    const S = new Uint32Array(4), w = new Int32Array(4);
    let M = null, g = null;
    const _ = [], D = [];
    this.domElement = n, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Ft, this._useLegacyLights = !1, this.toneMapping = Xi, this.toneMappingExposure = 1;
    const T = this;
    let U = !1, j = 0, O = 0, I = null, ue = -1, b = null;
    const C = new cn(), X = new cn();
    let K = null;
    const de = new Lt(0);
    let k = 0, q = n.width, ne = n.height, ce = 1, W = null, Y = null;
    const H = new cn(0, 0, q, ne), L = new cn(0, 0, q, ne);
    let F = !1;
    const G = new tg();
    let ee = !1, pe = !1, Me = null;
    const Te = new dn(), Ce = new Pt(), Ue = new ae(), ke = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    function ut() {
      return I === null ? ce : 1;
    }
    let te = s;
    function Ot(R, $) {
      for (let se = 0; se < R.length; se++) {
        const le = R[se], re = n.getContext(le, $);
        if (re !== null) return re;
      }
      return null;
    }
    try {
      const R = {
        alpha: !0,
        depth: a,
        stencil: u,
        antialias: c,
        premultipliedAlpha: h,
        preserveDrawingBuffer: m,
        powerPreference: v,
        failIfMajorPerformanceCaveat: x
      };
      if ("setAttribute" in n && n.setAttribute("data-engine", `three.js r${pd}`), n.addEventListener("webglcontextlost", _e, !1), n.addEventListener("webglcontextrestored", B, !1), n.addEventListener("webglcontextcreationerror", me, !1), te === null) {
        const $ = ["webgl2", "webgl", "experimental-webgl"];
        if (T.isWebGL1Renderer === !0 && $.shift(), te = Ot($, R), te === null)
          throw Ot($) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
      typeof WebGLRenderingContext < "u" && te instanceof WebGLRenderingContext && console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."), te.getShaderPrecisionFormat === void 0 && (te.getShaderPrecisionFormat = function() {
        return { rangeMin: 1, rangeMax: 1, precision: 1 };
      });
    } catch (R) {
      throw console.error("THREE.WebGLRenderer: " + R.message), R;
    }
    let Ke, rt, Ge, At, ot, P, A, ie, Ee, Se, Ae, je, Le, ze, qe, at, ge, xt, ht, st, Xe, Be, ct, pt;
    function yt() {
      Ke = new RS(te), rt = new SS(te, Ke, e), Ke.init(rt), Be = new hE(te, Ke, rt), Ge = new dE(te, Ke, rt), At = new LS(te), ot = new ZM(), P = new fE(te, Ke, Ge, ot, rt, Be, At), A = new ES(T), ie = new bS(T), Ee = new k0(te, rt), ct = new xS(te, Ke, Ee, rt), Se = new CS(te, Ee, At, ct), Ae = new IS(te, Se, Ee, At), ht = new US(te, rt, P), at = new MS(ot), je = new KM(T, A, ie, Ke, rt, ct, at), Le = new _E(T, ot), ze = new JM(), qe = new sE(Ke, rt), xt = new vS(T, A, ie, Ge, Ae, y, h), ge = new cE(T, Ae, rt), pt = new vE(te, At, rt, Ge), st = new yS(te, Ke, At, rt), Xe = new PS(te, Ke, At, rt), At.programs = je.programs, T.capabilities = rt, T.extensions = Ke, T.properties = ot, T.renderLists = ze, T.shadowMap = ge, T.state = Ge, T.info = At;
    }
    yt();
    const De = new gE(T, te);
    this.xr = De, this.getContext = function() {
      return te;
    }, this.getContextAttributes = function() {
      return te.getContextAttributes();
    }, this.forceContextLoss = function() {
      const R = Ke.get("WEBGL_lose_context");
      R && R.loseContext();
    }, this.forceContextRestore = function() {
      const R = Ke.get("WEBGL_lose_context");
      R && R.restoreContext();
    }, this.getPixelRatio = function() {
      return ce;
    }, this.setPixelRatio = function(R) {
      R !== void 0 && (ce = R, this.setSize(q, ne, !1));
    }, this.getSize = function(R) {
      return R.set(q, ne);
    }, this.setSize = function(R, $, se = !0) {
      if (De.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      q = R, ne = $, n.width = Math.floor(R * ce), n.height = Math.floor($ * ce), se === !0 && (n.style.width = R + "px", n.style.height = $ + "px"), this.setViewport(0, 0, R, $);
    }, this.getDrawingBufferSize = function(R) {
      return R.set(q * ce, ne * ce).floor();
    }, this.setDrawingBufferSize = function(R, $, se) {
      q = R, ne = $, ce = se, n.width = Math.floor(R * se), n.height = Math.floor($ * se), this.setViewport(0, 0, R, $);
    }, this.getCurrentViewport = function(R) {
      return R.copy(C);
    }, this.getViewport = function(R) {
      return R.copy(H);
    }, this.setViewport = function(R, $, se, le) {
      R.isVector4 ? H.set(R.x, R.y, R.z, R.w) : H.set(R, $, se, le), Ge.viewport(C.copy(H).multiplyScalar(ce).floor());
    }, this.getScissor = function(R) {
      return R.copy(L);
    }, this.setScissor = function(R, $, se, le) {
      R.isVector4 ? L.set(R.x, R.y, R.z, R.w) : L.set(R, $, se, le), Ge.scissor(X.copy(L).multiplyScalar(ce).floor());
    }, this.getScissorTest = function() {
      return F;
    }, this.setScissorTest = function(R) {
      Ge.setScissorTest(F = R);
    }, this.setOpaqueSort = function(R) {
      W = R;
    }, this.setTransparentSort = function(R) {
      Y = R;
    }, this.getClearColor = function(R) {
      return R.copy(xt.getClearColor());
    }, this.setClearColor = function() {
      xt.setClearColor.apply(xt, arguments);
    }, this.getClearAlpha = function() {
      return xt.getClearAlpha();
    }, this.setClearAlpha = function() {
      xt.setClearAlpha.apply(xt, arguments);
    }, this.clear = function(R = !0, $ = !0, se = !0) {
      let le = 0;
      if (R) {
        let re = !1;
        if (I !== null) {
          const Ne = I.texture.format;
          re = Ne === Bm || Ne === zm || Ne === km;
        }
        if (re) {
          const Ne = I.texture.type, Ye = Ne === Er || Ne === yr || Ne === md || Ne === Zr || Ne === Fm || Ne === Om, Je = xt.getClearColor(), Ie = xt.getClearAlpha(), Q = Je.r, xe = Je.g, he = Je.b;
          Ye ? (S[0] = Q, S[1] = xe, S[2] = he, S[3] = Ie, te.clearBufferuiv(te.COLOR, 0, S)) : (w[0] = Q, w[1] = xe, w[2] = he, w[3] = Ie, te.clearBufferiv(te.COLOR, 0, w));
        } else
          le |= te.COLOR_BUFFER_BIT;
      }
      $ && (le |= te.DEPTH_BUFFER_BIT), se && (le |= te.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), te.clear(le);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      n.removeEventListener("webglcontextlost", _e, !1), n.removeEventListener("webglcontextrestored", B, !1), n.removeEventListener("webglcontextcreationerror", me, !1), ze.dispose(), qe.dispose(), ot.dispose(), A.dispose(), ie.dispose(), Ae.dispose(), ct.dispose(), pt.dispose(), je.dispose(), De.dispose(), De.removeEventListener("sessionstart", Yt), De.removeEventListener("sessionend", Mt), Me && (Me.dispose(), Me = null), Gt.stop();
    };
    function _e(R) {
      R.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), U = !0;
    }
    function B() {
      console.log("THREE.WebGLRenderer: Context Restored."), U = !1;
      const R = At.autoReset, $ = ge.enabled, se = ge.autoUpdate, le = ge.needsUpdate, re = ge.type;
      yt(), At.autoReset = R, ge.enabled = $, ge.autoUpdate = se, ge.needsUpdate = le, ge.type = re;
    }
    function me(R) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", R.statusMessage);
    }
    function be(R) {
      const $ = R.target;
      $.removeEventListener("dispose", be), et($);
    }
    function et(R) {
      Qe(R), ot.remove(R);
    }
    function Qe(R) {
      const $ = ot.get(R).programs;
      $ !== void 0 && ($.forEach(function(se) {
        je.releaseProgram(se);
      }), R.isShaderMaterial && je.releaseShaderCache(R));
    }
    this.renderBufferDirect = function(R, $, se, le, re, Ne) {
      $ === null && ($ = ke);
      const Ye = re.isMesh && re.matrixWorld.determinant() < 0, Je = ns(R, $, se, le, re);
      Ge.setMaterial(le, Ye);
      let Ie = se.index, Q = 1;
      if (le.wireframe === !0) {
        if (Ie = Se.getWireframeAttribute(se), Ie === void 0) return;
        Q = 2;
      }
      const xe = se.drawRange, he = se.attributes.position;
      let Fe = xe.start * Q, dt = (xe.start + xe.count) * Q;
      Ne !== null && (Fe = Math.max(Fe, Ne.start * Q), dt = Math.min(dt, (Ne.start + Ne.count) * Q)), Ie !== null ? (Fe = Math.max(Fe, 0), dt = Math.min(dt, Ie.count)) : he != null && (Fe = Math.max(Fe, 0), dt = Math.min(dt, he.count));
      const gt = dt - Fe;
      if (gt < 0 || gt === 1 / 0) return;
      ct.setup(re, le, Je, se, Ie);
      let Et, ft = st;
      if (Ie !== null && (Et = Ee.get(Ie), ft = Xe, ft.setIndex(Et)), re.isMesh)
        le.wireframe === !0 ? (Ge.setLineWidth(le.wireframeLinewidth * ut()), ft.setMode(te.LINES)) : ft.setMode(te.TRIANGLES);
      else if (re.isLine) {
        let it = le.linewidth;
        it === void 0 && (it = 1), Ge.setLineWidth(it * ut()), re.isLineSegments ? ft.setMode(te.LINES) : re.isLineLoop ? ft.setMode(te.LINE_LOOP) : ft.setMode(te.LINE_STRIP);
      } else re.isPoints ? ft.setMode(te.POINTS) : re.isSprite && ft.setMode(te.TRIANGLES);
      if (re.isBatchedMesh)
        ft.renderMultiDraw(re._multiDrawStarts, re._multiDrawCounts, re._multiDrawCount);
      else if (re.isInstancedMesh)
        ft.renderInstances(Fe, gt, re.count);
      else if (se.isInstancedBufferGeometry) {
        const it = se._maxInstanceCount !== void 0 ? se._maxInstanceCount : 1 / 0, Vt = Math.min(se.instanceCount, it);
        ft.renderInstances(Fe, gt, Vt);
      } else
        ft.render(Fe, gt);
    };
    function St(R, $, se) {
      R.transparent === !0 && R.side === Vi && R.forceSinglePass === !1 ? (R.side = vn, R.needsUpdate = !0, ni(R, $, se), R.side = ji, R.needsUpdate = !0, ni(R, $, se), R.side = Vi) : ni(R, $, se);
    }
    this.compile = function(R, $, se = null) {
      se === null && (se = R), g = qe.get(se), g.init(), D.push(g), se.traverseVisible(function(re) {
        re.isLight && re.layers.test($.layers) && (g.pushLight(re), re.castShadow && g.pushShadow(re));
      }), R !== se && R.traverseVisible(function(re) {
        re.isLight && re.layers.test($.layers) && (g.pushLight(re), re.castShadow && g.pushShadow(re));
      }), g.setupLights(T._useLegacyLights);
      const le = /* @__PURE__ */ new Set();
      return R.traverse(function(re) {
        const Ne = re.material;
        if (Ne)
          if (Array.isArray(Ne))
            for (let Ye = 0; Ye < Ne.length; Ye++) {
              const Je = Ne[Ye];
              St(Je, se, re), le.add(Je);
            }
          else
            St(Ne, se, re), le.add(Ne);
      }), D.pop(), g = null, le;
    }, this.compileAsync = function(R, $, se = null) {
      const le = this.compile(R, $, se);
      return new Promise((re) => {
        function Ne() {
          if (le.forEach(function(Ye) {
            ot.get(Ye).currentProgram.isReady() && le.delete(Ye);
          }), le.size === 0) {
            re(R);
            return;
          }
          setTimeout(Ne, 10);
        }
        Ke.get("KHR_parallel_shader_compile") !== null ? Ne() : setTimeout(Ne, 10);
      });
    };
    let wt = null;
    function Ut(R) {
      wt && wt(R);
    }
    function Yt() {
      Gt.stop();
    }
    function Mt() {
      Gt.start();
    }
    const Gt = new ng();
    Gt.setAnimationLoop(Ut), typeof self < "u" && Gt.setContext(self), this.setAnimationLoop = function(R) {
      wt = R, De.setAnimationLoop(R), R === null ? Gt.stop() : Gt.start();
    }, De.addEventListener("sessionstart", Yt), De.addEventListener("sessionend", Mt), this.render = function(R, $) {
      if ($ !== void 0 && $.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (U === !0) return;
      R.matrixWorldAutoUpdate === !0 && R.updateMatrixWorld(), $.parent === null && $.matrixWorldAutoUpdate === !0 && $.updateMatrixWorld(), De.enabled === !0 && De.isPresenting === !0 && (De.cameraAutoUpdate === !0 && De.updateCamera($), $ = De.getCamera()), R.isScene === !0 && R.onBeforeRender(T, R, $, I), g = qe.get(R, D.length), g.init(), D.push(g), Te.multiplyMatrices($.projectionMatrix, $.matrixWorldInverse), G.setFromProjectionMatrix(Te), pe = this.localClippingEnabled, ee = at.init(this.clippingPlanes, pe), M = ze.get(R, _.length), M.init(), _.push(M), Ct(R, $, 0, T.sortObjects), M.finish(), T.sortObjects === !0 && M.sort(W, Y), this.info.render.frame++, ee === !0 && at.beginShadows();
      const se = g.state.shadowsArray;
      if (ge.render(se, R, $), ee === !0 && at.endShadows(), this.info.autoReset === !0 && this.info.reset(), xt.render(M, R), g.setupLights(T._useLegacyLights), $.isArrayCamera) {
        const le = $.cameras;
        for (let re = 0, Ne = le.length; re < Ne; re++) {
          const Ye = le[re];
          Tr(M, R, Ye, Ye.viewport);
        }
      } else
        Tr(M, R, $);
      I !== null && (P.updateMultisampleRenderTarget(I), P.updateRenderTargetMipmap(I)), R.isScene === !0 && R.onAfterRender(T, R, $), ct.resetDefaultState(), ue = -1, b = null, D.pop(), D.length > 0 ? g = D[D.length - 1] : g = null, _.pop(), _.length > 0 ? M = _[_.length - 1] : M = null;
    };
    function Ct(R, $, se, le) {
      if (R.visible === !1) return;
      if (R.layers.test($.layers)) {
        if (R.isGroup)
          se = R.renderOrder;
        else if (R.isLOD)
          R.autoUpdate === !0 && R.update($);
        else if (R.isLight)
          g.pushLight(R), R.castShadow && g.pushShadow(R);
        else if (R.isSprite) {
          if (!R.frustumCulled || G.intersectsSprite(R)) {
            le && Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);
            const Ye = Ae.update(R), Je = R.material;
            Je.visible && M.push(R, Ye, Je, se, Ue.z, null);
          }
        } else if ((R.isMesh || R.isLine || R.isPoints) && (!R.frustumCulled || G.intersectsObject(R))) {
          const Ye = Ae.update(R), Je = R.material;
          if (le && (R.boundingSphere !== void 0 ? (R.boundingSphere === null && R.computeBoundingSphere(), Ue.copy(R.boundingSphere.center)) : (Ye.boundingSphere === null && Ye.computeBoundingSphere(), Ue.copy(Ye.boundingSphere.center)), Ue.applyMatrix4(R.matrixWorld).applyMatrix4(Te)), Array.isArray(Je)) {
            const Ie = Ye.groups;
            for (let Q = 0, xe = Ie.length; Q < xe; Q++) {
              const he = Ie[Q], Fe = Je[he.materialIndex];
              Fe && Fe.visible && M.push(R, Ye, Fe, se, Ue.z, he);
            }
          } else Je.visible && M.push(R, Ye, Je, se, Ue.z, null);
        }
      }
      const Ne = R.children;
      for (let Ye = 0, Je = Ne.length; Ye < Je; Ye++)
        Ct(Ne[Ye], $, se, le);
    }
    function Tr(R, $, se, le) {
      const re = R.opaque, Ne = R.transmissive, Ye = R.transparent;
      g.setupLightsView(se), ee === !0 && at.setGlobalState(T.clippingPlanes, se), Ne.length > 0 && vi(re, Ne, $, se), le && Ge.viewport(C.copy(le)), re.length > 0 && Gn(re, $, se), Ne.length > 0 && Gn(Ne, $, se), Ye.length > 0 && Gn(Ye, $, se), Ge.buffers.depth.setTest(!0), Ge.buffers.depth.setMask(!0), Ge.buffers.color.setMask(!0), Ge.setPolygonOffset(!1);
    }
    function vi(R, $, se, le) {
      if ((se.isScene === !0 ? se.overrideMaterial : null) !== null)
        return;
      const Ne = rt.isWebGL2;
      Me === null && (Me = new es(1, 1, {
        generateMipmaps: !0,
        type: Ke.has("EXT_color_buffer_half_float") ? jo : Er,
        minFilter: Xo,
        samples: Ne ? 4 : 0
      })), T.getDrawingBufferSize(Ce), Ne ? Me.setSize(Ce.x, Ce.y) : Me.setSize(od(Ce.x), od(Ce.y));
      const Ye = T.getRenderTarget();
      T.setRenderTarget(Me), T.getClearColor(de), k = T.getClearAlpha(), k < 1 && T.setClearColor(16777215, 0.5), T.clear();
      const Je = T.toneMapping;
      T.toneMapping = Xi, Gn(R, se, le), P.updateMultisampleRenderTarget(Me), P.updateRenderTargetMipmap(Me);
      let Ie = !1;
      for (let Q = 0, xe = $.length; Q < xe; Q++) {
        const he = $[Q], Fe = he.object, dt = he.geometry, gt = he.material, Et = he.group;
        if (gt.side === Vi && Fe.layers.test(le.layers)) {
          const ft = gt.side;
          gt.side = vn, gt.needsUpdate = !0, xi(Fe, se, le, dt, gt, Et), gt.side = ft, gt.needsUpdate = !0, Ie = !0;
        }
      }
      Ie === !0 && (P.updateMultisampleRenderTarget(Me), P.updateRenderTargetMipmap(Me)), T.setRenderTarget(Ye), T.setClearColor(de, k), T.toneMapping = Je;
    }
    function Gn(R, $, se) {
      const le = $.isScene === !0 ? $.overrideMaterial : null;
      for (let re = 0, Ne = R.length; re < Ne; re++) {
        const Ye = R[re], Je = Ye.object, Ie = Ye.geometry, Q = le === null ? Ye.material : le, xe = Ye.group;
        Je.layers.test(se.layers) && xi(Je, $, se, Ie, Q, xe);
      }
    }
    function xi(R, $, se, le, re, Ne) {
      R.onBeforeRender(T, $, se, le, re, Ne), R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse, R.matrixWorld), R.normalMatrix.getNormalMatrix(R.modelViewMatrix), re.onBeforeRender(T, $, se, le, R, Ne), re.transparent === !0 && re.side === Vi && re.forceSinglePass === !1 ? (re.side = vn, re.needsUpdate = !0, T.renderBufferDirect(se, $, le, re, R, Ne), re.side = ji, re.needsUpdate = !0, T.renderBufferDirect(se, $, le, re, R, Ne), re.side = Vi) : T.renderBufferDirect(se, $, le, re, R, Ne), R.onAfterRender(T, $, se, le, re, Ne);
    }
    function ni(R, $, se) {
      $.isScene !== !0 && ($ = ke);
      const le = ot.get(R), re = g.state.lights, Ne = g.state.shadowsArray, Ye = re.state.version, Je = je.getParameters(R, re.state, Ne, $, se), Ie = je.getProgramCacheKey(Je);
      let Q = le.programs;
      le.environment = R.isMeshStandardMaterial ? $.environment : null, le.fog = $.fog, le.envMap = (R.isMeshStandardMaterial ? ie : A).get(R.envMap || le.environment), Q === void 0 && (R.addEventListener("dispose", be), Q = /* @__PURE__ */ new Map(), le.programs = Q);
      let xe = Q.get(Ie);
      if (xe !== void 0) {
        if (le.currentProgram === xe && le.lightsStateVersion === Ye)
          return br(R, Je), xe;
      } else
        Je.uniforms = je.getUniforms(R), R.onBuild(se, Je, T), R.onBeforeCompile(Je, T), xe = je.acquireProgram(Je, Ie), Q.set(Ie, xe), le.uniforms = Je.uniforms;
      const he = le.uniforms;
      return (!R.isShaderMaterial && !R.isRawShaderMaterial || R.clipping === !0) && (he.clippingPlanes = at.uniform), br(R, Je), le.needsLights = Rr(R), le.lightsStateVersion = Ye, le.needsLights && (he.ambientLightColor.value = re.state.ambient, he.lightProbe.value = re.state.probe, he.directionalLights.value = re.state.directional, he.directionalLightShadows.value = re.state.directionalShadow, he.spotLights.value = re.state.spot, he.spotLightShadows.value = re.state.spotShadow, he.rectAreaLights.value = re.state.rectArea, he.ltc_1.value = re.state.rectAreaLTC1, he.ltc_2.value = re.state.rectAreaLTC2, he.pointLights.value = re.state.point, he.pointLightShadows.value = re.state.pointShadow, he.hemisphereLights.value = re.state.hemi, he.directionalShadowMap.value = re.state.directionalShadowMap, he.directionalShadowMatrix.value = re.state.directionalShadowMatrix, he.spotShadowMap.value = re.state.spotShadowMap, he.spotLightMatrix.value = re.state.spotLightMatrix, he.spotLightMap.value = re.state.spotLightMap, he.pointShadowMap.value = re.state.pointShadowMap, he.pointShadowMatrix.value = re.state.pointShadowMatrix), le.currentProgram = xe, le.uniformsList = null, xe;
    }
    function Ar(R) {
      if (R.uniformsList === null) {
        const $ = R.currentProgram.getUniforms();
        R.uniformsList = Sl.seqWithValue($.seq, R.uniforms);
      }
      return R.uniformsList;
    }
    function br(R, $) {
      const se = ot.get(R);
      se.outputColorSpace = $.outputColorSpace, se.batching = $.batching, se.instancing = $.instancing, se.instancingColor = $.instancingColor, se.skinning = $.skinning, se.morphTargets = $.morphTargets, se.morphNormals = $.morphNormals, se.morphColors = $.morphColors, se.morphTargetsCount = $.morphTargetsCount, se.numClippingPlanes = $.numClippingPlanes, se.numIntersection = $.numClipIntersection, se.vertexAlphas = $.vertexAlphas, se.vertexTangents = $.vertexTangents, se.toneMapping = $.toneMapping;
    }
    function ns(R, $, se, le, re) {
      $.isScene !== !0 && ($ = ke), P.resetTextureUnits();
      const Ne = $.fog, Ye = le.isMeshStandardMaterial ? $.environment : null, Je = I === null ? T.outputColorSpace : I.isXRRenderTarget === !0 ? I.texture.colorSpace : qi, Ie = (le.isMeshStandardMaterial ? ie : A).get(le.envMap || Ye), Q = le.vertexColors === !0 && !!se.attributes.color && se.attributes.color.itemSize === 4, xe = !!se.attributes.tangent && (!!le.normalMap || le.anisotropy > 0), he = !!se.morphAttributes.position, Fe = !!se.morphAttributes.normal, dt = !!se.morphAttributes.color;
      let gt = Xi;
      le.toneMapped && (I === null || I.isXRRenderTarget === !0) && (gt = T.toneMapping);
      const Et = se.morphAttributes.position || se.morphAttributes.normal || se.morphAttributes.color, ft = Et !== void 0 ? Et.length : 0, it = ot.get(le), Vt = g.state.lights;
      if (ee === !0 && (pe === !0 || R !== b)) {
        const En = R === b && le.id === ue;
        at.setState(le, R, En);
      }
      let bt = !1;
      le.version === it.__version ? (it.needsLights && it.lightsStateVersion !== Vt.state.version || it.outputColorSpace !== Je || re.isBatchedMesh && it.batching === !1 || !re.isBatchedMesh && it.batching === !0 || re.isInstancedMesh && it.instancing === !1 || !re.isInstancedMesh && it.instancing === !0 || re.isSkinnedMesh && it.skinning === !1 || !re.isSkinnedMesh && it.skinning === !0 || re.isInstancedMesh && it.instancingColor === !0 && re.instanceColor === null || re.isInstancedMesh && it.instancingColor === !1 && re.instanceColor !== null || it.envMap !== Ie || le.fog === !0 && it.fog !== Ne || it.numClippingPlanes !== void 0 && (it.numClippingPlanes !== at.numPlanes || it.numIntersection !== at.numIntersection) || it.vertexAlphas !== Q || it.vertexTangents !== xe || it.morphTargets !== he || it.morphNormals !== Fe || it.morphColors !== dt || it.toneMapping !== gt || rt.isWebGL2 === !0 && it.morphTargetsCount !== ft) && (bt = !0) : (bt = !0, it.__version = le.version);
      let Vn = it.currentProgram;
      bt === !0 && (Vn = ni(le, $, re));
      let yi = !1, Nn = !1, ri = !1;
      const jt = Vn.getUniforms(), Wn = it.uniforms;
      if (Ge.useProgram(Vn.program) && (yi = !0, Nn = !0, ri = !0), le.id !== ue && (ue = le.id, Nn = !0), yi || b !== R) {
        jt.setValue(te, "projectionMatrix", R.projectionMatrix), jt.setValue(te, "viewMatrix", R.matrixWorldInverse);
        const En = jt.map.cameraPosition;
        En !== void 0 && En.setValue(te, Ue.setFromMatrixPosition(R.matrixWorld)), rt.logarithmicDepthBuffer && jt.setValue(
          te,
          "logDepthBufFC",
          2 / (Math.log(R.far + 1) / Math.LN2)
        ), (le.isMeshPhongMaterial || le.isMeshToonMaterial || le.isMeshLambertMaterial || le.isMeshBasicMaterial || le.isMeshStandardMaterial || le.isShaderMaterial) && jt.setValue(te, "isOrthographic", R.isOrthographicCamera === !0), b !== R && (b = R, Nn = !0, ri = !0);
      }
      if (re.isSkinnedMesh) {
        jt.setOptional(te, re, "bindMatrix"), jt.setOptional(te, re, "bindMatrixInverse");
        const En = re.skeleton;
        En && (rt.floatVertexTextures ? (En.boneTexture === null && En.computeBoneTexture(), jt.setValue(te, "boneTexture", En.boneTexture, P)) : console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."));
      }
      re.isBatchedMesh && (jt.setOptional(te, re, "batchingTexture"), jt.setValue(te, "batchingTexture", re._matricesTexture, P));
      const eo = se.morphAttributes;
      if ((eo.position !== void 0 || eo.normal !== void 0 || eo.color !== void 0 && rt.isWebGL2 === !0) && ht.update(re, se, Vn), (Nn || it.receiveShadow !== re.receiveShadow) && (it.receiveShadow = re.receiveShadow, jt.setValue(te, "receiveShadow", re.receiveShadow)), le.isMeshGouraudMaterial && le.envMap !== null && (Wn.envMap.value = Ie, Wn.flipEnvMap.value = Ie.isCubeTexture && Ie.isRenderTargetTexture === !1 ? -1 : 1), Nn && (jt.setValue(te, "toneMappingExposure", T.toneMappingExposure), it.needsLights && ii(Wn, ri), Ne && le.fog === !0 && Le.refreshFogUniforms(Wn, Ne), Le.refreshMaterialUniforms(Wn, le, ce, ne, Me), Sl.upload(te, Ar(it), Wn, P)), le.isShaderMaterial && le.uniformsNeedUpdate === !0 && (Sl.upload(te, Ar(it), Wn, P), le.uniformsNeedUpdate = !1), le.isSpriteMaterial && jt.setValue(te, "center", re.center), jt.setValue(te, "modelViewMatrix", re.modelViewMatrix), jt.setValue(te, "normalMatrix", re.normalMatrix), jt.setValue(te, "modelMatrix", re.matrixWorld), le.isShaderMaterial || le.isRawShaderMaterial) {
        const En = le.uniformsGroups;
        for (let Cr = 0, Ko = En.length; Cr < Ko; Cr++)
          if (rt.isWebGL2) {
            const is = En[Cr];
            pt.update(is, Vn), pt.bind(is, Vn);
          } else
            console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.");
      }
      return Vn;
    }
    function ii(R, $) {
      R.ambientLightColor.needsUpdate = $, R.lightProbe.needsUpdate = $, R.directionalLights.needsUpdate = $, R.directionalLightShadows.needsUpdate = $, R.pointLights.needsUpdate = $, R.pointLightShadows.needsUpdate = $, R.spotLights.needsUpdate = $, R.spotLightShadows.needsUpdate = $, R.rectAreaLights.needsUpdate = $, R.hemisphereLights.needsUpdate = $;
    }
    function Rr(R) {
      return R.isMeshLambertMaterial || R.isMeshToonMaterial || R.isMeshPhongMaterial || R.isMeshStandardMaterial || R.isShadowMaterial || R.isShaderMaterial && R.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return j;
    }, this.getActiveMipmapLevel = function() {
      return O;
    }, this.getRenderTarget = function() {
      return I;
    }, this.setRenderTargetTextures = function(R, $, se) {
      ot.get(R.texture).__webglTexture = $, ot.get(R.depthTexture).__webglTexture = se;
      const le = ot.get(R);
      le.__hasExternalTextures = !0, le.__hasExternalTextures && (le.__autoAllocateDepthBuffer = se === void 0, le.__autoAllocateDepthBuffer || Ke.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), le.__useRenderToTexture = !1));
    }, this.setRenderTargetFramebuffer = function(R, $) {
      const se = ot.get(R);
      se.__webglFramebuffer = $, se.__useDefaultFramebuffer = $ === void 0;
    }, this.setRenderTarget = function(R, $ = 0, se = 0) {
      I = R, j = $, O = se;
      let le = !0, re = null, Ne = !1, Ye = !1;
      if (R) {
        const Ie = ot.get(R);
        Ie.__useDefaultFramebuffer !== void 0 ? (Ge.bindFramebuffer(te.FRAMEBUFFER, null), le = !1) : Ie.__webglFramebuffer === void 0 ? P.setupRenderTarget(R) : Ie.__hasExternalTextures && P.rebindTextures(R, ot.get(R.texture).__webglTexture, ot.get(R.depthTexture).__webglTexture);
        const Q = R.texture;
        (Q.isData3DTexture || Q.isDataArrayTexture || Q.isCompressedArrayTexture) && (Ye = !0);
        const xe = ot.get(R).__webglFramebuffer;
        R.isWebGLCubeRenderTarget ? (Array.isArray(xe[$]) ? re = xe[$][se] : re = xe[$], Ne = !0) : rt.isWebGL2 && R.samples > 0 && P.useMultisampledRTT(R) === !1 ? re = ot.get(R).__webglMultisampledFramebuffer : Array.isArray(xe) ? re = xe[se] : re = xe, C.copy(R.viewport), X.copy(R.scissor), K = R.scissorTest;
      } else
        C.copy(H).multiplyScalar(ce).floor(), X.copy(L).multiplyScalar(ce).floor(), K = F;
      if (Ge.bindFramebuffer(te.FRAMEBUFFER, re) && rt.drawBuffers && le && Ge.drawBuffers(R, re), Ge.viewport(C), Ge.scissor(X), Ge.setScissorTest(K), Ne) {
        const Ie = ot.get(R.texture);
        te.framebufferTexture2D(te.FRAMEBUFFER, te.COLOR_ATTACHMENT0, te.TEXTURE_CUBE_MAP_POSITIVE_X + $, Ie.__webglTexture, se);
      } else if (Ye) {
        const Ie = ot.get(R.texture), Q = $ || 0;
        te.framebufferTextureLayer(te.FRAMEBUFFER, te.COLOR_ATTACHMENT0, Ie.__webglTexture, se || 0, Q);
      }
      ue = -1;
    }, this.readRenderTargetPixels = function(R, $, se, le, re, Ne, Ye) {
      if (!(R && R.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Je = ot.get(R).__webglFramebuffer;
      if (R.isWebGLCubeRenderTarget && Ye !== void 0 && (Je = Je[Ye]), Je) {
        Ge.bindFramebuffer(te.FRAMEBUFFER, Je);
        try {
          const Ie = R.texture, Q = Ie.format, xe = Ie.type;
          if (Q !== _i && Be.convert(Q) !== te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          const he = xe === jo && (Ke.has("EXT_color_buffer_half_float") || rt.isWebGL2 && Ke.has("EXT_color_buffer_float"));
          if (xe !== Er && Be.convert(xe) !== te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
          !(xe === Sr && (rt.isWebGL2 || Ke.has("OES_texture_float") || Ke.has("WEBGL_color_buffer_float"))) && // Chrome Mac >= 52 and Firefox
          !he) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          $ >= 0 && $ <= R.width - le && se >= 0 && se <= R.height - re && te.readPixels($, se, le, re, Be.convert(Q), Be.convert(xe), Ne);
        } finally {
          const Ie = I !== null ? ot.get(I).__webglFramebuffer : null;
          Ge.bindFramebuffer(te.FRAMEBUFFER, Ie);
        }
      }
    }, this.copyFramebufferToTexture = function(R, $, se = 0) {
      const le = Math.pow(2, -se), re = Math.floor($.image.width * le), Ne = Math.floor($.image.height * le);
      P.setTexture2D($, 0), te.copyTexSubImage2D(te.TEXTURE_2D, se, 0, 0, R.x, R.y, re, Ne), Ge.unbindTexture();
    }, this.copyTextureToTexture = function(R, $, se, le = 0) {
      const re = $.image.width, Ne = $.image.height, Ye = Be.convert(se.format), Je = Be.convert(se.type);
      P.setTexture2D(se, 0), te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL, se.flipY), te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL, se.premultiplyAlpha), te.pixelStorei(te.UNPACK_ALIGNMENT, se.unpackAlignment), $.isDataTexture ? te.texSubImage2D(te.TEXTURE_2D, le, R.x, R.y, re, Ne, Ye, Je, $.image.data) : $.isCompressedTexture ? te.compressedTexSubImage2D(te.TEXTURE_2D, le, R.x, R.y, $.mipmaps[0].width, $.mipmaps[0].height, Ye, $.mipmaps[0].data) : te.texSubImage2D(te.TEXTURE_2D, le, R.x, R.y, Ye, Je, $.image), le === 0 && se.generateMipmaps && te.generateMipmap(te.TEXTURE_2D), Ge.unbindTexture();
    }, this.copyTextureToTexture3D = function(R, $, se, le, re = 0) {
      if (T.isWebGL1Renderer) {
        console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");
        return;
      }
      const Ne = R.max.x - R.min.x + 1, Ye = R.max.y - R.min.y + 1, Je = R.max.z - R.min.z + 1, Ie = Be.convert(le.format), Q = Be.convert(le.type);
      let xe;
      if (le.isData3DTexture)
        P.setTexture3D(le, 0), xe = te.TEXTURE_3D;
      else if (le.isDataArrayTexture || le.isCompressedArrayTexture)
        P.setTexture2DArray(le, 0), xe = te.TEXTURE_2D_ARRAY;
      else {
        console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");
        return;
      }
      te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL, le.flipY), te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL, le.premultiplyAlpha), te.pixelStorei(te.UNPACK_ALIGNMENT, le.unpackAlignment);
      const he = te.getParameter(te.UNPACK_ROW_LENGTH), Fe = te.getParameter(te.UNPACK_IMAGE_HEIGHT), dt = te.getParameter(te.UNPACK_SKIP_PIXELS), gt = te.getParameter(te.UNPACK_SKIP_ROWS), Et = te.getParameter(te.UNPACK_SKIP_IMAGES), ft = se.isCompressedTexture ? se.mipmaps[re] : se.image;
      te.pixelStorei(te.UNPACK_ROW_LENGTH, ft.width), te.pixelStorei(te.UNPACK_IMAGE_HEIGHT, ft.height), te.pixelStorei(te.UNPACK_SKIP_PIXELS, R.min.x), te.pixelStorei(te.UNPACK_SKIP_ROWS, R.min.y), te.pixelStorei(te.UNPACK_SKIP_IMAGES, R.min.z), se.isDataTexture || se.isData3DTexture ? te.texSubImage3D(xe, re, $.x, $.y, $.z, Ne, Ye, Je, Ie, Q, ft.data) : se.isCompressedArrayTexture ? (console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."), te.compressedTexSubImage3D(xe, re, $.x, $.y, $.z, Ne, Ye, Je, Ie, ft.data)) : te.texSubImage3D(xe, re, $.x, $.y, $.z, Ne, Ye, Je, Ie, Q, ft), te.pixelStorei(te.UNPACK_ROW_LENGTH, he), te.pixelStorei(te.UNPACK_IMAGE_HEIGHT, Fe), te.pixelStorei(te.UNPACK_SKIP_PIXELS, dt), te.pixelStorei(te.UNPACK_SKIP_ROWS, gt), te.pixelStorei(te.UNPACK_SKIP_IMAGES, Et), re === 0 && le.generateMipmaps && te.generateMipmap(xe), Ge.unbindTexture();
    }, this.initTexture = function(R) {
      R.isCubeTexture ? P.setTextureCube(R, 0) : R.isData3DTexture ? P.setTexture3D(R, 0) : R.isDataArrayTexture || R.isCompressedArrayTexture ? P.setTexture2DArray(R, 0) : P.setTexture2D(R, 0), Ge.unbindTexture();
    }, this.resetState = function() {
      j = 0, O = 0, I = null, Ge.reset(), ct.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return Wi;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const n = this.getContext();
    n.drawingBufferColorSpace = e === gd ? "display-p3" : "srgb", n.unpackColorSpace = Nt.workingColorSpace === Nl ? "display-p3" : "srgb";
  }
  get outputEncoding() {
    return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."), this.outputColorSpace === Ft ? Jr : Gm;
  }
  set outputEncoding(e) {
    console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."), this.outputColorSpace = e === Jr ? Ft : qi;
  }
  get useLegacyLights() {
    return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."), this._useLegacyLights;
  }
  set useLegacyLights(e) {
    console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."), this._useLegacyLights = e;
  }
}
class xE extends ug {
}
xE.prototype.isWebGL1Renderer = !0;
class yd {
  constructor(e, n = 1, s = 1e3) {
    this.isFog = !0, this.name = "", this.color = new Lt(e), this.near = n, this.far = s;
  }
  clone() {
    return new yd(this.color, this.near, this.far);
  }
  toJSON() {
    return {
      type: "Fog",
      name: this.name,
      color: this.color.getHex(),
      near: this.near,
      far: this.far
    };
  }
}
class yE extends Bn {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, n) {
    return super.copy(e, n), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const n = super.toJSON(e);
    return this.fog !== null && (n.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (n.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (n.object.backgroundIntensity = this.backgroundIntensity), n;
  }
}
class wr extends Dn {
  constructor(e, n, s, a, u, f, c, h, m) {
    super(e, n, s, a, u, f, c, h, m), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Pl extends Yi {
  constructor(e = 1, n = 32, s = 0, a = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: e,
      segments: n,
      thetaStart: s,
      thetaLength: a
    }, n = Math.max(3, n);
    const u = [], f = [], c = [], h = [], m = new ae(), v = new Pt();
    f.push(0, 0, 0), c.push(0, 0, 1), h.push(0.5, 0.5);
    for (let x = 0, y = 3; x <= n; x++, y += 3) {
      const S = s + x / n * a;
      m.x = e * Math.cos(S), m.y = e * Math.sin(S), f.push(m.x, m.y, m.z), c.push(0, 0, 1), v.x = (f[y] / e + 1) / 2, v.y = (f[y + 1] / e + 1) / 2, h.push(v.x, v.y);
    }
    for (let x = 1; x <= n; x++)
      u.push(x, x + 1, 0);
    this.setIndex(u), this.setAttribute("position", new Hn(f, 3)), this.setAttribute("normal", new Hn(c, 3)), this.setAttribute("uv", new Hn(h, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Pl(e.radius, e.segments, e.thetaStart, e.thetaLength);
  }
}
class Ll extends Yi {
  constructor(e = 1, n = 1, s = 1, a = 32, u = 1, f = !1, c = 0, h = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: e,
      radiusBottom: n,
      height: s,
      radialSegments: a,
      heightSegments: u,
      openEnded: f,
      thetaStart: c,
      thetaLength: h
    };
    const m = this;
    a = Math.floor(a), u = Math.floor(u);
    const v = [], x = [], y = [], S = [];
    let w = 0;
    const M = [], g = s / 2;
    let _ = 0;
    D(), f === !1 && (e > 0 && T(!0), n > 0 && T(!1)), this.setIndex(v), this.setAttribute("position", new Hn(x, 3)), this.setAttribute("normal", new Hn(y, 3)), this.setAttribute("uv", new Hn(S, 2));
    function D() {
      const U = new ae(), j = new ae();
      let O = 0;
      const I = (n - e) / s;
      for (let ue = 0; ue <= u; ue++) {
        const b = [], C = ue / u, X = C * (n - e) + e;
        for (let K = 0; K <= a; K++) {
          const de = K / a, k = de * h + c, q = Math.sin(k), ne = Math.cos(k);
          j.x = X * q, j.y = -C * s + g, j.z = X * ne, x.push(j.x, j.y, j.z), U.set(q, I, ne).normalize(), y.push(U.x, U.y, U.z), S.push(de, 1 - C), b.push(w++);
        }
        M.push(b);
      }
      for (let ue = 0; ue < a; ue++)
        for (let b = 0; b < u; b++) {
          const C = M[b][ue], X = M[b + 1][ue], K = M[b + 1][ue + 1], de = M[b][ue + 1];
          v.push(C, X, de), v.push(X, K, de), O += 6;
        }
      m.addGroup(_, O, 0), _ += O;
    }
    function T(U) {
      const j = w, O = new Pt(), I = new ae();
      let ue = 0;
      const b = U === !0 ? e : n, C = U === !0 ? 1 : -1;
      for (let K = 1; K <= a; K++)
        x.push(0, g * C, 0), y.push(0, C, 0), S.push(0.5, 0.5), w++;
      const X = w;
      for (let K = 0; K <= a; K++) {
        const k = K / a * h + c, q = Math.cos(k), ne = Math.sin(k);
        I.x = b * ne, I.y = g * C, I.z = b * q, x.push(I.x, I.y, I.z), y.push(0, C, 0), O.x = q * 0.5 + 0.5, O.y = ne * 0.5 * C + 0.5, S.push(O.x, O.y), w++;
      }
      for (let K = 0; K < a; K++) {
        const de = j + K, k = X + K;
        U === !0 ? v.push(k, k + 1, de) : v.push(k + 1, k, de), ue += 3;
      }
      m.addGroup(_, ue, U === !0 ? 1 : 2), _ += ue;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Ll(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class SE {
  constructor(e, n, s = 0, a = 1 / 0) {
    this.ray = new Ym(e, n), this.near = s, this.far = a, this.camera = null, this.layers = new vd(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  set(e, n) {
    this.ray.set(e, n);
  }
  setFromCamera(e, n) {
    n.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(n.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(n).sub(this.ray.origin).normalize(), this.camera = n) : n.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, (n.near + n.far) / (n.near - n.far)).unproject(n), this.ray.direction.set(0, 0, -1).transformDirection(n.matrixWorld), this.camera = n) : console.error("THREE.Raycaster: Unsupported camera type: " + n.type);
  }
  intersectObject(e, n = !0, s = []) {
    return ld(e, this, s, n), s.sort(xm), s;
  }
  intersectObjects(e, n = !0, s = []) {
    for (let a = 0, u = e.length; a < u; a++)
      ld(e[a], this, s, n);
    return s.sort(xm), s;
  }
}
function xm(r, e) {
  return r.distance - e.distance;
}
function ld(r, e, n, s) {
  if (r.layers.test(e.layers) && r.raycast(e, n), s === !0) {
    const a = r.children;
    for (let u = 0, f = a.length; u < f; u++)
      ld(a[u], e, n, !0);
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: pd
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = pd);
function ym(r, e) {
  const n = e || document.createElement("canvas");
  n.width = 640, n.height = 260;
  const s = n.getContext("2d");
  if (!s) return n;
  s.clearRect(0, 0, 640, 260), s.textBaseline = "alphabetic", s.textAlign = "left";
  const a = r.client_name || "Client", u = r.brand || r.client_role || "Brand Partner", f = r.year ? String(r.year) : String((/* @__PURE__ */ new Date()).getFullYear());
  return s.fillStyle = "#F2ECE2", s.font = '500 58px "Newsreader", Georgia, serif', s.fillText(Sm(s, a, 580), 30, 82), s.fillStyle = "#F2ECE2", s.font = 'italic 400 54px "Newsreader", Georgia, serif', s.fillText(Sm(s, u, 580), 30, 150), s.fillStyle = "rgba(242, 236, 226, 0.7)", s.font = '400 30px "DM Mono", monospace', s.fillText(`${f} · TESTIMONIAL`, 30, 215), n;
}
function Sm(r, e, n) {
  if (r.measureText(e).width <= n) return e;
  let s = e;
  for (; s.length > 1 && r.measureText(`${s}…`).width > n; )
    s = s.slice(0, -1);
  return `${s}…`;
}
const Ti = 1.36, pi = 1.83, xr = 1.95, ud = 36, Mm = 24, Bo = 0.14, Em = Math.PI * 2 / ud;
function ME() {
  const r = document.createElement("canvas");
  r.width = 64, r.height = 512;
  const e = r.getContext("2d"), n = e.createLinearGradient(0, 0, 0, 512);
  n.addColorStop(0, "#1C1A21"), n.addColorStop(0.2, "#2A2730"), n.addColorStop(0.6, "#2A2730"), n.addColorStop(0.86, "#25222B"), n.addColorStop(1, "#18161C"), e.fillStyle = n, e.fillRect(0, 0, 64, 512);
  const s = new wr(r);
  return s.colorSpace = Ft, s;
}
function EE() {
  const r = document.createElement("canvas");
  r.width = 64, r.height = 512;
  const e = r.getContext("2d"), n = e.createLinearGradient(0, 0, 0, 512);
  n.addColorStop(0, "#1E1C23"), n.addColorStop(0.3, "#2E2B35"), n.addColorStop(0.8, "#2A2730"), n.addColorStop(1, "#1A181F"), e.fillStyle = n, e.fillRect(0, 0, 64, 512);
  const s = new wr(r);
  return s.colorSpace = Ft, s;
}
function wE() {
  const r = document.createElement("canvas");
  r.width = 512, r.height = 512;
  const e = r.getContext("2d"), n = 12.2 / 18 * 256, s = e.createRadialGradient(256, 256, n * 0.4, 256, 256, 256);
  s.addColorStop(0, "#16141A"), s.addColorStop(0.55, "#1F1D24"), s.addColorStop(1, "#18161C"), e.fillStyle = s, e.fillRect(0, 0, 512, 512);
  const a = new wr(r);
  return a.colorSpace = Ft, a;
}
function TE() {
  const r = document.createElement("canvas");
  r.width = 256, r.height = 512;
  const e = r.getContext("2d");
  e.save(), e.translate(128, 186), e.scale(1, 1.3);
  const n = e.createRadialGradient(0, 0, 0, 0, 0, 175);
  n.addColorStop(0, "rgba(255, 196, 120, 0.95)"), n.addColorStop(0.32, "rgba(255, 196, 120, 0.59)"), n.addColorStop(0.66, "rgba(255, 196, 120, 0.19)"), n.addColorStop(1, "rgba(255, 196, 120, 0)"), e.fillStyle = n, e.fillRect(-200, -250, 400, 500), e.restore(), e.globalCompositeOperation = "destination-in";
  const s = e.createLinearGradient(0, 0, 0, 512);
  s.addColorStop(0, "rgba(255, 255, 255, 1)"), s.addColorStop(0.4, "rgba(255, 255, 255, 1)"), s.addColorStop(0.7, "rgba(255, 255, 255, 0.16)"), s.addColorStop(0.9, "rgba(255, 255, 255, 0)"), s.addColorStop(1, "rgba(255, 255, 255, 0)"), e.fillStyle = s, e.fillRect(0, 0, 256, 512);
  const a = new wr(r);
  return a.colorSpace = Ft, a;
}
function AE() {
  const r = document.createElement("canvas");
  r.width = 256, r.height = 256;
  const e = r.getContext("2d"), n = e.createRadialGradient(128, 128, 128 * 0.25, 128, 128, 128);
  n.addColorStop(0, "rgba(0, 0, 0, 0.5)"), n.addColorStop(0.65, "rgba(0, 0, 0, 0.22)"), n.addColorStop(1, "rgba(0, 0, 0, 0)"), e.fillStyle = n, e.fillRect(0, 0, 256, 256);
  const s = new wr(r);
  return s.colorSpace = Ft, s;
}
function bE() {
  const r = document.createElement("canvas");
  r.width = 128, r.height = 128;
  const e = r.getContext("2d");
  e.clearRect(0, 0, 128, 128), e.fillStyle = "rgba(242, 236, 226, 0.94)", e.beginPath(), e.arc(64, 64, 54, 0, Math.PI * 2), e.fill(), e.fillStyle = "#1F1D24", e.beginPath(), e.moveTo(52, 40), e.lineTo(52, 88), e.lineTo(90, 64), e.closePath(), e.fill();
  const n = new wr(r);
  return n.colorSpace = Ft, n;
}
function wm(r, e, n) {
  const s = r.attributes.position;
  for (let a = 0; a < s.count; a++) {
    const u = s.getX(a), f = n * (e - Math.sqrt(Math.max(0, e * e - u * u)));
    s.setZ(a, f);
  }
  s.needsUpdate = !0;
}
function RE(r, e, n) {
  return new Promise((s) => {
    const a = Math.min(e, 768), u = Math.round(a * 4 / 3), f = document.createElement("canvas");
    f.width = a, f.height = u;
    const c = f.getContext("2d");
    c.fillStyle = "#1D1A22", c.fillRect(0, 0, a, u);
    const h = new wr(f);
    if (h.colorSpace = Ft, h.anisotropy = n, !r) {
      s(h);
      return;
    }
    const m = new Image();
    m.crossOrigin = "anonymous", m.onload = () => {
      const v = m.naturalWidth || a, x = m.naturalHeight || u, y = 3 / 4, S = v / x;
      let w = 0, M = 0, g = v, _ = x;
      S > y ? (g = x * y, w = (v - g) / 2) : (_ = v / y, M = (x - _) / 2), c.drawImage(m, w, M, g, _, 0, 0, a, u), h.needsUpdate = !0, s(h);
    }, m.onerror = () => s(h), m.src = r;
  });
}
function CE(r, e) {
  let n = r - e;
  for (; n > Math.PI; ) n -= Math.PI * 2;
  for (; n < -Math.PI; ) n += Math.PI * 2;
  return e + n;
}
const cg = Am.forwardRef(
  ({
    testimonials: r,
    accentColor: e = "#B8893E",
    isCompact: n,
    activeView: s,
    initialFocusKey: a,
    onFocusChange: u,
    onOpenPlayer: f,
    onReady: c
  }, h) => {
    const m = Ze.useRef(null), [v, x] = Ze.useState({ visible: !1, x: 0, y: 0 }), y = Ze.useRef({ onFocusChange: u, onOpenPlayer: f, onReady: c });
    y.current = { onFocusChange: u, onOpenPlayer: f, onReady: c };
    const S = Ze.useRef(s);
    S.current = s;
    const w = Ze.useRef(n);
    w.current = n;
    const M = Ze.useRef(null);
    return Ze.useImperativeHandle(h, () => ({
      stepSlot: (g) => {
        var _;
        return (_ = M.current) == null ? void 0 : _.stepSlot(g);
      },
      getFrameScreenRect: (g) => {
        var _;
        return ((_ = M.current) == null ? void 0 : _.getFrameScreenRect(g)) ?? null;
      }
    })), Ze.useEffect(() => {
      var Ie;
      const g = m.current;
      if (!g || r.length === 0) return;
      let _ = !1;
      const D = typeof window < "u" && ((Ie = window.matchMedia) == null ? void 0 : Ie.call(window, "(prefers-reduced-motion: reduce)").matches), T = new ug({ antialias: !0, powerPreference: "high-performance" });
      T.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), T.outputColorSpace = Ft, T.toneMapping = Xi, g.innerHTML = "", g.appendChild(T.domElement);
      const U = new yE();
      U.background = new Lt("#26232C"), U.fog = new yd("#26232C", 10, 46);
      const j = g.getBoundingClientRect(), O = Math.max(1, j.width || 800), I = Math.max(1, j.height || 600), ue = () => {
        const Q = g.getBoundingClientRect();
        return Q.height > Q.width;
      }, b = new ei(
        I > O ? 70 : 56,
        O / I,
        0.05,
        100
      );
      T.setSize(O, I, !1);
      const C = [], X = [], K = [], de = ME(), k = EE(), q = wE(), ne = TE(), ce = AE(), W = bE();
      K.push(de, k, q, ne, ce, W);
      const Y = new Ll(18, 18, 6.2, 160, 1, !0), H = new Qn({ map: de, side: vn }), L = new an(Y, H);
      L.position.y = 3.1, U.add(L);
      const F = new Ll(12.2, 12.2, 6.2, 120, 1, !0), G = new Qn({ map: k, side: ji }), ee = new an(F, G);
      ee.position.y = 3.1, U.add(ee);
      const pe = new Pl(18, 160), Me = new Qn({ map: q }), Te = new an(pe, Me);
      Te.rotation.x = -Math.PI / 2, Te.position.y = 0, U.add(Te);
      const Ce = new Pl(18, 160), Ue = new Qn({ color: "#211E26", side: vn }), ke = new an(Ce, Ue);
      ke.rotation.x = -Math.PI / 2, ke.position.y = 6.2, U.add(ke), C.push(Y, F, pe, Ce), X.push(H, G, Me, Ue);
      const ut = new Gi(1.75 * Ti, 1.6 * pi, 32, 1);
      wm(ut, 17.98, 1);
      const te = new Gi(1.75 * Ti, 1.6 * pi, 32, 1);
      wm(te, 12.22, -1);
      const Ot = new Qn({
        map: ne,
        transparent: !0,
        depthWrite: !1,
        fog: !0
      }), Ke = new Gi(1.25 * Ti, 1.18 * pi), rt = new Qn({
        map: ce,
        transparent: !0,
        depthWrite: !1,
        fog: !0
      }), Ge = new Qs(Ti + 0.07, pi + 0.07, 0.06), At = new Qn({ color: e || "#B8893E" }), ot = new Gi(Ti, pi), P = new Gi(0.34, 0.34), A = new Qn({
        map: W,
        transparent: !0,
        depthWrite: !1
      }), ie = 0.92, Ee = 0.92 * 260 / 640, Se = new Gi(ie, Ee);
      C.push(ut, te, Ke, Ge, ot, P, Se), X.push(Ot, rt, At, A);
      const Ae = T.capabilities.getMaxAnisotropy(), je = (w.current || O < 820, 1024), Le = r.map(
        (Q) => RE(Q.thumbnail_url, je, Ae)
      ), ze = r.map((Q) => {
        const xe = ym(Q), he = new wr(xe);
        return he.colorSpace = Ft, K.push(he), he;
      }), qe = [], at = [], ge = [], xt = [], ht = (Q, xe, he, Fe, dt) => {
        const gt = r[dt], Et = new Go(), ft = Fe * Math.cos(he), it = Fe * Math.sin(he);
        Et.position.set(ft, 0, it), xe === "outer" ? Et.lookAt(0, 0, 0) : Et.lookAt(ft * 2, 0, it * 2);
        const Vt = new an(xe === "outer" ? ut : te, Ot);
        Vt.position.set(0, xr + 0.276 * pi, 5e-3), Et.add(Vt);
        const bt = new an(Ke, rt);
        bt.position.set(0.05, xr - 0.06, 0.01), Et.add(bt);
        const Vn = new an(Ge, At);
        Vn.position.set(0, xr, 0.045), Et.add(Vn), qe[dt] || (qe[dt] = new Qn({ color: "#ffffff" }), X.push(qe[dt]));
        const yi = new an(ot, qe[dt]);
        yi.position.set(0, xr, 0.077), yi.userData = { slotKey: Q }, Et.add(yi), xt.push(yi);
        const Nn = new an(P, A);
        Nn.position.set(0, xr, 0.08), Et.add(Nn), at[dt] || (at[dt] = new Qn({
          map: ze[dt],
          transparent: !0,
          depthWrite: !1
        }), X.push(at[dt]));
        const ri = new an(Se, at[dt]);
        ri.position.set(-Ti / 2 + 0.46, xr - pi / 2 - 0.42, 0.02), Et.add(ri), U.add(Et), ge.push({
          key: Q,
          testimonialIndex: dt,
          testimonial: gt,
          wall: xe,
          angle: he,
          thumbMesh: yi,
          group: Et
        });
      }, st = r.length;
      for (let Q = 0; Q < ud; Q++)
        ht(`outer-${Q}`, "outer", Q * Math.PI * 2 / ud, 17.98, Q % st);
      for (let Q = 0; Q < Mm; Q++)
        ht(
          `inner-${Q}`,
          "inner",
          (Q + 0.5) * Math.PI * 2 / Mm,
          12.22,
          (Q + 4) % st
        );
      const Xe = (Q) => ue() ? { th: Q, r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 } : { th: Q, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 }, Be = (Q) => {
        const xe = ue(), he = CE(Q.angle, De.th), Fe = xe ? xr - 1.05 : xr - 0.52;
        return Q.wall === "outer" ? { th: he, r: xe ? 18 - 5.2 : 18 - 4.26, yaw: Math.PI / 2, y: Fe, pitch: 0 } : { th: he, r: xe ? 12.2 + 5.2 : 12.2 + 4.26, yaw: -Math.PI / 2, y: Fe, pitch: 0 };
      }, pt = ue() && O < 820 ? Bo + 0.9 * Em : Bo, yt = { th: pt }, De = D ? Xe(pt) : {
        ...Xe(pt),
        th: pt + 0.16,
        r: Xe(pt).r - 0.35
      };
      let _e = null, B = null, me = null, be = null;
      if (a) {
        const Q = ge.find((xe) => xe.key === a);
        if (Q) {
          yt.th = Q.angle + Bo;
          const xe = Be(Q);
          Object.assign(De, xe), _e = Q, y.current.onFocusChange(Q.key, Q.testimonial);
        }
      }
      const et = (Q) => {
        const xe = Math.cos(Q.th), he = Math.sin(Q.th), Fe = Q.r * xe, dt = Q.r * he;
        b.position.set(Fe, Q.y, dt);
        const gt = he, Et = -xe, ft = xe, it = he, Vt = Math.cos(Q.yaw) * gt + Math.sin(Q.yaw) * ft, bt = Math.cos(Q.yaw) * Et + Math.sin(Q.yaw) * it;
        b.lookAt(Fe + Vt, Q.y + Q.pitch, dt + bt);
      };
      et(De);
      const Qe = (Q) => {
        const xe = Be(Q);
        if (_e = Q, y.current.onFocusChange(Q.key, Q.testimonial), D) {
          Object.assign(De, xe), yt.th = xe.th + Bo, me = null;
          return;
        }
        me = {
          from: { ...De },
          to: xe,
          start: performance.now(),
          duration: 950,
          targetSlot: Q
        };
      }, St = () => {
        if (!_e && !me) return;
        const Q = (_e ? De.th : yt.th) + Bo;
        yt.th = Q, _e = null, y.current.onFocusChange(null, null), x((he) => he.visible ? { ...he, visible: !1 } : he);
        const xe = Xe(Q);
        if (D) {
          Object.assign(De, xe), me = null;
          return;
        }
        me = {
          from: { ...De },
          to: xe,
          start: performance.now(),
          duration: 950,
          targetSlot: null
        };
      }, wt = (Q) => {
        _e && St(), yt.th += Q * Em;
      }, Ut = (Q) => {
        const xe = ge.find((it) => it.key === Q);
        if (!xe) return null;
        const he = g.getBoundingClientRect();
        b.updateMatrixWorld(), xe.thumbMesh.updateWorldMatrix(!0, !1);
        const Fe = [
          new ae(-Ti / 2, -pi / 2, 0),
          new ae(Ti / 2, -pi / 2, 0),
          new ae(-Ti / 2, pi / 2, 0),
          new ae(Ti / 2, pi / 2, 0)
        ];
        let dt = 1 / 0, gt = 1 / 0, Et = -1 / 0, ft = -1 / 0;
        for (const it of Fe) {
          it.applyMatrix4(xe.thumbMesh.matrixWorld).project(b);
          const Vt = he.left + (it.x + 1) / 2 * he.width, bt = he.top + (1 - it.y) / 2 * he.height;
          dt = Math.min(dt, Vt), Et = Math.max(Et, Vt), gt = Math.min(gt, bt), ft = Math.max(ft, bt);
        }
        return {
          left: dt,
          top: gt,
          width: Math.max(10, Et - dt),
          height: Math.max(10, ft - gt)
        };
      };
      M.current = { stepSlot: wt, getFrameScreenRect: Ut, stepBack: St };
      const Yt = new SE(), Mt = new Pt();
      let Gt = !1, Ct = null;
      const Tr = (Q, xe) => {
        var gt;
        const he = g.getBoundingClientRect();
        if (!he.width || !he.height) return null;
        Mt.x = (Q - he.left) / he.width * 2 - 1, Mt.y = -((xe - he.top) / he.height) * 2 + 1, Yt.setFromCamera(Mt, b);
        const Fe = Yt.intersectObjects(xt, !1);
        if (!Fe.length) return null;
        const dt = (gt = Fe[0].object.userData) == null ? void 0 : gt.slotKey;
        return ge.find((Et) => Et.key === dt) || null;
      }, vi = () => {
        Gt = !0;
      }, Gn = () => {
        Gt = !1, B = null, g.style.cursor = "grab", x((Q) => Q.visible ? { ...Q, visible: !1 } : Q);
      }, xi = (Q) => {
        S.current !== "gallery" || Q.button !== 0 || (Ct = {
          active: !0,
          moved: !1,
          startX: Q.clientX,
          startY: Q.clientY,
          angleAtDown: _e ? De.th : yt.th
        });
      }, ni = (Q) => {
        if (S.current !== "gallery") return;
        const xe = g.getBoundingClientRect();
        if (Ct != null && Ct.active) {
          const Fe = Q.clientX - Ct.startX, dt = Q.clientY - Ct.startY;
          if (!Ct.moved && Math.hypot(Fe, dt) > 6 && (Ct.moved = !0, g.style.cursor = "grabbing", _e && St()), Ct.moved) {
            const gt = w.current ? 42e-4 : 22e-4, Et = Math.abs(Fe) > Math.abs(dt) ? Fe : dt;
            yt.th = Ct.angleAtDown + Et * gt;
            return;
          }
        }
        const he = Tr(Q.clientX, Q.clientY);
        if (B = he, g.style.cursor = he ? "pointer" : "grab", _e && he && he.key === _e.key && Q.pointerType !== "touch")
          x({
            visible: !0,
            x: Q.clientX - xe.left,
            y: Q.clientY - xe.top
          });
        else if (_e && Q.pointerType === "touch") {
          const Fe = Ut(_e.key);
          Fe && x({
            visible: !0,
            x: Fe.left - xe.left + Fe.width / 2,
            y: Fe.top - xe.top + Fe.height / 2
          });
        } else
          x((Fe) => Fe.visible ? { ...Fe, visible: !1 } : Fe);
      }, Ar = (Q) => {
        const xe = Ct == null ? void 0 : Ct.moved;
        if (Ct = null, g.style.cursor = B ? "pointer" : "grab", xe || S.current !== "gallery") return;
        const he = Tr(Q.clientX, Q.clientY);
        if (!he) {
          _e && St();
          return;
        }
        if (_e && he.key === _e.key) {
          const Fe = Ut(he.key);
          y.current.onOpenPlayer(he.testimonial, he.key, Fe);
        } else
          Qe(he);
      }, br = (Q) => {
        if (S.current !== "gallery" || !Gt) return;
        Q.preventDefault(), _e && St();
        const xe = Q.deltaMode === 1 ? 33 : 1;
        yt.th += -Q.deltaY * xe * 16e-4;
      }, ns = (Q) => {
        S.current === "gallery" && (Q.key === "Escape" && _e ? (Q.preventDefault(), St()) : Q.key === "ArrowRight" ? (Q.preventDefault(), wt(-1)) : Q.key === "ArrowLeft" && (Q.preventDefault(), wt(1)));
      };
      g.style.cursor = "grab", g.addEventListener("pointerenter", vi), g.addEventListener("pointerleave", Gn), g.addEventListener("pointerdown", xi), window.addEventListener("pointermove", ni, { passive: !0 }), window.addEventListener("pointerup", Ar), g.addEventListener("wheel", br, { passive: !1 }), window.addEventListener("keydown", ns);
      const ii = () => {
        const Q = g.getBoundingClientRect(), xe = Math.max(1, Q.width), he = Math.max(1, Q.height);
        b.fov = he > xe ? 70 : 56, b.aspect = xe / he, b.updateProjectionMatrix(), T.setSize(xe, he, !1);
      }, Rr = new ResizeObserver(ii);
      Rr.observe(g);
      let R = !0;
      const $ = new IntersectionObserver(
        ([Q]) => {
          R = !!(Q != null && Q.isIntersecting);
        },
        { threshold: 0.01 }
      );
      $.observe(g);
      let se = 0, le = performance.now();
      const re = (Q) => {
        if (_) return;
        if (se = requestAnimationFrame(re), !R || document.hidden || S.current !== "gallery") {
          le = Q;
          return;
        }
        const xe = Math.min((Q - le) / 1e3, 0.05);
        if (le = Q, be) {
          const he = Math.min(1, (Q - be.start) / be.duration), Fe = he === 1 ? 1 : 1 - Math.pow(2, -10 * he);
          De.th = be.from.th + (be.to.th - be.from.th) * Fe, De.r = be.from.r + (be.to.r - be.from.r) * Fe, De.yaw = be.to.yaw, De.y = be.to.y, De.pitch = be.to.pitch, he >= 1 && (be = null);
        } else if (me) {
          const he = Math.min(1, (Q - me.start) / me.duration), Fe = 1 - Math.pow(1 - he, 4), dt = 1 - Math.pow(1 - he, 2), gt = 1 - Math.pow(1 - he, 3);
          De.th = me.from.th + (me.to.th - me.from.th) * Fe, De.yaw = me.from.yaw + (me.to.yaw - me.from.yaw) * dt, De.r = me.from.r + (me.to.r - me.from.r) * gt, De.y = me.from.y + (me.to.y - me.from.y) * gt, De.pitch = me.from.pitch + (me.to.pitch - me.from.pitch) * gt, he >= 1 && (me.targetSlot || (yt.th = De.th), me = null);
        } else if (!_e) {
          const he = Xe(yt.th), Fe = D ? 1 : 1 - Math.exp(-xe / 0.36);
          De.th += (he.th - De.th) * Fe, De.r += (he.r - De.r) * Fe, De.yaw += (he.yaw - De.yaw) * Fe, De.y += (he.y - De.y) * Fe, De.pitch += (he.pitch - De.pitch) * Fe;
        }
        if (et(De), _e && w.current) {
          const he = Ut(_e.key), Fe = g.getBoundingClientRect();
          he && x({
            visible: !0,
            x: he.left - Fe.left + he.width / 2,
            y: he.top - Fe.top + he.height / 2
          });
        }
        T.render(U, b);
      };
      se = requestAnimationFrame(re);
      let Ne = !1;
      const Ye = () => {
        if (!(Ne || _)) {
          if (Ne = !0, r.forEach((Q, xe) => {
            const he = ze[xe].image;
            ym(Q, he), ze[xe].needsUpdate = !0;
          }), !D && !a) {
            const Q = Xe(pt);
            be = {
              from: { ...De },
              to: Q,
              start: performance.now(),
              duration: 1400
            };
          }
          y.current.onReady();
        }
      }, Je = window.setTimeout(Ye, 4e3);
      return Promise.all([Promise.all(Le), hd()]).then(([Q]) => {
        if (_) {
          Q.forEach((xe) => xe.dispose());
          return;
        }
        Q.forEach((xe, he) => {
          K.push(xe), qe[he] && (qe[he].map = xe, qe[he].needsUpdate = !0);
        }), window.clearTimeout(Je), Ye();
      }), () => {
        _ = !0, window.clearTimeout(Je), cancelAnimationFrame(se), Rr.disconnect(), $.disconnect(), g.removeEventListener("pointerenter", vi), g.removeEventListener("pointerleave", Gn), g.removeEventListener("pointerdown", xi), window.removeEventListener("pointermove", ni), window.removeEventListener("pointerup", Ar), g.removeEventListener("wheel", br), window.removeEventListener("keydown", ns), C.forEach((Q) => Q.dispose()), X.forEach((Q) => Q.dispose()), K.forEach((Q) => Q.dispose()), T.dispose(), g.innerHTML = "";
      };
    }, [r, e, a]), /* @__PURE__ */ fe.jsxs(fe.Fragment, { children: [
      /* @__PURE__ */ fe.jsx("div", { ref: m, className: "ne-hall-canvas-wrap" }),
      v.visible && s === "gallery" && /* @__PURE__ */ fe.jsx(
        "div",
        {
          className: "ne-watch-pill",
          style: { left: `${v.x}px`, top: `${v.y}px` },
          children: "WATCH TESTIMONIAL"
        }
      )
    ] });
  }
);
cg.displayName = "CorridorRoom";
function PE({ testimonials: r, onSelect: e }) {
  return /* @__PURE__ */ fe.jsxs("div", { className: "ne-list-overlay", role: "region", "aria-label": "All client testimonials", children: [
    /* @__PURE__ */ fe.jsxs("div", { className: "ne-list-header", children: [
      /* @__PURE__ */ fe.jsxs("div", { children: [
        /* @__PURE__ */ fe.jsx("p", { className: "ne-kicker", style: { marginBottom: 6 }, children: "WHAT OUR CLIENTS SAY" }),
        /* @__PURE__ */ fe.jsx("h2", { className: "ne-list-title", children: "All Testimonials" })
      ] }),
      /* @__PURE__ */ fe.jsxs("span", { className: "ne-player-meta", children: [
        r.length,
        " STORIES"
      ] })
    ] }),
    /* @__PURE__ */ fe.jsx("div", { className: "ne-list-grid", children: r.map((n) => /* @__PURE__ */ fe.jsxs(
      "button",
      {
        type: "button",
        className: "ne-card-btn",
        onClick: (s) => {
          const a = s.currentTarget.querySelector("img"), u = a ? a.getBoundingClientRect() : null;
          e(
            n,
            u ? {
              left: u.left,
              top: u.top,
              width: u.width,
              height: u.height
            } : null
          );
        },
        "aria-label": `Watch testimonial from ${n.client_name}`,
        children: [
          /* @__PURE__ */ fe.jsxs("div", { className: "ne-card-mat", children: [
            /* @__PURE__ */ fe.jsx("img", { src: n.thumbnail_url, alt: n.client_name, loading: "lazy" }),
            /* @__PURE__ */ fe.jsx("span", { className: "ne-card-play", "aria-hidden": "true", children: /* @__PURE__ */ fe.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ fe.jsx("polygon", { points: "7,4 20,12 7,20" }) }) })
          ] }),
          /* @__PURE__ */ fe.jsx("h3", { className: "ne-card-name", children: n.client_name }),
          /* @__PURE__ */ fe.jsx("p", { className: "ne-card-brand", children: n.brand || n.client_role || "Brand Partner" })
        ]
      },
      n.id
    )) })
  ] });
}
let Ho = null;
function LE() {
  var r;
  return typeof window > "u" || (r = window.customElements) != null && r.get("wistia-player") ? Promise.resolve() : Ho || (Ho = new Promise((e, n) => {
    const s = document.querySelector('script[data-wistia-player="true"]');
    if (s) {
      s.addEventListener("load", () => e(), { once: !0 }), s.addEventListener("error", () => n(new Error("Wistia script failed")), { once: !0 });
      return;
    }
    const a = document.createElement("script");
    a.src = "https://fast.wistia.com/player.js", a.async = !0, a.setAttribute("data-wistia-player", "true"), a.onload = () => e(), a.onerror = () => n(new Error("Failed to load Wistia player script.")), document.head.appendChild(a);
  }).catch((e) => {
    throw Ho = null, e;
  }), Ho);
}
const DE = {
  "16:9": "16 / 9",
  "9:16": "9 / 16",
  "1:1": "1 / 1",
  "3:4": "3 / 4"
}, NE = {
  "16:9": "1.7777777777777777",
  "9:16": "0.5625",
  "1:1": "1",
  "3:4": "0.75"
};
function UE(r) {
  try {
    const e = new URL(r), n = e.hostname.replace(/^www\./, "").toLowerCase();
    if (n === "youtu.be") return e.pathname.slice(1).split("/")[0] || null;
    if (n.includes("youtube"))
      return e.searchParams.get("v") || e.pathname.split("/").filter(Boolean)[1] || null;
  } catch {
    return null;
  }
  return null;
}
function IE(r) {
  try {
    const e = new URL(r);
    return e.hostname.includes("vimeo.com") && e.pathname.split("/").filter(Boolean).find((s) => /^\d{6,12}$/.test(s)) || null;
  } catch {
    return null;
  }
}
function FE({
  videoId: r,
  video: e,
  fallbackUrl: n,
  posterUrl: s,
  title: a,
  config: u,
  lazy: f = !0,
  className: c = "",
  style: h,
  onPlayStateChange: m
}) {
  var L;
  const v = Ze.useRef(null), x = Ze.useRef(null), [y, S] = Ze.useState(0);
  Ze.useEffect(() => Cm(() => S((F) => F + 1)), []);
  const w = Ze.useMemo(() => Lm(), [y]), M = Ze.useMemo(() => e || r && w.videos.find((F) => F.id === r || F.wistia_hashed_id === r) || null, [e, r, w.videos]), g = Ze.useMemo(() => {
    var F, G, ee, pe, Me, Te, Ce;
    return {
      ...dd,
      ...((F = w.site_settings) == null ? void 0 : F.global_player_config) || {},
      ...(M == null ? void 0 : M.player_config) || {},
      ...u || {},
      // Accessibility & browser policy: never autoplay with sound
      muted: (u == null ? void 0 : u.autoplay) ?? ((G = M == null ? void 0 : M.player_config) == null ? void 0 : G.autoplay) ?? ((pe = (ee = w.site_settings) == null ? void 0 : ee.global_player_config) == null ? void 0 : pe.autoplay) ? !0 : (u == null ? void 0 : u.muted) ?? ((Me = M == null ? void 0 : M.player_config) == null ? void 0 : Me.muted) ?? ((Ce = (Te = w.site_settings) == null ? void 0 : Te.global_player_config) == null ? void 0 : Ce.muted) ?? !0
    };
  }, [w.site_settings, M, u]), [_, D] = Ze.useState(!f), [T, U] = Ze.useState(!!g.autoplay), [j, O] = Ze.useState(!1), [I, ue] = Ze.useState(!1), b = typeof window < "u" && ((L = window.matchMedia) == null ? void 0 : L.call(window, "(prefers-reduced-motion: reduce)").matches), C = !!(g.autoplay && !b);
  Ze.useEffect(() => {
    C && U(!0);
  }, [C]), Ze.useEffect(() => {
    if (!f || _) return;
    const F = v.current;
    if (!F || typeof IntersectionObserver > "u") {
      D(!0);
      return;
    }
    const G = new IntersectionObserver(
      (ee) => {
        ee.some((pe) => pe.isIntersecting) && (D(!0), G.disconnect());
      },
      { rootMargin: "180px" }
    );
    return G.observe(F), () => G.disconnect();
  }, [f, _]);
  const X = (M == null ? void 0 : M.wistia_hashed_id) || "", K = !!(X && !X.startsWith("demo_") && !(M != null && M.local_url) && !(M != null && M.external_url)), de = (M == null ? void 0 : M.local_url) || (M == null ? void 0 : M.external_url) || n || "", k = (M == null ? void 0 : M.custom_thumbnail_url) || (M == null ? void 0 : M.thumbnail_url) || s || "", q = (M == null ? void 0 : M.title) || a || "Video Player";
  Ze.useEffect(() => {
    if (!_ || !T || !K) return;
    let F = !1;
    return LE().catch(() => {
      F || O(!0);
    }), () => {
      F = !0;
    };
  }, [_, T, K]);
  const ne = !K && de ? UE(de) : null, ce = !K && !ne && de ? IE(de) : null, W = !K && !ne && !ce && !!de, Y = {
    position: "relative",
    width: "100%",
    aspectRatio: DE[g.aspectRatio] || "16 / 9",
    borderRadius: `${g.borderRadius ?? 16}px`,
    border: `${g.borderWidth ?? 1}px solid ${g.borderColor || "rgba(232,197,71,0.28)"}`,
    overflow: "hidden",
    backgroundColor: "#121016",
    "--ne-player-accent": g.playerColor || "#E8C547",
    ...h
  }, H = () => {
    U(!0), ue(!0), m == null || m(!0), window.setTimeout(() => {
      const F = x.current;
      F && (g.autoplay && (F.muted = !0), F.play().catch(() => {
      }));
    }, 30);
  };
  return M && (M.status === "queued" || M.status === "processing") ? /* @__PURE__ */ fe.jsxs("div", { ref: v, className: `ne-video-player ${c}`, style: Y, "data-player-status": M.status, children: [
    k && /* @__PURE__ */ fe.jsx(
      "img",
      {
        src: k,
        alt: q,
        style: { width: "100%", height: "100%", objectFit: "cover", opacity: 0.45 }
      }
    ),
    /* @__PURE__ */ fe.jsxs(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          background: "rgba(18,16,22,0.58)",
          color: "#F4F2EE",
          fontFamily: "var(--font-mono, monospace)",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.1em"
        },
        children: [
          /* @__PURE__ */ fe.jsx(
            "span",
            {
              style: {
                padding: "4px 10px",
                borderRadius: "999px",
                background: g.playerColor || "#E8C547",
                color: "#18151E",
                fontWeight: 600
              },
              children: M.status === "queued" ? "Wistia: Queued" : "Wistia: Processing"
            }
          ),
          /* @__PURE__ */ fe.jsx("span", { children: "Transcoding video…" })
        ]
      }
    )
  ] }) : /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: v,
      className: `ne-video-player ${c}`,
      style: Y,
      "data-aspect": g.aspectRatio,
      "data-player-color": g.playerColor,
      "data-autoplay": String(C),
      children: [
        (!T || !K && !W && !ne && !ce) && /* @__PURE__ */ fe.jsxs(
          "div",
          {
            style: {
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#16131C"
            },
            children: [
              k ? /* @__PURE__ */ fe.jsx(
                "img",
                {
                  src: k,
                  alt: q,
                  loading: f ? "lazy" : "eager",
                  style: { width: "100%", height: "100%", objectFit: "cover", display: "block" }
                }
              ) : /* @__PURE__ */ fe.jsx("div", { style: { color: "rgba(244,242,238,0.5)", fontSize: "12px", padding: "16px", textAlign: "center" }, children: q }),
              g.bigPlayButton !== !1 && (de || K) && /* @__PURE__ */ fe.jsx(
                "button",
                {
                  type: "button",
                  onClick: H,
                  "aria-label": `Play ${q}`,
                  style: {
                    position: "absolute",
                    width: "64px",
                    height: "64px",
                    borderRadius: "999px",
                    border: "2px solid rgba(255,255,255,0.25)",
                    background: g.playerColor || "#E8C547",
                    color: "#16131C",
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.45)"
                  },
                  children: /* @__PURE__ */ fe.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ fe.jsx("polygon", { points: "7,4 20,12 7,20" }) })
                }
              )
            ]
          }
        ),
        T && _ && K && !j && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore custom web component wistia-player
        /* @__PURE__ */ fe.jsx(
          "wistia-player",
          {
            "media-id": X,
            aspect: NE[g.aspectRatio] || "1.7777777777777777",
            "player-color": g.playerColor,
            autoplay: C ? "true" : void 0,
            muted: "true",
            "end-video-behavior": g.loop || g.endBehavior === "loop" ? "loop" : g.endBehavior === "thumbnail" ? "reset" : "pause",
            "play-bar-control": g.playbar === !1 ? "false" : "true",
            "big-play-button": g.bigPlayButton === !1 ? "false" : "true",
            "volume-control": g.volumeControl === !1 ? "false" : "true",
            "fullscreen-control": g.fullscreenControl === !1 ? "false" : "true",
            "playback-rate-control": g.playbackRateControl === !1 ? "false" : "true",
            "captions-on-by-default": g.captionsDefault ? "true" : "false",
            "controls-visible-on-load": g.controlsVisible === !1 ? "false" : "true",
            style: { width: "100%", height: "100%", display: "block" }
          }
        ),
        T && _ && W && /* @__PURE__ */ fe.jsx(
          "video",
          {
            ref: x,
            src: de,
            poster: k || void 0,
            controls: g.controlsVisible !== !1,
            autoPlay: C,
            muted: C ? !0 : g.muted,
            loop: !!(g.loop || g.endBehavior === "loop"),
            playsInline: !0,
            preload: "metadata",
            controlsList: g.fullscreenControl === !1 ? "nofullscreen" : void 0,
            onPlay: () => {
              ue(!0), m == null || m(!0);
            },
            onPause: () => {
              ue(!1), m == null || m(!1);
            },
            onEnded: () => {
              ue(!1), m == null || m(!1), g.endBehavior === "thumbnail" && x.current && x.current.load();
            },
            style: {
              width: "100%",
              height: "100%",
              objectFit: "contain",
              backgroundColor: "#0C0B0F",
              display: "block",
              accentColor: g.playerColor || "#E8C547"
            }
          }
        ),
        T && _ && (ne || ce || K && j) && /* @__PURE__ */ fe.jsx(
          "iframe",
          {
            src: ne ? `https://www.youtube-nocookie.com/embed/${ne}?rel=0&playsinline=1&autoplay=${C ? 1 : 0}&mute=${C ? 1 : 0}&loop=${g.loop ? 1 : 0}&controls=${g.controlsVisible === !1 ? 0 : 1}` : ce ? `https://player.vimeo.com/video/${ce}?dnt=1&playsinline=1&autoplay=${C ? 1 : 0}&muted=${C ? 1 : 0}&loop=${g.loop ? 1 : 0}&color=${encodeURIComponent(g.playerColor.replace("#", ""))}` : "",
            title: q,
            allow: "autoplay; fullscreen; picture-in-picture",
            allowFullScreen: !0,
            style: { width: "100%", height: "100%", border: 0, display: "block" }
          }
        ),
        T && I === !1 && g.bigPlayButton === !1 && W && /* @__PURE__ */ fe.jsx("span", { className: "sr-only", children: q })
      ]
    }
  );
}
const yl = /^[A-Za-z0-9_-]{11}$/;
function OE(r) {
  const e = (r || "").trim();
  if (!e) return null;
  if (yl.test(e)) return e;
  try {
    const n = new URL(/^https?:\/\//i.test(e) ? e : `https://${e}`), s = n.hostname.replace(/^www\./, "").toLowerCase();
    if (s === "youtu.be") {
      const a = n.pathname.split("/").filter(Boolean)[0];
      return a && yl.test(a) ? a : null;
    }
    if (s === "youtube.com" || s === "m.youtube.com" || s === "youtube-nocookie.com") {
      const a = n.searchParams.get("v");
      if (a && yl.test(a)) return a;
      const u = n.pathname.split("/").filter(Boolean);
      if (u.length >= 2 && ["shorts", "embed", "live", "v"].includes(u[0]))
        return yl.test(u[1]) ? u[1] : null;
    }
  } catch {
    return null;
  }
  return null;
}
function kE(r) {
  const e = (r || "").trim();
  if (!e) return null;
  if (/^\d{6,12}$/.test(e)) return e;
  try {
    const n = new URL(/^https?:\/\//i.test(e) ? e : `https://${e}`), s = n.hostname.replace(/^www\./, "").toLowerCase();
    if (s === "vimeo.com" || s === "player.vimeo.com") {
      const a = n.pathname.split("/").filter(Boolean);
      for (let u = a.length - 1; u >= 0; u--)
        if (/^\d{6,12}$/.test(a[u])) return a[u];
    }
  } catch {
    return null;
  }
  return null;
}
function zE(r, e) {
  const n = OE(r);
  if (!n) return null;
  const s = new URLSearchParams({
    enablejsapi: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    autoplay: e ? "1" : "0",
    mute: e ? "1" : "0"
  });
  return `https://www.youtube-nocookie.com/embed/${n}?${s.toString()}`;
}
function BE(r, e) {
  const n = kE(r);
  if (!n) return null;
  const s = new URLSearchParams({
    api: "1",
    dnt: "1",
    playsinline: "1",
    autoplay: e ? "1" : "0",
    muted: e ? "1" : "0"
  });
  return `https://player.vimeo.com/video/${n}?${s.toString()}`;
}
function Tm(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const e = Math.floor(r), n = Math.floor(e / 60), s = e % 60;
  return `${n}:${String(s).padStart(2, "0")}`;
}
function HE({
  testimonial: r,
  allTestimonials: e,
  flyerRect: n,
  autoplayOnOpen: s,
  onClose: a,
  onSwitch: u,
  rootElement: f
}) {
  var Y;
  const c = Ze.useRef(null), h = Ze.useRef(null), m = Ze.useRef(null), v = Ze.useRef(null), x = Ze.useRef(null), [y, S] = Ze.useState(!1), [w, M] = Ze.useState(!1), [g, _] = Ze.useState(!1), [D, T] = Ze.useState(s), [U, j] = Ze.useState(s), [O, I] = Ze.useState(0), [ue, b] = Ze.useState(0), C = r.video_type === "upload" || r.video_type === "url", X = r.video_type === "youtube" ? zE(r.video_url, s) : null, K = r.video_type === "vimeo" ? BE(r.video_url, s) : null, de = Ze.useMemo(() => {
    if (e.length <= 1) return [];
    const H = e.findIndex((F) => F.id === r.id), L = [];
    for (let F = 1; F <= Math.min(3, e.length - 1); F++)
      L.push(e[(Math.max(0, H) + F) % e.length]);
    return L;
  }, [e, r.id]);
  Ze.useEffect(() => {
    T(s), j(s), I(0), b(0);
  }, [r.id, s]), Ze.useEffect(() => {
    var Me;
    const H = typeof window < "u" && ((Me = window.matchMedia) == null ? void 0 : Me.call(window, "(prefers-reduced-motion: reduce)").matches);
    if (S(!0), H) {
      M(!0), _(!0);
      return;
    }
    M(!1), _(!1);
    const L = window.setTimeout(() => {
      _(!0);
    }, 1e3);
    let F = null, G = null, ee = 0;
    const pe = requestAnimationFrame(() => {
      const Te = h.current;
      if (!n || !Te || !f) {
        M(!0);
        return;
      }
      const Ce = Te.getBoundingClientRect();
      if (!Ce.width || !Ce.height) {
        M(!0);
        return;
      }
      const Ue = f, ke = Ue.getBoundingClientRect(), ut = n.left - ke.left, te = n.top - ke.top, Ot = Ce.left - ke.left, Ke = Ce.top - ke.top;
      F = document.createElement("img"), F.src = r.thumbnail_url, F.alt = "", F.className = "ne-flyer", F.style.position = "absolute", F.style.left = `${ut}px`, F.style.top = `${te}px`, F.style.width = `${n.width}px`, F.style.height = `${n.height}px`, Ue.appendChild(F);
      const rt = Ot - ut, Ge = Ke - te, At = Ce.width / Math.max(1, n.width), ot = Ce.height / Math.max(1, n.height);
      typeof F.animate == "function" ? (G = F.animate(
        [
          { transform: "translate3d(0px, 0px, 0px) scale(1, 1)" },
          { transform: `translate3d(${rt}px, ${Ge}px, 0px) scale(${At}, ${ot})` }
        ],
        {
          duration: 300,
          easing: "cubic-bezier(0.25, 0.75, 0.25, 1)",
          fill: "forwards"
        }
      ), G.onfinish = () => {
        M(!0), F == null || F.remove(), F = null;
      }) : (M(!0), F.remove(), F = null), ee = window.setTimeout(() => {
        M(!0), F == null || F.remove(), F = null;
      }, 360);
    });
    return () => {
      cancelAnimationFrame(pe), window.clearTimeout(L), window.clearTimeout(ee), G == null || G.cancel(), F == null || F.remove();
    };
  }, [r.id, r.thumbnail_url, n, f]), Ze.useEffect(() => {
    const H = document.activeElement, L = window.setTimeout(() => {
      var G;
      (G = x.current) == null || G.focus();
    }, 40), F = (G) => {
      if (G.key === "Escape") {
        G.preventDefault(), a();
        return;
      }
      if (G.key === "Tab" && c.current) {
        const ee = c.current.querySelectorAll(
          'button:not([disabled]), [href], input, iframe, video, [tabindex]:not([tabindex="-1"])'
        );
        if (!ee.length) return;
        const pe = ee[0], Me = ee[ee.length - 1], Te = c.current.getRootNode().activeElement || document.activeElement;
        G.shiftKey && Te === pe ? (G.preventDefault(), Me.focus()) : !G.shiftKey && Te === Me && (G.preventDefault(), pe.focus());
      }
    };
    return window.addEventListener("keydown", F), () => {
      var G;
      window.clearTimeout(L), window.removeEventListener("keydown", F), m.current && (m.current.pause(), m.current.removeAttribute("src"), m.current.load()), (G = H == null ? void 0 : H.focus) == null || G.call(H);
    };
  }, [a]);
  const k = Ze.useCallback(
    (H, L, F) => {
      var ee;
      const G = (ee = v.current) == null ? void 0 : ee.contentWindow;
      G && (X ? G.postMessage(
        JSON.stringify({ event: "command", func: H, args: F !== void 0 ? [F] : [] }),
        "*"
      ) : K && G.postMessage(
        JSON.stringify(
          F !== void 0 ? { method: L, value: F } : { method: L }
        ),
        "*"
      ));
    },
    [X, K]
  ), q = () => {
    if (C && m.current) {
      m.current.paused ? (m.current.play().catch(() => {
      }), T(!0)) : (m.current.pause(), T(!1));
      return;
    }
    D ? (k("pauseVideo", "pause"), T(!1)) : (k("playVideo", "play"), T(!0));
  }, ne = () => {
    const H = !U;
    if (j(H), C && m.current) {
      m.current.muted = H;
      return;
    }
    k(H ? "mute" : "unMute", "setVolume", H ? 0 : 1);
  }, ce = (H) => {
    I(H), C && m.current ? m.current.currentTime = H : (X || K) && k("seekTo", "setCurrentTime", H);
  }, W = () => {
    var L;
    const H = h.current;
    H && (document.fullscreenElement ? document.exitFullscreen().catch(() => {
    }) : (L = H.requestFullscreen) == null || L.call(H).catch(() => {
    }));
  };
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: c,
      className: `ne-player-overlay ${y ? "is-visible" : ""}`,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": `${r.client_name} testimonial player`,
      children: [
        /* @__PURE__ */ fe.jsxs("div", { className: "ne-player-inner", children: [
          /* @__PURE__ */ fe.jsxs("div", { className: "ne-player-media-col", children: [
            /* @__PURE__ */ fe.jsx("div", { className: "ne-player-mat", children: /* @__PURE__ */ fe.jsx("div", { ref: h, className: "ne-player-frame", children: /* @__PURE__ */ fe.jsx("div", { className: `ne-player-media-surface ${w ? "is-revealed" : ""}`, children: r.video_id ? /* @__PURE__ */ fe.jsx(
              FE,
              {
                videoId: r.video_id,
                fallbackUrl: r.video_url,
                posterUrl: r.thumbnail_url,
                title: `${r.client_name} testimonial`,
                config: {
                  ...r.player_config || {},
                  aspectRatio: "3:4",
                  borderRadius: 0,
                  borderWidth: 0,
                  autoplay: s || !!((Y = r.player_config) != null && Y.autoplay)
                },
                lazy: !1,
                style: { width: "100%", height: "100%" },
                onPlayStateChange: (H) => T(H)
              }
            ) : C ? /* @__PURE__ */ fe.jsxs(fe.Fragment, { children: [
              /* @__PURE__ */ fe.jsx(
                "video",
                {
                  ref: m,
                  src: r.video_url,
                  poster: r.thumbnail_url,
                  playsInline: !0,
                  preload: "metadata",
                  autoPlay: s,
                  muted: U,
                  className: "ne-player-video",
                  onLoadedMetadata: (H) => b(H.currentTarget.duration || 0),
                  onTimeUpdate: (H) => I(H.currentTarget.currentTime || 0),
                  onPlay: () => T(!0),
                  onPause: () => T(!1)
                },
                r.video_url
              ),
              !D && /* @__PURE__ */ fe.jsx(
                "button",
                {
                  type: "button",
                  className: "ne-player-big-play",
                  onClick: q,
                  "aria-label": "Play testimonial video",
                  children: /* @__PURE__ */ fe.jsx("span", { className: "ne-player-big-play-circle", children: /* @__PURE__ */ fe.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ fe.jsx("polygon", { points: "7,4 20,12 7,20" }) }) })
                }
              )
            ] }) : X || K ? /* @__PURE__ */ fe.jsxs(fe.Fragment, { children: [
              /* @__PURE__ */ fe.jsx(
                "iframe",
                {
                  ref: v,
                  src: (X || K) ?? void 0,
                  title: `${r.client_name} video testimonial`,
                  allow: "autoplay; encrypted-media; fullscreen; picture-in-picture",
                  allowFullScreen: !0,
                  className: "ne-player-iframe"
                },
                X || K
              ),
              !D && !s && /* @__PURE__ */ fe.jsx(
                "button",
                {
                  type: "button",
                  className: "ne-player-big-play",
                  onClick: q,
                  "aria-label": "Play testimonial video",
                  children: /* @__PURE__ */ fe.jsx("span", { className: "ne-player-big-play-circle", children: /* @__PURE__ */ fe.jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ fe.jsx("polygon", { points: "7,4 20,12 7,20" }) }) })
                }
              )
            ] }) : null }) }) }),
            !r.video_id && /* @__PURE__ */ fe.jsxs("div", { className: "ne-controls", children: [
              /* @__PURE__ */ fe.jsx(
                "button",
                {
                  type: "button",
                  className: "ne-ctrl-btn",
                  onClick: q,
                  "aria-label": D ? "Pause video" : "Play video",
                  children: D ? "PAUSE" : "PLAY"
                }
              ),
              /* @__PURE__ */ fe.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: ue || 100,
                  step: 0.1,
                  value: O,
                  onChange: (H) => ce(Number(H.target.value)),
                  className: "ne-scrub",
                  "aria-label": "Scrub video timeline"
                }
              ),
              /* @__PURE__ */ fe.jsxs("span", { className: "ne-time-label", children: [
                Tm(O),
                ue > 0 ? ` / ${Tm(ue)}` : ""
              ] }),
              /* @__PURE__ */ fe.jsx(
                "button",
                {
                  type: "button",
                  className: "ne-ctrl-btn",
                  onClick: ne,
                  "aria-label": U ? "Unmute video" : "Mute video",
                  children: U ? "UNMUTE" : "MUTE"
                }
              ),
              /* @__PURE__ */ fe.jsx(
                "button",
                {
                  type: "button",
                  className: "ne-ctrl-btn",
                  onClick: W,
                  "aria-label": "Toggle fullscreen",
                  children: "FULL"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ fe.jsxs("div", { className: `ne-player-details ${g ? "is-visible" : ""}`, children: [
            /* @__PURE__ */ fe.jsxs(
              "button",
              {
                ref: x,
                type: "button",
                className: "ne-back-hall-btn",
                onClick: a,
                children: [
                  /* @__PURE__ */ fe.jsx("span", { "aria-hidden": "true", children: "←" }),
                  /* @__PURE__ */ fe.jsx("span", { children: "Back to hall" })
                ]
              }
            ),
            /* @__PURE__ */ fe.jsx("h2", { className: "ne-player-name", children: r.client_name }),
            /* @__PURE__ */ fe.jsx("p", { className: "ne-player-role", children: [r.client_role, r.brand].filter(Boolean).join(" · ") || "Client Testimonial" }),
            r.quote && /* @__PURE__ */ fe.jsxs("p", { className: "ne-player-quote", children: [
              "“",
              r.quote,
              "”"
            ] }),
            /* @__PURE__ */ fe.jsxs("div", { className: "ne-player-meta", children: [
              r.year || (/* @__PURE__ */ new Date()).getFullYear(),
              " · TESTIMONIAL"
            ] })
          ] })
        ] }),
        de.length > 0 && /* @__PURE__ */ fe.jsx("div", { className: `ne-more-band ${g ? "is-visible" : ""}`, children: /* @__PURE__ */ fe.jsxs("div", { className: "ne-more-inner", children: [
          /* @__PURE__ */ fe.jsx("h3", { className: "ne-more-title", children: "MORE TESTIMONIALS" }),
          /* @__PURE__ */ fe.jsx("div", { className: "ne-more-grid", children: de.map((H) => /* @__PURE__ */ fe.jsxs(
            "button",
            {
              type: "button",
              className: "ne-card-btn",
              onClick: (L) => {
                const F = L.currentTarget.querySelector("img"), G = F ? F.getBoundingClientRect() : null;
                u(
                  H,
                  G ? {
                    left: G.left,
                    top: G.top,
                    width: G.width,
                    height: G.height
                  } : null
                );
              },
              children: [
                /* @__PURE__ */ fe.jsxs("div", { className: "ne-card-mat", children: [
                  /* @__PURE__ */ fe.jsx("img", { src: H.thumbnail_url, alt: H.client_name, loading: "lazy" }),
                  /* @__PURE__ */ fe.jsx("span", { className: "ne-card-play", "aria-hidden": "true", children: /* @__PURE__ */ fe.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ fe.jsx("polygon", { points: "7,4 20,12 7,20" }) }) })
                ] }),
                /* @__PURE__ */ fe.jsx("h4", { className: "ne-card-name", children: H.client_name }),
                /* @__PURE__ */ fe.jsx("p", { className: "ne-card-brand", children: H.brand || H.client_role || "Brand Partner" })
              ]
            },
            H.id
          )) })
        ] }) })
      ]
    }
  );
}
function GE({
  accent: r = "#B8893E",
  autoplayOnOpen: e = !1
}) {
  const n = Ze.useRef(null), s = Ze.useRef(null), [a, u] = Ze.useState([]), [f, c] = Ze.useState(!1), [h, m] = Ze.useState(!1), [v, x] = Ze.useState(!1), [y, S] = Ze.useState(!1), [w, M] = Ze.useState("gallery"), [g, _] = Ze.useState(null), [D, T] = Ze.useState(null), U = Ze.useCallback(async () => {
    try {
      const X = await cv();
      u(X);
    } catch {
      u([]);
    } finally {
      c(!0);
    }
  }, []);
  Ze.useEffect(() => (hd(), U(), uv(() => {
    U();
  })), [U]), Ze.useEffect(() => {
    const X = n.current;
    if (!X) return;
    const K = () => {
      const k = X.getBoundingClientRect(), q = k.width || window.innerWidth, ne = k.height || window.innerHeight, ce = ne > q, W = q < 820 || ce && q <= 1100 || !ce && ne <= 500;
      S(W);
      const Y = W ? 1 : Math.min(q / 1440, ne / 900);
      X.style.setProperty("--u", `${Y}px`);
    };
    K();
    const de = new ResizeObserver(K);
    return de.observe(X), window.addEventListener("resize", K), () => {
      de.disconnect(), window.removeEventListener("resize", K);
    };
  }, []);
  const j = Ze.useCallback(() => {
    var K;
    m(!0), typeof window < "u" && ((K = window.matchMedia) == null ? void 0 : K.call(window, "(prefers-reduced-motion: reduce)").matches) ? x(!0) : requestAnimationFrame(() => x(!0));
  }, []), O = Ze.useCallback((X) => {
    X && _(X);
  }, []), I = Ze.useCallback(
    (X, K, de) => {
      K && _(K), T({ item: X, flyerRect: de });
    },
    []
  ), ue = Ze.useCallback(() => {
    T(null);
  }, []), b = D ? "player" : w, C = f && a.length === 0;
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: n,
      className: `ne-hall-root ${y ? "is-compact" : ""}`,
      style: { "--gold": r },
      children: [
        !f && /* @__PURE__ */ fe.jsxs("div", { className: "ne-hall-loader", role: "status", "aria-live": "polite", children: [
          /* @__PURE__ */ fe.jsx("div", { className: "ne-hall-spinner" }),
          /* @__PURE__ */ fe.jsx("span", { children: "Entering Testimonial Hall…" })
        ] }),
        C ? /* @__PURE__ */ fe.jsxs(
          "div",
          {
            className: "ne-hall-loader",
            style: { gap: 10, padding: 24, textAlign: "center" },
            children: [
              /* @__PURE__ */ fe.jsx("p", { className: "ne-kicker", style: { margin: 0 }, children: "NAVEEN ELITE MEDIA" }),
              /* @__PURE__ */ fe.jsx("h2", { className: "ne-list-title", style: { fontSize: 32 }, children: "No published testimonials yet" }),
              /* @__PURE__ */ fe.jsxs("p", { style: { margin: 0, color: "var(--ink-60)", fontSize: 15 }, children: [
                "Add and publish client videos from ",
                /* @__PURE__ */ fe.jsx("code", { children: "/admin" }),
                " to fill the hall."
              ] })
            ]
          }
        ) : a.length > 0 && /* @__PURE__ */ fe.jsxs(fe.Fragment, { children: [
          /* @__PURE__ */ fe.jsx(
            cg,
            {
              ref: s,
              testimonials: a,
              accentColor: r,
              isCompact: y,
              activeView: b,
              initialFocusKey: g,
              onFocusChange: O,
              onOpenPlayer: (X, K, de) => I(X, K, de),
              onReady: j
            }
          ),
          !h && /* @__PURE__ */ fe.jsxs("div", { className: "ne-hall-loader", role: "status", "aria-live": "polite", children: [
            /* @__PURE__ */ fe.jsx("div", { className: "ne-hall-spinner" }),
            /* @__PURE__ */ fe.jsx("span", { children: "Preparing 3D frames…" })
          ] }),
          /* @__PURE__ */ fe.jsx("div", { className: `ne-hall-veil ${v ? "is-open" : ""}`, "aria-hidden": "true" }),
          w === "gallery" && !D && /* @__PURE__ */ fe.jsxs(fe.Fragment, { children: [
            /* @__PURE__ */ fe.jsxs(
              "div",
              {
                className: `ne-arrows ${h ? "ne-rise" : ""}`,
                style: { animationDelay: h ? "490ms" : "0ms" },
                children: [
                  /* @__PURE__ */ fe.jsx(
                    "button",
                    {
                      type: "button",
                      className: "ne-arrow-btn",
                      onClick: () => {
                        var X;
                        return (X = s.current) == null ? void 0 : X.stepSlot(1);
                      },
                      "aria-label": "Previous testimonial frame",
                      children: /* @__PURE__ */ fe.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: /* @__PURE__ */ fe.jsx("path", { d: "M15 18l-6-6 6-6", strokeLinecap: "round", strokeLinejoin: "round" }) })
                    }
                  ),
                  /* @__PURE__ */ fe.jsx(
                    "button",
                    {
                      type: "button",
                      className: "ne-arrow-btn",
                      onClick: () => {
                        var X;
                        return (X = s.current) == null ? void 0 : X.stepSlot(-1);
                      },
                      "aria-label": "Next testimonial frame",
                      children: /* @__PURE__ */ fe.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: /* @__PURE__ */ fe.jsx("path", { d: "M9 18l6-6-6-6", strokeLinecap: "round", strokeLinejoin: "round" }) })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ fe.jsxs("div", { className: "ne-caption", children: [
              /* @__PURE__ */ fe.jsx("p", { className: "ne-kicker ne-mask-line", children: /* @__PURE__ */ fe.jsx(
                "span",
                {
                  className: h ? "ne-rise" : "",
                  style: { animationDelay: "250ms" },
                  children: "WHAT OUR CLIENTS SAY"
                }
              ) }),
              /* @__PURE__ */ fe.jsx("h1", { className: "ne-headline ne-mask-line", children: /* @__PURE__ */ fe.jsxs(
                "span",
                {
                  className: h ? "ne-rise" : "",
                  style: { animationDelay: "310ms" },
                  children: [
                    "CLIENT ",
                    /* @__PURE__ */ fe.jsx("span", { className: "ne-headline-line2", children: "LOVE" })
                  ]
                }
              ) }),
              /* @__PURE__ */ fe.jsx("span", { className: "ne-mask-line", children: /* @__PURE__ */ fe.jsx(
                "button",
                {
                  type: "button",
                  className: `ne-watch-all ${h ? "ne-rise" : ""}`,
                  style: { animationDelay: "370ms" },
                  onClick: () => M("list"),
                  children: "WATCH THEM ALL →"
                }
              ) })
            ] })
          ] }),
          w === "list" && !D && /* @__PURE__ */ fe.jsx(
            PE,
            {
              testimonials: a,
              onSelect: (X, K) => {
                const de = a.findIndex((q) => q.id === X.id), k = de >= 0 ? `outer-${de}` : g;
                I(X, k, K);
              }
            }
          ),
          !D && /* @__PURE__ */ fe.jsxs(
            "div",
            {
              className: `ne-bottom-right ${h ? "ne-rise" : ""}`,
              style: { animationDelay: h ? "430ms" : "0ms" },
              children: [
                w === "gallery" && /* @__PURE__ */ fe.jsxs("p", { className: "ne-hint-lines", children: [
                  "SCROLL OR DRAG TO WALK ROUND",
                  /* @__PURE__ */ fe.jsx("br", {}),
                  "CLICK ANY FRAME TO WATCH"
                ] }),
                /* @__PURE__ */ fe.jsxs("div", { className: "ne-mode-toggle", role: "group", "aria-label": "Gallery view mode", children: [
                  /* @__PURE__ */ fe.jsx(
                    "button",
                    {
                      type: "button",
                      className: `ne-mode-btn ${w === "gallery" ? "is-active" : ""}`,
                      onClick: () => M("gallery"),
                      "aria-pressed": w === "gallery",
                      children: "GALLERY"
                    }
                  ),
                  /* @__PURE__ */ fe.jsx(
                    "button",
                    {
                      type: "button",
                      className: `ne-mode-btn ${w === "list" ? "is-active" : ""}`,
                      onClick: () => M("list"),
                      "aria-pressed": w === "list",
                      children: "LIST"
                    }
                  )
                ] })
              ]
            }
          ),
          D && /* @__PURE__ */ fe.jsx(
            HE,
            {
              testimonial: D.item,
              allTestimonials: a,
              flyerRect: D.flyerRect,
              autoplayOnOpen: e,
              onClose: ue,
              onSwitch: (X, K) => I(X, g, K),
              rootElement: n.current
            }
          )
        ] })
      ]
    }
  );
}
const VE = ":host{display:block;width:100%;height:100%}.ne-hall-root{--wall: #2C2933;--page: #231F29;--band: #2A2631;--ink: #F2ECE2;--ink-60: rgba(242, 236, 226, .6);--ink-35: rgba(242, 236, 226, .35);--ink-15: rgba(242, 236, 226, .15);--gold: #B8893E;--chip-on: #F3B562;--pill: #F2ECE2;--u: min(calc(100cqw / 1440), calc(100cqh / 900));container-type:size;position:relative;width:100%;height:100%;min-height:460px;overflow:hidden;background-color:#26232c;color:var(--ink);font-family:Newsreader,Georgia,serif;-webkit-font-smoothing:antialiased;box-sizing:border-box}.ne-hall-root *,.ne-hall-root *:before,.ne-hall-root *:after{box-sizing:border-box}.ne-hall-root :focus-visible{outline:2px solid var(--chip-on);outline-offset:2px}.ne-hall-canvas-wrap{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ne-hall-canvas-wrap canvas{display:block;width:100%;height:100%}.ne-hall-veil{position:absolute;top:0;right:0;bottom:0;left:0;z-index:25;background:#1b1821;pointer-events:none;opacity:1;transition:opacity .9s ease-out}.ne-hall-veil.is-open{opacity:0}.ne-hall-loader{position:absolute;top:0;right:0;bottom:0;left:0;z-index:26;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#231f29;color:var(--ink);font-family:DM Mono,monospace;font-size:max(11px,calc(12 * var(--u)));letter-spacing:.14em;text-transform:uppercase}.ne-hall-spinner{width:28px;height:28px;border-radius:999px;border:2px solid var(--ink-15);border-top-color:var(--gold);animation:ne-spin .8s linear infinite}@keyframes ne-spin{to{transform:rotate(360deg)}}.ne-mask-line{overflow:hidden;display:block}.ne-rise{display:inline-block;animation:ne-rise-up 1s cubic-bezier(.2,.7,.2,1) backwards}@keyframes ne-rise-up{0%{transform:translateY(105%);opacity:0}to{transform:translateY(0);opacity:1}}.ne-arrows{position:absolute;left:calc(27 * var(--u));top:calc(262 * var(--u));z-index:12;display:flex;flex-direction:column;gap:max(8px,calc(12 * var(--u)))}.ne-arrow-btn{width:max(36px,calc(50 * var(--u)));height:max(36px,calc(50 * var(--u)));border-radius:999px;border:1.5px solid var(--ink);background:#231f2973;color:var(--ink);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:background-color .2s ease,color .2s ease,transform .2s ease}.ne-arrow-btn:hover{background:var(--ink);color:var(--wall)}.ne-arrow-btn svg{width:max(15px,calc(20 * var(--u)));height:max(15px,calc(20 * var(--u)))}.ne-caption{position:absolute;left:calc(27 * var(--u));bottom:calc(26 * var(--u));z-index:12;pointer-events:none;max-width:72%}.ne-caption a,.ne-caption button{pointer-events:auto}.ne-kicker{margin:0 0 max(6px,calc(10 * var(--u)));font-family:DM Mono,monospace;font-size:max(11px,calc(11.5 * var(--u)));letter-spacing:.14em;text-transform:uppercase;color:var(--ink-60)}.ne-headline{margin:0 0 max(8px,calc(14 * var(--u)));font-family:Oswald,sans-serif;font-weight:600;font-size:calc(170 * var(--u));line-height:.82;letter-spacing:-.01em;color:var(--ink);transform:scaleX(.855);transform-origin:bottom left;white-space:nowrap;text-transform:uppercase}.ne-headline-line2{display:inline}.ne-watch-all{display:inline-block;border:0;background:transparent;padding:4px 0;min-height:24px;font-family:DM Mono,monospace;font-size:max(11px,calc(11 * var(--u)));letter-spacing:.12em;text-transform:uppercase;color:var(--ink);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;cursor:pointer}.ne-watch-all:hover{color:var(--chip-on)}.ne-bottom-right{position:absolute;right:calc(27 * var(--u));bottom:calc(26 * var(--u));z-index:12;display:flex;flex-direction:column;align-items:flex-end;gap:max(8px,calc(12 * var(--u)))}.ne-hint-lines{margin:0;text-align:right;font-family:DM Mono,monospace;font-size:max(11px,calc(10 * var(--u)));line-height:1.45;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-60);pointer-events:none}.ne-mode-toggle{display:inline-flex;align-items:center;padding:3px;border-radius:999px;border:1px solid var(--ink-35);background:#231f29c7;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.ne-mode-btn{min-height:28px;padding:4px 12px;border:0;border-radius:999px;background:transparent;color:var(--ink-60);font-family:DM Mono,monospace;font-size:max(11px,calc(10.5 * var(--u)));letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background-color .2s ease,color .2s ease}.ne-mode-btn.is-active{background:var(--ink);color:var(--wall);font-weight:500}.ne-watch-pill{position:absolute;z-index:15;pointer-events:none;font-family:DM Mono,monospace;font-size:max(11px,calc(10 * var(--u)));letter-spacing:.14em;text-transform:uppercase;background:var(--pill);color:#1f1d24;border-radius:99px;padding:max(6px,calc(7 * var(--u))) max(12px,calc(13 * var(--u)));font-weight:500;white-space:nowrap;box-shadow:0 10px 26px #00000073;transform:translate(-50%,-120%);transition:opacity .12s ease}.ne-list-overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:10;overflow-y:auto;background:var(--page);padding:max(24px,calc(40 * var(--u))) max(18px,calc(36 * var(--u))) max(96px,calc(120 * var(--u)))}.ne-list-header{max-width:1200px;margin:0 auto 24px;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;border-bottom:1px solid var(--ink-15);padding-bottom:14px}.ne-list-title{margin:0;font-family:Oswald,sans-serif;font-weight:600;font-size:max(28px,calc(44 * var(--u)));line-height:1;text-transform:uppercase;color:var(--ink)}.ne-list-grid{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:20px}.ne-card-btn{display:flex;flex-direction:column;text-align:left;border:0;background:transparent;padding:0;cursor:pointer;color:inherit}.ne-card-mat{position:relative;width:100%;aspect-ratio:3 / 4;padding:max(5px,calc(7 * var(--u)));background:var(--gold);box-shadow:0 18px 34px -14px #000000b3;transition:transform .25s ease}.ne-card-btn:hover .ne-card-mat{transform:translateY(-4px)}.ne-card-mat img{width:100%;height:100%;-o-object-fit:cover;object-fit:cover;display:block;background:#1b1821}.ne-card-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:999px;background:var(--pill);color:#1f1d24;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px #00000073}.ne-card-name{margin:10px 0 2px;font-family:Newsreader,Georgia,serif;font-weight:500;font-size:max(16px,calc(19 * var(--u)));line-height:1.2;color:var(--ink)}.ne-card-brand{margin:0;font-family:Newsreader,Georgia,serif;font-style:italic;font-size:max(13px,calc(15 * var(--u)));color:var(--ink-60)}.ne-player-overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:30;overflow-y:auto;background:var(--page);color:var(--ink);opacity:0;transition:opacity .3s ease}.ne-player-overlay.is-visible{opacity:1}.ne-player-inner{max-width:1220px;margin:0 auto;padding:max(22px,calc(42 * var(--u))) max(18px,calc(36 * var(--u))) max(36px,calc(56 * var(--u)));display:grid;grid-template-columns:minmax(260px,420px) 1fr;gap:max(24px,calc(48 * var(--u)));align-items:start}.ne-player-media-col{position:sticky;top:24px}.ne-player-mat{position:relative;width:100%;aspect-ratio:3 / 4;padding:max(8px,calc(10 * var(--u)));background:var(--gold);box-shadow:0 28px 60px -16px #000000d9}.ne-player-frame{position:relative;width:100%;height:100%;background:#141218;overflow:hidden;display:flex;align-items:center;justify-content:center}.ne-player-media-surface{position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s ease}.ne-player-media-surface.is-revealed{opacity:1}.ne-player-video{width:100%;height:100%;-o-object-fit:contain;object-fit:contain;background:#000}.ne-player-iframe{width:100%;height:100%;border:0;background:#000}.ne-player-big-play{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;background:#14121859;border:0;cursor:pointer}.ne-player-big-play-circle{width:64px;height:64px;border-radius:999px;background:var(--pill);color:#1f1d24;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 30px #0000008c}.ne-controls{margin-top:10px;display:flex;align-items:center;gap:8px;padding:6px 10px;background:#1b1821;border:1px solid var(--ink-15);border-radius:8px;font-family:DM Mono,monospace;font-size:11px}.ne-ctrl-btn{min-width:28px;min-height:28px;padding:4px 8px;border:0;border-radius:6px;background:#f2ece214;color:var(--ink);font-family:DM Mono,monospace;font-size:11px;cursor:pointer}.ne-ctrl-btn:hover{background:var(--ink);color:#1f1d24}.ne-scrub{flex:1 1 auto;accent-color:var(--chip-on);min-width:40px;cursor:pointer}.ne-time-label{color:var(--ink-60);white-space:nowrap}.ne-player-details{opacity:0;transition:opacity .15s ease}.ne-player-details.is-visible{opacity:1}.ne-back-hall-btn{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:6px 14px;border-radius:999px;border:1px solid var(--ink-35);background:transparent;color:var(--ink);font-family:DM Mono,monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;margin-bottom:22px}.ne-back-hall-btn:hover{background:var(--ink);color:var(--wall)}.ne-player-name{margin:0 0 6px;font-family:Oswald,sans-serif;font-weight:600;font-size:max(30px,calc(46 * var(--u)));line-height:1.02;text-transform:uppercase;color:var(--ink)}.ne-player-role{margin:0 0 20px;font-family:Newsreader,Georgia,serif;font-style:italic;font-size:max(16px,calc(19 * var(--u)));color:var(--ink-60)}.ne-player-quote{margin:0 0 22px;font-family:Newsreader,Georgia,serif;font-size:max(15px,calc(18 * var(--u)));line-height:1.55;color:var(--ink);max-width:max(340px,calc(560 * var(--u)))}.ne-player-meta{font-family:DM Mono,monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-60)}.ne-more-band{background:var(--band);border-top:1px solid var(--ink-15);padding:28px max(18px,calc(36 * var(--u))) 40px;opacity:0;transition:opacity .15s ease}.ne-more-band.is-visible{opacity:1}.ne-more-inner{max-width:1220px;margin:0 auto}.ne-more-title{margin:0 0 18px;font-family:DM Mono,monospace;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--ink-60)}.ne-more-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.ne-flyer{position:fixed;z-index:60;pointer-events:none;-o-object-fit:cover;object-fit:cover;box-shadow:0 22px 46px #000000b3;transform-origin:top left}.ne-hall-root.is-compact{--u: 1px}.ne-hall-root.is-compact .ne-arrows{left:16px;top:auto;bottom:16px;flex-direction:row;gap:10px}.ne-hall-root.is-compact .ne-arrow-btn{width:44px;height:44px}.ne-hall-root.is-compact .ne-arrow-btn svg{width:18px;height:18px}.ne-hall-root.is-compact .ne-caption{left:16px;bottom:72px;max-width:calc(100% - 32px)}.ne-hall-root.is-compact .ne-headline{font-size:min(23.5vw,19vh);line-height:.86;white-space:normal}.ne-hall-root.is-compact .ne-headline-line2{display:block}.ne-hall-root.is-compact .ne-bottom-right{right:16px;bottom:16px}.ne-hall-root.is-compact .ne-hint-lines{display:none}.ne-hall-root.is-compact .ne-list-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.ne-hall-root.is-compact .ne-player-inner{grid-template-columns:1fr;padding:20px 16px 28px}.ne-hall-root.is-compact .ne-player-media-col{position:static;max-width:420px;width:100%;margin:0 auto}.ne-hall-root.is-compact .ne-more-grid{grid-template-columns:repeat(2,minmax(0,1fr))}@media(prefers-reduced-motion:reduce){.ne-hall-veil,.ne-rise,.ne-arrow-btn,.ne-mode-btn,.ne-watch-pill,.ne-card-mat,.ne-player-overlay,.ne-player-media-surface,.ne-player-details,.ne-more-band{transition:none!important;animation:none!important}}";
class WE extends HTMLElement {
  constructor() {
    super(...arguments);
    pc(this, "reactRoot", null);
    pc(this, "mountPoint", null);
  }
  static get observedAttributes() {
    return ["height", "accent", "autoplay-on-open"];
  }
  connectedCallback() {
    if (hd(), !this.shadowRoot) {
      const n = this.attachShadow({ mode: "open" }), s = document.createElement("style");
      s.textContent = VE, n.appendChild(s), this.mountPoint = document.createElement("div"), this.mountPoint.style.width = "100%", this.mountPoint.style.height = "100%", n.appendChild(this.mountPoint);
    }
    this.applyHostSizing(), this.renderWidget();
  }
  attributeChangedCallback() {
    this.applyHostSizing(), this.renderWidget();
  }
  disconnectedCallback() {
    this.reactRoot && (this.reactRoot.unmount(), this.reactRoot = null);
  }
  applyHostSizing() {
    const n = this.getAttribute("height");
    n ? this.style.height = /^\d+$/.test(n) ? `${n}px` : n : this.style.height || (this.style.height = "100%"), this.style.display || (this.style.display = "block"), this.style.width || (this.style.width = "100%");
  }
  renderWidget() {
    if (!this.mountPoint) return;
    this.reactRoot || (this.reactRoot = tv.createRoot(this.mountPoint));
    const n = this.getAttribute("accent") || "#B8893E", s = this.getAttribute("autoplay-on-open"), a = s !== null && s !== "false" && s !== "0";
    this.reactRoot.render(
      /* @__PURE__ */ fe.jsx(Am.StrictMode, { children: /* @__PURE__ */ fe.jsx(GE, { accent: n, autoplayOnOpen: a }) })
    );
  }
}
function XE() {
  typeof window < "u" && typeof customElements < "u" && (customElements.get("ne-testimonials") || customElements.define("ne-testimonials", WE));
}
XE();
export {
  WE as NeTestimonialsElement,
  XE as registerNeTestimonials
};
