var Ce = Object.defineProperty;
var Se = (s, i, l) => i in s ? Ce(s, i, { enumerable: !0, configurable: !0, writable: !0, value: l }) : s[i] = l;
var fe = (s, i, l) => Se(s, typeof i != "symbol" ? i + "" : i, l);
import Te, { useMemo as re, useRef as xe, useState as Me, useEffect as de, useId as Be } from "react";
var ue = { exports: {} }, $ = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var he;
function we() {
  if (he) return $;
  he = 1;
  var s = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function l(u, a, d) {
    var t = null;
    if (d !== void 0 && (t = "" + d), a.key !== void 0 && (t = "" + a.key), "key" in a) {
      d = {};
      for (var o in a)
        o !== "key" && (d[o] = a[o]);
    } else d = a;
    return a = d.ref, {
      $$typeof: s,
      type: u,
      key: t,
      ref: a !== void 0 ? a : null,
      props: d
    };
  }
  return $.Fragment = i, $.jsx = l, $.jsxs = l, $;
}
var ee = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var me;
function Ge() {
  return me || (me = 1, process.env.NODE_ENV !== "production" && (function() {
    function s(Z) {
      if (Z == null) return null;
      if (typeof Z == "function")
        return Z.$$typeof === p ? null : Z.displayName || Z.name || null;
      if (typeof Z == "string") return Z;
      switch (Z) {
        case B:
          return "Fragment";
        case O:
          return "Profiler";
        case P:
          return "StrictMode";
        case f:
          return "Suspense";
        case m:
          return "SuspenseList";
        case h:
          return "Activity";
      }
      if (typeof Z == "object")
        switch (typeof Z.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), Z.$$typeof) {
          case c:
            return "Portal";
          case L:
            return Z.displayName || "Context";
          case T:
            return (Z._context.displayName || "Context") + ".Consumer";
          case r:
            var I = Z.render;
            return Z = Z.displayName, Z || (Z = I.displayName || I.name || "", Z = Z !== "" ? "ForwardRef(" + Z + ")" : "ForwardRef"), Z;
          case e:
            return I = Z.displayName || null, I !== null ? I : s(Z.type) || "Memo";
          case n:
            I = Z._payload, Z = Z._init;
            try {
              return s(Z(I));
            } catch {
            }
        }
      return null;
    }
    function i(Z) {
      return "" + Z;
    }
    function l(Z) {
      try {
        i(Z);
        var I = !1;
      } catch {
        I = !0;
      }
      if (I) {
        I = console;
        var R = I.error, X = typeof Symbol == "function" && Symbol.toStringTag && Z[Symbol.toStringTag] || Z.constructor.name || "Object";
        return R.call(
          I,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          X
        ), i(Z);
      }
    }
    function u(Z) {
      if (Z === B) return "<>";
      if (typeof Z == "object" && Z !== null && Z.$$typeof === n)
        return "<...>";
      try {
        var I = s(Z);
        return I ? "<" + I + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function a() {
      var Z = j.A;
      return Z === null ? null : Z.getOwner();
    }
    function d() {
      return Error("react-stack-top-frame");
    }
    function t(Z) {
      if (W.call(Z, "key")) {
        var I = Object.getOwnPropertyDescriptor(Z, "key").get;
        if (I && I.isReactWarning) return !1;
      }
      return Z.key !== void 0;
    }
    function o(Z, I) {
      function R() {
        S || (S = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          I
        ));
      }
      R.isReactWarning = !0, Object.defineProperty(Z, "key", {
        get: R,
        configurable: !0
      });
    }
    function g() {
      var Z = s(this.type);
      return C[Z] || (C[Z] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), Z = this.props.ref, Z !== void 0 ? Z : null;
    }
    function Y(Z, I, R, X, E, v) {
      var G = R.ref;
      return Z = {
        $$typeof: F,
        type: Z,
        key: I,
        props: R,
        _owner: X
      }, (G !== void 0 ? G : null) !== null ? Object.defineProperty(Z, "ref", {
        enumerable: !1,
        get: g
      }) : Object.defineProperty(Z, "ref", { enumerable: !1, value: null }), Z._store = {}, Object.defineProperty(Z._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(Z, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(Z, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: E
      }), Object.defineProperty(Z, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: v
      }), Object.freeze && (Object.freeze(Z.props), Object.freeze(Z)), Z;
    }
    function J(Z, I, R, X, E, v) {
      var G = I.children;
      if (G !== void 0)
        if (X)
          if (y(G)) {
            for (X = 0; X < G.length; X++)
              b(G[X]);
            Object.freeze && Object.freeze(G);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else b(G);
      if (W.call(I, "key")) {
        G = s(Z);
        var U = Object.keys(I).filter(function(_) {
          return _ !== "key";
        });
        X = 0 < U.length ? "{key: someKey, " + U.join(": ..., ") + ": ...}" : "{key: someKey}", q[G + X] || (U = 0 < U.length ? "{" + U.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          X,
          G,
          U,
          G
        ), q[G + X] = !0);
      }
      if (G = null, R !== void 0 && (l(R), G = "" + R), t(I) && (l(I.key), G = "" + I.key), "key" in I) {
        R = {};
        for (var N in I)
          N !== "key" && (R[N] = I[N]);
      } else R = I;
      return G && o(
        R,
        typeof Z == "function" ? Z.displayName || Z.name || "Unknown" : Z
      ), Y(
        Z,
        G,
        R,
        a(),
        E,
        v
      );
    }
    function b(Z) {
      k(Z) ? Z._store && (Z._store.validated = 1) : typeof Z == "object" && Z !== null && Z.$$typeof === n && (Z._payload.status === "fulfilled" ? k(Z._payload.value) && Z._payload.value._store && (Z._payload.value._store.validated = 1) : Z._store && (Z._store.validated = 1));
    }
    function k(Z) {
      return typeof Z == "object" && Z !== null && Z.$$typeof === F;
    }
    var A = Te, F = Symbol.for("react.transitional.element"), c = Symbol.for("react.portal"), B = Symbol.for("react.fragment"), P = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), T = Symbol.for("react.consumer"), L = Symbol.for("react.context"), r = Symbol.for("react.forward_ref"), f = Symbol.for("react.suspense"), m = Symbol.for("react.suspense_list"), e = Symbol.for("react.memo"), n = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), p = Symbol.for("react.client.reference"), j = A.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = Object.prototype.hasOwnProperty, y = Array.isArray, x = console.createTask ? console.createTask : function() {
      return null;
    };
    A = {
      react_stack_bottom_frame: function(Z) {
        return Z();
      }
    };
    var S, C = {}, M = A.react_stack_bottom_frame.bind(
      A,
      d
    )(), w = x(u(d)), q = {};
    ee.Fragment = B, ee.jsx = function(Z, I, R) {
      var X = 1e4 > j.recentlyCreatedOwnerStacks++;
      return J(
        Z,
        I,
        R,
        !1,
        X ? Error("react-stack-top-frame") : M,
        X ? x(u(Z)) : w
      );
    }, ee.jsxs = function(Z, I, R) {
      var X = 1e4 > j.recentlyCreatedOwnerStacks++;
      return J(
        Z,
        I,
        R,
        !0,
        X ? Error("react-stack-top-frame") : M,
        X ? x(u(Z)) : w
      );
    };
  })()), ee;
}
var pe;
function Fe() {
  return pe || (pe = 1, process.env.NODE_ENV === "production" ? ue.exports = we() : ue.exports = Ge()), ue.exports;
}
var V = Fe();
class ne extends Error {
  constructor(l, u) {
    super(u);
    fe(this, "code");
    this.name = "QRCodeCoreError", this.code = l;
  }
}
const z = function(s, i) {
  let a = s;
  const d = oe[i];
  let t = null, o = 0, g = null;
  const Y = [], J = {}, b = function(m, e) {
    o = a * 4 + 17, t = (function(n) {
      const h = new Array(n);
      for (let p = 0; p < n; p += 1) {
        h[p] = new Array(n);
        for (let j = 0; j < n; j += 1)
          h[p][j] = null;
      }
      return h;
    })(o), k(0, 0), k(o - 7, 0), k(0, o - 7), c(), F(), P(m, e), a >= 7 && B(m), g == null && (g = L(a, d, Y)), O(g, e);
  }, k = function(m, e) {
    for (let n = -1; n <= 7; n += 1)
      if (!(m + n <= -1 || o <= m + n))
        for (let h = -1; h <= 7; h += 1)
          e + h <= -1 || o <= e + h || (0 <= n && n <= 6 && (h == 0 || h == 6) || 0 <= h && h <= 6 && (n == 0 || n == 6) || 2 <= n && n <= 4 && 2 <= h && h <= 4 ? t[m + n][e + h] = !0 : t[m + n][e + h] = !1);
  }, A = function() {
    let m = 0, e = 0;
    for (let n = 0; n < 8; n += 1) {
      b(!0, n);
      const h = H.getLostPoint(J);
      (n == 0 || m > h) && (m = h, e = n);
    }
    return e;
  }, F = function() {
    for (let m = 8; m < o - 8; m += 1)
      t[m][6] == null && (t[m][6] = m % 2 == 0);
    for (let m = 8; m < o - 8; m += 1)
      t[6][m] == null && (t[6][m] = m % 2 == 0);
  }, c = function() {
    const m = H.getPatternPosition(a);
    for (let e = 0; e < m.length; e += 1)
      for (let n = 0; n < m.length; n += 1) {
        const h = m[e], p = m[n];
        if (t[h][p] == null)
          for (let j = -2; j <= 2; j += 1)
            for (let W = -2; W <= 2; W += 1)
              j == -2 || j == 2 || W == -2 || W == 2 || j == 0 && W == 0 ? t[h + j][p + W] = !0 : t[h + j][p + W] = !1;
      }
  }, B = function(m) {
    const e = H.getBCHTypeNumber(a);
    for (let n = 0; n < 18; n += 1) {
      const h = !m && (e >> n & 1) == 1;
      t[Math.floor(n / 3)][n % 3 + o - 8 - 3] = h;
    }
    for (let n = 0; n < 18; n += 1) {
      const h = !m && (e >> n & 1) == 1;
      t[n % 3 + o - 8 - 3][Math.floor(n / 3)] = h;
    }
  }, P = function(m, e) {
    const n = d << 3 | e, h = H.getBCHTypeInfo(n);
    for (let p = 0; p < 15; p += 1) {
      const j = !m && (h >> p & 1) == 1;
      p < 6 ? t[p][8] = j : p < 8 ? t[p + 1][8] = j : t[o - 15 + p][8] = j;
    }
    for (let p = 0; p < 15; p += 1) {
      const j = !m && (h >> p & 1) == 1;
      p < 8 ? t[8][o - p - 1] = j : p < 9 ? t[8][15 - p - 1 + 1] = j : t[8][15 - p - 1] = j;
    }
    t[o - 8][8] = !m;
  }, O = function(m, e) {
    let n = -1, h = o - 1, p = 7, j = 0;
    const W = H.getMaskFunction(e);
    for (let y = o - 1; y > 0; y -= 2)
      for (y == 6 && (y -= 1); ; ) {
        for (let x = 0; x < 2; x += 1)
          if (t[h][y - x] == null) {
            let S = !1;
            j < m.length && (S = (m[j] >>> p & 1) == 1), W(h, y - x) && (S = !S), t[h][y - x] = S, p -= 1, p == -1 && (j += 1, p = 7);
          }
        if (h += n, h < 0 || o <= h) {
          h -= n, n = -n;
          break;
        }
      }
  }, T = function(m, e) {
    let n = 0, h = 0, p = 0;
    const j = new Array(e.length), W = new Array(e.length);
    for (let C = 0; C < e.length; C += 1) {
      const M = e[C].dataCount, w = e[C].totalCount - M;
      h = Math.max(h, M), p = Math.max(p, w), j[C] = new Array(M);
      for (let R = 0; R < j[C].length; R += 1)
        j[C][R] = 255 & m.getBuffer()[R + n];
      n += M;
      const q = H.getErrorCorrectPolynomial(w), I = ie(j[C], q.getLength() - 1).mod(q);
      W[C] = new Array(q.getLength() - 1);
      for (let R = 0; R < W[C].length; R += 1) {
        const X = R + I.getLength() - W[C].length;
        W[C][R] = X >= 0 ? I.getAt(X) : 0;
      }
    }
    let y = 0;
    for (let C = 0; C < e.length; C += 1)
      y += e[C].totalCount;
    const x = new Array(y);
    let S = 0;
    for (let C = 0; C < h; C += 1)
      for (let M = 0; M < e.length; M += 1)
        C < j[M].length && (x[S] = j[M][C], S += 1);
    for (let C = 0; C < p; C += 1)
      for (let M = 0; M < e.length; M += 1)
        C < W[M].length && (x[S] = W[M][C], S += 1);
    return x;
  }, L = function(m, e, n) {
    const h = ge.getRSBlocks(m, e), p = Ze();
    for (let W = 0; W < n.length; W += 1) {
      const y = n[W];
      p.put(y.getMode(), 4), p.put(y.getLength(), H.getLengthInBits(y.getMode(), m)), y.write(p);
    }
    let j = 0;
    for (let W = 0; W < h.length; W += 1)
      j += h[W].dataCount;
    if (p.getLengthInBits() > j * 8)
      throw "code length overflow. (" + p.getLengthInBits() + ">" + j * 8 + ")";
    for (p.getLengthInBits() + 4 <= j * 8 && p.put(0, 4); p.getLengthInBits() % 8 != 0; )
      p.putBit(!1);
    for (; !(p.getLengthInBits() >= j * 8 || (p.put(236, 8), p.getLengthInBits() >= j * 8)); )
      p.put(17, 8);
    return T(p, h);
  };
  J.addData = function(m, e) {
    e = e || "Byte";
    let n = null;
    switch (e) {
      case "Numeric":
        n = Ue(m);
        break;
      case "Alphanumeric":
        n = Pe(m);
        break;
      case "Byte":
        n = qe(m);
        break;
      case "Kanji":
        n = Le(m);
        break;
      default:
        throw "mode:" + e;
    }
    Y.push(n), g = null;
  }, J.isDark = function(m, e) {
    if (m < 0 || o <= m || e < 0 || o <= e)
      throw m + "," + e;
    return t[m][e];
  }, J.getModuleCount = function() {
    return o;
  }, J.make = function() {
    if (a < 1) {
      let m = 1;
      for (; m < 40; m++) {
        const e = ge.getRSBlocks(m, d), n = Ze();
        for (let p = 0; p < Y.length; p++) {
          const j = Y[p];
          n.put(j.getMode(), 4), n.put(j.getLength(), H.getLengthInBits(j.getMode(), m)), j.write(n);
        }
        let h = 0;
        for (let p = 0; p < e.length; p++)
          h += e[p].dataCount;
        if (n.getLengthInBits() <= h * 8)
          break;
      }
      a = m;
    }
    b(!1, A());
  }, J.createTableTag = function(m, e) {
    let n = "";
    n += " ", n += " ";
    for (let h = 0; h < J.getModuleCount(); h += 1) {
      n += " ";
      for (let p = 0; p < J.getModuleCount(); p += 1)
        n += " ";
      n += " ";
    }
    return n += " ", n += " ", n;
  }, J.createSvgTag = function(m, e, n, h) {
    let p = {};
    typeof arguments[0] == "object" && (p = arguments[0], m = p.cellSize, e = p.margin, n = p.alt, h = p.title), m = m || 2, e = typeof e > "u" ? m * 4 : e, n = typeof n == "string" ? { text: n } : n || {}, n.text = n.text || null, n.id = n.text ? n.id || "qrcode-description" : null, h = typeof h == "string" ? { text: h } : h || {}, h.text = h.text || null, h.id = h.text ? h.id || "qrcode-title" : null, J.getModuleCount() * m + e * 2;
    let j = "";
    return j += " ", j += h.text ? " " + r(h.text) + " " : "", j += n.text ? " " + r(n.text) + " " : "", j += " ", j += " ", j += " ", j;
  }, J.createDataURL = function(m, e) {
    m = m || 2, e = typeof e > "u" ? m * 4 : e;
    const n = J.getModuleCount() * m + e * 2, h = e, p = n - e;
    return Ee(n, n, function(j, W) {
      if (h <= j && j < p && h <= W && W < p) {
        const y = Math.floor((j - h) / m), x = Math.floor((W - h) / m);
        return J.isDark(x, y) ? 0 : 1;
      } else
        return 1;
    });
  }, J.createImgTag = function(m, e, n) {
    m = m || 2, e = typeof e > "u" ? m * 4 : e, J.getModuleCount() * m + e * 2;
    let h = "";
    return h += " ", h;
  };
  const r = function(m) {
    let e = "";
    for (let n = 0; n < m.length; n += 1) {
      const h = m.charAt(n);
      switch (h) {
        case "<":
          e += "&lt;";
          break;
        case ">":
          e += "&gt;";
          break;
        case "&":
          e += "&amp;";
          break;
        case '"':
          e += "&quot;";
          break;
        default:
          e += h;
          break;
      }
    }
    return e;
  }, f = function(m) {
    m = typeof m > "u" ? 2 : m;
    const n = J.getModuleCount() * 1 + m * 2, h = m, p = n - m;
    let j, W, y, x, S;
    const C = {
      "██": "█",
      "█ ": "▀",
      " █": "▄",
      " ": " "
    }, M = {
      "██": "▀",
      "█ ": "▀",
      " █": " ",
      " ": " "
    };
    let w = "";
    for (j = 0; j < n; j += 2) {
      for (y = Math.floor((j - h) / 1), x = Math.floor((j + 1 - h) / 1), W = 0; W < n; W += 1)
        S = "█", h <= W && W < p && h <= j && j < p && J.isDark(y, Math.floor((W - h) / 1)) && (S = " "), h <= W && W < p && h <= j + 1 && j + 1 < p && J.isDark(x, Math.floor((W - h) / 1)) ? S += " " : S += "█", w += m < 1 && j + 1 >= p ? M[S] : C[S];
      w += `
`;
    }
    return n % 2 && m > 0 ? w.substring(0, w.length - n - 1) + Array(n + 1).join("▀") : w.substring(0, w.length - 1);
  };
  return J.createASCII = function(m, e) {
    if (m = m || 1, m < 2)
      return f(e);
    m -= 1, e = typeof e > "u" ? m * 2 : e;
    const n = J.getModuleCount() * m + e * 2, h = e, p = n - e;
    let j, W, y, x;
    const S = Array(m + 1).join("██"), C = Array(m + 1).join(" ");
    let M = "", w = "";
    for (j = 0; j < n; j += 1) {
      for (y = Math.floor((j - h) / m), w = "", W = 0; W < n; W += 1)
        x = 1, h <= W && W < p && h <= j && j < p && J.isDark(y, Math.floor((W - h) / m)) && (x = 0), w += x ? S : C;
      for (y = 0; y < m; y += 1)
        M += w + `
`;
    }
    return M.substring(0, M.length - 1);
  }, J.renderTo2dContext = function(m, e) {
    e = e || 2;
    const n = J.getModuleCount();
    for (let h = 0; h < n; h++)
      for (let p = 0; p < n; p++)
        m.fillStyle = J.isDark(h, p) ? "black" : "white", m.fillRect(p * e, h * e, e, e);
  }, J;
};
z.stringToBytes = function(s) {
  const i = [];
  for (let l = 0; l < s.length; l += 1) {
    const u = s.charCodeAt(l);
    i.push(u & 255);
  }
  return i;
};
z.createStringToBytes = function(s, i) {
  const l = (function() {
    const a = ve(s), d = function() {
      const g = a.read();
      if (g == -1) throw "eof";
      return g;
    };
    let t = 0;
    const o = {};
    for (; ; ) {
      const g = a.read();
      if (g == -1) break;
      const Y = d(), J = d(), b = d(), k = String.fromCharCode(g << 8 | Y), A = J << 8 | b;
      o[k] = A, t += 1;
    }
    if (t != i)
      throw t + " != " + i;
    return o;
  })(), u = 63;
  return function(a) {
    const d = [];
    for (let t = 0; t < a.length; t += 1) {
      const o = a.charCodeAt(t);
      if (o < 128)
        d.push(o);
      else {
        const g = l[a.charAt(t)];
        typeof g == "number" ? (g & 255) == g ? d.push(g) : (d.push(g >>> 8), d.push(g & 255)) : d.push(u);
      }
    }
    return d;
  };
};
const K = {
  MODE_NUMBER: 1,
  MODE_ALPHA_NUM: 2,
  MODE_8BIT_BYTE: 4,
  MODE_KANJI: 8
}, oe = {
  L: 1,
  M: 0,
  Q: 3,
  H: 2
}, D = {
  PATTERN000: 0,
  PATTERN001: 1,
  PATTERN010: 2,
  PATTERN011: 3,
  PATTERN100: 4,
  PATTERN101: 5,
  PATTERN110: 6,
  PATTERN111: 7
}, H = (function() {
  const s = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
  ], i = 1335, l = 7973, u = 21522, a = {}, d = function(t) {
    let o = 0;
    for (; t != 0; )
      o += 1, t >>>= 1;
    return o;
  };
  return a.getBCHTypeInfo = function(t) {
    let o = t << 10;
    for (; d(o) - d(i) >= 0; )
      o ^= i << d(o) - d(i);
    return (t << 10 | o) ^ u;
  }, a.getBCHTypeNumber = function(t) {
    let o = t << 12;
    for (; d(o) - d(l) >= 0; )
      o ^= l << d(o) - d(l);
    return t << 12 | o;
  }, a.getPatternPosition = function(t) {
    return s[t - 1];
  }, a.getMaskFunction = function(t) {
    switch (t) {
      case D.PATTERN000:
        return function(o, g) {
          return (o + g) % 2 == 0;
        };
      case D.PATTERN001:
        return function(o, g) {
          return o % 2 == 0;
        };
      case D.PATTERN010:
        return function(o, g) {
          return g % 3 == 0;
        };
      case D.PATTERN011:
        return function(o, g) {
          return (o + g) % 3 == 0;
        };
      case D.PATTERN100:
        return function(o, g) {
          return (Math.floor(o / 2) + Math.floor(g / 3)) % 2 == 0;
        };
      case D.PATTERN101:
        return function(o, g) {
          return o * g % 2 + o * g % 3 == 0;
        };
      case D.PATTERN110:
        return function(o, g) {
          return (o * g % 2 + o * g % 3) % 2 == 0;
        };
      case D.PATTERN111:
        return function(o, g) {
          return (o * g % 3 + (o + g) % 2) % 2 == 0;
        };
      default:
        throw "bad maskPattern:" + t;
    }
  }, a.getErrorCorrectPolynomial = function(t) {
    let o = ie([1], 0);
    for (let g = 0; g < t; g += 1)
      o = o.multiply(ie([1, Q.gexp(g)], 0));
    return o;
  }, a.getLengthInBits = function(t, o) {
    if (1 <= o && o < 10)
      switch (t) {
        case K.MODE_NUMBER:
          return 10;
        case K.MODE_ALPHA_NUM:
          return 9;
        case K.MODE_8BIT_BYTE:
          return 8;
        case K.MODE_KANJI:
          return 8;
        default:
          throw "mode:" + t;
      }
    else if (o < 27)
      switch (t) {
        case K.MODE_NUMBER:
          return 12;
        case K.MODE_ALPHA_NUM:
          return 11;
        case K.MODE_8BIT_BYTE:
          return 16;
        case K.MODE_KANJI:
          return 10;
        default:
          throw "mode:" + t;
      }
    else if (o < 41)
      switch (t) {
        case K.MODE_NUMBER:
          return 14;
        case K.MODE_ALPHA_NUM:
          return 13;
        case K.MODE_8BIT_BYTE:
          return 16;
        case K.MODE_KANJI:
          return 12;
        default:
          throw "mode:" + t;
      }
    else
      throw "type:" + o;
  }, a.getLostPoint = function(t) {
    const o = t.getModuleCount();
    let g = 0;
    for (let b = 0; b < o; b += 1)
      for (let k = 0; k < o; k += 1) {
        let A = 0;
        const F = t.isDark(b, k);
        for (let c = -1; c <= 1; c += 1)
          if (!(b + c < 0 || o <= b + c))
            for (let B = -1; B <= 1; B += 1)
              k + B < 0 || o <= k + B || c == 0 && B == 0 || F == t.isDark(b + c, k + B) && (A += 1);
        A > 5 && (g += 3 + A - 5);
      }
    for (let b = 0; b < o - 1; b += 1)
      for (let k = 0; k < o - 1; k += 1) {
        let A = 0;
        t.isDark(b, k) && (A += 1), t.isDark(b + 1, k) && (A += 1), t.isDark(b, k + 1) && (A += 1), t.isDark(b + 1, k + 1) && (A += 1), (A == 0 || A == 4) && (g += 3);
      }
    for (let b = 0; b < o; b += 1)
      for (let k = 0; k < o - 6; k += 1)
        t.isDark(b, k) && !t.isDark(b, k + 1) && t.isDark(b, k + 2) && t.isDark(b, k + 3) && t.isDark(b, k + 4) && !t.isDark(b, k + 5) && t.isDark(b, k + 6) && (g += 40);
    for (let b = 0; b < o; b += 1)
      for (let k = 0; k < o - 6; k += 1)
        t.isDark(k, b) && !t.isDark(k + 1, b) && t.isDark(k + 2, b) && t.isDark(k + 3, b) && t.isDark(k + 4, b) && !t.isDark(k + 5, b) && t.isDark(k + 6, b) && (g += 40);
    let Y = 0;
    for (let b = 0; b < o; b += 1)
      for (let k = 0; k < o; k += 1)
        t.isDark(k, b) && (Y += 1);
    const J = Math.abs(100 * Y / o / o - 50) / 5;
    return g += J * 10, g;
  }, a;
})(), Q = (function() {
  const s = new Array(256), i = new Array(256);
  for (let u = 0; u < 8; u += 1)
    s[u] = 1 << u;
  for (let u = 8; u < 256; u += 1)
    s[u] = s[u - 4] ^ s[u - 5] ^ s[u - 6] ^ s[u - 8];
  for (let u = 0; u < 255; u += 1)
    i[s[u]] = u;
  const l = {};
  return l.glog = function(u) {
    if (u < 1)
      throw "glog(" + u + ")";
    return i[u];
  }, l.gexp = function(u) {
    for (; u < 0; )
      u += 255;
    for (; u >= 256; )
      u -= 255;
    return s[u];
  }, l;
})(), ie = function(s, i) {
  if (typeof s.length > "u")
    throw s.length + "/" + i;
  const l = (function() {
    let a = 0;
    for (; a < s.length && s[a] == 0; )
      a += 1;
    const d = new Array(s.length - a + i);
    for (let t = 0; t < s.length - a; t += 1)
      d[t] = s[t + a];
    return d;
  })(), u = {};
  return u.getAt = function(a) {
    return l[a];
  }, u.getLength = function() {
    return l.length;
  }, u.multiply = function(a) {
    const d = new Array(u.getLength() + a.getLength() - 1);
    for (let t = 0; t < u.getLength(); t += 1)
      for (let o = 0; o < a.getLength(); o += 1)
        d[t + o] ^= Q.gexp(Q.glog(u.getAt(t)) + Q.glog(a.getAt(o)));
    return ie(d, 0);
  }, u.mod = function(a) {
    if (u.getLength() - a.getLength() < 0)
      return u;
    const d = Q.glog(u.getAt(0)) - Q.glog(a.getAt(0)), t = new Array(u.getLength());
    for (let o = 0; o < u.getLength(); o += 1)
      t[o] = u.getAt(o);
    for (let o = 0; o < a.getLength(); o += 1)
      t[o] ^= Q.gexp(Q.glog(a.getAt(o)) + d);
    return ie(t, 0).mod(a);
  }, u;
}, ge = (function() {
  const s = [
    // L
    // M
    // Q
    // H
    // 1
    [1, 26, 19],
    [1, 26, 16],
    [1, 26, 13],
    [1, 26, 9],
    // 2
    [1, 44, 34],
    [1, 44, 28],
    [1, 44, 22],
    [1, 44, 16],
    // 3
    [1, 70, 55],
    [1, 70, 44],
    [2, 35, 17],
    [2, 35, 13],
    // 4
    [1, 100, 80],
    [2, 50, 32],
    [2, 50, 24],
    [4, 25, 9],
    // 5
    [1, 134, 108],
    [2, 67, 43],
    [2, 33, 15, 2, 34, 16],
    [2, 33, 11, 2, 34, 12],
    // 6
    [2, 86, 68],
    [4, 43, 27],
    [4, 43, 19],
    [4, 43, 15],
    // 7
    [2, 98, 78],
    [4, 49, 31],
    [2, 32, 14, 4, 33, 15],
    [4, 39, 13, 1, 40, 14],
    // 8
    [2, 121, 97],
    [2, 60, 38, 2, 61, 39],
    [4, 40, 18, 2, 41, 19],
    [4, 40, 14, 2, 41, 15],
    // 9
    [2, 146, 116],
    [3, 58, 36, 2, 59, 37],
    [4, 36, 16, 4, 37, 17],
    [4, 36, 12, 4, 37, 13],
    // 10
    [2, 86, 68, 2, 87, 69],
    [4, 69, 43, 1, 70, 44],
    [6, 43, 19, 2, 44, 20],
    [6, 43, 15, 2, 44, 16],
    // 11
    [4, 101, 81],
    [1, 80, 50, 4, 81, 51],
    [4, 50, 22, 4, 51, 23],
    [3, 36, 12, 8, 37, 13],
    // 12
    [2, 116, 92, 2, 117, 93],
    [6, 58, 36, 2, 59, 37],
    [4, 46, 20, 6, 47, 21],
    [7, 42, 14, 4, 43, 15],
    // 13
    [4, 133, 107],
    [8, 59, 37, 1, 60, 38],
    [8, 44, 20, 4, 45, 21],
    [12, 33, 11, 4, 34, 12],
    // 14
    [3, 145, 115, 1, 146, 116],
    [4, 64, 40, 5, 65, 41],
    [11, 36, 16, 5, 37, 17],
    [11, 36, 12, 5, 37, 13],
    // 15
    [5, 109, 87, 1, 110, 88],
    [5, 65, 41, 5, 66, 42],
    [5, 54, 24, 7, 55, 25],
    [11, 36, 12, 7, 37, 13],
    // 16
    [5, 122, 98, 1, 123, 99],
    [7, 73, 45, 3, 74, 46],
    [15, 43, 19, 2, 44, 20],
    [3, 45, 15, 13, 46, 16],
    // 17
    [1, 135, 107, 5, 136, 108],
    [10, 74, 46, 1, 75, 47],
    [1, 50, 22, 15, 51, 23],
    [2, 42, 14, 17, 43, 15],
    // 18
    [5, 150, 120, 1, 151, 121],
    [9, 69, 43, 4, 70, 44],
    [17, 50, 22, 1, 51, 23],
    [2, 42, 14, 19, 43, 15],
    // 19
    [3, 141, 113, 4, 142, 114],
    [3, 70, 44, 11, 71, 45],
    [17, 47, 21, 4, 48, 22],
    [9, 39, 13, 16, 40, 14],
    // 20
    [3, 135, 107, 5, 136, 108],
    [3, 67, 41, 13, 68, 42],
    [15, 54, 24, 5, 55, 25],
    [15, 43, 15, 10, 44, 16],
    // 21
    [4, 144, 116, 4, 145, 117],
    [17, 68, 42],
    [17, 50, 22, 6, 51, 23],
    [19, 46, 16, 6, 47, 17],
    // 22
    [2, 139, 111, 7, 140, 112],
    [17, 74, 46],
    [7, 54, 24, 16, 55, 25],
    [34, 37, 13],
    // 23
    [4, 151, 121, 5, 152, 122],
    [4, 75, 47, 14, 76, 48],
    [11, 54, 24, 14, 55, 25],
    [16, 45, 15, 14, 46, 16],
    // 24
    [6, 147, 117, 4, 148, 118],
    [6, 73, 45, 14, 74, 46],
    [11, 54, 24, 16, 55, 25],
    [30, 46, 16, 2, 47, 17],
    // 25
    [8, 132, 106, 4, 133, 107],
    [8, 75, 47, 13, 76, 48],
    [7, 54, 24, 22, 55, 25],
    [22, 45, 15, 13, 46, 16],
    // 26
    [10, 142, 114, 2, 143, 115],
    [19, 74, 46, 4, 75, 47],
    [28, 50, 22, 6, 51, 23],
    [33, 46, 16, 4, 47, 17],
    // 27
    [8, 152, 122, 4, 153, 123],
    [22, 73, 45, 3, 74, 46],
    [8, 53, 23, 26, 54, 24],
    [12, 45, 15, 28, 46, 16],
    // 28
    [3, 147, 117, 10, 148, 118],
    [3, 73, 45, 23, 74, 46],
    [4, 54, 24, 31, 55, 25],
    [11, 45, 15, 31, 46, 16],
    // 29
    [7, 146, 116, 7, 147, 117],
    [21, 73, 45, 7, 74, 46],
    [1, 53, 23, 37, 54, 24],
    [19, 45, 15, 26, 46, 16],
    // 30
    [5, 145, 115, 10, 146, 116],
    [19, 75, 47, 10, 76, 48],
    [15, 54, 24, 25, 55, 25],
    [23, 45, 15, 25, 46, 16],
    // 31
    [13, 145, 115, 3, 146, 116],
    [2, 74, 46, 29, 75, 47],
    [42, 54, 24, 1, 55, 25],
    [23, 45, 15, 28, 46, 16],
    // 32
    [17, 145, 115],
    [10, 74, 46, 23, 75, 47],
    [10, 54, 24, 35, 55, 25],
    [19, 45, 15, 35, 46, 16],
    // 33
    [17, 145, 115, 1, 146, 116],
    [14, 74, 46, 21, 75, 47],
    [29, 54, 24, 19, 55, 25],
    [11, 45, 15, 46, 46, 16],
    // 34
    [13, 145, 115, 6, 146, 116],
    [14, 74, 46, 23, 75, 47],
    [44, 54, 24, 7, 55, 25],
    [59, 46, 16, 1, 47, 17],
    // 35
    [12, 151, 121, 7, 152, 122],
    [12, 75, 47, 26, 76, 48],
    [39, 54, 24, 14, 55, 25],
    [22, 45, 15, 41, 46, 16],
    // 36
    [6, 151, 121, 14, 152, 122],
    [6, 75, 47, 34, 76, 48],
    [46, 54, 24, 10, 55, 25],
    [2, 45, 15, 64, 46, 16],
    // 37
    [17, 152, 122, 4, 153, 123],
    [29, 74, 46, 14, 75, 47],
    [49, 54, 24, 10, 55, 25],
    [24, 45, 15, 46, 46, 16],
    // 38
    [4, 152, 122, 18, 153, 123],
    [13, 74, 46, 32, 75, 47],
    [48, 54, 24, 14, 55, 25],
    [42, 45, 15, 32, 46, 16],
    // 39
    [20, 147, 117, 4, 148, 118],
    [40, 75, 47, 7, 76, 48],
    [43, 54, 24, 22, 55, 25],
    [10, 45, 15, 67, 46, 16],
    // 40
    [19, 148, 118, 6, 149, 119],
    [18, 75, 47, 31, 76, 48],
    [34, 54, 24, 34, 55, 25],
    [20, 45, 15, 61, 46, 16]
  ], i = function(a, d) {
    const t = {};
    return t.totalCount = a, t.dataCount = d, t;
  }, l = {}, u = function(a, d) {
    switch (d) {
      case oe.L:
        return s[(a - 1) * 4 + 0];
      case oe.M:
        return s[(a - 1) * 4 + 1];
      case oe.Q:
        return s[(a - 1) * 4 + 2];
      case oe.H:
        return s[(a - 1) * 4 + 3];
      default:
        return;
    }
  };
  return l.getRSBlocks = function(a, d) {
    const t = u(a, d);
    if (typeof t > "u")
      throw "bad rs block @ typeNumber:" + a + "/errorCorrectionLevel:" + d;
    const o = t.length / 3, g = [];
    for (let Y = 0; Y < o; Y += 1) {
      const J = t[Y * 3 + 0], b = t[Y * 3 + 1], k = t[Y * 3 + 2];
      for (let A = 0; A < J; A += 1)
        g.push(i(b, k));
    }
    return g;
  }, l;
})(), Ze = function() {
  const s = [];
  let i = 0;
  const l = {};
  return l.getBuffer = function() {
    return s;
  }, l.getAt = function(u) {
    const a = Math.floor(u / 8);
    return (s[a] >>> 7 - u % 8 & 1) == 1;
  }, l.put = function(u, a) {
    for (let d = 0; d < a; d += 1)
      l.putBit((u >>> a - d - 1 & 1) == 1);
  }, l.getLengthInBits = function() {
    return i;
  }, l.putBit = function(u) {
    const a = Math.floor(i / 8);
    s.length <= a && s.push(0), u && (s[a] |= 128 >>> i % 8), i += 1;
  }, l;
}, Ue = function(s) {
  const i = K.MODE_NUMBER, l = s, u = {};
  u.getMode = function() {
    return i;
  }, u.getLength = function(t) {
    return l.length;
  }, u.write = function(t) {
    const o = l;
    let g = 0;
    for (; g + 2 < o.length; )
      t.put(a(o.substring(g, g + 3)), 10), g += 3;
    g < o.length && (o.length - g == 1 ? t.put(a(o.substring(g, g + 1)), 4) : o.length - g == 2 && t.put(a(o.substring(g, g + 2)), 7));
  };
  const a = function(t) {
    let o = 0;
    for (let g = 0; g < t.length; g += 1)
      o = o * 10 + d(t.charAt(g));
    return o;
  }, d = function(t) {
    if ("0" <= t && t <= "9")
      return t.charCodeAt(0) - 48;
    throw "illegal char :" + t;
  };
  return u;
}, Pe = function(s) {
  const i = K.MODE_ALPHA_NUM, l = s, u = {};
  u.getMode = function() {
    return i;
  }, u.getLength = function(d) {
    return l.length;
  }, u.write = function(d) {
    const t = l;
    let o = 0;
    for (; o + 1 < t.length; )
      d.put(
        a(t.charAt(o)) * 45 + a(t.charAt(o + 1)),
        11
      ), o += 2;
    o < t.length && d.put(a(t.charAt(o)), 6);
  };
  const a = function(d) {
    if ("0" <= d && d <= "9")
      return d.charCodeAt(0) - 48;
    if ("A" <= d && d <= "Z")
      return d.charCodeAt(0) - 65 + 10;
    switch (d) {
      case " ":
        return 36;
      case "$":
        return 37;
      case "%":
        return 38;
      case "*":
        return 39;
      case "+":
        return 40;
      case "-":
        return 41;
      case ".":
        return 42;
      case "/":
        return 43;
      case ":":
        return 44;
      default:
        throw "illegal char :" + d;
    }
  };
  return u;
}, qe = function(s) {
  const i = K.MODE_8BIT_BYTE, l = z.stringToBytes(s), u = {};
  return u.getMode = function() {
    return i;
  }, u.getLength = function(a) {
    return l.length;
  }, u.write = function(a) {
    for (let d = 0; d < l.length; d += 1)
      a.put(l[d], 8);
  }, u;
}, Le = function(s) {
  const i = K.MODE_KANJI, l = z.stringToBytes;
  (function(d, t) {
    const o = l(d);
    if (o.length != 2 || (o[0] << 8 | o[1]) != t)
      throw "sjis not supported.";
  })("友", 38726);
  const u = l(s), a = {};
  return a.getMode = function() {
    return i;
  }, a.getLength = function(d) {
    return ~~(u.length / 2);
  }, a.write = function(d) {
    const t = u;
    let o = 0;
    for (; o + 1 < t.length; ) {
      let g = (255 & t[o]) << 8 | 255 & t[o + 1];
      if (33088 <= g && g <= 40956)
        g -= 33088;
      else if (57408 <= g && g <= 60351)
        g -= 49472;
      else
        throw "illegal char at " + (o + 1) + "/" + g;
      g = (g >>> 8 & 255) * 192 + (g & 255), d.put(g, 13), o += 2;
    }
    if (o < t.length)
      throw "illegal char at " + (o + 1);
  }, a;
}, Ye = function() {
  const s = [], i = {};
  return i.writeByte = function(l) {
    s.push(l & 255);
  }, i.writeShort = function(l) {
    i.writeByte(l), i.writeByte(l >>> 8);
  }, i.writeBytes = function(l, u, a) {
    u = u || 0, a = a || l.length;
    for (let d = 0; d < a; d += 1)
      i.writeByte(l[d + u]);
  }, i.writeString = function(l) {
    for (let u = 0; u < l.length; u += 1)
      i.writeByte(l.charCodeAt(u));
  }, i.toByteArray = function() {
    return s;
  }, i.toString = function() {
    let l = "";
    l += "[";
    for (let u = 0; u < s.length; u += 1)
      u > 0 && (l += ","), l += s[u];
    return l += "]", l;
  }, i;
}, Ke = function() {
  let s = 0, i = 0, l = 0, u = "";
  const a = {}, d = function(o) {
    u += String.fromCharCode(t(o & 63));
  }, t = function(o) {
    if (o < 0)
      throw "n:" + o;
    if (o < 26)
      return 65 + o;
    if (o < 52)
      return 97 + (o - 26);
    if (o < 62)
      return 48 + (o - 52);
    if (o == 62)
      return 43;
    if (o == 63)
      return 47;
    throw "n:" + o;
  };
  return a.writeByte = function(o) {
    for (s = s << 8 | o & 255, i += 8, l += 1; i >= 6; )
      d(s >>> i - 6), i -= 6;
  }, a.flush = function() {
    if (i > 0 && (d(s << 6 - i), s = 0, i = 0), l % 3 != 0) {
      const o = 3 - l % 3;
      for (let g = 0; g < o; g += 1)
        u += "=";
    }
  }, a.toString = function() {
    return u;
  }, a;
}, ve = function(s) {
  const i = s;
  let l = 0, u = 0, a = 0;
  const d = {};
  d.read = function() {
    for (; a < 8; ) {
      if (l >= i.length) {
        if (a == 0)
          return -1;
        throw "unexpected end of file./" + a;
      }
      const g = i.charAt(l);
      if (l += 1, g == "=")
        return a = 0, -1;
      if (g.match(/^\s$/))
        continue;
      u = u << 6 | t(g.charCodeAt(0)), a += 6;
    }
    const o = u >>> a - 8 & 255;
    return a -= 8, o;
  };
  const t = function(o) {
    if (65 <= o && o <= 90)
      return o - 65;
    if (97 <= o && o <= 122)
      return o - 97 + 26;
    if (48 <= o && o <= 57)
      return o - 48 + 52;
    if (o == 43)
      return 62;
    if (o == 47)
      return 63;
    throw "c:" + o;
  };
  return d;
}, Ne = function(s, i) {
  const l = s, u = i, a = new Array(s * i), d = {};
  d.setPixel = function(Y, J, b) {
    a[J * l + Y] = b;
  }, d.write = function(Y) {
    Y.writeString("GIF87a"), Y.writeShort(l), Y.writeShort(u), Y.writeByte(128), Y.writeByte(0), Y.writeByte(0), Y.writeByte(0), Y.writeByte(0), Y.writeByte(0), Y.writeByte(255), Y.writeByte(255), Y.writeByte(255), Y.writeString(","), Y.writeShort(0), Y.writeShort(0), Y.writeShort(l), Y.writeShort(u), Y.writeByte(0);
    const J = 2, b = o(J);
    Y.writeByte(J);
    let k = 0;
    for (; b.length - k > 255; )
      Y.writeByte(255), Y.writeBytes(b, k, 255), k += 255;
    Y.writeByte(b.length - k), Y.writeBytes(b, k, b.length - k), Y.writeByte(0), Y.writeString(";");
  };
  const t = function(Y) {
    const J = Y;
    let b = 0, k = 0;
    const A = {};
    return A.write = function(F, c) {
      if (F >>> c)
        throw "length over";
      for (; b + c >= 8; )
        J.writeByte(255 & (F << b | k)), c -= 8 - b, F >>>= 8 - b, k = 0, b = 0;
      k = F << b | k, b = b + c;
    }, A.flush = function() {
      b > 0 && J.writeByte(k);
    }, A;
  }, o = function(Y) {
    const J = 1 << Y, b = (1 << Y) + 1;
    let k = Y + 1;
    const A = g();
    for (let O = 0; O < J; O += 1)
      A.add(String.fromCharCode(O));
    A.add(String.fromCharCode(J)), A.add(String.fromCharCode(b));
    const F = Ye(), c = t(F);
    c.write(J, k);
    let B = 0, P = String.fromCharCode(a[B]);
    for (B += 1; B < a.length; ) {
      const O = String.fromCharCode(a[B]);
      B += 1, A.contains(P + O) ? P = P + O : (c.write(A.indexOf(P), k), A.size() < 4095 && (A.size() == 1 << k && (k += 1), A.add(P + O)), P = O);
    }
    return c.write(A.indexOf(P), k), c.write(b, k), c.flush(), F.toByteArray();
  }, g = function() {
    const Y = {};
    let J = 0;
    const b = {};
    return b.add = function(k) {
      if (b.contains(k))
        throw "dup key:" + k;
      Y[k] = J, J += 1;
    }, b.size = function() {
      return J;
    }, b.indexOf = function(k) {
      return Y[k];
    }, b.contains = function(k) {
      return typeof Y[k] < "u";
    }, b;
  };
  return d;
}, Ee = function(s, i, l) {
  const u = Ne(s, i);
  for (let o = 0; o < i; o += 1)
    for (let g = 0; g < s; g += 1)
      u.setPixel(g, o, l(g, o));
  const a = Ye();
  u.write(a);
  const d = Ke(), t = a.toByteArray();
  for (let o = 0; o < t.length; o += 1)
    d.writeByte(t[o]);
  return d.flush(), "data:image/gif;base64," + d;
};
z.stringToBytes;
function De(s) {
  const i = [];
  for (let l = 0; l < s.length; l += 1) {
    const u = s.charCodeAt(l);
    if (u < 128) i.push(u);
    else if (u < 2048)
      i.push(192 | u >> 6, 128 | u & 63);
    else if (u < 55296 || u >= 57344)
      i.push(
        224 | u >> 12,
        128 | u >> 6 & 63,
        128 | u & 63
      );
    else {
      l++;
      const a = 65536 + ((u & 1023) << 10 | s.charCodeAt(l) & 1023);
      i.push(
        240 | a >> 18,
        128 | a >> 12 & 63,
        128 | a >> 6 & 63,
        128 | a & 63
      );
    }
  }
  return i;
}
const He = De, Oe = z.createStringToBytes(
  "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MIWC4zCGguQwh4LlMIiC5jCJgucwioLoMIuC6TCMguowjYLrMI6C7DCPgu0wkILuMJGC7zCSgvAwk4LxMJuBSjCcgUswnYFUMJ6BVTChg0AwooNBMKODQjCkg0MwpYNEMKaDRTCng0YwqINHMKmDSDCqg0kwq4NKMKyDSzCtg0wwroNNMK+DTjCwg08wsYNQMLKDUTCzg1IwtINTMLWDVDC2g1Uwt4NWMLiDVzC5g1gwuoNZMLuDWjC8g1swvYNcML6DXTC/g14wwINfMMGDYDDCg2Eww4NiMMSDYzDFg2QwxoNlMMeDZjDIg2cwyYNoMMqDaTDLg2owzINrMM2DbDDOg20wz4NuMNCDbzDRg3Aw0oNxMNODcjDUg3Mw1YN0MNaDdTDXg3Yw2IN3MNmDeDDag3kw24N6MNyDezDdg3ww3oN9MN+DfjDgg4Aw4YOBMOKDgjDjg4Mw5IOEMOWDhTDmg4Yw54OHMOiDiDDpg4kw6oOKMOuDizDsg4ww7YONMO6DjjDvg48w8IOQMPGDkTDyg5Iw84OTMPSDlDD1g5Uw9oOWMPuBRTD8gVsw/YFSMP6BU04AiOpOAZKaTgOOtU4HlpxOCI/kTgmOT04Kj+NOC4m6Tg2Vc04Ol15OEJigThGJTk4Uio5OFZihThaQok4XmcBOGIt1ThmVuE4ej+VOIZe8TiaVwE4qmKJOLZKGTjGYo04yi/hONpikTjiK2045kk9OO47lTjyYpU4/mKZOQpinTkOUVE5Fi3ZOS5RWTk2T4U5OjMFOT5ZSTlXlaE5WmKhOV4/mTliYqU5ZibNOXYvjTl6M7k5fludOYpukTnGXkE5zk/tOfoqjToCLVE6CmKpOhZirToaXuU6Il1xOiZGIToqYrU6LjpZOjJPxTo6YsE6RiV1OkozdTpSM3E6ViOROmJhqTpmYaU6bjbFOnIifTp6YsU6fmLJOoJizTqGWU06imLROpIzwTqWI5U6mlpJOqIucTquLnU6si55OrZLgTq6Xuk6wmLVOs5i2TraYt066kGxOwI9ZTsGQbU7CmLxOxJi6TsaYu07Hi3dOyo2hTsuJ7k7NmLlOzpi4Ts+Vp07UjmVO1Y5kTtaRvE7XmL1O2JV0TtmQ5U7dgVdO3pi+Tt+YwE7jkeNO5JffTuWIyE7tmL9O7om8TvCLwk7ykodO9oyPTveYwU77lENPAYrpTwmYwk8KiMlPDYzeTw6K6k8PlZpPEJSwTxGLeE8aie9PHJjlTx2TYE8vlIxPMJjETzSUuk82l+BPOJBMTzqOZk88jpdPPYm+T0OSz09GkkFPR5jIT02Iyk9OkuFPT49aT1CNsk9Rl0NPU5HMT1WJvU9XmMdPWZddT1qYw09bmMVPXI3sT12Yxk9em0NPaZjOT2+Y0U9wmM9Pc4nAT3WVuU92mMlPe5jNT3yM8U9/jmdPg4qkT4aY0k+ImMpPi5fhT42OmE+PmMtPkZjQT5aY00+YmMxPm4ufT52Iy0+gi6BPoYm/T6ubRE+tlplPrpWOT6+M8k+1kE5Ptpe1T7+V1k/CjFdPw5GjT8SJ4k/Kj3JPzpjXT9CY3E/RmNpP1JjVT9eRrU/YmNhP2pjbT9uY2U/dldtP35jWT+GQTU/jlpNP5JjdT+WY3k/uj0NP75jrT/OUb0/1lVVP9pjmT/iV7k/6ibRP/pjqUAWY5FAGmO1QCZFxUAuMwlANlHtQD+DFUBGY7FASk3xQFJjhUBaM9FAZjPNQGpjfUB+O2FAhmOdQI5XtUCSSbFAlmONQJoyRUCiY4FApmOhQKpjiUCuXz1AsmOlQLZhgUDaL5FA5jJBQQ5juUEeY71BImPNQSYjMUE+VzlBQmPJQVZjxUFaY9VBamPRQXJLiUGWMklBsmPZQco7DUHSRpFB1kuNQdov0UHiY91B9i1VQgJj4UIWY+lCNllRQkYyGUJiOUFCZlPVQmpj5UKyNw1Ctl2JQspj8ULOZQlC0mPtQtY3CULePnVC+jFhQwplDUMWLzVDJmUBQyplBUM2TrVDPkZxQ0YuhUNWWbFDWmURQ2pe7UN6ZRVDjmUhQ5ZlGUOeRbVDtmUdQ7plJUPWZS1D5mUpQ+5XGUQCLVlEBmU1RAplOUQSJrVEJmUxREo7yURSZUVEVmVBRFplPURiY1FEamVJRH4+eUSGZU1Eql0RRMpbXUTeZVVE6mVRRO5lXUTyZVlE/mVhRQJlZUUGI8lFDjLNRRIxaUUWPW1FGkptRR4uiUUiQ5lFJjPVRS42OUUyZW1FNlsZRTpNlUVCOmVFSmVpRVJlcUVqTfVFcipVRYpldUWWT/FFokVNRaZlfUWqZYFFrlKpRbIz2UW2YWlFumWFRcYukUXWVulF2kbRRd4vvUXiTVFF8jJNRgJliUYKZY1GFk+BRhol+UYmZZlGKjftRjJllUY2NxFGPmWdRkOPsUZGZaFGSlmBRk5lpUZWZalGWmWtRl4/nUZmOylGgiqVRopluUaSZbFGllrtRppltUaiVeVGpmW9RqplwUauZcVGsk35RsJl1UbGZc1GymXRRs5lyUbSN4VG1mXZRtpboUbeX4lG9mXdRxJCmUcWZeFHGj3lRyZl5UcuSnFHMl71RzZOAUdaZw1HbmXpR3OqjUd2Lw1HgmXtR4ZZ9UeaPiFHnkfpR6Zl9UeqT4lHtmX5R8JmAUfGKTVH1mYFR9oulUfiTylH5iZpR+o9vUf2Un1H+mYJSAJOBUgOQblIEmYNSBpWqUgeQ2FIIiqBSCoqnUguZhFIOmYZSEYxZUhSZhVIXl/FSHY+JUiSUu1IllcpSJ5mHUimXmFIqmYhSLpmJUjCTnlIzmYpSNpCnUjeN/FI4jJRSOZmLUjqOaFI7jY9SQ5LkUkSZjVJHkaVSSo3tUkuZjlJMmY9STZFPUk+ZjFJUmZFSVpZVUluNhFJemZBSY4yVUmSN3FJllI1SaZmUUmqZklJvlZtScI/oUnGZm1JyioRSc5mVUnSZk1J1kW5SfZmXUn+ZllKDimNSh4yAUoiZnFKJl6tSjZmYUpGZnVKSmZpSlJmZUpuXzVKfjPdSoInBUqOX8lKpj5VSqpN3UquNhVKsmaBSrZmhUrGX41K0mEpStZmjUrmM+FK8maJSvopOUsGZpFLDlnVSxZK6UseXRVLJlddSzZmlUtLo01LVk65S15mmUtiKqFLZlrFS3Y+fUt6Zp1LfleVS4JmrUuKQqFLjmahS5IvOUuaZqVLniqlS8oxNUvOZrFL1ma1S+JmuUvmZr1L6jtlS/oz5Uv+W3FMBluZTApP1UwWV71MGmbBTCJmxUw2Zs1MPmbVTEJm0UxWZtlMWibtTF5ZrUxmN+lMambdTHZF4UyCPoFMhi6dTI5m4UyqU2VMvmblTMZm6UzOZu1M4mbxTOZVDUzqL5lM7iONTP5O9U0CZvVNBj1xTQ5DnU0WZv1NGmb5TR4+hU0iM31NJmcFTSpS8U02ZwlNRlNpTUpGyU1OR7FNUi6ZTV5PsU1iSUFNalI5TXJZtU16ZxFNgkOhTZoxUU2mZxVNumcZTb4lLU3CI81NxiutTc5GmU3SLcFN1l5FTd5nJU3iJtVN7mchTf4uoU4KZylOElu9TlpnLU5iX0FOajPpTn4y0U6CZzFOlmc5TppnNU6iQflOpiVhTrYl9U66Zz1OwmdBTs4y1U7aZ0VO7i45Two5RU8OZ0lPIlpRTyY2zU8qLeVPLl0ZTzJFvU82UvVPOjvtT1I9mU9aO5lPXjvNT2Y+WU9uUvlPfmdVT4YliU+KRcFPjjPtT5IzDU+WL5VPomdlT6ZJAU+qR/FPri6lT7I+iU+2Z2lPumdhT74nCU/CR5FPxjrZT8o5qU/OJRVP2ipBT942GU/iOaVP6mdtUAZncVAOLaFQEimVUCI2HVAmLZ1QKkt1UC4lEVAyTr1QNlrxUDo1AVA+XmVQQk2ZUEYz8VBuMTlQdmeVUH4vhVCCWaVQmlNtUKZnkVCuK3FQsmd9ULZngVC6Z4lQ2meNUOIt6VDmQgVQ7latUPJnhVD2Z3VQ+jOFUQJneVEKYQ1RGlfBUSJLmVEmM4FRKjZBUTpnmVFGT21RfmepUaI78VGqO9FRwme1UcZnrVHOWoVR1mehUdpnxVHeZ7FR7me9UfIzEVH2WvVSAmfBUhJnyVIaZ9FSLje5UjJhhVI6Z6VSPmedUkJnzVJKZ7lSimfZUpJpCVKWZ+FSomfxUq5pAVKyZ+VSvml1Uso3nVLOKUFS4mfdUvJpEVL2I9FS+mkNUwIijVMGVaVTCmkFUxJn6VMeZ9VTImftUyY3GVNiaRVThiPVU4ppOVOWaRlTmmkdU6I+jVOmWiVTtmkxU7ppLVPKTTlT6mk1U/ZpKVQSJU1UGjbRVB5BPVQ+aSFUQk4JVFJpJVRaIoFUumlNVL5dCVTGPpVUzmllVOJpYVTmaT1U+kcFVQJpQVUSR7VVFmlVVRo+kVUyaUlVPluJVU4xbVVaaVlVXmldVXJpUVV2aWlVjmlFVe5pgVXyaZVV+mmFVgJpcVYOaZlWEkVBVh5poVYmNQVWKml5Vi5KdVZiaYlWZmltVmoqrVZyK7FWdioVVnppjVZ+aX1WnjJZVqJppVamaZ1WqkXJVq4tpVayLqlWummRVsIvyVbaJY1XEmm1VxZprVceapVXUmnBV2ppqVdyablXfmmxV445rVeSab1X3mnJV+Zp3Vf2adVX+mnRWBpJRVgmJw1YUmnFWFppzVhePplYYiVJWG5p2VimJ3FYvmoJWMY/6VjKafVY0mntWNpp8VjiaflZCiVxWTJFYVk6aeFZQmnlWW4qaVmSagVZoiu1WapqEVmuagFZsmoNWdJWsVniT01Z6lLZWgJqGVoaahVaHimRWipqHVo+ailaUmolWoJqIVqKUWFalmotWrpqMVrSajla2mo1WvJqQVsCak1bBmpFWwpqPVsOaklbImpRWzpqVVtGallbTmpdW15qYVtiZZFbajvpW245sVt6J8VbgiPZW45JjVu6amVbwjaJW8ojNVvOQfVb5mppW+ozFVv2NkVb/mpxXAJqbVwOV3lcEmp1XCJqfVwmanlcLmqBXDZqhVw+Ml1cSiYBXE5qiVxaapFcYmqNXHJqmVx+TeVcmmqdXJ4izVyiN3VctjFxXMJJuVzeaqFc4mqlXO5qrV0CarFdCjeJXR4vPV0qWVldOmqpXT5qtV1CNv1dRjUJXYZqxV2SNo1dmklJXaZquV2qS2Fd/mrJXgpCCV4iasFeJmrNXi4xeV5OatFegmrVXoo1DV6OKX1ekmrdXqpq4V7CauVezmrZXwJqvV8OaulfGmrtXy5aEV86P6VfSmr1X05q+V9SavFfWmsBX3JRXV9+I5lfglXVX45rBV/SP+1f3jrdX+ZR8V/qK7lf8jelYAJZ4WAKTsFgFjJhYBpHNWAqav1gLmsJYFZHCWBmaw1gdmsRYIZrGWCSS51gqiqxYL+qfWDCJgVgxlfFYNI/qWDWTZ1g6jeRYPZrMWECVu1hBl9tYSonyWEuayFhRkVlYUprLWFSTg1hXk2hYWJOEWFmUt1hakstYXo3HWGKax1hpiZZYa5NVWHCayVhymsVYdZBvWHmazVh+j21Yg4urWIWazliTleZYl5GdWJySxFifmtBYqJZuWKua0ViumtZYs5WtWLia1Vi5ms9YuprSWLua1Fi+jaRYwZXHWMWa11jHkmRYyonzWMyP61jRmtlY05rYWNWNiFjXmtpY2JrcWNma21jcmt5Y3prTWN+a4Fjkmt9Y5ZrdWOuObVjskHBY7pFzWO+a4VjwkLpY8YjrWPKUhFj3ktlY+ZrjWPqa4lj7muRY/JrlWP2a5lkCmudZCZXPWQqa6FkPicRZEJrpWRWXW1kWik9ZGJnHWRmPZ1kakb1ZG5rqWRyW6VkilrJZJZrsWSeR5Vkpk1ZZKpG+WSuVdlksmu1ZLZruWS6Jm1kxjrhZMprvWTeIzlk4mvBZPprxWUSJgllHiu9ZSJPeWUmV8llOmvVZT5F0WVCa9FlRjF9ZVJZ6WVWa81lXk4VZWJr3WVqa9llgmvlZYpr4WWWJnFlnmvpZaI+nWWma/FlqkkRZbJr7WW6VsVlzj5dZdJN6WXibQFl9jURZgZtBWYKUQFmDlNxZhJbPWYqURFmNm0pZk4tXWZaXZFmZlq1Zm5uqWZ2bQlmjm0VZpZHDWaiWV1msk2lZsptGWbmWhVm7jchZvo+oWcabR1nJjm9Zy45uWdCIt1nRjMZZ05CpWdSIz1nZm0tZ2ptMWdybSVnliVdZ5oqtWeibSFnqlsNZ65VQWfaIpln7iPdZ/45wWgGI0FoDiKFaCZtRWhGbT1oYlrpaGptSWhybUFofm05aIJBQWiWbTVopldhaL4ziWjWbVlo2m1daPI+pWkCbU1pBmEtaRpRrWkmbVVpajaVaYptYWmaVd1pqm1labJtUWn+WuVqSlH1amptaWpuVUVq8m1tavZtfWr6bXFrBicVawpteWsmOuVrLm11azIyZWtCba1rWm2Ra15thWuGShFrjm2Ba5ptiWumbY1r6m2Va+5tmWwmK8FsLm2hbDJtnWxabaVsij+xbKptsWyyS2lswiWRbMptqWzabbVs+m25bQJtxW0Obb1tFm3BbUI5xW1GbcltUjUVbVZtzW1eOmltYkbZbWpt0W1ubdVtcjnlbXY1GW1+W0Ftji0dbZIzHW2WbdltmindbaZt3W2uRt1twm3hbcZuhW3ObeVt1m3pbeJt7W3qbfVuAm35bg5uAW4WR7luHiUZbiI7nW4mIwFuLkXZbjIquW42Os1uPjUdblZOGW5ePQFuYiq9bmZKIW5qS6FubiLZbnItYW52V81ufjsBbootxW6OQ6VukjrpbpZdHW6abgVuui3tbsI3JW7OKUVu0iYNbtY+qW7aJxlu4m4JbuZdlW7+PaFvCjuJbw5uDW8SK8VvFk9BbxpanW8ebhFvJm4VbzJV4W9Cbh1vSiqZb04v1W9SbhlvbirBb3ZBRW96bi1vfjkBb4YnHW+Kbilvkm4hb5ZuMW+abiVvnlEpb6J7LW+mQUlvrm41b7pe+W/Cbjlvzm5Bb9ZKeW/abj1v4kKFb+o6bW/6Rzlv/jvVcAZWVXAKQ6lwEjstcBZuRXAaPq1wHm5JcCJuTXAmI0VwKkbhcC5BxXA2blFwOk7FcD4+sXBGPrVwTm5VcFpDrXBqPrlwgm5ZcIpuXXCSW3lwom5hcLYvEXDGPQVw4m5lcOZuaXDqO2lw7kEtcPJPyXD2Qc1w+lPZcP5RBXECLx1xBm5tcRYuPXEabnFxIi/xcSpPNXEuJrlxNjnJcTpudXE+boFxQm59cUYv7XFObnlxVk1dcXpGuXGCTalxhjsZcZJF3XGWXmlxsm6JcbpujXG+T1FxxjlJcdpulXHmbplyMm6dckIryXJGbqFyUm6lcoYmqXKiRWlypiuJcq5urXKyWplyxkdBcs4p4XLabrVy3m69cuIrdXLubrFy8m65cvpuxXMWbsFzHm7Jc2ZuzXOCTu1zhi6xc6InjXOmbtFzqm7lc7Zu3XO+V9VzwlfRc9pOHXPqbtlz7j3Nc/Zu1XQeQkl0Lm7pdDo3oXRGbwF0Um8FdFZu7XRaKUl0Xm7xdGJvFXRmbxF0am8NdG5u/XR+bvl0im8JdKZX2XUubyV1Mm8ZdTpvIXVCXkl1Sm8ddXJu9XWmQk11sm8pdb421XXOby112m8xdgpvPXYSbzl2Hm81di5OIXYybuF2Qm9VdnZvRXaKb0F2sm9JdrpvTXbeb1l26l+RdvJvXXb2b1F3Jm9hdzIreXc2b2V3Sm9td05vaXdab3F3bm91d3ZDsXd6PQl3hj4Rd45GDXeWNSF3mjbZd541JXeiLkF3rm95d7o23XfGMyF3ym99d85akXfSUYl31m+Bd941KXfuKql39kkZd/ovQXgKOc14DlXpeBpS/Xgub4V4MivNeEZvkXhaSn14Zm+NeGpviXhub5V4dkuleJZCDXiuOdF4tkMheL5HRXjCLQV4zkqBeNpvmXjeb5144j+1ePZZYXkCb6l5Dm+leRJvoXkWVnV5Hm/FeTJZ5Xk6b615Um+1eVZaLXleb7F5fm+5eYZSmXmKb715jlbxeZJvwXnKKsV5zlb1edJROXnWb8l52m/NeeI1LXnmKsl56m/Ree4y2XnyXY159l0hefor0Xn+b9l6BkqFeg41MXoSPr16HlN1eio+wXo+PmF6VkupelpX3XpeTWF6ajU1enJV7XqCb916mk3hep43AXquMyV6tkutetYjBXraPjl63jU5euJdmXsGb+F7Cm/lew5RwXsib+l7Jl/VeyphMXs+b/F7Qm/te04pmXtacQF7anENe25xEXt2cQl7flV9e4I+xXuGcRl7inEVe45xBXuicR17pnEhe7JxJXvCcTF7xnEpe85xLXvScTV72iYRe95LsXvicTl76jJpe+4n0XvyUVV7+nE9e/5P5XwGV2V8DnFBfBJhNXwmcUV8Klb5fC5xUXwyYn18NmK9fD46uXxCT818RnFVfE4t8XxSSol8ViPhfFpxWXxeVpF8YjU9fG5JvXx+S7V8llu1fJoy3XyeMyl8pnFdfLZxYXy+cXl8xjuNfNZKjXzeLrV84nFlfPJVKXz6SZV9BnFpfSJxbX0qLrl9MnFxfTpxdX1GcX19Tk5ZfVpxgX1ecYV9ZnGJfXJxTX12cUl9hnGNfYoxgX2aVRl9pjcpfapVWX2uSpF9slWpfbZxkX3CPsl9xiWVfc5xlX3ecZl95lvBffJTeX3+caV+AiZ1fgZCqX4KcaF+DnGdfhIxhX4WR0l+HnG1fiJxrX4qcal+Ll6VfjIzjX5CPmV+RnGxfkpNrX5OPXV+Xk75fmJxwX5mcb1+enG5foJxxX6GM5F+onHJfqZWcX6qPel+tnHNfrpT3X7OTv1+0kqVfuZNPX7ycdF+9i0pfw5BTX8WVS1/MivVfzZRFX9acdV/XjnVf2JZZX9mWWl/ciZ5f3Zx6X+CSiV/knHdf64n1X/Ccq1/xnHlf9ZRPX/iceF/7nHZf/Y2aX/+cfGAOnINgD5yJYBCcgWASk3tgFZyGYBaVfGAZnIBgG5yFYByX5WAdjnZgIJHTYCGcfWAli31gJpyIYCeQq2AoiYVgKZyCYCqJ9mArnIdgL4uvYDGchGA6nIpgQZyMYEKclmBDnJRgRpyRYEqckGBLl/ZgTZySYFCLsGBSjVBgVY+aYFmcmWBanItgX5yPYGCcfmBiifhgY5yTYGSclWBlknBgaI2mYGmJtmBqnI1ga5yYYGycl2Bti7Fgb5GnYHCKhmB1jGJgd5yOYIGcmmCDnJ1ghJyfYImOu2CLnKVgjJLuYI2cm2CSnKNglIn3YJacoWCXnKJgmpyeYJucoGCfjOVgoJdJYKOKs2CmiXhgp5ykYKmUWWCqiKtgspTfYLOce2C0nKpgtZyuYLaW42C4nKdgvJOJYL2crGDFj+5gxpytYMeT1WDRmGZg05ypYNicr2DajZtg3JDJYN+I0mDgnKhg4ZymYOOReWDnnJxg6I5TYPCRxGDxnLtg85F6YPSctmD2nLNg95y0YPmO5GD6nLdg+5y6YQCctWEBj0RhA5y4YQacsmEIlvphCZb5YQ2cvGEOnL1hD4jTYRWcsWEai/BhG4ikYR+KtGEhnLlhJ5zBYSicwGEsnMVhNJzGYTycxGE9nMdhPpy/YT+cw2FCnMhhRJzJYUecvmFIjpxhSpzCYUuR1GFMjVFhTZywYU6QVGFTnNZhVZXnYViczGFZnM1hWpzOYV2c1WFfnNRhYpadYWOKtWFlnNJhZ4xkYWiKU2FrnM9hbpe2YW+c0WFwiNRhcZzTYXOcymF0nNBhdZzXYXaMY2F3nMthfpd8YYKXSmGHnNphipzeYY6RnmGQl/dhkZzfYZSc3GGWnNlhmZzYYZqc3WGkla5hp5OyYamMZWGrnOBhrJzbYa6c4WGyjJthtomvYbqc6WG+irZhw5znYcac6GHHjadhyJzmYcmc5GHKnONhy5zqYcyc4mHNnOxh0In5YeOc7mHmnO1h8pKmYfSc8WH2nO9h95zlYfiMnGH6nPBh/Jz0Yf2c82H+nPVh/5zyYgCc9mIInPdiCZz4YgqV6GIMnPpiDZz5Yg6PXmIQkKxiEYnkYhKJ+mIUnPtiFoi9YhqQymIbnPxiHebBYh6dQGIfjIFiIZ1BYiaQ7WIqnUJiLp1DYi+LWWIwnURiMp1FYjOdRmI0kdViOIzLYjuW32I/lltiQI+KYkGdR2JHkO5iSOe7YkmU4GJLjuhiTY3LYk6dSGJTkcViVZWlYliR72JbnUtiXp1JYmCdTGJjnUpiaJ1NYm6Vr2JxiLVidpV9YnmU4WJ8nU5ifp1RYn+Ps2KAi1pigp1PYoOdVmKEj7RiiZ1QYoqUY2KRl31ikp1SYpOdU2KUnVdilZOKYpadVGKXjVJimJDcYpudZWKclLJinpHwYquU4mKsnatisZX4YrWS72K5lpViu51aYryJn2K9kopiwp1jYsWSU2LGnV1ix51kYsidX2LJnWZiyp1iYsydYWLNlI9iz51bYtCJ+2LRnVli0ouRYtOR8WLUnVVi151YYtiNU2LZkNli24+1YtydYGLdlHFi4IuSYuGKZ2Lsiodi7ZBAYu6daGLvnW1i8Z1pYvOMnWL1nW5i9o5BYveNiWL+j0Vi/51cYwGOnWMCnWtjB453YwidbGMJiMJjDJ1nYxGSp2MZi5NjH4uyYyedamMoiKVjK43BYy+QVWM6kvBjPZTSYz6dcGM/kX1jSZGoY0yOSmNNnXFjT51zY1Cdb2NVld9jV5K7Y1yRe2NnlfljaI7MY2mdgGNrnX5jbpCYY3KMnmN2nXhjd4+3Y3qT5mN7lFBjgJ12Y4ORfGOIjvZjiZ17Y4yPtmOOnXVjj516Y5KUcmOWnXRjmIxAY5uKfGOfnXxjoJepY6GNzGOiklRjo515Y6WQ2mOnjVRjqJCEY6mJhmOqkVtjq513Y6yLZGOyjGZjtJLNY7WdfWO7kX5jvp2BY8Cdg2PDkbVjxJ2JY8adhGPJnYZjz5VgY9CS8WPSnYdj1pdLY9qXZ2Pbirdj4YisY+OdhWPpnYJj7or2Y/SJh2P2nYhj+pdoZAadjGQNkblkD52TZBOdjWQWnYpkF52RZBydcmQmnY5kKJ2SZCyUwGQtk4tkNJ2LZDadj2Q6jGdkPo3vZEKQ22ROnZdkWJNFZGedlGRploBkb52VZHadlmR4lsxkepCgZIOMgmSInZ1kko5UZJOdmmSVnZlkmpRRZJ6Ts2Skk1BkpZ2bZKmdnGSrlY9krZRkZK6OQmSwkO9kspZvZLmKaGS7naNkvJ2eZMGXaWTCnaVkxZ2hZMedomTNkYBk0p2gZNSdXmTYnaRk2p2fZOCdqWThnapk4pNGZOOdrGTmjkNk552nZOyLW2Tvna1k8Z2mZPKdsWT0nbBk9p2vZPqdsmT9nbRk/o/vZQCds2UFnbdlGJ21ZRydtmUdnZBlI525ZSSduGUqnZhlK526ZSydrmUvjnhlNJ27ZTWdvGU2nb5lN529ZTidv2U5ifxlO41VZT6V+mU/kK1lRYzMZUidwWVNncRlT5VxZVGLfmVVncNlVp3CZVeUc2VYncVlWYuzZV2dx2VencZlYoq4ZWOOVWVmk9ZlbIxoZXCQlGVynchldJCuZXWTR2V3lX5leJ3JZYKdymWDnctlh5W2ZYibfGWJkMRljJVrZY6N1mWQlONlkZTBZZeTbGWZl79lm53NZZyOzmWfnc5loYi0ZaSL0mWlkMtlp5WAZaudz2WsjmFlrZJmZa+OemWwkFZlt53QZbmV+2W8iZdlvY57ZcGd02XDndFlxJ3UZcWXt2XGndJly5D5Zcyd1WXPkbBl0p3WZdeK+GXZndhl253XZeCd2WXhndpl4or5ZeWT+mXmklVl54uMZeiOfGXpkYFl7I97Ze2IrmXxndtl+omgZfud32YCjVZmA53eZgaNqWYHj7hmCp3dZgyPuWYOlr5mD42oZhOI1WYUkMxmHJ3kZh+Qr2YgiWZmJY90ZieWhmYojfBmLY+6Zi+QpWY0neNmNZ3hZjad4mY8kotmP55FZkGd6GZCjp5mQ41XZkSd5mZJnedmS5BXZk+d5WZSjk5mXZ3qZl6d6WZfne5mYp3vZmSd62ZmikFmZ53sZmid7WZplNNmbpWBZm+MaWZwnfBmdJCwZnaPu2Z6knFmgYvFZoOd8WaEnfVmh4nJZoid8maJnfRmjp3zZpGPi2aWkmdml4jDZpid9madnfdmopKoZqaX72arjmJmrpXpZrSWXGa4nkFmuZ35Zryd/Ga+nftmwZ34ZsSeQGbHk9xmyZ36ZtaeQmbZj4xm2p5DZtyXambdlJhm4J5EZuaeRmbpnkdm8J5IZvKLyGbziWdm9I1YZvWeSWb3nkpm+I+RZvmRgmb8mdZm/ZFdZv6RXGb/kdZnAI3FZwOY8GcIjI5nCZdMZwuV/GcNlZ5nD55LZxSN8WcVkr1nFp5MZxeYTmcbll1nHZKpZx6eTWcfivpnJp5OZyeeT2colthnKpaiZyuWlmcslntnLY5EZy6eUWcxjulnNJZwZzaeU2c3nlZnOJ5VZzqK92c9i4BnP55SZ0GeVGdGnldnSZCZZ06Xm2dPiMdnUI3eZ1GRumdTjttnVo/xZ1meWmdck21nXp5YZ1+RqWdgnllnYY/wZ2KW22djnltnZJ5cZ2WXiGdqnmFnbY1ZZ2+UdGdwnl5ncZOMZ3Kd3GdzneBndYtuZ3eUZmd8nmBnfo+8Z3+UwmeFnmZnh5T4Z4meXWeLnmNnjJ5iZ5CQzWeVlo1nl5fRZ5qWh2ecicpnnY59Z6CYZ2ehnmVnopCVZ6aeZGepnl9nr4zNZ7Oea2e0nmlntonLZ7eeZ2e4nm1nuZ5zZ8GRxmfElb9nxp51Z8qVQWfOnnRnz5SQZ9CWXmfRirln05D1Z9SPX2fYktFn2pdNZ92ecGfenm9n4p5xZ+SebmfnnnZn6Z5sZ+yeamfunnJn755oZ/GSjGfzlvZn9I7EZ/WN8mf7jbhn/paPZ/+KYGgCksxoA5PIaASJaGgTkPBoFpCyaBeMSWgennhoIY1aaCKKnGgpnnpoKoqUaCuegWgynn1oNJDxaDiKamg5japoPIppaD2NzWhAnntoQYyFaEKMamhDk41oRp55aEiIxGhNnnxoTp5+aFCLy2hRjEtoU4q6aFSLamhZnoJoXI33aF2WkWhfjlZoY56DaGeVT2h0no9odomxaHeehGh+npVof56FaIGXwGiDnoxohZR+aI2elGiPnodok4iyaJSeiWiXjVtom56LaJ2eimifnoZooJ6RaKKPvWimmutop4zmaKiXnGitnohor5LyaLCKQmixjatos56AaLWekGi2ioFouZ6OaLqekmi8k45oxIr8aMaesGjJlsdoyp6XaMuK+2jNnp5o0pZfaNSen2jVnqFo156laNiemWjakklo35OPaOCeqWjhnpxo456maOeeoGjukFho756qaPKQsWj5nqho+oq7aQCYb2kBnpZpBJ6kaQWI1mkInphpC5a4aQyenWkNkEFpDpLFaQ+ek2kSnqNpGZCaaRqerWkbipFpHIyfaSGer2kinpppI56uaSWep2kmnptpKJ6raSqerGkwnr1pNJPMaTaeomk5nrlpPZ67aT+S1mlKl2tpU5WWaVSetmlVkchpWZ68aVqRXmlcnrNpXZ7AaV6ev2lgk+1pYZ6+aWKT6GlqnsJpa561aW2Lxmlunrhpb498aXOUgGl0nrppdYvJaXeesml4nrRpeZ6xaXyYT2l9inlpfp63aYGewWmCilRpio3laY6JfGmRntJplJhQaZWe1WmbkFlpnJ7UaaCe02mnntBprp7EabGe4WmynsNptJ7Wabuezmm+nslpv57GacGex2nDns9px+qgacqezGnLjVxpzJLGac2RhGnOnspp0J7FadOeyGnYl2xp2ZaKad2ezWnentdp557faeie2GnrnuVp7Z7jafKe3mn5nt1p+5LOaf2RhWn/nttqAp7ZagWe4GoKnuZqC5Tzagye7GoSnudqE57qahSe5GoXkpRqGZVXahue2moenuJqH4++aiGWzWoinvZqI57paimMoGoqiaFqK4p+ai6e0Wo1j79qNp7uajie9Wo5jvdqOoqSaj2STWpEnutqR57wakie9GpLi7RqWItralme8mpfi0BqYZPJamKe8WpmnvNqcp7tanie72p/ioBqgJJoaoSe+mqNnvhqjoznapCe92qXn0BqnJ53aqCe+Wqinvtqo578aqqfS2qsn0dqrp6NarOfRmq4n0Vqu59CasGe6GrCn0Rqw59DatGfSWrTmEVq2p9MatuL+Wren0hq359KauiUpWrqn01q+p9RavufTmsEl5NrBZ9Pawqe3GsSn1JrFp9Tax2JVGsfn1VrIIyHayGOn2sji9NrJ4miazKXfms3n1drOJ9WazmfWWs6i1xrPYvUaz6KvGtDn1xrR59ba0mfXWtMicxrTpJWa1CfXmtTir1rVJ9ga1mfX2tbn2FrX59ia2GfY2tijn5rY5Cza2SNn2tmlZBraZXga2qYY2tvjpVrc43Oa3SX8Gt4n2RreZ9la3uOgGt/n2ZrgJ9na4OfaWuEn2hrhpZ3a4mPfWuKjupri45ja42famuVn2xrlpBCa5ifa2uen21rpJ9ua6qfb2urn3Brr59xa7Gfc2uyn3Jrs590a7SJo2u1kmlrt591a7qORWu7imtrvJ92a7+TYWvAmsprxYtCa8afd2vLn3hrzZXqa86WiGvSk8Vr0595a9SU5GvYlPlr25bRa9+femvrn3xr7J97a++ffmvzn31sCJ+BbA+OgWwRlq9sE5+CbBSfg2wXi0NsG5+EbCOfhmwkn4VsNJCFbDeVWGw4iWlsPpTDbECS82xBj2BsQouBbE6UxGxQjqxsVZ+IbFeKvmxaiZhsXZPwbF6fh2xfjV1sYJJybGKfiWxon5Fsap+KbHCRv2xyi4Jsc5+SbHqMiGx9i0Rsfp+QbIGfjmyCn4tsg5eAbIiSvmyMk9dsjZ+MbJCflGySn5Nsk4xCbJaJq2yZjblsmp+NbJufj2yhlnZsopHybKuWl2yun5xssZ+dbLOJzWy4laZsuZb7bLqfn2y7jqFsvI/AbL2fmGy+n55sv4mIbMGLtWzEn5VsxZ+abMmQ8mzKlJFszJTlbNOfl2zVlkBs15+ZbNmfomzbn6Bs3Z+bbOGWQWzilGds44uDbOWTRGzoko1s6p+jbO+foWzwkdds8Z+WbPOJam0Ll21tDJ+ubRKfrW0XkPRtGZ+qbRuXjG0ek7RtH5+kbSWSw20piWttKo1ebSufp20yj0ZtM5+sbTWfq202n6ZtOJ+pbTuKiG09n6htPpRobUGXrG1Ej/JtRZDzbVmftG1an7JtXJVsbWOfr21kn7FtZolZbWmNX21qmFFtbIpcbW6Vgm10l4Ftd4pDbXiQWm15n7NthZ+4bYiPwW2Ml09tjp+1bZOfsG2Vn7ZtmZfcbZuTk22ck8Btr4pVbbKJdG21n7xtuJ+/bbyXwW3Al4RtxZ/GbcafwG3Hn71ty5fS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hWmToIVqlZOFbeVKhXflUIV+5VGFgOVEhYSUloWH5U6FiOVGhYrlSIWQ5VKFkeVHhZTlS4WXiZKFmZPjhZvlTIWc5U+FpOVFhaaRRYWo5UmFqY5GhaqQZIWrjE+FrJbyha6W94Wvj5KFueVWhbrlVIXBmG2FyeVThc2XlYXP5VWF0OVXhdXlWIXc5VuF3eVZheSToYXl5VqF6ZTLherlTYX3j5OF+eVchfrlYYX7kZSF/uVghgLlQYYG5WKGB5FohgrlXYYL5V+GE+VehhafUIYXn0GGGuVkhiLlY4Ytl5aGL+G6hjDlZYY/5WaGTeVnhk6M1YZQi3OGVOVphlWZfIZai5WGXJe4hl6L8YZf5WqGZ+VrhmuSjoZx5WyGeZP4hnuIuIaKieGGi+VxhozlcoaT5W2GlY5chqPlboaklGGGqeVvhqrlcIar5XqGr+V0hrDld4a25XOGxOV1hsbldobHjtaGyeV4hsuSYIbNjHWGzophhtTle4bZil6G2+WBht7lfIbf5YCG5JS4hunlfYbs5X6G7ZVnhu6U2Ibv5YKG+JH7hvnljIb75YiG/onphwDlhocClkmHA+WHhwblhIcI5YWHCeWKhwrljYcN5YuHEeWJhxLlg4cYkneHGuWUhxyWqIcl5ZKHKeWThzTljoc35ZCHO+WRhz/lj4dJkOSHS5hYh0zlmIdO5ZmHU+Wfh1WQSYdX5ZuHWeWeh1/llodg5ZWHY+Wgh2aJ2odo5ZyHauWhh27lnYd05ZqHdpKxh3jll4d/lIiHguWlh42XWoef5aSHouWjh6vlrIev5aaHs+Wuh7qXhoe75bGHveWoh8DlqYfE5a2HxuWwh8flr4fL5aeH0OWqh9Llu4fg5bSH7+Wyh/Lls4f25biH9+W5h/mKSYf7i2GH/uW3iAXloogN5baIDuW6iA/ltYgR5byIFeW+iBblvYgh5cCIIuW/iCPleYgn5cSIMeXBiDblwog55cOIO+XFiECMjIhC5ceIROXGiEaPT4hMjXOITZ+liFLlyIhTj3CIV4pYiFnlyYhbiXGIXY/ViF7lyohhjXSIYuXLiGOI34holVyIa+XMiHCQiohy5dOIdeXQiHeSj4h95dGIfuXOiH+L3IiB5c2IguXUiIiMVYiLkdyIjeXaiJLl1oiWkbOIl+XViJnl2Iie5c+IouXZiKTl24irlO2IruXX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ljKWaJY7kWqWP4iilkCRyZZC6JiWRJWNlkvom5ZM6JmWTY1+lk/ompZQjMCWW5XDllzonZZd6J+WXuiell/ooJZiiUCWY5B3lmSPnJZliteWZuihlmqUhpZs6KOWcIlBlnLoopZzksKWdZfLlnaTqZZ36JyWeJeklnqMr5Z9l3qWhYv3loaXspaIjEeWipHglovkQJaN6KSWjopLlo+Qj5aUinWWleimlpfop5aY6KWWmYyElpuN25acj+GWoIlClqOX15an6KmWqOeslqroqJaw6KyWseiqlrLoq5a06K2WtuiulreX6pa46K+WueiwlruQx5a8lLmWwJCdlsGK5ZbEl1mWxYnrlsaPV5bHjNmWyeizlsvospbMjpOWzei0ls7osZbRjkeW1ei4ltblq5bZmdSW25CXltzotpbil6OW45PvluiJSpbqkOGW6460lvCVtZbyiV+W9pfrlveXi5b56LmW+5NklwCO+ZcE6LqXBui7lweQa5cI6LyXCpfslw3ot5cO6L6XD+jAlxHov5cT6L2XFujBlxnowpcckZqXHonglyTow5cnlraXKujElzDoxZcymEmXOJ5Qlznoxpc96MeXPujIl0LozJdE6MmXRujKl0joy5dJ6M2XUpDCl1aW9ZdZkMOXXOjOl16U8Zdg6M+XYepyl2KWypdk6NCXZujRl2jo0pdpinaXa+jUl22QeJdx6NWXdIxDl3no1pd66NqXfOjYl4Ho2ZeEipOXhejXl4bo25eL6NyXjYjGl4/o3ZeQ6N6XmI/il5zo35egi2aXo+jil6bo4Zeo6OCXq+aRl62V2pez6OOXtOjkl8Po5ZfG6OaXyOjnl8vo6JfTitiX3Ojpl+3o6pfulEKX8ujsl/OJuZf16O+X9ujul/uJQ5f/i7+YAZXFmAKSuJgDjaCYBY2AmAaPh5gIkHuYDOjxmA/o8JgQl2GYEYrmmBKU0JgTk9qYF5CcmBiXzJgajHqYIej0mCTo85gslmqYLZOqmDSJb5g36PWYOOjymDuVcJg8l4qYPej2mEbo95hL6PmYTJHomE2KephOinuYT+j4mFSK55hVjLCYWIromFuTXphel96YZ4zamGvo+phv6PuYcOj8mHHpQJhz6UKYdOlBmKiVl5iq6UOYr+lEmLHpRZi26UaYw+lImMTpR5jG6UmY25TymNzjypjfkEiY4otRmOnpSpjr6UuY7ZmqmO6fWpjvlNGY8oj5mPSIuZj8jpSY/ZZPmP6P/JkD6UyZBZbdmQnpTZkKl3uZDIlhmRCOYJkS6U6ZE4nsmRTpT5kY6VCZHelSmR7pU5kg6VWZIelRmSTpVJkoitmZLOlWmS7pV5k96ViZPulZmULpWplF6VyZSelbmUvpXplM6WGZUOldmVHpX5lS6WCZVelimVeLwJmWjvGZl+ljmZjpZJmZjYGZpellmaiKXZmslG6Zrelmma7pZ5mzknmZtJPpmbzpaJnBlJ2ZxJHKmcWJd5nGi+yZyIvtmdCSk5nR6W2Z0ovumdWJ7ZnY6WyZ2+lqmd3pa5nf6WmZ4ul3me3pbpnu6W+Z8elwmfLpcZn46XOZ++lymf+PeJoB6XSaBel2mg6LUpoP6XWaEpGbmhOMsZoZ6XiaKJHLmivpeZowk6uaN+l6mj7pgJpA6X2aQul8mkPpfppF6XuaTemCmlXpgZpX6YSaWovBmlvpg5pf6YWaYumGmmTpiJpl6YeaaemJmmrpi5pr6YqaqI2cmq3pjJqw6Y2auIpbmrzpjprA6Y+axJCRms/pkJrR6ZGa0+mSmtTpk5rYjYKa3umUmt/plZri6Zaa4+mXmubpmJrqlK+a6+mamu2VRZru6Zua7+mZmvHpnZr06Zya9+memvvpn5sG6aCbGOmhmxrpopsf6aObIumkmyPppZsl6aabJ+mnmyjpqJsp6ambKumqmy7pq5sv6aybMZ9UmzLprZs74vabPItTm0GKQJtCjbCbQ+mvm0TprptFlqObTemxm07psptP6bCbUemzm1SWgptY6bSbWoubm2+YRJt06bWbg+m3m46IvJuR6bibkpWpm5PptpuW6bmbl+m6m5/pu5ug6bybqOm9m6qWjpurjkybrY34m66RTpu06b6buenBm8Dpv5vG6cKbyYzvm8rpwJvP6cOb0enEm9LpxZvU6cmb1o5Jm9uR4pvh6cqb4unHm+Ppxpvk6cib6Ix+m/Dpzpvx6c2b8unMm/WIsZwE6dicBunUnAjp1ZwJ6dGcCunXnAzp05wNioKcEJhrnBLp1pwT6dKcFOnQnBXpz5wb6dqcIendnCTp3Jwl6ducLZVonC7p2ZwviPGcMOnenDLp4Jw5io+cOunLnDuJVpw+6eKcRunhnEfp35xIkkycUpaQnFeX2Jxa6eOcYOnknGfp5Zx26eaceOnnnOWSuZzn6eic6ZS1nOvp7Zzs6emc8OnqnPOWUJz0lsKc9pPOnQPp7p0G6e+dB5O8nQjp7J0J6eudDomonRLp950V6fadG4mVnR/p9J0j6fOdJunxnSiKm50q6fCdK46wnSyJp507jYOdPun6nT/p+Z1B6fidROn1nUbp+51I6fydUOpEnVHqQ51Z6kWdXIlMnV3qQJ1e6kGdYI2UnWGWt51k6kKdbJZRnW/qSp1y6kadeupLnYfqSJ2J6kedj4x7nZrqTJ2k6k2dqepOnavqSZ2v6fKdsupPnbSS35246lOduupUnbvqUp3B6lGdwupXncTqUJ3G6lWdz+pWndPqWZ3Z6lid5upbne3qXJ3v6l2d8phonfjqWp35kemd+o3rnf3qXp4a6l+eG+pgnh7qYZ516mKeeIyynnnqY5596mSef46tnoHqZZ6I6maei+pnnozqaJ6R6muekuppnpOYW56V6mqel5ftnp3qbJ6fl9mepeptnqaUnp6p6m6equpwnq3qcZ646m+euY2NnrqWy567loOevJv1nr6fgJ6/lpuexImpnszqc57Ni2+ezup0ns/qdZ7Q6nae0o2VntTqd57Y4NKe2ZbZntuR4Z7c6nie3ep6nt7qeZ7g6nue5ep8nujqfZ7v6n6e9OqAnvbqgZ736oKe+eqDnvvqhJ786oWe/eqGnwfqh58I6oifDpNDnxOM258V6oqfIJFsnyHqi58s6oyfO5VAnz7qjZ9K6o6fS+JWn07m2J9P6OufUuqPn1TqkJ9f6pKfYOqTn2HqlJ9il+6fY+qRn2bqlZ9n6pafauqYn2zql59y6pqfduqbn3fqmZ+Nl7Sfleqcn5zqnZ+d4nOfoOqe/wGBSf8DgZT/BIGQ/wWBk/8GgZX/CIFp/wmBav8KgZb/C4F7/wyBQ/8OgUT/D4Fe/xCCT/8RglD/EoJR/xOCUv8UglP/FYJU/xaCVf8Xglb/GIJX/xmCWP8agUb/G4FH/xyBg/8dgYH/HoGE/x+BSP8ggZf/IYJg/yKCYf8jgmL/JIJj/yWCZP8mgmX/J4Jm/yiCZ/8pgmj/KoJp/yuCav8sgmv/LYJs/y6Cbf8vgm7/MIJv/zGCcP8ygnH/M4Jy/zSCc/81gnT/NoJ1/zeCdv84gnf/OYJ4/zqCef87gW3/PIFf/z2Bbv8+gU//P4FR/0CBTf9BgoH/QoKC/0OCg/9EgoT/RYKF/0aChv9Hgof/SIKI/0mCif9Kgor/S4KL/0yCjP9Ngo3/ToKO/0+Cj/9QgpD/UYKR/1KCkv9TgpP/VIKU/1WClf9Wgpb/V4KX/1iCmP9Zgpn/WoKa/1uBb/9cgWL/XYFw/2EAof9iAKL/YwCj/2QApP9lAKX/ZgCm/2cAp/9oAKj/aQCp/2oAqv9rAKv/bACs/20Arf9uAK7/bwCv/3AAsP9xALH/cgCy/3MAs/90ALT/dQC1/3YAtv93ALf/eAC4/3kAuf96ALr/ewC7/3wAvP99AL3/fgC+/38Av/+AAMD/gQDB/4IAwv+DAMP/hADE/4UAxf+GAMb/hwDH/4gAyP+JAMn/igDK/4sAy/+MAMz/jQDN/44Azv+PAM//kADQ/5EA0f+SANL/kwDT/5QA1P+VANX/lgDW/5cA1/+YANj/mQDZ/5oA2v+bANv/nADc/50A3f+eAN7/nwDf/+OBUP/lgY8=",
  7070
), Qe = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
function ze(s) {
  return /^[0-9]$/.test(s);
}
function _e(s) {
  return Qe.includes(s);
}
function $e(s) {
  try {
    const i = Oe(s);
    if (!Array.isArray(i) || i.length !== 2) return !1;
    const l = i[0] << 8 | i[1];
    return 33088 <= l && l <= 40956 || 57408 <= l && l <= 60351;
  } catch {
    return !1;
  }
}
function je(s) {
  return ze(s) ? "Numeric" : _e(s) ? "Alphanumeric" : $e(s) ? "Kanji" : "Byte";
}
function et(s) {
  const { value: i, level: l } = s, u = s.version ?? 0;
  try {
    const a = z(u, l), d = [];
    if (i.length > 0) {
      let Y = je(i[0]), J = i[0];
      for (let b = 1; b < i.length; b += 1) {
        const k = je(i[b]);
        if (k === Y) {
          J += i[b];
          continue;
        }
        d.push({ mode: Y, text: J }), Y = k, J = i[b];
      }
      d.push({ mode: Y, text: J });
    }
    for (const Y of d)
      Y.mode === "Kanji" ? (a.stringToBytes = Oe, a.addData(Y.text, "Kanji")) : Y.mode === "Byte" ? (a.stringToBytes = He, a.addData(Y.text, "Byte")) : a.addData(Y.text, Y.mode);
    a.make();
    const t = a.getModuleCount(), o = (t - 17) / 4;
    if (!Number.isInteger(o) || o < 1 || o > 40)
      throw new ne(
        "UNSUPPORTED_VERSION",
        `Versão inválida calculada a partir de moduleCount=${t}.`
      );
    const g = Array.from(
      { length: t },
      () => new Array(t).fill(!1)
    );
    for (let Y = 0; Y < t; Y += 1)
      for (let J = 0; J < t; J += 1)
        g[Y][J] = a.isDark(Y, J);
    return {
      matrix: g,
      version: o,
      size: t,
      level: l
    };
  } catch (a) {
    if (a instanceof ne)
      throw a;
    const d = a instanceof Error ? a.message : String(a);
    throw new ne("UNSUPPORTED_VERSION", d);
  }
}
function tt(s, i = {}) {
  if (!(i.allowEmpty ?? !1) && !s)
    throw new ne("INVALID_VALUE", "QRCode value não pode ser vazio.");
  const u = i.maxInputLength ?? 4096;
  if (s.length > u)
    throw new ne(
      "INPUT_TOO_LONG",
      `QRCode value excede o limite configurado (${u} caracteres).`
    );
  const a = i.level ?? "M", d = i.version;
  return et({
    value: s,
    level: a,
    version: d
  });
}
const ot = 100, te = /* @__PURE__ */ new Map();
function Je({ value: s, level: i }) {
  const l = i ?? "M";
  return re(() => {
    const a = `${l}::${s}`, d = te.get(a);
    if (d)
      return d;
    let t;
    try {
      t = tt(s, { level: l });
    } catch (o) {
      const g = o instanceof Error ? o : new Error(String(o));
      t = {
        matrix: [],
        version: 0,
        size: 0,
        level: l,
        error: g
      };
    }
    if (te.set(a, t), te.size > ot) {
      const o = te.keys().next().value;
      o && te.delete(o);
    }
    return t;
  }, [s, l]);
}
function le(s, i, l) {
  return Math.min(l, Math.max(i, s));
}
function se(s) {
  return !s || typeof s.ratio != "number" ? 0.35 : le(s.ratio, 0, 1);
}
function ke(s) {
  const i = le((s == null ? void 0 : s.inset) ?? 0, 0, 0.5), l = se(s == null ? void 0 : s.radius), u = le(
    (s == null ? void 0 : s.dotRadius) ?? ((s == null ? void 0 : s.shape) === "circle" ? 0.7 : 0.35),
    0,
    1
  ), a = (s == null ? void 0 : s.shape) ?? "square";
  return {
    shape: a === "square" ? "connectedSquare" : a,
    inset: i,
    radiusRatio: l,
    dotRadius: u
  };
}
function nt(s) {
  const { logo: i, moduleCount: l, quietZoneModules: u, backgroundColorDefault: a } = s, d = i.safeZone;
  if (!d)
    throw new Error("design.logo.safeZone é obrigatório quando logo estiver definido.");
  const t = d.paddingModules ?? 0, o = d.sizeModules + t * 2, g = d.shape ?? "rounded", Y = se(i.radius), J = u + l / 2, b = u + l / 2, k = g === "circle" ? o / 2 : Math.min(o / 2, o * Y), A = i.widthModules ?? d.sizeModules, F = J - A / 2, c = b - A / 2;
  return {
    src: i.src,
    alt: i.alt,
    cx: J,
    cy: b,
    holeShape: g,
    holeSize: o,
    holePadding: t,
    holeRadius: k,
    backgroundColor: i.backgroundColor ?? a,
    border: i.border,
    imageSize: A,
    imageX: F,
    imageY: c
  };
}
function rt(s) {
  return /^https?:\/\//i.test(s.trim());
}
function it(s) {
  const { x: i, y: l, logo: u } = s, a = i - u.cx, d = l - u.cy, t = u.holeSize / 2;
  return u.holeShape === "circle" ? a * a + d * d <= t * t : Math.abs(a) <= t && Math.abs(d) <= t;
}
function ye(s) {
  var W, y, x, S, C, M, w, q, Z, I;
  const { matrix: i, sizePx: l, marginModules: u, foregroundColor: a, backgroundColor: d, design: t } = s, o = i.length, g = ((W = t == null ? void 0 : t.quietZone) == null ? void 0 : W.modules) ?? u, Y = o + g * 2, J = Y === 0 ? 0 : l / Y, b = (t == null ? void 0 : t.backgroundColor) ?? ((y = t == null ? void 0 : t.quietZone) == null ? void 0 : y.color) ?? d, k = (t == null ? void 0 : t.foregroundColor) ?? a, A = ((x = t == null ? void 0 : t.shape) == null ? void 0 : x.kind) ?? "square", F = ((S = t == null ? void 0 : t.shape) == null ? void 0 : S.paddingModules) ?? 0, c = se((C = t == null ? void 0 : t.shape) == null ? void 0 : C.radius), B = A === "circle" ? (Y - F * 2) / 2 : Math.min(Y / 2, Y * c), P = ke(t == null ? void 0 : t.module), O = ke({
    ...(t == null ? void 0 : t.module) ?? {},
    ...(t == null ? void 0 : t.finder) ?? {}
  }), T = ((M = t == null ? void 0 : t.finder) == null ? void 0 : M.foregroundColor) ?? k, L = ((w = t == null ? void 0 : t.finder) == null ? void 0 : w.renderMode) ?? "modules", r = (q = t == null ? void 0 : t.quietZone) != null && q.cornerFrame && t.quietZone.cornerFrame.enabled !== !1 ? {
    color: t.quietZone.cornerFrame.color,
    widthModules: t.quietZone.cornerFrame.widthModules,
    lengthModules: t.quietZone.cornerFrame.lengthModules,
    offsetModules: t.quietZone.cornerFrame.offsetModules ?? 0,
    radius: se(t.quietZone.cornerFrame.radius),
    style: t.quietZone.cornerFrame.style ?? "solid"
  } : void 0, f = t != null && t.logo ? (() => {
    var X;
    if (!(!(((X = t.security) == null ? void 0 : X.allowRemoteLogoSrc) ?? !0) && rt(t.logo.src)))
      return nt({
        logo: t.logo,
        moduleCount: o,
        quietZoneModules: g,
        backgroundColorDefault: b
      });
  })() : void 0, m = [], e = [], n = 7, h = (R, X) => R < n && X < n || R >= o - n && X < n || R < n && X >= o - n, p = (R, X) => {
    var v;
    if (R < 0 || X < 0 || R >= o || X >= o || !((v = i[X]) != null && v[R]) || h(R, X) && L === "continuous") return !1;
    if (f) {
      const G = R + g, U = X + g, N = G + 0.5, _ = U + 0.5;
      if (it({ x: N, y: _, logo: f })) return !1;
    }
    return !0;
  };
  if (L === "continuous" && o >= n) {
    const R = [
      { x: 0, y: 0 },
      { x: o - n, y: 0 },
      { x: 0, y: o - n }
    ], X = Math.min(3.5, 7 * O.radiusRatio), E = le(X, 0, n / 2), v = 3, G = 2, U = le(Math.min(v / 2, v * O.radiusRatio), 0, v / 2);
    for (const N of R)
      e.push({
        x: N.x + g,
        y: N.y + g,
        size: n,
        color: T,
        outerRadius: E,
        innerOffset: G,
        innerSize: v,
        innerRadius: U
      });
  }
  for (let R = 0; R < o; R += 1)
    for (let X = 0; X < o; X += 1) {
      if (!p(X, R)) continue;
      const E = X + g, v = R + g, G = h(X, R), U = G ? O : P, N = G ? T : k, _ = U.inset, ae = 1 - _, Ae = U.shape === "rounded" ? Math.min(ae / 2, ae * U.radiusRatio) : 0, Ie = U.shape === "dot" || U.shape === "circle" ? ae * U.dotRadius / 2 : 0;
      m.push({
        x: E,
        y: v,
        color: N,
        shape: U.shape,
        inset: _,
        radiusRatio: U.radiusRatio,
        dotRadius: U.dotRadius,
        cornerRadius: Ae,
        r: Ie,
        w: ae,
        n: p(X, R - 1),
        e: p(X + 1, R),
        s: p(X, R + 1),
        wDir: p(X - 1, R)
      });
    }
  const j = (Z = t == null ? void 0 : t.quietZone) != null && Z.border ? {
    color: t.quietZone.border.color,
    widthModules: t.quietZone.border.widthModules,
    radius: (I = t.quietZone.border.radius) == null ? void 0 : I.ratio
  } : void 0;
  return {
    totalModules: Y,
    quietZoneModules: g,
    moduleCount: o,
    sizePx: l,
    moduleSizePx: J,
    backgroundColor: b,
    foregroundColor: k,
    shapeKind: A,
    shapeRadius: B,
    shapePaddingModules: F,
    frame: j,
    cornerFrame: r,
    modules: m,
    finderRings: e,
    logo: f
  };
}
function Re(s) {
  const { totalModules: i, offsetModules: l, lengthModules: u, radius: a } = s;
  return {
    topLeft: {
      h: { x1: l + u, y1: l, x2: l + a, y2: l },
      v: { x1: l, y1: l + u, x2: l, y2: l + a }
    },
    topRight: {
      h: { x1: i - l - u, y1: l, x2: i - l - a, y2: l },
      v: { x1: i - l, y1: l + u, x2: i - l, y2: l + a }
    },
    bottomLeft: {
      h: { x1: l + u, y1: i - l, x2: l + a, y2: i - l },
      v: { x1: l, y1: i - l - u, x2: l, y2: i - l - a }
    },
    bottomRight: {
      h: {
        x1: i - l - u,
        y1: i - l,
        x2: i - l - a,
        y2: i - l
      },
      v: {
        x1: i - l,
        y1: i - l - u,
        x2: i - l,
        y2: i - l - a
      }
    }
  };
}
function lt(s) {
  return `${Math.max(1, s * 2)} ${Math.max(1, s * 1.5)}`;
}
const Ve = {}, at = {
  default: Ve,
  rounded: {
    shape: { kind: "rounded", radius: { ratio: 0.16 } },
    module: { shape: "rounded", radius: { ratio: 0.35 }, inset: 0.12 },
    finder: { shape: "rounded", radius: { ratio: 0.35 } }
  },
  dots: {
    module: { shape: "dot", dotRadius: 0.86, inset: 0.08 },
    finder: { shape: "rounded", radius: { ratio: 0.32 } }
  },
  circleOutline: {
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#ffffff",
      border: { color: "#000000", widthModules: 0.6, radius: { ratio: 0.5 } }
    },
    module: { shape: "square", inset: 0 }
  },
  circleFilled: {
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#ffffff"
    },
    module: { shape: "square", inset: 0 }
  },
  circleOutlineInverted: {
    foregroundColor: "#ffffff",
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#000000",
      border: { color: "#ffffff", widthModules: 0.6, radius: { ratio: 0.5 } }
    },
    module: { shape: "square", inset: 0 }
  },
  circleFilledInverted: {
    foregroundColor: "#ffffff",
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#000000"
    },
    module: { shape: "square", inset: 0 }
  },
  connected: {
    module: { shape: "connectedSquircle", inset: 0.06 },
    // Menos arredondado nos cantos dos finders (evita “100% round”).
    finder: { renderMode: "continuous", shape: "rounded", radius: { ratio: 0.38 } }
  },
  connectedInverted: {
    foregroundColor: "#ffffff",
    backgroundColor: "#000000",
    module: { shape: "connectedSquircle", inset: 0.06 },
    finder: { renderMode: "continuous", shape: "rounded", radius: { ratio: 0.38 } }
  },
  connectedBlob: {
    module: { shape: "connectedBlob", inset: 0.08 }
  },
  frame: {
    module: { shape: "connectedSquircle", inset: 0.06 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: !0,
        color: "#000000",
        widthModules: 0.45,
        lengthModules: 3.2,
        offsetModules: 0.8,
        radius: { ratio: 0.3 },
        style: "solid"
      }
    }
  },
  frameInverted: {
    foregroundColor: "#ffffff",
    backgroundColor: "#000000",
    module: { shape: "connectedSquircle", inset: 0.06 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: !0,
        color: "#ffffff",
        widthModules: 0.45,
        lengthModules: 3.2,
        offsetModules: 0.8,
        radius: { ratio: 0.3 },
        style: "solid"
      }
    }
  },
  scanCornersDashed: {
    module: { shape: "connectedBlob", inset: 0.1 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: !0,
        color: "#000000",
        widthModules: 0.4,
        lengthModules: 3,
        offsetModules: 0.9,
        radius: { ratio: 0.25 },
        style: "dashed"
      }
    }
  },
  scanCornersDashedInverted: {
    foregroundColor: "#ffffff",
    backgroundColor: "#000000",
    module: { shape: "connectedBlob", inset: 0.1 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: !0,
        color: "#ffffff",
        widthModules: 0.4,
        lengthModules: 3,
        offsetModules: 0.9,
        radius: { ratio: 0.25 },
        style: "dashed"
      }
    }
  },
  tightSquares: {
    module: { shape: "square", inset: 0 }
  },
  finderRoundedStrong: {
    module: { shape: "rounded", inset: 0.12, radius: { ratio: 0.25 } },
    finder: { shape: "rounded", inset: 0, radius: { ratio: 0.85 } }
  }
};
function be(s) {
  return typeof s == "object" && s !== null && !Array.isArray(s);
}
function Xe(s, i) {
  if (!i) return s;
  const l = { ...s };
  for (const u of Object.keys(i)) {
    const a = i[u];
    if (a === void 0) continue;
    const d = l[u];
    if (be(d) && be(a)) {
      l[u] = Xe(
        d,
        a
      );
      continue;
    }
    l[u] = a;
  }
  return l;
}
function We(s, i) {
  var u, a, d;
  const l = { ...s };
  return l.foregroundColor = i, l.finder && (l.finder = { ...l.finder, foregroundColor: i }), (u = l.quietZone) != null && u.cornerFrame && (l.quietZone = {
    ...l.quietZone,
    cornerFrame: { ...l.quietZone.cornerFrame, color: i }
  }), (a = l.quietZone) != null && a.border && (l.quietZone = {
    ...l.quietZone,
    border: { ...l.quietZone.border, color: i }
  }), (d = l.logo) != null && d.border && (l.logo = { ...l.logo, border: { ...l.logo.border, color: i } }), l;
}
function ce(s, i, l) {
  if (s === "custom")
    return i && (l ? We(i, l) : i);
  const a = at[s ?? "default"] ?? Ve, d = Xe(a, i);
  return l ? We(d, l) : d;
}
const ut = ({
  value: s,
  size: i = 128,
  margin: l = 4,
  color: u,
  foregroundColor: a = "#000000",
  backgroundColor: d = "#ffffff",
  level: t = "M",
  variant: o,
  design: g,
  className: Y,
  style: J,
  "aria-label": b
}) => {
  var T;
  const { matrix: k, error: A } = Je({ value: s, level: t }), F = xe(null), [c, B] = Me(null), P = re(
    () => ce(o, g, u),
    [o, g, u]
  ), O = re(() => !k || k.length === 0 ? null : ye({
    matrix: k,
    sizePx: i,
    marginModules: l,
    foregroundColor: a,
    backgroundColor: d,
    design: P
  }), [k, i, l, a, d, P]);
  return de(() => {
    if (!(O != null && O.logo)) {
      B(null);
      return;
    }
    const L = O.logo.src;
    if (!L) {
      B(null);
      return;
    }
    let r = !0;
    const f = new Image();
    return f.crossOrigin = "anonymous", f.onload = () => {
      r && B(f);
    }, f.onerror = () => {
      r && B(null);
    }, f.src = L, () => {
      r = !1;
    };
  }, [(T = O == null ? void 0 : O.logo) == null ? void 0 : T.src]), de(() => {
    const L = F.current;
    if (!L) return;
    const r = L.getContext("2d");
    if (!r) return;
    if (L.width = i, L.height = i, k.length === 0) {
      r.fillStyle = d, r.fillRect(0, 0, i, i), r.strokeStyle = "#ef4444", r.lineWidth = 2, r.strokeRect(1, 1, i - 2, i - 2), A && (r.fillStyle = "#ef4444", r.font = `bold ${Math.max(10, Math.floor(i * 0.12))}px sans-serif`, r.textAlign = "center", r.textBaseline = "middle", r.fillText("QR erro", i / 2, i / 2));
      return;
    }
    if (!O) return;
    const f = O.moduleSizePx, m = (e, n, h, p, j) => {
      const W = Math.min(j, h / 2, p / 2);
      r.beginPath(), r.moveTo(e + W, n), r.arcTo(e + h, n, e + h, n + p, W), r.arcTo(e + h, n + p, e, n + p, W), r.arcTo(e, n + p, e, n, W), r.arcTo(e, n, e + h, n, W), r.closePath();
    };
    if (r.clearRect(0, 0, i, i), r.fillStyle = O.backgroundColor, O.shapeKind === "circle" && O.shapeRadius !== void 0) {
      const e = O.totalModules / 2 * f, n = O.totalModules / 2 * f;
      r.beginPath(), r.arc(e, n, O.shapeRadius * f, 0, Math.PI * 2), r.fill();
    } else O.shapeKind === "rounded" && O.shapeRadius !== void 0 ? (m(0, 0, O.totalModules * f, O.totalModules * f, O.shapeRadius * f), r.fill()) : r.fillRect(0, 0, i, i);
    if (r.save(), O.shapeKind === "circle" && O.shapeRadius !== void 0) {
      const e = O.shapeRadius * f, n = O.totalModules / 2 * f, h = O.totalModules / 2 * f;
      r.beginPath(), r.arc(n, h, e, 0, Math.PI * 2), r.clip();
    } else if (O.shapeKind === "rounded" && O.shapeRadius !== void 0) {
      const e = O.shapeRadius * f;
      m(0, 0, O.totalModules * f, O.totalModules * f, e), r.clip();
    }
    for (const e of O.finderRings) {
      const n = e.x * f, h = e.y * f, p = e.size * f, j = (e.size - 2) * f, W = e.innerSize * f;
      r.fillStyle = e.color, m(n, h, p, p, e.outerRadius * f), r.fill(), r.fillStyle = O.backgroundColor, m(n + f, h + f, j, j, Math.max(0, (e.outerRadius - 0.5) * f)), r.fill(), r.fillStyle = e.color, m(
        (e.x + e.innerOffset) * f,
        (e.y + e.innerOffset) * f,
        W,
        W,
        e.innerRadius * f
      ), r.fill();
    }
    for (const e of O.modules) {
      r.fillStyle = e.color;
      const n = e.x * f, h = e.y * f, p = e.inset / 2 * f;
      if (e.shape === "square") {
        r.fillRect(n + p, h + p, e.w * f, e.w * f);
        continue;
      }
      if (e.shape === "rounded") {
        m(n + p, h + p, e.w * f, e.w * f, e.cornerRadius * f), r.fill();
        continue;
      }
      if (e.shape === "connectedSquircle") {
        const W = e.x + e.inset / 2, y = e.y + e.inset / 2, x = (e.wDir ? W - 0.22 : W) * f, S = (e.n ? y - 0.22 : y) * f, C = (e.e ? W + e.w + 0.22 : W + e.w) * f, M = (e.s ? y + e.w + 0.22 : y + e.w) * f, w = C - x, q = M - S, I = 0.25 + 0.75 * (((e.n ? 1 : 0) + (e.e ? 1 : 0) + (e.s ? 1 : 0) + (e.wDir ? 1 : 0)) / 4);
        m(x, S, w, q, Math.min(w, q) * 0.32 * I), r.fill();
        continue;
      }
      if (e.shape === "connectedSquare") {
        const W = e.x + e.inset / 2, y = e.y + e.inset / 2, x = (e.wDir ? W - 0.22 : W) * f, S = (e.n ? y - 0.22 : y) * f, C = (e.e ? W + e.w + 0.22 : W + e.w) * f, M = (e.s ? y + e.w + 0.22 : y + e.w) * f, w = C - x, q = M - S;
        r.fillRect(x, S, w, q);
        continue;
      }
      if (e.shape === "connectedBlob") {
        const j = (e.x + 0.5) * f, W = (e.y + 0.5) * f, y = 0.34 * f;
        r.beginPath(), r.arc(j, W, y, 0, Math.PI * 2), r.fill(), e.e && r.fillRect(j, W - y * 0.55, 0.5 * f, y * 1.1), e.s && r.fillRect(j - y * 0.55, W, y * 1.1, 0.5 * f);
        continue;
      }
      r.beginPath(), r.arc((e.x + 0.5) * f, (e.y + 0.5) * f, e.r * f, 0, Math.PI * 2), r.fill();
    }
    if (O.logo) {
      const { logo: e } = O;
      if (r.fillStyle = e.backgroundColor, e.holeShape === "circle")
        r.beginPath(), r.arc(e.cx * f, e.cy * f, e.holeSize / 2 * f, 0, Math.PI * 2), r.fill();
      else {
        const n = (e.cx - e.holeSize / 2) * f, h = (e.cy - e.holeSize / 2) * f, p = e.holeSize * f, j = e.holeSize * f;
        m(n, h, p, j, e.holeShape === "rounded" ? e.holeRadius * f : 0), r.fill();
      }
      if (e.border) {
        if (r.strokeStyle = e.border.color, r.lineWidth = e.border.widthModules * f, r.beginPath(), e.holeShape === "circle")
          r.arc(e.cx * f, e.cy * f, e.holeSize / 2 * f, 0, Math.PI * 2);
        else {
          const n = (e.cx - e.holeSize / 2) * f, h = (e.cy - e.holeSize / 2) * f, p = e.holeSize * f, j = e.holeSize * f;
          m(n, h, p, j, e.holeShape === "rounded" ? e.holeRadius * f : 0);
        }
        r.stroke();
      }
      if (c) {
        const n = e.imageX * f, h = e.imageY * f, p = e.imageSize * f, j = e.imageSize * f, W = c.naturalWidth || c.width, y = c.naturalHeight || c.height;
        if (W > 0 && y > 0) {
          const x = W / y, S = p / j;
          let C = 0, M = 0, w = W, q = y;
          if (x > S ? (w = y * S, C = (W - w) / 2) : (q = W / S, M = (y - q) / 2), r.save(), e.holeShape === "circle")
            r.beginPath(), r.arc(e.cx * f, e.cy * f, e.holeSize / 2 * f, 0, Math.PI * 2), r.clip();
          else {
            const Z = (e.cx - e.holeSize / 2) * f, I = (e.cy - e.holeSize / 2) * f, R = e.holeSize * f, X = e.holeSize * f;
            m(Z, I, R, X, e.holeShape === "rounded" ? e.holeRadius * f : 0), r.clip();
          }
          r.drawImage(c, C, M, w, q, n, h, p, j), r.restore();
        }
      }
    }
    if (r.restore(), O.frame)
      if (r.strokeStyle = O.frame.color, r.lineWidth = O.frame.widthModules * f, O.shapeKind === "circle" && O.shapeRadius !== void 0) {
        const e = O.totalModules / 2 * f, n = O.totalModules / 2 * f;
        r.beginPath(), r.arc(e, n, Math.max(0, O.shapeRadius * f - r.lineWidth / 2), 0, Math.PI * 2), r.stroke();
      } else O.shapeKind === "rounded" && O.shapeRadius !== void 0 ? (m(0, 0, O.totalModules * f, O.totalModules * f, O.shapeRadius * f), r.stroke()) : r.strokeRect(0, 0, O.totalModules * f, O.totalModules * f);
    if (O.cornerFrame) {
      const e = O.cornerFrame;
      e.offsetModules * f, O.totalModules * f;
      const n = Re({
        totalModules: O.totalModules,
        offsetModules: e.offsetModules,
        lengthModules: e.lengthModules,
        radius: e.radius
      });
      r.save(), r.strokeStyle = e.color, r.lineWidth = e.widthModules * f, r.lineCap = "round", e.style === "dashed" ? r.setLineDash([Math.max(1, r.lineWidth * 2), Math.max(1, r.lineWidth * 1.5)]) : r.setLineDash([]);
      const h = (p, j, W, y) => {
        r.beginPath(), r.moveTo(p, j), r.lineTo(W, y), r.stroke();
      };
      h(
        n.topLeft.h.x1 * f,
        n.topLeft.h.y1 * f,
        n.topLeft.h.x2 * f,
        n.topLeft.h.y2 * f
      ), h(
        n.topLeft.v.x1 * f,
        n.topLeft.v.y1 * f,
        n.topLeft.v.x2 * f,
        n.topLeft.v.y2 * f
      ), h(
        n.topRight.h.x1 * f,
        n.topRight.h.y1 * f,
        n.topRight.h.x2 * f,
        n.topRight.h.y2 * f
      ), h(
        n.topRight.v.x1 * f,
        n.topRight.v.y1 * f,
        n.topRight.v.x2 * f,
        n.topRight.v.y2 * f
      ), h(
        n.bottomLeft.h.x1 * f,
        n.bottomLeft.h.y1 * f,
        n.bottomLeft.h.x2 * f,
        n.bottomLeft.h.y2 * f
      ), h(
        n.bottomLeft.v.x1 * f,
        n.bottomLeft.v.y1 * f,
        n.bottomLeft.v.x2 * f,
        n.bottomLeft.v.y2 * f
      ), h(
        n.bottomRight.h.x1 * f,
        n.bottomRight.h.y1 * f,
        n.bottomRight.h.x2 * f,
        n.bottomRight.h.y2 * f
      ), h(
        n.bottomRight.v.x1 * f,
        n.bottomRight.v.y1 * f,
        n.bottomRight.v.x2 * f,
        n.bottomRight.v.y2 * f
      ), r.restore();
    }
  }, [O, c, k.length, i, d, A]), /* @__PURE__ */ V.jsx(
    "canvas",
    {
      ref: F,
      role: "img",
      "aria-label": b ?? `QR code for: ${s}`,
      className: Y,
      style: J
    }
  );
}, st = ({
  value: s,
  size: i = 128,
  margin: l = 4,
  color: u,
  foregroundColor: a = "#000000",
  backgroundColor: d = "#ffffff",
  level: t = "M",
  variant: o,
  design: g,
  className: Y,
  style: J,
  "aria-label": b
}) => {
  var L;
  const { matrix: k, error: A } = Je({ value: s, level: t }), F = re(
    () => ce(o, g, u),
    [o, g, u]
  ), c = re(() => (k.length || 0) === 0 ? null : ye({
    matrix: k,
    sizePx: i,
    marginModules: l,
    foregroundColor: a,
    backgroundColor: d,
    design: F
  }), [k, i, l, a, d, F]);
  if (!c)
    return /* @__PURE__ */ V.jsxs(
      "svg",
      {
        role: "img",
        "aria-label": b ?? `QR code for: ${s}`,
        width: i,
        height: i,
        viewBox: `0 0 ${i} ${i}`,
        className: Y,
        style: J,
        children: [
          /* @__PURE__ */ V.jsx("rect", { x: 0, y: 0, width: i, height: i, fill: d }),
          /* @__PURE__ */ V.jsx("rect", { x: 1, y: 1, width: i - 2, height: i - 2, fill: "none", stroke: "#ef4444", strokeWidth: 2 }),
          A && /* @__PURE__ */ V.jsx(
            "text",
            {
              x: i / 2,
              y: i / 2,
              textAnchor: "middle",
              dominantBaseline: "middle",
              fill: "#ef4444",
              fontSize: Math.max(10, Math.floor(i * 0.12)),
              children: "QR erro"
            }
          )
        ]
      }
    );
  const B = Be().replace(/:/g, ""), P = `${B}-shape`, O = ((L = c.cornerFrame) == null ? void 0 : L.style) === "dashed" ? lt(c.cornerFrame.widthModules) : void 0, T = c.cornerFrame ? Re({
    totalModules: c.totalModules,
    offsetModules: c.cornerFrame.offsetModules,
    lengthModules: c.cornerFrame.lengthModules,
    radius: c.cornerFrame.radius
  }) : void 0;
  return /* @__PURE__ */ V.jsxs(
    "svg",
    {
      role: "img",
      "aria-label": b ?? `QR code for: ${s}`,
      width: i,
      height: i,
      viewBox: `0 0 ${c.totalModules} ${c.totalModules}`,
      className: Y,
      style: J,
      children: [
        c.shapeKind === "circle" && c.shapeRadius !== void 0 ? /* @__PURE__ */ V.jsx(
          "circle",
          {
            cx: c.totalModules / 2,
            cy: c.totalModules / 2,
            r: c.shapeRadius,
            fill: c.backgroundColor
          }
        ) : c.shapeKind === "rounded" && c.shapeRadius !== void 0 ? /* @__PURE__ */ V.jsx(
          "rect",
          {
            x: 0,
            y: 0,
            width: c.totalModules,
            height: c.totalModules,
            rx: c.shapeRadius,
            ry: c.shapeRadius,
            fill: c.backgroundColor
          }
        ) : /* @__PURE__ */ V.jsx("rect", { x: 0, y: 0, width: c.totalModules, height: c.totalModules, fill: c.backgroundColor }),
        c.frame && (c.shapeKind === "circle" && c.shapeRadius !== void 0 ? /* @__PURE__ */ V.jsx(
          "circle",
          {
            cx: c.totalModules / 2,
            cy: c.totalModules / 2,
            r: Math.max(0, c.shapeRadius - c.frame.widthModules / 2),
            fill: "none",
            stroke: c.frame.color,
            strokeWidth: c.frame.widthModules
          }
        ) : /* @__PURE__ */ V.jsx(
          "rect",
          {
            x: 0,
            y: 0,
            width: c.totalModules,
            height: c.totalModules,
            fill: "none",
            stroke: c.frame.color,
            strokeWidth: c.frame.widthModules,
            rx: c.frame.radius,
            ry: c.frame.radius
          }
        )),
        c.cornerFrame && /* @__PURE__ */ V.jsx(
          "g",
          {
            fill: "none",
            stroke: c.cornerFrame.color,
            strokeWidth: c.cornerFrame.widthModules,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeDasharray: O,
            children: T && /* @__PURE__ */ V.jsxs(V.Fragment, { children: [
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.topLeft.h.x1} ${T.topLeft.h.y1} H ${T.topLeft.h.x2}` }),
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.topLeft.v.x1} ${T.topLeft.v.y1} V ${T.topLeft.v.y2}` }),
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.topRight.h.x1} ${T.topRight.h.y1} H ${T.topRight.h.x2}` }),
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.topRight.v.x1} ${T.topRight.v.y1} V ${T.topRight.v.y2}` }),
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.bottomLeft.h.x1} ${T.bottomLeft.h.y1} H ${T.bottomLeft.h.x2}` }),
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.bottomLeft.v.x1} ${T.bottomLeft.v.y1} V ${T.bottomLeft.v.y2}` }),
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.bottomRight.h.x1} ${T.bottomRight.h.y1} H ${T.bottomRight.h.x2}` }),
              /* @__PURE__ */ V.jsx("path", { d: `M ${T.bottomRight.v.x1} ${T.bottomRight.v.y1} V ${T.bottomRight.v.y2}` })
            ] })
          }
        ),
        /* @__PURE__ */ V.jsx("defs", { children: /* @__PURE__ */ V.jsx("clipPath", { id: P, children: c.shapeKind === "circle" && c.shapeRadius !== void 0 ? /* @__PURE__ */ V.jsx("circle", { cx: c.totalModules / 2, cy: c.totalModules / 2, r: c.shapeRadius }) : c.shapeKind === "rounded" && c.shapeRadius !== void 0 ? /* @__PURE__ */ V.jsx(
          "rect",
          {
            x: 0,
            y: 0,
            width: c.totalModules,
            height: c.totalModules,
            rx: c.shapeRadius,
            ry: c.shapeRadius
          }
        ) : /* @__PURE__ */ V.jsx("rect", { x: 0, y: 0, width: c.totalModules, height: c.totalModules }) }) }),
        /* @__PURE__ */ V.jsxs("g", { clipPath: `url(#${P})`, children: [
          c.finderRings.map((r, f) => /* @__PURE__ */ V.jsxs("g", { children: [
            /* @__PURE__ */ V.jsx(
              "rect",
              {
                x: r.x,
                y: r.y,
                width: r.size,
                height: r.size,
                rx: r.outerRadius,
                ry: r.outerRadius,
                fill: r.color
              }
            ),
            /* @__PURE__ */ V.jsx(
              "rect",
              {
                x: r.x + 1,
                y: r.y + 1,
                width: r.size - 2,
                height: r.size - 2,
                rx: Math.max(0, r.outerRadius - 0.5),
                ry: Math.max(0, r.outerRadius - 0.5),
                fill: c.backgroundColor
              }
            ),
            /* @__PURE__ */ V.jsx(
              "rect",
              {
                x: r.x + r.innerOffset,
                y: r.y + r.innerOffset,
                width: r.innerSize,
                height: r.innerSize,
                rx: r.innerRadius,
                ry: r.innerRadius,
                fill: r.color
              }
            )
          ] }, `finder-${r.x}-${r.y}-${f}`)),
          c.modules.map((r) => {
            const f = r.x + r.inset / 2, m = r.y + r.inset / 2;
            if (r.shape === "square")
              return /* @__PURE__ */ V.jsx(
                "rect",
                {
                  x: f,
                  y: m,
                  width: r.w,
                  height: r.w,
                  fill: r.color
                },
                `m-${r.x}-${r.y}`
              );
            if (r.shape === "rounded")
              return /* @__PURE__ */ V.jsx(
                "rect",
                {
                  x: f,
                  y: m,
                  width: r.w,
                  height: r.w,
                  rx: r.cornerRadius,
                  ry: r.cornerRadius,
                  fill: r.color
                },
                `m-${r.x}-${r.y}`
              );
            if (r.shape === "connectedSquircle") {
              const n = r.wDir ? f - 0.22 : f, h = r.n ? m - 0.22 : m, p = r.e ? f + r.w + 0.22 : f + r.w, j = r.s ? m + r.w + 0.22 : m + r.w, W = p - n, y = j - h, S = 0.25 + 0.75 * (((r.n ? 1 : 0) + (r.e ? 1 : 0) + (r.s ? 1 : 0) + (r.wDir ? 1 : 0)) / 4), C = Math.min(W, y) * 0.32 * S;
              return /* @__PURE__ */ V.jsx(
                "rect",
                {
                  x: n,
                  y: h,
                  width: W,
                  height: y,
                  rx: C,
                  ry: C,
                  fill: r.color
                },
                `m-${r.x}-${r.y}`
              );
            }
            if (r.shape === "connectedSquare") {
              const n = r.wDir ? f - 0.22 : f, h = r.n ? m - 0.22 : m, p = r.e ? f + r.w + 0.22 : f + r.w, j = r.s ? m + r.w + 0.22 : m + r.w, W = p - n, y = j - h;
              return /* @__PURE__ */ V.jsx(
                "rect",
                {
                  x: n,
                  y: h,
                  width: W,
                  height: y,
                  fill: r.color
                },
                `m-${r.x}-${r.y}`
              );
            }
            return r.shape === "connectedBlob" ? /* @__PURE__ */ V.jsxs("g", { fill: r.color, children: [
              /* @__PURE__ */ V.jsx("circle", { cx: r.x + 0.5, cy: r.y + 0.5, r: 0.34 }),
              r.e ? /* @__PURE__ */ V.jsx("rect", { x: r.x + 0.5, y: r.y + 0.5 - 0.34 * 0.55, width: 0.5, height: 0.34 * 1.1 }) : null,
              r.s ? /* @__PURE__ */ V.jsx("rect", { x: r.x + 0.5 - 0.34 * 0.55, y: r.y + 0.5, width: 0.34 * 1.1, height: 0.5 }) : null
            ] }, `m-${r.x}-${r.y}`) : /* @__PURE__ */ V.jsx("circle", { cx: r.x + 0.5, cy: r.y + 0.5, r: r.r, fill: r.color }, `m-${r.x}-${r.y}`);
          })
        ] }),
        c.logo && /* @__PURE__ */ V.jsxs(V.Fragment, { children: [
          c.logo.holeShape === "circle" ? /* @__PURE__ */ V.jsx("circle", { cx: c.logo.cx, cy: c.logo.cy, r: c.logo.holeSize / 2, fill: c.logo.backgroundColor }) : /* @__PURE__ */ V.jsx(
            "rect",
            {
              x: c.logo.cx - c.logo.holeSize / 2,
              y: c.logo.cy - c.logo.holeSize / 2,
              width: c.logo.holeSize,
              height: c.logo.holeSize,
              fill: c.logo.backgroundColor,
              rx: c.logo.holeShape === "rounded" ? c.logo.holeRadius : 0,
              ry: c.logo.holeShape === "rounded" ? c.logo.holeRadius : 0
            }
          ),
          c.logo.border && (c.logo.holeShape === "circle" ? /* @__PURE__ */ V.jsx(
            "circle",
            {
              cx: c.logo.cx,
              cy: c.logo.cy,
              r: c.logo.holeSize / 2,
              fill: "none",
              stroke: c.logo.border.color,
              strokeWidth: c.logo.border.widthModules
            }
          ) : /* @__PURE__ */ V.jsx(
            "rect",
            {
              x: c.logo.cx - c.logo.holeSize / 2,
              y: c.logo.cy - c.logo.holeSize / 2,
              width: c.logo.holeSize,
              height: c.logo.holeSize,
              fill: "none",
              stroke: c.logo.border.color,
              strokeWidth: c.logo.border.widthModules,
              rx: c.logo.holeShape === "rounded" ? c.logo.holeRadius : 0,
              ry: c.logo.holeShape === "rounded" ? c.logo.holeRadius : 0
            }
          )),
          /* @__PURE__ */ V.jsx("defs", { children: /* @__PURE__ */ V.jsx("clipPath", { id: B, children: c.logo.holeShape === "circle" ? /* @__PURE__ */ V.jsx("circle", { cx: c.logo.cx, cy: c.logo.cy, r: c.logo.holeSize / 2 }) : /* @__PURE__ */ V.jsx(
            "rect",
            {
              x: c.logo.cx - c.logo.holeSize / 2,
              y: c.logo.cy - c.logo.holeSize / 2,
              width: c.logo.holeSize,
              height: c.logo.holeSize,
              rx: c.logo.holeShape === "rounded" ? c.logo.holeRadius : 0,
              ry: c.logo.holeShape === "rounded" ? c.logo.holeRadius : 0
            }
          ) }) }),
          /* @__PURE__ */ V.jsx(
            "image",
            {
              href: c.logo.src,
              x: c.logo.imageX,
              y: c.logo.imageY,
              width: c.logo.imageSize,
              height: c.logo.imageSize,
              preserveAspectRatio: "xMidYMid slice",
              clipPath: `url(#${B})`
            }
          )
        ] })
      ]
    }
  );
}, dt = (s) => {
  const { type: i = "svg", variant: l, design: u, color: a, ...d } = s, t = ce(l, u, a), o = {
    ...d,
    color: a,
    design: t
  };
  return i === "canvas" ? /* @__PURE__ */ V.jsx(ut, { ...o }) : /* @__PURE__ */ V.jsx(st, { ...o });
};
export {
  dt as QRCode,
  at as QR_CODE_VARIANT_PRESETS,
  ce as resolveQRCodeDesign,
  Je as useQRCode
};
