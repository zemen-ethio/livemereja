(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 411382, 722219, e => {
    "use strict";
    let t, n, r, i, o, a, s, u, l, c;

    function d(e) {
        return e
    }

    function p(e) {
        return e
    }

    function f() {
        return e => e
    }

    function h(e) {}

    function m(e) {
        throw Error("Unexpected value in exhaustive check")
    }

    function g(e) {}

    function v(e) {
        let t = Object.values(e).filter(e => "number" == typeof e);
        return Object.entries(e).filter(([e, n]) => -1 === t.indexOf(+e)).map(([e, t]) => t)
    }

    function y(e, t = "|") {
        return e.map(e => q(e)).join(t)
    }

    function _(e, t) {
        return "bigint" == typeof t ? t.toString() : t
    }

    function b(e) {
        return {
            get value() {
                {
                    let t = e();
                    return Object.defineProperty(this, "value", {
                        value: t
                    }), t
                }
            }
        }
    }

    function z(e) {
        return null == e
    }

    function w(e) {
        let t = +!!e.startsWith("^"),
            n = e.endsWith("$") ? e.length - 1 : e.length;
        return e.slice(t, n)
    }

    function k(e, t) {
        let n = e / t,
            r = Math.round(n),
            i = 4 * Number.EPSILON * Math.max(Math.abs(n), 1);
        return Math.abs(n - r) < i ? 0 : n - r
    }
    e.s(["BIGINT_FORMAT_RANGES", () => H, "CONSTANT_CATCH", () => eE, "Class", () => e$, "NUMBER_FORMAT_RANGES", () => X, "aborted", () => eo, "allowsEval", () => R, "assert", () => g, "assertEqual", () => d, "assertIs", () => h, "assertNever", () => m, "assertNotEqual", () => p, "assignProp", () => S, "attachSchema", () => el, "base64ToUint8Array", () => ey, "base64urlToUint8Array", () => eb, "cached", () => b, "captureStackTrace", () => N, "cleanEnum", () => ev, "cleanRegex", () => w, "clone", () => V, "cloneDef", () => A, "codePointLength", () => ef, "constantCatch", () => eT, "createTransparentProxy", () => W, "defineLazy", () => O, "defineLazyInternal", () => eZ, "esc", () => T, "escapeRegex", () => B, "explicitlyAborted", () => ea, "extend", () => ee, "finalizeIssue", () => ec, "floatSafeRemainder", () => k, "getElementAtPath", () => Z, "getEnumValues", () => v, "getLengthableOrigin", () => eh, "getParsedType", () => U, "getSizableOrigin", () => ed, "hexToUint8Array", () => ew, "hide", () => eS, "installLazyProp", () => ej, "isObject", () => F, "isPlainObject", () => D, "issue", () => eg, "joinValues", () => y, "jsonStringifyReplacer", () => _, "members", () => eO, "merge", () => en, "mergeDefs", () => P, "normalizeParams", () => K, "nullish", () => z, "numKeys", () => M, "objectClone", () => x, "omit", () => Q, "optionalKeys", () => G, "own", () => ex, "parsedType", () => em, "partial", () => er, "pick", () => Y, "prefixIssues", () => es, "primitiveTypes", () => L, "promiseAllObject", () => j, "propertyKeyTypes", () => J, "randomString", () => E, "required", () => ei, "safeExtend", () => et, "shallowClone", () => C, "slugify", () => I, "stringifyPrimitive", () => q, "toZod", () => f, "uint8ArrayToBase64", () => e_, "uint8ArrayToBase64url", () => ez, "uint8ArrayToHex", () => ek, "unwrapMessage", () => eu], 922143);
    let $ = Symbol("evaluating");

    function O(e, t, n) {
        let r;
        Object.defineProperty(e, t, {
            get() {
                if (r !== $) return void 0 === r && (r = $, r = n()), r
            },
            set(n) {
                Object.defineProperty(e, t, {
                    value: n
                })
            },
            configurable: !0
        })
    }

    function x(e) {
        return Object.create(Object.getPrototypeOf(e), Object.getOwnPropertyDescriptors(e))
    }

    function S(e, t, n) {
        Object.defineProperty(e, t, {
            value: n,
            writable: !0,
            enumerable: !0,
            configurable: !0
        })
    }

    function P(...e) {
        let t = {};
        for (let n of e) Object.assign(t, Object.getOwnPropertyDescriptors(n));
        return Object.defineProperties({}, t)
    }

    function A(e) {
        return P(e._zod.def)
    }

    function Z(e, t) {
        return t ? t.reduce((e, t) => e ? .[t], e) : e
    }

    function j(e) {
        let t = Object.keys(e);
        return Promise.all(t.map(t => e[t])).then(e => {
            let n = {};
            for (let r = 0; r < t.length; r++) n[t[r]] = e[r];
            return n
        })
    }

    function E(e = 10) {
        let t = "abcdefghijklmnopqrstuvwxyz",
            n = "";
        for (let r = 0; r < e; r++) n += t[Math.floor(Math.random() * t.length)];
        return n
    }

    function T(e) {
        return JSON.stringify(e)
    }

    function I(e) {
        return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "")
    }
    let N = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};

    function F(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e)
    }
    let R = b(() => {
        if (eC.jitless || "u" > typeof navigator && navigator ? .userAgent ? .includes("Cloudflare")) return !1;
        try {
            return Function(""), !0
        } catch (e) {
            return !1
        }
    });

    function D(e) {
        if (!1 === F(e)) return !1;
        let t = e.constructor;
        if (void 0 === t || "function" != typeof t) return !0;
        let n = t.prototype;
        return !1 !== F(n) && !1 !== Object.prototype.hasOwnProperty.call(n, "isPrototypeOf")
    }

    function C(e) {
        return D(e) ? { ...e
        } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e
    }

    function M(e) {
        let t = 0;
        for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t++;
        return t
    }
    let U = e => {
            let t = typeof e;
            switch (t) {
                case "undefined":
                    return "undefined";
                case "string":
                    return "string";
                case "number":
                    return Number.isNaN(e) ? "nan" : "number";
                case "boolean":
                    return "boolean";
                case "function":
                    return "function";
                case "bigint":
                    return "bigint";
                case "symbol":
                    return "symbol";
                case "object":
                    if (Array.isArray(e)) return "array";
                    if (null === e) return "null";
                    if (e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch) return "promise";
                    if ("u" > typeof Map && e instanceof Map) return "map";
                    if ("u" > typeof Set && e instanceof Set) return "set";
                    if ("u" > typeof Date && e instanceof Date) return "date";
                    if ("u" > typeof File && e instanceof File) return "file";
                    return "object";
                default:
                    throw Error(`Unknown data type: ${t}`)
            }
        },
        J = new Set(["string", "number", "symbol"]),
        L = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);

    function B(e) {
        return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function V(e, t, n) {
        let r = new e._zod.constr(t ? ? e._zod.def);
        return (!t || n ? .parent) && (r._zod.parent = e), r
    }

    function K(e) {
        if (!e) return {};
        if ("string" == typeof e) return {
            error: () => e
        };
        if (e ? .message !== void 0) {
            if (e ? .error !== void 0) throw Error("Cannot specify both `message` and `error` params");
            e.error = e.message
        }
        return (delete e.message, "string" == typeof e.error) ? { ...e,
            error: () => e.error
        } : e
    }

    function W(e) {
        let t;
        return new Proxy({}, {
            get: (n, r, i) => (t ? ? (t = e()), Reflect.get(t, r, i)),
            set: (n, r, i, o) => (t ? ? (t = e()), Reflect.set(t, r, i, o)),
            has: (n, r) => (t ? ? (t = e()), Reflect.has(t, r)),
            deleteProperty: (n, r) => (t ? ? (t = e()), Reflect.deleteProperty(t, r)),
            ownKeys: n => (t ? ? (t = e()), Reflect.ownKeys(t)),
            getOwnPropertyDescriptor: (n, r) => (t ? ? (t = e()), Reflect.getOwnPropertyDescriptor(t, r)),
            defineProperty: (n, r, i) => (t ? ? (t = e()), Reflect.defineProperty(t, r, i))
        })
    }

    function q(e) {
        return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`
    }

    function G(e) {
        return Object.keys(e).filter(t => void 0 !== e[t]._zod.optin && "optional" === e[t]._zod.optout)
    }
    let X = {
            safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
            int32: [-0x80000000, 0x7fffffff],
            uint32: [0, 0xffffffff],
            float32: [-34028234663852886e22, 34028234663852886e22],
            float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
        },
        H = {
            int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
            uint64: [BigInt(0), BigInt("18446744073709551615")]
        };

    function Y(e, t) {
        let n = e._zod.def,
            r = n.checks;
        if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
        let i = P(e._zod.def, {
            get shape() {
                let e = {};
                for (let r of Reflect.ownKeys(t)) {
                    if (!Object.prototype.hasOwnProperty.call(n.shape, r)) throw Error(`Unrecognized key: "${String(r)}"`);
                    t[r] && S(e, r, n.shape[r])
                }
                return S(this, "shape", e), e
            },
            checks: []
        });
        return V(e, i)
    }

    function Q(e, t) {
        let n = e._zod.def,
            r = n.checks;
        if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
        let i = P(e._zod.def, {
            get shape() {
                let r = { ...e._zod.def.shape
                };
                for (let e of Reflect.ownKeys(t)) {
                    if (!Object.prototype.hasOwnProperty.call(n.shape, e)) throw Error(`Unrecognized key: "${String(e)}"`);
                    t[e] && delete r[e]
                }
                return S(this, "shape", r), r
            },
            checks: []
        });
        return V(e, i)
    }

    function ee(e, t) {
        if (!D(t)) throw Error("Invalid input to extend: expected a plain object");
        let n = e._zod.def.checks;
        if (n && n.length > 0) {
            let n = e._zod.def.shape;
            for (let e of Reflect.ownKeys(t))
                if (void 0 !== Object.getOwnPropertyDescriptor(n, e)) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")
        }
        let r = P(e._zod.def, {
            get shape() {
                let n = { ...e._zod.def.shape,
                    ...t
                };
                return S(this, "shape", n), n
            }
        });
        return V(e, r)
    }

    function et(e, t) {
        if (!D(t)) throw Error("Invalid input to safeExtend: expected a plain object");
        let n = P(e._zod.def, {
            get shape() {
                let n = { ...e._zod.def.shape,
                    ...t
                };
                return S(this, "shape", n), n
            }
        });
        return V(e, n)
    }

    function en(e, t) {
        if (!t ? ._zod ? .def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
        if (e._zod.def.checks ? .length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
        let n = P(e._zod.def, {
            get shape() {
                let n = { ...e._zod.def.shape,
                    ...t._zod.def.shape
                };
                return S(this, "shape", n), n
            },
            get catchall() {
                return t._zod.def.catchall
            },
            checks: t._zod.def.checks ? ? []
        });
        return V(e, n)
    }

    function er(e, t, n, r = "partial") {
        let i = t._zod.def.checks;
        if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
        let o = P(t._zod.def, {
            get shape() {
                let r = t._zod.def.shape,
                    i = { ...r
                    };
                if (n)
                    for (let t of Reflect.ownKeys(n)) {
                        if (!Object.prototype.hasOwnProperty.call(r, t)) throw Error(`Unrecognized key: "${String(t)}"`);
                        n[t] && (i[t] = e ? new e({
                            type: "optional",
                            innerType: r[t]
                        }) : r[t])
                    } else
                        for (let t of Reflect.ownKeys(r)) i[t] = e ? new e({
                            type: "optional",
                            innerType: r[t]
                        }) : r[t];
                return S(this, "shape", i), i
            },
            checks: []
        });
        return V(t, o)
    }

    function ei(e, t, n) {
        let r = P(t._zod.def, {
            get shape() {
                let r = t._zod.def.shape,
                    i = { ...r
                    };
                if (n)
                    for (let t of Reflect.ownKeys(n)) {
                        if (!Object.prototype.hasOwnProperty.call(i, t)) throw Error(`Unrecognized key: "${String(t)}"`);
                        n[t] && (i[t] = new e({
                            type: "nonoptional",
                            innerType: r[t]
                        }))
                    } else
                        for (let t of Reflect.ownKeys(r)) i[t] = new e({
                            type: "nonoptional",
                            innerType: r[t]
                        });
                return S(this, "shape", i), i
            }
        });
        return V(t, r)
    }

    function eo(e, t = 0) {
        if (!0 === e.aborted) return !0;
        for (let n = t; n < e.issues.length; n++)
            if (e.issues[n] ? .continue !== !0) return !0;
        return !1
    }

    function ea(e, t = 0) {
        if (!0 === e.aborted) return !0;
        for (let n = t; n < e.issues.length; n++)
            if (e.issues[n] ? .continue === !1) return !0;
        return !1
    }

    function es(e, t) {
        return t.map(t => (t.path ? ? (t.path = []), t.path.unshift(e), t))
    }

    function eu(e) {
        return "string" == typeof e ? e : e ? .message
    }

    function el(e, t, n) {
        var r;
        for (let i = t; i < e.length; i++)(r = e[i]).schema ? ? (r.schema = n)
    }

    function ec(e, t, n) {
        let r = e.inst ? ._zod ? .traits;
        r ? .has("$ZodType") && (r.has("$ZodCheck") ? e.schema ? ? (e.schema = e.inst) : e.schema = e.inst);
        let i = e.schema !== e.inst ? e.schema ? ._zod.def ? .error : void 0,
            o = e.message ? e.message : eu(e.inst ? ._zod.def ? .error ? .(e)) ? ? eu(i ? .(e)) ? ? eu(t ? .error ? .(e)) ? ? eu(n.customError ? .(e)) ? ? eu(n.localeError ? .(e)) ? ? "Invalid input",
            {
                inst: a,
                schema: s,
                continue: u,
                input: l,
                ...c
            } = e;
        return c.path ? ? (c.path = []), c.message = o, t ? .reportInput && (c.input = l), c
    }

    function ed(e) {
        return e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof File ? "file" : "unknown"
    }
    let ep = /[\uD800-\uDBFF]/;

    function ef(e) {
        let t = e.length;
        if (!ep.test(e)) return t;
        let n = t;
        for (let r = 0; r < t - 1; r++)(64512 & e.charCodeAt(r)) == 55296 && (64512 & e.charCodeAt(r + 1)) == 56320 && (n--, r++);
        return n
    }

    function eh(e) {
        return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown"
    }

    function em(e) {
        let t = typeof e;
        switch (t) {
            case "number":
                return Number.isNaN(e) ? "nan" : "number";
            case "object":
                if (null === e) return "null";
                if (Array.isArray(e)) return "array";
                if (e && Object.getPrototypeOf(e) !== Object.prototype && "constructor" in e && e.constructor) return e.constructor.name
        }
        return t
    }

    function eg(...e) {
        let [t, n, r] = e;
        return "string" == typeof t ? {
            message: t,
            code: "custom",
            input: n,
            inst: r
        } : { ...t
        }
    }

    function ev(e) {
        return Object.entries(e).filter(([e, t]) => Number.isNaN(Number.parseInt(e, 10))).map(e => e[1])
    }

    function ey(e) {
        let t = atob(e),
            n = new Uint8Array(t.length);
        for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
        return n
    }

    function e_(e) {
        let t = "";
        for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
        return btoa(t)
    }

    function eb(e) {
        let t = e.replace(/-/g, "+").replace(/_/g, "/"),
            n = "=".repeat((4 - t.length % 4) % 4);
        return ey(t + n)
    }

    function ez(e) {
        return e_(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "")
    }

    function ew(e) {
        let t = e.replace(/^0x/, "");
        if (t.length % 2 != 0) throw Error("Invalid hex string length");
        let n = new Uint8Array(t.length / 2);
        for (let e = 0; e < t.length; e += 2) n[e / 2] = Number.parseInt(t.slice(e, e + 2), 16);
        return n
    }

    function ek(e) {
        return Array.from(e).map(e => e.toString(16).padStart(2, "0")).join("")
    }
    class e$ {
        constructor(...e) {}
    }

    function eO(e, t) {
        for (let n in t) {
            let r = Object.getOwnPropertyDescriptor(t, n);
            r.get ? Object.defineProperty(e, n, { ...r,
                enumerable: !1
            }) : function(e, t, n) {
                Object.defineProperty(e, t, {
                    configurable: !0,
                    get() {
                        return this == null ? n : ex(this, t, n.bind(this))
                    },
                    set(e) {
                        ex(this, t, e)
                    }
                })
            }(e, n, r.value)
        }
    }

    function ex(e, t, n, r = !0) {
        return Object.defineProperty(e, t, {
            configurable: !0,
            writable: !0,
            enumerable: r,
            value: n
        }), n
    }

    function eS(e, t, n) {
        return ex(e, t, n, !1)
    }
    let eP = !1,
        eA = {
            configurable: !0,
            get() {
                eP = !0
            }
        };

    function eZ(e, n, r) {
        let i = Object.getPrototypeOf(e._zod);
        if (n in i && t !== e._zod) {
            t = void 0;
            return
        }
        t = e._zod, Object.defineProperty(i, n, {
            configurable: !0,
            get() {
                Object.defineProperty(this, n, eA);
                let e = eP;
                eP = !1;
                try {
                    let t = r(this);
                    return eP ? delete this[n] : Object.defineProperty(this, n, {
                        configurable: !0,
                        writable: !0,
                        value: t
                    }), eP = eP || e, t
                } catch (t) {
                    throw delete this[n], eP = eP || e, t
                }
            },
            set(e) {
                Object.defineProperty(this, n, {
                    configurable: !0,
                    writable: !0,
                    value: e
                })
            }
        })
    }

    function ej(e, t, n, r) {
        let i, o = t in (i = Object.getPrototypeOf(e)) ? void 0 : i;
        o && Object.defineProperty(o, t, {
            configurable: !0,
            get() {
                let e = {
                    configurable: !0,
                    writable: !0,
                    enumerable: r,
                    value: void 0
                };
                return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value
            },
            set(e) {
                Object.defineProperty(this, t, {
                    configurable: !0,
                    writable: !0,
                    enumerable: r,
                    value: e
                })
            }
        })
    }
    let eE = "~constantCatch";

    function eT(e) {
        let t = () => e;
        return t[eE] = !0, t
    }
    let eI = {
            value: void 0,
            enumerable: !1
        },
        eN = "captureStackTrace" in Error ? Error : null;

    function eF(e, t, n, r) {
        function i(e) {
            this.def = e, this.constr = l, this.traits = new Set
        }
        i.prototype = {};
        let o = n && new WeakSet;

        function a(r, a) {
            if (!r._zod) {
                eI.value = new i(a);
                try {
                    Object.defineProperty(r, "_zod", eI)
                } finally {
                    eI.value = void 0
                }
            }
            if (r._zod.traits.has(e)) return;
            if (r._zod.traits.add(e), t(r, a), o) {
                let e = Object.getPrototypeOf(r),
                    t = r._zod.constr.prototype,
                    i = e;
                for (; i && i !== t;) i = Object.getPrototypeOf(i);
                let a = i ? ? e;
                o.has(a) || (o.add(a), eO(a, n))
            }
            let s = l.prototype;
            for (let e in s) Object.prototype.hasOwnProperty.call(s, e) && (e in r || (r[e] = s[e].bind(r)))
        }
        let s = r ? .Parent ? ? Object;
        class u extends s {}

        function l(e) {
            let t = r ? .Parent ? function(e) {
                let t = eN;
                if (t) {
                    let n = t.stackTraceLimit;
                    if ("number" == typeof n) {
                        try {
                            t.stackTraceLimit = 0
                        } catch {
                            return eN = null, new e
                        }
                        try {
                            return new e
                        } finally {
                            t.stackTraceLimit = n
                        }
                    }
                }
                return new e
            }(u) : this;
            a(t, e);
            let n = t._zod.deferred;
            if (n) {
                for (let e of n) e();
                t._zod.deferred = void 0
            }
            let i = globalThis.__zod_globalConfig ? .postProcessor;
            return i && i(t), t
        }
        return Object.defineProperty(u, "name", {
            value: e
        }), Object.defineProperty(l, "init", {
            value: a
        }), Object.defineProperty(l, Symbol.hasInstance, {
            value: t => !!r ? .Parent && t instanceof r.Parent || t ? ._zod ? .traits ? .has(e)
        }), Object.defineProperty(l, "name", {
            value: e
        }), l
    }
    class eR extends Error {
        constructor() {
            super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")
        }
    }
    class eD extends Error {
        constructor(e) {
            super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError"
        }
    }(rJ = globalThis).__zod_globalConfig ? ? (rJ.__zod_globalConfig = {});
    let eC = globalThis.__zod_globalConfig;

    function eM(e) {
        return e && Object.assign(eC, e), eC
    }
    class eU extends Error {
        constructor() {
            super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError"
        }
    }
    let eJ = "~memo",
        eL = [];

    function eB(e) {
        return e.map(e => e.path ? { ...e,
            path: e.path.slice()
        } : { ...e
        })
    }
    let eV = new WeakMap,
        eK = [],
        eW = {
            alloc(e, t, r) {
                let i = n;
                if (!i) return r;
                n = void 0;
                let o = {
                    value: r,
                    issues: null
                };
                return i.set(t.value, o), eK.push(o), r
            },
            guard(e) {
                var t;
                (t = e._zod).deferred ? ? (t.deferred = []), e._zod.deferred.push(() => {
                    let t = e._zod.parse,
                        n = (e, n) => {
                            var r, i;
                            let o;
                            if ("backward" !== n.direction && (r = n, i = e.value, void 0 !== (o = r[eJ] ? .backEdges) && null !== i && "object" == typeof i && o.has(i))) throw new eU;
                            return t(e, n)
                        };
                    e._zod.parse = n, e._zod.run === t && (e._zod.run = n)
                })
            },
            attach(e) {
                var t;
                let r, i, o;
                (t = e._zod).deferred ? ? (t.deferred = []), e._zod.deferred.push(() => {
                    let t = e._zod.parse,
                        a = (s, u) => {
                            let l;
                            if (void 0 === r && !(r = function e(t, n) {
                                    let r = eV.get(t);
                                    if (void 0 !== r) return r;
                                    if (n.has(t)) return !0;
                                    n.add(t);
                                    let i = !1,
                                        o = t => {
                                            !i && t ? ._zod && e(t, n) && (i = !0)
                                        },
                                        a = t._zod.def;
                                    switch (a.type) {
                                        case "object":
                                            for (let e of Reflect.ownKeys(a.shape)) o(a.shape[e]);
                                            o(a.catchall);
                                            break;
                                        case "array":
                                            o(a.element);
                                            break;
                                        case "tuple":
                                            for (let e of a.items) o(e);
                                            o(a.rest);
                                            break;
                                        case "record":
                                        case "map":
                                            o(a.keyType), o(a.valueType);
                                            break;
                                        case "set":
                                            o(a.valueType);
                                            break;
                                        case "union":
                                            for (let e of a.options) o(e);
                                            break;
                                        case "intersection":
                                            o(a.left), o(a.right);
                                            break;
                                        case "optional":
                                        case "nullable":
                                        case "default":
                                        case "prefault":
                                        case "catch":
                                        case "readonly":
                                        case "nonoptional":
                                        case "promise":
                                        case "success":
                                            o(a.innerType);
                                            break;
                                        case "pipe":
                                            o(a.in), o(a.out);
                                            break;
                                        case "function":
                                            o(a.input), o(a.output);
                                            break;
                                        case "lazy":
                                            o(t._zod.innerType);
                                            break;
                                        case "template_literal":
                                        case "string":
                                        case "number":
                                        case "int":
                                        case "boolean":
                                        case "bigint":
                                        case "symbol":
                                        case "undefined":
                                        case "null":
                                        case "void":
                                        case "never":
                                        case "any":
                                        case "unknown":
                                        case "date":
                                        case "nan":
                                        case "enum":
                                        case "literal":
                                        case "file":
                                        case "transform":
                                        case "custom":
                                            break;
                                        default:
                                            for (let e in a) {
                                                let t = Object.getOwnPropertyDescriptor(a, e);
                                                if (!t || t.get) continue;
                                                let n = t.value;
                                                if (n && "object" == typeof n) {
                                                    if (n._zod) o(n);
                                                    else if (Array.isArray(n))
                                                        for (let e of n) o(e)
                                                }
                                            }
                                    }
                                    return n.delete(t), eV.set(t, i), i
                                }(e, new Set))) return e._zod.parse = t, e._zod.run === a && (e._zod.run = t), t(s, u);
                            let c = s.value;
                            if (null === c || "object" != typeof c) return t(s, u);
                            let d = u[eJ];
                            if (d || (d = {
                                    buckets: new Map,
                                    backEdges: void 0
                                }, u[eJ] = d), i === u) l = o;
                            else {
                                var p;
                                let t;
                                (t = (p = d).buckets.get(e)) || (t = new Map, p.buckets.set(e, t)), l = t, i = u, o = l
                            }
                            let f = l.get(c);
                            if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...eB(f.issues)) : (s.memo = !0, d.backEdges ? ? (d.backEdges = new Set), d.backEdges.add(f.value)), s;
                            n = l;
                            let h = eK.length,
                                m = t(s, u);
                            n = void 0;
                            let g = eK.length > h ? eK.pop() : void 0;
                            return m instanceof Promise ? m.then(e => (g && (g.issues = e.issues.length ? eB(e.issues) : eL), e)) : (g && (g.issues = m.issues.length ? eB(m.issues) : eL), m)
                        };
                    e._zod.parse = a, e._zod.run === t && (e._zod.run = a)
                })
            }
        };
    (rL = globalThis).__zod_globalRegistry ? ? (rL.__zod_globalRegistry = new class e {
        constructor() {
            this._map = new WeakMap, this._idmap = new Map
        }
        add(e, ...t) {
            let n = t[0];
            return this._map.set(e, n), n && "object" == typeof n && "id" in n && this._idmap.set(n.id, e), this
        }
        clear() {
            return this._map = new WeakMap, this._idmap = new Map, this
        }
        remove(e) {
            let t = this._map.get(e);
            return t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this
        }
        get(e) {
            let t = e._zod.parent;
            if (t) {
                let n = { ...this.get(t) ? ? {}
                };
                delete n.id;
                let r = { ...n,
                    ...this._map.get(e)
                };
                return Object.keys(r).length ? r : void 0
            }
            return this._map.get(e)
        }
        has(e) {
            return this._map.has(e)
        }
    });
    let eq = globalThis.__zod_globalRegistry,
        eG = /^[cC][0-9a-z]{6,}$/,
        eX = /^[0-9a-z]+$/,
        eH = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
        eY = /^[0-9a-vA-V]{20}$/,
        eQ = /^[A-Za-z0-9]{27}$/,
        e0 = /^[a-zA-Z0-9_-]{21}$/;

    function e1(e) {
        return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)
    }
    let e4 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        e9 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        e2 = e => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        e6 = e2(4),
        e3 = e2(6),
        e5 = e2(7),
        e8 = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        e7 = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;

    function te() {
        return RegExp("^[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$", "u")
    }
    let tt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        tn = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
        tr = e => {
            let t = B(e ? ? ":");
            return RegExp(`^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`)
        },
        ti = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
        to = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
        ta = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
        ts = /^[A-Za-z0-9_-]*$/,
        tu = /^https?$/,
        tl = /^\+[1-9]\d{6,14}$/,
        tc = /^\d(?:[ -]?\d){11,18}$/,
        td = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
        tp = RegExp(`^${td}$`);

    function tf(e) {
        let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
        return "number" == typeof e.precision ? -1 === e.precision ? `${t}` : 0 === e.precision ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`
    }

    function th(e) {
        return RegExp(`^${tf(e)}$`)
    }

    function tm(e) {
        let t = ["Z"];
        e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
        let n = `${tf({precision:e.precision,seconds:!0})}(?:${t.join("|")})`,
            r = e.local ? `${n}|${tf({precision:e.precision})}` : n;
        return RegExp(`^${td}T(?:${r})$`)
    }
    let tg = e => {
            let t = e ? `[\\s\\S]{${e?.minimum??0},${e?.maximum??""}}` : "[\\s\\S]*";
            return RegExp(`^${t}$`)
        },
        tv = /^-?\d+n?$/,
        ty = /^-?\d+$/,
        t_ = /^-?\d+(?:\.\d+)?$/,
        tb = /^(?:true|false)$/i,
        tz = /^null$/i,
        tw = /^undefined$/i,
        tk = /^[^A-Z]*$/,
        t$ = /^[^a-z]*$/;

    function tO(e, t) {
        return RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`)
    }

    function tx(e) {
        return RegExp(`^[A-Za-z0-9_-]{${e}}$`)
    }
    let tS = tO(22, "=="),
        tP = tx(22),
        tA = tO(27, "="),
        tZ = tx(27),
        tj = tO(43, "="),
        tE = tx(43),
        tT = tO(64, ""),
        tI = tx(64),
        tN = tO(86, "=="),
        tF = tx(86);
    e.s(["base64", 0, ta, "base64url", 0, ts, "bigint", 0, tv, "boolean", 0, tb, "browserEmail", 0, /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, "cidrv4", 0, ti, "cidrv6", 0, to, "creditCard", 0, tc, "cuid", 0, eG, "cuid2", 0, eX, "date", 0, tp, "datetime", 0, tm, "domain", 0, /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/, "duration", 0, e4, "e164", 0, tl, "email", 0, e8, "emoji", 0, te, "extendedDuration", 0, /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, "guid", 0, e9, "hex", 0, /^[0-9a-fA-F]*$/, "hostname", 0, /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, "html5Email", 0, /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, "httpProtocol", 0, tu, "idnEmail", 0, e7, "integer", 0, ty, "ipv4", 0, tt, "ipv6", 0, tn, "ksuid", 0, eQ, "lowercase", 0, tk, "mac", 0, tr, "md5_base64", 0, tS, "md5_base64url", 0, tP, "md5_hex", 0, /^[0-9a-fA-F]{32}$/, "nanoid", 0, e0, "nanoidOfLength", 0, e1, "null", 0, tz, "number", 0, t_, "rfc5322Email", 0, /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, "sha1_base64", 0, tA, "sha1_base64url", 0, tZ, "sha1_hex", 0, /^[0-9a-fA-F]{40}$/, "sha256_base64", 0, tj, "sha256_base64url", 0, tE, "sha256_hex", 0, /^[0-9a-fA-F]{64}$/, "sha384_base64", 0, tT, "sha384_base64url", 0, tI, "sha384_hex", 0, /^[0-9a-fA-F]{96}$/, "sha512_base64", 0, tN, "sha512_base64url", 0, tF, "sha512_hex", 0, /^[0-9a-fA-F]{128}$/, "string", 0, tg, "time", 0, th, "ulid", 0, eH, "undefined", 0, tw, "unicodeEmail", 0, e7, "uppercase", 0, t$, "uuid", 0, e2, "uuid4", 0, e6, "uuid6", 0, e3, "uuid7", 0, e5, "xid", 0, eY], 682358);
    let tR = eF("$ZodCheck", (e, t) => {
            var n;
            e._zod ? ? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ? ? (n.onattach = [])
        }),
        tD = e => {
            let t = e.value;
            return !z(t) && void 0 !== t.size
        },
        tC = e => {
            let t = e.value;
            return !z(t) && void 0 !== t.length
        },
        tM = {
            number: "number",
            bigint: "bigint",
            object: "date"
        },
        tU = eF("$ZodCheckLessThan", (e, t) => {
            tR.init(e, t);
            let n = tM[typeof t.value];
            e._zod.onattach.push(e => {
                let n = e._zod.bag,
                    r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ? ? 1 / 0;
                t.value < r && (t.inclusive ? n.maximum = t.value : n.exclusiveMaximum = t.value)
            }), e._zod.check = r => {
                (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
                    origin: tM[typeof r.value] ? ? n,
                    code: "too_big",
                    maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
                    input: r.value,
                    inclusive: t.inclusive,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tJ = eF("$ZodCheckGreaterThan", (e, t) => {
            tR.init(e, t);
            let n = tM[typeof t.value];
            e._zod.onattach.push(e => {
                let n = e._zod.bag,
                    r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ? ? -1 / 0;
                t.value > r && (t.inclusive ? n.minimum = t.value : n.exclusiveMinimum = t.value)
            }), e._zod.check = r => {
                (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
                    origin: tM[typeof r.value] ? ? n,
                    code: "too_small",
                    minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
                    input: r.value,
                    inclusive: t.inclusive,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tL = eF("$ZodCheckMultipleOf", (e, t) => {
            tR.init(e, t), e._zod.onattach.push(e => {
                var n;
                (n = e._zod.bag).multipleOf ? ? (n.multipleOf = t.value)
            }), e._zod.check = n => {
                if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
                ("bigint" == typeof n.value ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : 0 === k(n.value, t.value)) || n.issues.push({
                    origin: typeof n.value,
                    code: "not_multiple_of",
                    divisor: t.value,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tB = eF("$ZodCheckNumberFormat", (e, t) => {
            tR.init(e, t), t.format = t.format || "float64";
            let n = t.format ? .includes("int"),
                r = n ? "int" : "number",
                [i, o] = X[t.format];
            e._zod.onattach.push(e => {
                let r = e._zod.bag;
                r.format = t.format, r.minimum = i, r.maximum = o, n && (r.pattern = ty)
            }), e._zod.check = a => {
                let s = a.value;
                if (n) {
                    if (!Number.isInteger(s)) return void a.issues.push({
                        expected: r,
                        format: t.format,
                        code: "invalid_type",
                        continue: !1,
                        input: s,
                        inst: e
                    });
                    if (!Number.isSafeInteger(s)) return void(s > 0 ? a.issues.push({
                        input: s,
                        code: "too_big",
                        maximum: Number.MAX_SAFE_INTEGER,
                        note: "Integers must be within the safe integer range.",
                        inst: e,
                        origin: r,
                        inclusive: !0,
                        continue: !t.abort
                    }) : a.issues.push({
                        input: s,
                        code: "too_small",
                        minimum: Number.MIN_SAFE_INTEGER,
                        note: "Integers must be within the safe integer range.",
                        inst: e,
                        origin: r,
                        inclusive: !0,
                        continue: !t.abort
                    }))
                }
                s < i && a.issues.push({
                    origin: "number",
                    input: s,
                    code: "too_small",
                    minimum: i,
                    inclusive: !0,
                    inst: e,
                    continue: !t.abort
                }), s > o && a.issues.push({
                    origin: "number",
                    input: s,
                    code: "too_big",
                    maximum: o,
                    inclusive: !0,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tV = eF("$ZodCheckBigIntFormat", (e, t) => {
            tR.init(e, t);
            let [n, r] = H[t.format];
            e._zod.onattach.push(e => {
                let i = e._zod.bag;
                i.format = t.format, i.minimum = n, i.maximum = r
            }), e._zod.check = i => {
                let o = i.value;
                o < n && i.issues.push({
                    origin: "bigint",
                    input: o,
                    code: "too_small",
                    minimum: n,
                    inclusive: !0,
                    inst: e,
                    continue: !t.abort
                }), o > r && i.issues.push({
                    origin: "bigint",
                    input: o,
                    code: "too_big",
                    maximum: r,
                    inclusive: !0,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tK = eF("$ZodCheckMaxSize", (e, t) => {
            var n;
            tR.init(e, t), (n = e._zod.def).when ? ? (n.when = tD), e._zod.onattach.push(e => {
                let n = e._zod.bag.maximum ? ? 1 / 0;
                t.maximum < n && (e._zod.bag.maximum = t.maximum)
            }), e._zod.check = n => {
                let r = n.value;
                r.size <= t.maximum || n.issues.push({
                    origin: ed(r),
                    code: "too_big",
                    maximum: t.maximum,
                    inclusive: !0,
                    input: r,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tW = eF("$ZodCheckMinSize", (e, t) => {
            var n;
            tR.init(e, t), (n = e._zod.def).when ? ? (n.when = tD), e._zod.onattach.push(e => {
                let n = e._zod.bag.minimum ? ? -1 / 0;
                t.minimum > n && (e._zod.bag.minimum = t.minimum)
            }), e._zod.check = n => {
                let r = n.value;
                r.size >= t.minimum || n.issues.push({
                    origin: ed(r),
                    code: "too_small",
                    minimum: t.minimum,
                    inclusive: !0,
                    input: r,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tq = eF("$ZodCheckSizeEquals", (e, t) => {
            var n;
            tR.init(e, t), (n = e._zod.def).when ? ? (n.when = tD), e._zod.onattach.push(e => {
                let n = e._zod.bag;
                n.minimum = t.size, n.maximum = t.size, n.size = t.size
            }), e._zod.check = n => {
                let r = n.value,
                    i = r.size;
                if (i === t.size) return;
                let o = i > t.size;
                n.issues.push({
                    origin: ed(r),
                    ...o ? {
                        code: "too_big",
                        maximum: t.size
                    } : {
                        code: "too_small",
                        minimum: t.size
                    },
                    inclusive: !0,
                    exact: !0,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tG = eF("$ZodCheckMaxLength", (e, t) => {
            var n;
            tR.init(e, t), (n = e._zod.def).when ? ? (n.when = tC), e._zod.onattach.push(e => {
                let n = e._zod.bag.maximum ? ? 1 / 0;
                t.maximum < n && (e._zod.bag.maximum = t.maximum)
            }), e._zod.check = n => {
                let r = n.value,
                    i = r.length;
                if (("string" == typeof r && i > t.maximum ? ef(r) : i) <= t.maximum) return;
                let o = eh(r);
                n.issues.push({
                    origin: o,
                    code: "too_big",
                    maximum: t.maximum,
                    inclusive: !0,
                    input: r,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tX = eF("$ZodCheckMinLength", (e, t) => {
            var n;
            tR.init(e, t), (n = e._zod.def).when ? ? (n.when = tC), e._zod.onattach.push(e => {
                let n = e._zod.bag.minimum ? ? -1 / 0;
                t.minimum > n && (e._zod.bag.minimum = t.minimum)
            }), e._zod.check = n => {
                let r = n.value,
                    i = r.length;
                if (("string" == typeof r && i >= t.minimum && i < 2 * t.minimum ? ef(r) : i) >= t.minimum) return;
                let o = eh(r);
                n.issues.push({
                    origin: o,
                    code: "too_small",
                    minimum: t.minimum,
                    inclusive: !0,
                    input: r,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tH = eF("$ZodCheckLengthEquals", (e, t) => {
            var n;
            tR.init(e, t), (n = e._zod.def).when ? ? (n.when = tC), e._zod.onattach.push(e => {
                let n = e._zod.bag;
                n.minimum = t.length, n.maximum = t.length, n.length = t.length
            }), e._zod.check = n => {
                let r = n.value,
                    i = r.length,
                    o = "string" == typeof r && i >= t.length && i <= 2 * t.length ? ef(r) : i;
                if (o === t.length) return;
                let a = eh(r),
                    s = o > t.length;
                n.issues.push({
                    origin: a,
                    ...s ? {
                        code: "too_big",
                        maximum: t.length
                    } : {
                        code: "too_small",
                        minimum: t.length
                    },
                    inclusive: !0,
                    exact: !0,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        tY = eF("$ZodCheckStringFormat", (e, t) => {
            var n, r;
            tR.init(e, t), e._zod.onattach.push(e => {
                let n = e._zod.bag;
                n.format = t.format, t.pattern && (n.patterns ? ? (n.patterns = new Set), n.patterns.add(t.pattern))
            }), t.pattern ? (n = e._zod).check ? ? (n.check = n => {
                t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: t.format,
                    input: n.value,
                    ...t.pattern ? {
                        pattern: t.pattern.toString()
                    } : {},
                    inst: e,
                    continue: !t.abort
                })
            }) : (r = e._zod).check ? ? (r.check = () => {})
        }),
        tQ = eF("$ZodCheckRegex", (e, t) => {
            tY.init(e, t), e._zod.check = n => {
                t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: "regex",
                    input: n.value,
                    pattern: t.pattern.toString(),
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        t0 = eF("$ZodCheckLowerCase", (e, t) => {
            t.pattern ? ? (t.pattern = tk), tY.init(e, t)
        }),
        t1 = eF("$ZodCheckUpperCase", (e, t) => {
            t.pattern ? ? (t.pattern = t$), tY.init(e, t)
        }),
        t4 = eF("$ZodCheckIncludes", (e, t) => {
            tR.init(e, t);
            let n = B(t.includes),
                r = new RegExp("number" == typeof t.position ? `^.{${t.position},}${n}` : n);
            t.pattern = r, e._zod.onattach.push(e => {
                let t = e._zod.bag;
                t.patterns ? ? (t.patterns = new Set), t.patterns.add(r)
            }), e._zod.check = n => {
                n.value.includes(t.includes, t.position) || n.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: "includes",
                    includes: t.includes,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        t9 = eF("$ZodCheckStartsWith", (e, t) => {
            tR.init(e, t);
            let n = RegExp(`^${B(t.prefix)}.*`);
            t.pattern ? ? (t.pattern = n), e._zod.onattach.push(e => {
                let t = e._zod.bag;
                t.patterns ? ? (t.patterns = new Set), t.patterns.add(n)
            }), e._zod.check = n => {
                n.value.startsWith(t.prefix) || n.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: "starts_with",
                    prefix: t.prefix,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        t2 = eF("$ZodCheckEndsWith", (e, t) => {
            tR.init(e, t);
            let n = RegExp(`.*${B(t.suffix)}$`);
            t.pattern ? ? (t.pattern = n), e._zod.onattach.push(e => {
                let t = e._zod.bag;
                t.patterns ? ? (t.patterns = new Set), t.patterns.add(n)
            }), e._zod.check = n => {
                n.value.endsWith(t.suffix) || n.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: "ends_with",
                    suffix: t.suffix,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        });
    (e, t) => {
        tR.init(e, t);
        let n = new Set(t.mime);
        e._zod.onattach.push(e => {
            e._zod.bag.mime = t.mime
        }), e._zod.check = r => {
            n.has(r.value.type) || r.issues.push({
                code: "invalid_value",
                values: t.mime,
                input: r.value.type,
                inst: e,
                continue: !t.abort
            })
        }
    };
    let t6 = eF("$ZodCheckOverwrite", (e, t) => {
        tR.init(e, t), e._zod.check = e => {
            e.value = t.tx(e.value)
        }
    });
    class t3 {
        constructor(e = [], t = {}) {
            this.content = [], this.indent = 0, this.args = e, this.closed = t
        }
        indented(e) {
            this.indent += 1, e(this), this.indent -= 1
        }
        write(e) {
            if ("function" == typeof e) {
                e(this, {
                    execution: "sync"
                }), e(this, {
                    execution: "async"
                });
                return
            }
            let t = e.split("\n").filter(e => e),
                n = Math.min(...t.map(e => e.length - e.trimStart().length));
            for (let e of t.map(e => e.slice(n)).map(e => " ".repeat(2 * this.indent) + e)) this.content.push(e)
        }
        compile() {
            let e = Function,
                t = this ? .content ? ? [""];
            return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${t.join("\n")}
};`)(...Object.values(this.closed))
        }
    }
    let t5 = {
            get: function() {
                let e = this._zod;
                return e.message ? ? (e.message = JSON.stringify(e.def, _, 2)), e.message
            },
            set: function(e) {
                this._zod.message = e
            },
            enumerable: !0,
            configurable: !0
        },
        t8 = {
            value: void 0,
            enumerable: !1
        },
        t7 = {
            value: void 0,
            enumerable: !1
        },
        ne = new WeakSet([Object.prototype, Error.prototype]),
        nt = (e, t) => {
            e.name = "$ZodError", t8.value = e._zod, Object.defineProperty(e, "_zod", t8), t7.value = t, Object.defineProperty(e, "issues", t7), t8.value = void 0, t7.value = void 0, Object.defineProperty(e, "message", t5);
            let n = Object.getPrototypeOf(e);
            ne.has(n) || (ne.add(n), Object.defineProperty(n, "toString", {
                configurable: !0,
                enumerable: !1,
                get() {
                    let e = () => this.message;
                    return Object.defineProperty(this, "toString", {
                        value: e,
                        configurable: !0,
                        writable: !0
                    }), e
                },
                set(e) {
                    Object.defineProperty(this, "toString", {
                        value: e,
                        configurable: !0,
                        writable: !0
                    })
                }
            }))
        },
        nn = eF("$ZodError", nt),
        nr = eF("$ZodError", nt, void 0, {
            Parent: Error
        });

    function ni(e, t) {
        return {
            callee: t ? .callee ? ? e,
            Err: t ? .Err
        }
    }
    let no = e => {
            let t = (n, r, i, o) => {
                let a = i ? { ...i,
                        async: !1
                    } : {
                        async: !1
                    },
                    s = n._zod.run({
                        value: r,
                        issues: []
                    }, a);
                if (s instanceof Promise) throw new eR;
                if (s.issues.length) {
                    let n = new(o ? .Err ? ? e)(s.issues.map(e => ec(e, a, eM())));
                    throw N(n, o ? .callee ? ? t), n
                }
                return s.value
            };
            return t
        },
        na = no(nr),
        ns = e => {
            let t = async (n, r, i, o) => {
                let a = i ? { ...i,
                        async: !0
                    } : {
                        async: !0
                    },
                    s = n._zod.run({
                        value: r,
                        issues: []
                    }, a);
                if (s instanceof Promise && (s = await s), s.issues.length) {
                    let n = new(o ? .Err ? ? e)(s.issues.map(e => ec(e, a, eM())));
                    throw N(n, o ? .callee ? ? t), n
                }
                return s.value
            };
            return t
        },
        nu = ns(nr),
        nl = e => (t, n, r) => {
            let i = r ? { ...r,
                    async: !1
                } : {
                    async: !1
                },
                o = t._zod.run({
                    value: n,
                    issues: []
                }, i);
            if (o instanceof Promise) throw new eR;
            return o.issues.length ? {
                success: !1,
                error: new(e ? ? nn)(o.issues.map(e => ec(e, i, eM())))
            } : {
                success: !0,
                data: o.value
            }
        },
        nc = nl(nr),
        nd = e => async (t, n, r) => {
            let i = r ? { ...r,
                    async: !0
                } : {
                    async: !0
                },
                o = t._zod.run({
                    value: n,
                    issues: []
                }, i);
            return o instanceof Promise && (o = await o), o.issues.length ? {
                success: !1,
                error: new e(o.issues.map(e => ec(e, i, eM())))
            } : {
                success: !0,
                data: o.value
            }
        },
        np = nd(nr),
        nf = {
            major: 4,
            minor: 5,
            patch: 4
        },
        nh = eF("$ZodType", (e, t) => {
            var n;
            e ? ? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = nf;
            let r = e._zod.def.checks,
                i = e._zod.traits.has("$ZodCheck") ? [e, ...r ? ? []] : r ? .length ? [...r] : [];
            for (let t of i)
                for (let n of t._zod.onattach) n(e);
            if (0 === i.length)(n = e._zod).deferred ? ? (n.deferred = []), e._zod.deferred ? .push(() => {
                e._zod.run = e._zod.parse
            });
            else {
                let t = (t, n, r) => {
                        let i;
                        if (t.memo) return t;
                        let o = eo(t);
                        for (let a of n) {
                            if (a._zod.def.when) {
                                if (ea(t) || !a._zod.def.when(t)) continue
                            } else if (o) continue;
                            let n = t.issues.length,
                                s = a._zod.check(t);
                            if (s instanceof Promise && r ? .async === !1) throw new eR;
                            if (i || s instanceof Promise) i = (i ? ? Promise.resolve()).then(async () => {
                                await s, t.issues.length !== n && (el(t.issues, n, e), o || (o = eo(t, n)))
                            });
                            else {
                                if (t.issues.length === n) continue;
                                el(t.issues, n, e), o || (o = eo(t, n))
                            }
                        }
                        return i ? i.then(() => t) : t
                    },
                    n = (n, r, o) => {
                        if (eo(n)) return n.aborted = !0, n;
                        let a = t(r, i, o);
                        if (a instanceof Promise) {
                            if (!1 === o.async) throw new eR;
                            return a.then(t => e._zod.parse(t, o))
                        }
                        return e._zod.parse(a, o)
                    };
                e._zod.run = (r, o) => {
                    if (o.skipChecks) return e._zod.parse(r, o);
                    if ("backward" === o.direction) {
                        let t = e._zod.parse({
                            value: r.value,
                            issues: []
                        }, { ...o,
                            skipChecks: !0
                        });
                        return t instanceof Promise ? t.then(e => n(e, r, o)) : n(t, r, o)
                    }
                    let a = e._zod.parse(r, o);
                    if (a instanceof Promise) {
                        if (!1 === o.async) throw new eR;
                        return a.then(e => t(e, i, o))
                    }
                    return t(a, i, o)
                }
            }
        }, {
            get "~standard" () {
                return eS(this, "~standard", ng(this))
            },
            set "~standard" (e) {
                ex(this, "~standard", e)
            }
        }),
        nm = e => e.success ? {
            value: e.data
        } : {
            issues: e.error ? .issues
        };

    function ng(e) {
        return {
            validate: t => {
                try {
                    return nm(nc(e, t))
                } catch (n) {
                    return np(e, t).then(nm)
                }
            },
            vendor: "zod",
            version: 1
        }
    }
    let nv = eF("$ZodString", (e, t) => {
            nh.init(e, t), e._zod.pattern = [...e ? ._zod.bag ? .patterns ? ? []].pop() ? ? tg(e._zod.bag), e._zod.parse = (n, r) => {
                if (t.coerce) try {
                    n.value = String(n.value)
                } catch (e) {}
                return "string" == typeof n.value || n.issues.push({
                    expected: "string",
                    code: "invalid_type",
                    input: n.value,
                    inst: e
                }), n
            }
        }),
        ny = eF("$ZodStringFormat", (e, t) => {
            tY.init(e, t), nv.init(e, t)
        }),
        n_ = eF("$ZodGUID", (e, t) => {
            t.pattern ? ? (t.pattern = e9), ny.init(e, t)
        }),
        nb = eF("$ZodUUID", (e, t) => {
            if (t.version) {
                let e = {
                    v1: 1,
                    v2: 2,
                    v3: 3,
                    v4: 4,
                    v5: 5,
                    v6: 6,
                    v7: 7,
                    v8: 8
                }[t.version];
                if (void 0 === e) throw Error(`Invalid UUID version: "${t.version}"`);
                t.pattern ? ? (t.pattern = e2(e))
            } else t.pattern ? ? (t.pattern = e2());
            ny.init(e, t)
        }),
        nz = eF("$ZodEmail", (e, t) => {
            t.pattern ? ? (t.pattern = e8), ny.init(e, t)
        }),
        nw = /[\t\n\r]/g,
        nk = eF("$ZodURL", (e, t) => {
            ny.init(e, t), e._zod.check = n => {
                try {
                    var r, i;
                    let o = n.value.trim(),
                        a = function(e, t) {
                            if (!t.normalize && t.protocol ? .source === tu.source && !/^https?:\/\//i.test(e)) return 1;
                            try {
                                return new URL(e)
                            } catch {
                                return 2
                            }
                        }(o, t);
                    if (1 === a) return void n.issues.push({
                        code: "invalid_format",
                        format: "url",
                        note: "Invalid URL format",
                        input: n.value,
                        inst: e,
                        continue: !t.abort
                    });
                    if (2 === a) return void n.issues.push({
                        code: "invalid_format",
                        format: "url",
                        input: n.value,
                        inst: e,
                        continue: !t.abort
                    });
                    t.hostname && ((r = t.hostname).lastIndex = 0, !r.test(a.hostname)) && n.issues.push({
                        code: "invalid_format",
                        format: "url",
                        note: "Invalid hostname",
                        pattern: t.hostname.source,
                        input: n.value,
                        inst: e,
                        continue: !t.abort
                    }), t.protocol && ((i = t.protocol).lastIndex = 0, !i.test(a.protocol.endsWith(":") ? a.protocol.slice(0, -1) : a.protocol)) && n.issues.push({
                        code: "invalid_format",
                        format: "url",
                        note: "Invalid protocol",
                        pattern: t.protocol.source,
                        input: n.value,
                        inst: e,
                        continue: !t.abort
                    }), n.value = t.normalize ? a.href : o.replace(nw, "");
                    return
                } catch (r) {
                    n.issues.push({
                        code: "invalid_format",
                        format: "url",
                        input: n.value,
                        inst: e,
                        continue: !t.abort
                    })
                }
            }
        }),
        n$ = eF("$ZodEmoji", (e, t) => {
            t.pattern ? ? (t.pattern = te()), ny.init(e, t)
        }),
        nO = eF("$ZodNanoID", (e, t) => {
            if (void 0 !== t.length && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
            t.pattern ? ? (t.pattern = void 0 === t.length ? e0 : e1(t.length)), ny.init(e, t)
        }),
        nx = eF("$ZodCUID", (e, t) => {
            t.pattern ? ? (t.pattern = eG), ny.init(e, t)
        }),
        nS = eF("$ZodCUID2", (e, t) => {
            t.pattern ? ? (t.pattern = eX), ny.init(e, t)
        }),
        nP = eF("$ZodULID", (e, t) => {
            t.pattern ? ? (t.pattern = eH), ny.init(e, t)
        }),
        nA = eF("$ZodXID", (e, t) => {
            t.pattern ? ? (t.pattern = eY), ny.init(e, t)
        }),
        nZ = eF("$ZodKSUID", (e, t) => {
            t.pattern ? ? (t.pattern = eQ), ny.init(e, t)
        }),
        nj = eF("$ZodISODateTime", (e, t) => {
            t.pattern ? ? (t.pattern = tm(t)), ny.init(e, t), (t.local || -1 === t.precision) && (e._zod.bag.laxFormat = !0, e._zod.onattach.push(e => {
                e._zod.bag.laxFormat = !0
            }))
        }),
        nE = eF("$ZodISODate", (e, t) => {
            t.pattern ? ? (t.pattern = tp), ny.init(e, t)
        }),
        nT = eF("$ZodISOTime", (e, t) => {
            t.pattern ? ? (t.pattern = th(t)), ny.init(e, t)
        }),
        nI = eF("$ZodISODuration", (e, t) => {
            t.pattern ? ? (t.pattern = e4), ny.init(e, t)
        }),
        nN = eF("$ZodIPv4", (e, t) => {
            t.pattern ? ? (t.pattern = tt), ny.init(e, t), e._zod.bag.format = "ipv4"
        }),
        nF = /^[0-9a-fA-F:.]+$/;

    function nR(e) {
        if (!nF.test(e)) return !1;
        try {
            return new URL(`http://[${e}]`), !0
        } catch {
            return !1
        }
    }
    let nD = eF("$ZodIPv6", (e, t) => {
            t.pattern ? ? (t.pattern = tn), ny.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = n => {
                nR(n.value) || n.issues.push({
                    code: "invalid_format",
                    format: "ipv6",
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        nC = ((e, t) => {
            t.pattern ? ? (t.pattern = tr(t.delimiter)), ny.init(e, t), e._zod.bag.format = "mac"
        }, eF("$ZodCIDRv4", (e, t) => {
            t.pattern ? ? (t.pattern = ti), ny.init(e, t)
        })),
        nM = eF("$ZodCIDRv6", (e, t) => {
            t.pattern ? ? (t.pattern = to), ny.init(e, t), e._zod.check = n => {
                ! function(e) {
                    let t = e.split("/");
                    if (2 !== t.length) return !1;
                    let [n, r] = t;
                    if (!r) return !1;
                    let i = Number(r);
                    return `${i}` === r && !(i < 0) && !(i > 128) && nR(n)
                }(n.value) && n.issues.push({
                    code: "invalid_format",
                    format: "cidrv6",
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        });

    function nU(e) {
        if ("" === e) return !0;
        if (/\s/.test(e) || e.length % 4 != 0) return !1;
        try {
            return atob(e), !0
        } catch {
            return !1
        }
    }
    let nJ = eF("$ZodBase64", (e, t) => {
            t.pattern ? ? (t.pattern = ta), ny.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = n => {
                nU(n.value) || n.issues.push({
                    code: "invalid_format",
                    format: "base64",
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        nL = eF("$ZodBase64URL", (e, t) => {
            t.pattern ? ? (t.pattern = ts), ny.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = n => {
                ! function(e) {
                    if (!ts.test(e)) return !1;
                    let t = e.replace(/[-_]/g, e => "-" === e ? "+" : "/");
                    return nU(t.padEnd(4 * Math.ceil(t.length / 4), "="))
                }(n.value) && n.issues.push({
                    code: "invalid_format",
                    format: "base64url",
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }),
        nB = eF("$ZodE164", (e, t) => {
            t.pattern ? ? (t.pattern = tl), ny.init(e, t)
        }),
        nV = /[- ]/g,
        nK = ((e, t) => {
            t.pattern ? ? (t.pattern = tc), ny.init(e, t), e._zod.check = n => {
                var r;
                r = n.value, tc.test(r) && function(e) {
                    let t = e.length,
                        n = 1,
                        r = 0;
                    for (; t;) {
                        let i = +e[--t];
                        n ^= 1, r += n ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][i] : i
                    }
                    return r % 10 == 0
                }(r.replace(nV, "")) || n.issues.push({
                    code: "invalid_format",
                    format: "credit_card",
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }, eF("$ZodJWT", (e, t) => {
            ny.init(e, t), e._zod.check = n => {
                ! function(e, t = null) {
                    try {
                        let n = e.split(".");
                        if (3 !== n.length) return !1;
                        let [r] = n;
                        if (!r) return !1;
                        let i = JSON.parse(atob(r));
                        if ("typ" in i && i ? .typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t)) return !1;
                        return !0
                    } catch {
                        return !1
                    }
                }(n.value, t.alg) && n.issues.push({
                    code: "invalid_format",
                    format: "jwt",
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        })),
        nW = ((e, t) => {
            ny.init(e, t), e._zod.check = n => {
                t.fn(n.value) || n.issues.push({
                    code: "invalid_format",
                    format: t.format,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }, eF("$ZodNumber", (e, t) => {
            nh.init(e, t), e._zod.pattern = e._zod.bag.pattern ? ? t_, e._zod.parse = (n, r) => {
                if (t.coerce) try {
                    n.value = Number(n.value)
                } catch (e) {}
                let i = n.value;
                if ("number" == typeof i && !Number.isNaN(i) && Number.isFinite(i)) return n;
                let o = "number" == typeof i ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
                return n.issues.push({
                    expected: "number",
                    code: "invalid_type",
                    input: i,
                    inst: e,
                    ...o ? {
                        received: o
                    } : {}
                }), n
            }
        })),
        nq = eF("$ZodNumberFormat", (e, t) => {
            tB.init(e, t), nW.init(e, t)
        }),
        nG = eF("$ZodBoolean", (e, t) => {
            nh.init(e, t), e._zod.pattern = tb, e._zod.parse = (n, r) => {
                if (t.coerce) try {
                    n.value = !!n.value
                } catch (e) {}
                let i = n.value;
                return "boolean" == typeof i || n.issues.push({
                    expected: "boolean",
                    code: "invalid_type",
                    input: i,
                    inst: e
                }), n
            }
        }),
        nX = eF("$ZodBigInt", (e, t) => {
            nh.init(e, t), e._zod.pattern = tv, e._zod.parse = (n, r) => {
                if (t.coerce) try {
                    n.value = BigInt(n.value)
                } catch (e) {}
                return "bigint" == typeof n.value || n.issues.push({
                    expected: "bigint",
                    code: "invalid_type",
                    input: n.value,
                    inst: e
                }), n
            }
        }),
        nH = ((e, t) => {
            tV.init(e, t), nX.init(e, t)
        }, eF("$ZodUnknown", (e, t) => {
            nh.init(e, t), e._zod.parse = e => e
        })),
        nY = eF("$ZodNever", (e, t) => {
            nh.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
                expected: "never",
                code: "invalid_type",
                input: t.value,
                inst: e
            }), t)
        }),
        nQ = ((e, t) => {
            nh.init(e, t), e._zod.parse = (t, n) => {
                let r = t.value;
                return void 0 === r || t.issues.push({
                    expected: "void",
                    code: "invalid_type",
                    input: r,
                    inst: e
                }), t
            }
        }, eF("$ZodDate", (e, t) => {
            nh.init(e, t), e._zod.parse = (n, r) => {
                if (t.coerce) try {
                    n.value = new Date(n.value)
                } catch (e) {}
                let i = n.value,
                    o = i instanceof Date;
                return o && !Number.isNaN(i.getTime()) || n.issues.push({
                    expected: "date",
                    code: "invalid_type",
                    input: i,
                    ...o ? {
                        received: "Invalid Date"
                    } : {},
                    inst: e
                }), n
            }
        }));

    function n0(e, t, n) {
        e.issues.length && t.issues.push(...es(n, e.issues)), t.value[n] = e.value
    }
    let n1 = eF("$ZodArray", (e, t) => {
        nh.init(e, t);
        let n = eC.memoizer;
        n ? .attach(e), e._zod.parse = (r, i) => {
            let o = r.value;
            if (!Array.isArray(o)) return r.issues.push({
                expected: "array",
                code: "invalid_type",
                input: o,
                inst: e
            }), r;
            r.value = n ? n.alloc(e, r, Array(o.length), i) : Array(o.length);
            let a = [];
            for (let e = 0; e < o.length; e++) {
                let n = o[e],
                    s = t.element._zod.run({
                        value: n,
                        issues: []
                    }, i);
                s instanceof Promise ? a.push(s.then(t => n0(t, r, e))) : n0(s, r, e)
            }
            return a.length ? Promise.all(a).then(() => r) : r
        }
    });

    function n4(e, t, n, r, i, o) {
        let a = n in r,
            s = "optional" === o;
        if (a || !s || "optional" !== i) {
            if (e.issues.length) {
                if (void 0 !== i && s && !a) return;
                t.issues.push(...es(n, e.issues))
            }
            if (!a && void 0 === i) {
                e.issues.length || t.issues.push({
                    code: "invalid_type",
                    expected: "nonoptional",
                    input: void 0,
                    path: [n]
                });
                return
            }
            void 0 === e.value ? a && (t.value[n] = void 0) : t.value[n] = e.value
        }
    }
    let n9 = [];

    function n2(e) {
        let t = Object.keys(e.shape),
            n = Object.getOwnPropertySymbols(e.shape),
            r = n.length ? n : n9,
            i = r.length ? [...t, ...r] : t;
        for (let t of i)
            if (!e.shape ? .[t] ? ._zod ? .traits ? .has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
        let o = G(e.shape);
        return { ...e,
            allKeys: i,
            symbolKeys: r,
            keySet: new Set(t),
            numKeys: t.length,
            optionalKeys: new Set(o)
        }
    }

    function n6(e, t, n, r, i, o) {
        let a = [],
            s = i.keySet,
            u = i.catchall._zod,
            l = u.def.type,
            c = u.optin,
            d = u.optout;
        for (let i in t) {
            if (s.has(i)) continue;
            if ("__proto__" === i) {
                "never" === l && a.push(i);
                continue
            }
            if ("never" === l) {
                a.push(i);
                continue
            }
            let o = u.run({
                value: t[i],
                issues: []
            }, r);
            o instanceof Promise ? e.push(o.then(e => n4(e, n, i, t, c, d))) : n4(o, n, i, t, c, d)
        }
        return (a.length && n.issues.push({
            code: "unrecognized_keys",
            keys: a,
            input: t,
            inst: o,
            continue: !0
        }), e.length) ? Promise.all(e).then(() => n) : n
    }
    let n3 = new WeakMap,
        n5 = eF("$ZodObject", (e, t) => {
            let n;
            nh.init(e, t);
            let r = Object.getOwnPropertyDescriptor(t, "shape");
            if (!r ? .get) {
                let e = t.shape;
                n3.set(t, e), Object.defineProperty(t, "shape", {
                    get: () => {
                        let n = { ...e
                        };
                        return Object.defineProperty(t, "shape", {
                            value: n
                        }), n3.set(t, n), n
                    }
                })
            }
            let i = b(() => n2(t));
            eZ(e, "propValues", e => {
                let t = e.def.shape,
                    n = {};
                for (let e in t) {
                    let r = t[e]._zod;
                    if (r.values) {
                        for (let t of (Object.prototype.hasOwnProperty.call(n, e) || S(n, e, new Set), r.values)) n[e].add(t);
                        void 0 !== r.optin && n[e].add(void 0)
                    }
                }
                return n
            });
            let o = t.catchall,
                a = eC.memoizer;
            a ? .attach(e), e._zod.parse = (t, r) => {
                n ? ? (n = i.value);
                let s = t.value;
                if (!F(s)) return t.issues.push({
                    expected: "object",
                    code: "invalid_type",
                    input: s,
                    inst: e
                }), t;
                t.value = a ? a.alloc(e, t, {}, r) : {};
                let u = [],
                    l = n.shape;
                for (let e of n.allKeys) {
                    if ("__proto__" === e) continue;
                    let n = l[e],
                        i = n._zod.optin,
                        o = n._zod.optout,
                        a = n._zod.run({
                            value: s[e],
                            issues: []
                        }, r);
                    a instanceof Promise ? u.push(a.then(n => n4(n, t, e, s, i, o))) : n4(a, t, e, s, i, o)
                }
                return o ? n6(u, s, t, r, i.value, e) : u.length ? Promise.all(u).then(() => t) : t
            }
        }),
        n8 = eF("$ZodObjectJIT", (e, t) => {
            let n, r;
            n5.init(e, t);
            let i = e._zod.parse,
                o = b(() => n2(t)),
                a = eC.memoizer,
                s = !eC.jitless,
                u = s && R.value,
                l = t.catchall;
            e._zod.parse = (c, d) => {
                r ? ? (r = o.value);
                let p = c.value;
                return F(p) ? s && u && d ? .async === !1 && !0 !== d.jitless ? (n || (n = (t => {
                    let n = o.value,
                        r = n.symbolKeys,
                        i = new t3(["payload", "ctx"], {
                            shape: t,
                            inst: e,
                            memo: a,
                            syms: r
                        }),
                        s = e => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
                        u = (e, t) => `
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
          }`;
                    i.write("const input = payload.value;");
                    let l = Object.create(null),
                        c = 0;
                    for (let e of n.allKeys) l[e] = `key_${c++}`;
                    for (let e of (i.write(a ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};"), n.allKeys)) {
                        if ("__proto__" === e) continue;
                        let n = l[e],
                            o = "symbol" == typeof e ? `syms[${r.indexOf(e)}]` : T(e),
                            a = `${o} in input`,
                            c = t[e],
                            d = c ? ._zod ? .optin,
                            p = void 0 !== d,
                            f = c ? ._zod ? .optout === "optional";
                        if (i.write(`const ${n} = ${s(o)};`), p && f) {
                            let e = "optional" === d ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
                            i.write(`
        const ${n}_present = ${a};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${u(n,o)}
          }

          if (${e}) {
            newResult[${o}] = ${n}.value;
          }
        }

      `)
                        } else p ? i.write(`
        if (${n}.issues.length) {${u(n,o)}
        }
        
        if (${n}.value === undefined) {
          if (${a}) {
            newResult[${o}] = undefined;
          }
        } else {
          newResult[${o}] = ${n}.value;
        }

      `) : i.write(`
        const ${n}_present = ${a};
        if (${n}.issues.length) {${u(n,o)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${o}]
          });
        }

        if (${n}_present) {
          newResult[${o}] = ${n}.value;
        }

      `)
                    }
                    return i.write("payload.value = newResult;"), i.write("return payload;"), i.compile()
                })(t.shape)), c = n(c, d), l) ? n6([], p, c, d, r, e) : c : i(c, d) : (c.issues.push({
                    expected: "object",
                    code: "invalid_type",
                    input: p,
                    inst: e
                }), c)
            }
        });

    function n7(e, t, n, r) {
        for (let n of e)
            if (0 === n.issues.length) return t.value = n.value, t;
        let i = e.filter(e => !eo(e));
        return 1 === i.length ? (t.value = i[0].value, i[0]) : (t.issues.push({
            code: "invalid_union",
            input: t.value,
            inst: n,
            errors: e.map(e => e.issues.map(e => ec(e, r, eM())))
        }), t)
    }
    let re = eF("$ZodUnion", (e, t) => {
        nh.init(e, t), eZ(e, "optin", e => e.def.options.some(e => "defaulted" === e._zod.optin) ? "defaulted" : e.def.options.some(e => void 0 !== e._zod.optin) ? "optional" : void 0), eZ(e, "optout", e => e.def.options.some(e => "optional" === e._zod.optout) ? "optional" : void 0), eZ(e, "values", e => {
            if (e.def.options.every(e => e._zod.values)) return new Set(e.def.options.flatMap(e => Array.from(e._zod.values)))
        }), eZ(e, "pattern", e => {
            if (e.def.options.every(e => e._zod.pattern)) {
                let t = e.def.options.map(e => e._zod.pattern);
                return RegExp(`^(${t.map(e=>w(e.source)).join("|")})$`)
            }
        });
        let n = 1 === t.options.length ? t.options[0]._zod.run : null;
        e._zod.parse = (r, i) => {
            if (n) return n(r, i);
            let o = !1,
                a = [];
            for (let e of t.options) {
                let t = e._zod.run({
                    value: r.value,
                    issues: []
                }, i);
                if (t instanceof Promise) a.push(t), o = !0;
                else {
                    if (0 === t.issues.length) return t;
                    a.push(t)
                }
            }
            return o ? Promise.all(a).then(t => n7(t, r, e, i)) : n7(a, r, e, i)
        }
    });

    function rt(e, t, n, r) {
        let i = [];
        for (let t = 0; t < e.length; t++) 0 === e[t].issues.length && i.push(t);
        return 1 === i.length ? t.value = e[i[0]].value : 0 === i.length ? t.issues.push({
            code: "invalid_union",
            input: t.value,
            inst: n,
            errors: e.map(e => e.issues.map(e => ec(e, r, eM())))
        }) : t.issues.push({
            code: "invalid_union",
            input: t.value,
            inst: n,
            errors: [],
            inclusive: !1,
            matches: i
        }), t
    }(e, t) => {
        re.init(e, t), t.inclusive = !1;
        let n = 1 === t.options.length ? t.options[0]._zod.run : null;
        e._zod.parse = (r, i) => {
            if (n) return n(r, i);
            let o = !1,
                a = [];
            for (let e of t.options) {
                let t = e._zod.run({
                    value: r.value,
                    issues: []
                }, i);
                t instanceof Promise ? (a.push(t), o = !0) : a.push(t)
            }
            return o ? Promise.all(a).then(t => rt(t, r, e, i)) : rt(a, r, e, i)
        }
    };
    let rn = eF("$ZodDiscriminatedUnion", (e, t) => {
            t.inclusive = !1, re.init(e, t);
            let n = e._zod.parse;
            eZ(e, "propValues", e => {
                let t = {};
                for (let n of e.def.options) {
                    let r = n._zod.propValues;
                    if (!r || 0 === Object.keys(r).length) throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(n)}"`);
                    for (let [e, n] of Object.entries(r))
                        for (let r of (Object.prototype.hasOwnProperty.call(t, e) || S(t, e, new Set), n)) t[e].add(r)
                }
                return t
            }), t.options.forEach((e, n) => {
                let r = n3.get(e._zod.def);
                if (r && !Object.prototype.hasOwnProperty.call(r, t.discriminator)) throw Error(`Invalid discriminated union option at index "${n}"`)
            });
            let r = b(() => {
                let e = t.options,
                    n = new Map;
                for (let r of e) {
                    let e = r._zod.propValues ? .[t.discriminator];
                    if (!e || 0 === e.size) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
                    for (let t of e) {
                        if (n.has(t)) throw Error(`Duplicate discriminator value "${String(t)}"`);
                        n.set(t, r)
                    }
                }
                return n
            });
            e._zod.parse = (i, o) => {
                let a = i.value;
                if (!F(a)) return i.issues.push({
                    code: "invalid_type",
                    expected: "object",
                    input: a,
                    inst: e
                }), i;
                let s = r.value.get(a ? .[t.discriminator]);
                return s ? s._zod.run(i, o) : t.unionFallback || "backward" === o.direction ? n(i, o) : (i.issues.push({
                    code: "invalid_union",
                    errors: [],
                    note: "No matching discriminator",
                    discriminator: t.discriminator,
                    options: Array.from(r.value.keys()),
                    input: a,
                    path: [t.discriminator],
                    inst: e
                }), i)
            }
        }),
        rr = eF("$ZodIntersection", (e, t) => {
            nh.init(e, t), e._zod.parse = (e, n) => {
                let r = e.value,
                    i = t.left._zod.run({
                        value: r,
                        issues: []
                    }, n),
                    o = t.right._zod.run({
                        value: r,
                        issues: []
                    }, n);
                return i instanceof Promise || o instanceof Promise ? Promise.all([i, o]).then(([t, n]) => ri(e, t, n)) : ri(e, i, o)
            }
        });

    function ri(e, t, n) {
        let r, i = new Map,
            o = new Map,
            a = (e, t) => {
                let n;
                if ("unrecognized_keys" !== e.code || e.path ? .length)
                    if ("invalid_key" !== e.code || "record" !== e.origin || e.path ? .length !== 1) return !1;
                    else {
                        let t = String(e.path[0]);
                        o.has(t) || o.set(t, e), n = [t]
                    }
                else r ? ? (r = e), n = e.keys;
                for (let e of n) i.has(e) || i.set(e, {}), i.get(e)[t] = !0;
                return !0
            };
        for (let n of t.issues) a(n, "l") || e.issues.push(n);
        for (let t of n.issues) a(t, "r") || e.issues.push(t);
        let s = [...i].filter(([, e]) => e.l && e.r).map(([e]) => e);
        if (s.length) {
            let t = r ? s.filter(e => r.keys.includes(e)) : [];
            for (let n of (t.length && e.issues.push({ ...r,
                    keys: t
                }), s)) !t.includes(n) && o.has(n) && e.issues.push(o.get(n))
        }
        let u = function e(t, n) {
            if (t === n || t instanceof Date && n instanceof Date && +t == +n) return {
                valid: !0,
                data: t
            };
            if (D(t) && D(n)) {
                let r = Object.keys(n),
                    i = Object.keys(t).filter(e => -1 !== r.indexOf(e)),
                    o = { ...t,
                        ...n
                    };
                for (let r of (Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__, i)) {
                    if ("__proto__" === r) continue;
                    let i = e(t[r], n[r]);
                    if (!i.valid) return {
                        valid: !1,
                        mergeErrorPath: [r, ...i.mergeErrorPath]
                    };
                    o[r] = i.data
                }
                return {
                    valid: !0,
                    data: o
                }
            }
            if (Array.isArray(t) && Array.isArray(n)) {
                if (t.length !== n.length) return {
                    valid: !1,
                    mergeErrorPath: []
                };
                let r = [];
                for (let i = 0; i < t.length; i++) {
                    let o = e(t[i], n[i]);
                    if (!o.valid) return {
                        valid: !1,
                        mergeErrorPath: [i, ...o.mergeErrorPath]
                    };
                    r.push(o.data)
                }
                return {
                    valid: !0,
                    data: r
                }
            }
            return {
                valid: !1,
                mergeErrorPath: []
            }
        }(t.value, n.value);
        if (!u.valid) {
            if (eo(e)) return e;
            throw Error(`Unmergable intersection. Error path: ${JSON.stringify(u.mergeErrorPath)}`)
        }
        return e.value = u.data, e
    }
    let ro = eF("$ZodTuple", (e, t) => {
        nh.init(e, t);
        let n = t.items,
            r = eC.memoizer;
        r ? .attach(e), e._zod.parse = (i, o) => {
            let a = i.value;
            if (!Array.isArray(a)) return i.issues.push({
                input: a,
                inst: e,
                expected: "tuple",
                code: "invalid_type"
            }), i;
            i.value = r ? r.alloc(e, i, [], o) : [];
            let s = [],
                u = ra(n, "optin"),
                l = ra(n, "optout");
            if (!t.rest) {
                if (a.length < u) return i.issues.push({
                    code: "too_small",
                    minimum: u,
                    inclusive: !0,
                    input: a,
                    inst: e,
                    origin: "array"
                }), i;
                a.length > n.length && i.issues.push({
                    code: "too_big",
                    maximum: n.length,
                    inclusive: !0,
                    input: a,
                    inst: e,
                    origin: "array"
                })
            }
            let c = Array(n.length);
            for (let e = 0; e < n.length; e++) {
                let t = n[e]._zod.run({
                    value: a[e],
                    issues: []
                }, o);
                t instanceof Promise ? s.push(t.then(t => {
                    c[e] = t
                })) : c[e] = t
            }
            if (t.rest) {
                let e = n.length - 1;
                for (let r of a.slice(n.length)) {
                    e++;
                    let n = t.rest._zod.run({
                        value: r,
                        issues: []
                    }, o);
                    n instanceof Promise ? s.push(n.then(t => rs(t, i, e))) : rs(n, i, e)
                }
            }
            return s.length ? Promise.all(s).then(() => ru(c, i, n, a, l)) : ru(c, i, n, a, l)
        }
    });

    function ra(e, t) {
        for (let n = e.length - 1; n >= 0; n--)
            if (!("optin" === t ? void 0 !== e[n]._zod.optin : "optional" === e[n]._zod.optout)) return n + 1;
        return 0
    }

    function rs(e, t, n) {
        e.issues.length && t.issues.push(...es(n, e.issues)), t.value[n] = e.value
    }

    function ru(e, t, n, r, i) {
        for (let o = 0; o < n.length; o++) {
            let a = e[o],
                s = o < r.length;
            if (!s && o >= i && "optional" === n[o]._zod.optin) {
                t.value.length = o;
                break
            }
            if (a.issues.length) {
                if (!s && o >= i) {
                    t.value.length = o;
                    break
                }
                t.issues.push(...es(o, a.issues))
            }
            t.value[o] = a.value
        }
        for (let e = t.value.length - 1; e >= r.length; e--)
            if ("optional" === n[e]._zod.optout && void 0 === t.value[e]) t.value.length = e;
            else break;
        return t
    }

    function rl(e, t, n, r, i, o, a) {
        e.issues.length && (J.has(typeof r) ? n.issues.push(...es(r, e.issues)) : n.issues.push({
            code: "invalid_key",
            origin: "map",
            input: i,
            inst: o,
            issues: e.issues.map(e => ec(e, a, eM()))
        })), t.issues.length && (J.has(typeof r) ? n.issues.push(...es(r, t.issues)) : n.issues.push({
            origin: "map",
            code: "invalid_element",
            input: i,
            inst: o,
            key: r,
            issues: t.issues.map(e => ec(e, a, eM()))
        })), n.value.set(e.value, t.value)
    }

    function rc(e, t) {
        e.issues.length && t.issues.push(...e.issues), t.value.add(e.value)
    }(e, t) => {
        nh.init(e, t);
        let n = eC.memoizer;
        n ? .attach(e), e._zod.parse = (r, i) => {
            let o = r.value;
            if (!D(o)) return r.issues.push({
                expected: "record",
                code: "invalid_type",
                input: o,
                inst: e
            }), r;
            let a = [],
                s = t.keyType._zod.values;
            if (s && !t.partial) {
                let u;
                r.value = n ? n.alloc(e, r, {}, i) : {};
                let l = new Set;
                for (let n of s)
                    if ("string" == typeof n || "number" == typeof n || "symbol" == typeof n) {
                        if (l.add("number" == typeof n ? n.toString() : n), "__proto__" === n) continue;
                        let s = t.keyType._zod.run({
                            value: n,
                            issues: []
                        }, i);
                        if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                        if (s.issues.length) {
                            r.issues.push({
                                code: "invalid_key",
                                origin: "record",
                                issues: s.issues.map(e => ec(e, i, eM())),
                                input: n,
                                path: [n],
                                inst: e
                            });
                            continue
                        }
                        let u = s.value;
                        if ("__proto__" === u) continue;
                        let c = t.valueType._zod.run({
                            value: o[n],
                            issues: []
                        }, i);
                        c instanceof Promise ? a.push(c.then(e => {
                            e.issues.length && r.issues.push(...es(n, e.issues)), r.value[u] = e.value
                        })) : (c.issues.length && r.issues.push(...es(n, c.issues)), r.value[u] = c.value)
                    }
                for (let e in o)
                    if (!l.has(e))
                        if ("loose" === t.mode) {
                            if ("__proto__" === e) continue;
                            r.value[e] = o[e]
                        } else(u = u ? ? []).push(e);
                u && u.length > 0 && r.issues.push({
                    code: "unrecognized_keys",
                    input: o,
                    inst: e,
                    keys: u,
                    continue: !0
                })
            } else {
                let u;
                for (let l of (r.value = n ? n.alloc(e, r, {}, i) : {}, Reflect.ownKeys(o))) {
                    if ("__proto__" === l || !Object.prototype.propertyIsEnumerable.call(o, l)) continue;
                    let n = t.keyType._zod.run({
                        value: l,
                        issues: []
                    }, i);
                    if (n instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                    if ("string" == typeof l && t_.test(l) && n.issues.length) {
                        let e = t.keyType._zod.run({
                            value: Number(l),
                            issues: []
                        }, i);
                        if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                        0 === e.issues.length && (n = e)
                    }
                    if (n.issues.length) {
                        "loose" === t.mode ? r.value[l] = o[l] : s ? (u = u ? ? []).push(l) : r.issues.push({
                            code: "invalid_key",
                            origin: "record",
                            issues: n.issues.map(e => ec(e, i, eM())),
                            input: l,
                            path: [l],
                            inst: e
                        });
                        continue
                    }
                    let c = n.value;
                    if ("__proto__" === c) continue;
                    let d = t.valueType._zod.run({
                        value: o[l],
                        issues: []
                    }, i);
                    d instanceof Promise ? a.push(d.then(e => {
                        e.issues.length && r.issues.push(...es(l, e.issues)), r.value[c] = e.value
                    })) : (d.issues.length && r.issues.push(...es(l, d.issues)), r.value[c] = d.value)
                }
                u && u.length > 0 && r.issues.push({
                    code: "unrecognized_keys",
                    input: o,
                    inst: e,
                    keys: u,
                    continue: !0
                })
            }
            return a.length ? Promise.all(a).then(() => r) : r
        }
    }, (e, t) => {
        nh.init(e, t);
        let n = eC.memoizer;
        n ? .attach(e), e._zod.parse = (r, i) => {
            let o = r.value;
            if (!(o instanceof Set)) return r.issues.push({
                input: o,
                inst: e,
                expected: "set",
                code: "invalid_type"
            }), r;
            let a = [];
            for (let s of (r.value = n ? n.alloc(e, r, new Set, i) : new Set, o)) {
                let e = t.valueType._zod.run({
                    value: s,
                    issues: []
                }, i);
                e instanceof Promise ? a.push(e.then(e => rc(e, r))) : rc(e, r)
            }
            return a.length ? Promise.all(a).then(() => r) : r
        }
    };
    let rd = eF("$ZodEnum", (e, t) => {
            nh.init(e, t);
            let n = v(t.entries),
                r = new Set(n);
            e._zod.values = r;
            let i = n.filter(e => J.has(typeof e));
            e._zod.pattern = new RegExp(i.length ? `^(${i.map(e=>B(e.toString())).join("|")})$` : "^[^\\s\\S]$"), e._zod.parse = (t, i) => {
                let o = t.value;
                return r.has(o) || t.issues.push({
                    code: "invalid_value",
                    values: n,
                    input: o,
                    inst: e
                }), t
            }
        }),
        rp = eF("$ZodLiteral", (e, t) => {
            nh.init(e, t);
            let n = new Set(t.values);
            e._zod.values = n, e._zod.pattern = new RegExp(t.values.length ? `^(${t.values.map(e=>"string"==typeof e?B(e):e?B(e.toString()):String(e)).join("|")})$` : "^[^\\s\\S]$"), e._zod.parse = (r, i) => {
                let o = r.value;
                return n.has(o) || r.issues.push({
                    code: "invalid_value",
                    values: t.values,
                    input: o,
                    inst: e
                }), r
            }
        }),
        rf = ((e, t) => {
            nh.init(e, t), e._zod.parse = (t, n) => {
                let r = t.value;
                return r instanceof File || t.issues.push({
                    expected: "file",
                    code: "invalid_type",
                    input: r,
                    inst: e
                }), t
            }
        }, eF("$ZodTransform", (e, t) => {
            nh.init(e, t), e._zod.optin = "optional", eC.memoizer ? .guard(e), e._zod.parse = (n, r) => {
                if ("backward" === r.direction) throw new eD(e.constructor.name);
                let i = t.transform(n.value, n);
                if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then(e => (n.value = e, n));
                if (i instanceof Promise) throw new eR;
                return n.value = i, n
            }
        }));

    function rh(e, t) {
        return e.value = t.issues.length ? void 0 : t.value, e
    }
    let rm = eF("$ZodOptional", (e, t) => {
            nh.init(e, t), eZ(e, "optin", e => "defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional"), e._zod.optout = "optional", eZ(e, "values", e => {
                let t = e.def.innerType._zod.values;
                return t ? new Set([...t, void 0]) : void 0
            }), eZ(e, "pattern", e => {
                let t = e.def.innerType._zod.pattern;
                return t ? RegExp(`^(${w(t.source)})?$`) : void 0
            }), e._zod.parse = (e, n) => {
                if (void 0 === e.value) {
                    if ("defaulted" !== t.innerType._zod.optin) return e;
                    let r = t.innerType._zod.run({
                        value: e.value,
                        issues: []
                    }, n);
                    return r instanceof Promise ? r.then(t => rh(e, t)) : rh(e, r)
                }
                return t.innerType._zod.run(e, n)
            }
        }),
        rg = eF("$ZodExactOptional", (e, t) => {
            rm.init(e, t), eZ(e, "values", e => e.def.innerType._zod.values), eZ(e, "pattern", e => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n)
        }),
        rv = eF("$ZodNullable", (e, t) => {
            nh.init(e, t), eZ(e, "optin", e => e.def.innerType._zod.optin), eZ(e, "optout", e => e.def.innerType._zod.optout), eZ(e, "pattern", e => {
                let t = e.def.innerType._zod.pattern;
                return t ? RegExp(`^(${w(t.source)}|null)$`) : void 0
            }), eZ(e, "values", e => e.def.innerType._zod.values ? new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => null === e.value ? e : t.innerType._zod.run(e, n)
        }),
        ry = eF("$ZodDefault", (e, t) => {
            nh.init(e, t), e._zod.optin = "defaulted", eZ(e, "values", e => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
                if ("backward" === n.direction) return t.innerType._zod.run(e, n);
                if (void 0 === e.value) return e.value = t.defaultValue, e;
                let r = t.innerType._zod.run(e, n);
                return r instanceof Promise ? r.then(e => r_(e, t)) : r_(r, t)
            }
        });

    function r_(e, t) {
        return void 0 === e.value && (e.value = t.defaultValue), e
    }
    let rb = eF("$ZodPrefault", (e, t) => {
            nh.init(e, t), e._zod.optin = "defaulted", eZ(e, "values", e => e.def.innerType._zod.values), e._zod.parse = (e, n) => ("backward" === n.direction || void 0 === e.value && (e.value = t.defaultValue), t.innerType._zod.run(e, n))
        }),
        rz = eF("$ZodNonOptional", (e, t) => {
            nh.init(e, t), eZ(e, "values", e => {
                let t = e.def.innerType._zod.values;
                return t ? new Set([...t].filter(e => void 0 !== e)) : void 0
            }), e._zod.parse = (n, r) => {
                let i = t.innerType._zod.run(n, r);
                return i instanceof Promise ? i.then(t => rw(t, e)) : rw(i, e)
            }
        });

    function rw(e, t) {
        return e.issues.length || void 0 !== e.value || e.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: e.value,
            inst: t
        }), e
    }

    function rk(e, t, n, r) {
        return t.issues.length ? e.value = n.catchValue({ ...t,
            value: e.value,
            error: {
                issues: t.issues.map(e => ec(e, r, eM()))
            },
            input: e.value
        }) : (e.value = t.value, t.memo && (e.memo = !0)), e
    }(e, t) => {
        nh.init(e, t), e._zod.parse = (e, n) => {
            if ("backward" === n.direction) throw new eD("ZodSuccess");
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise ? r.then(t => (e.value = 0 === t.issues.length, e)) : (e.value = 0 === r.issues.length, e)
        }
    };
    let r$ = eF("$ZodCatch", (e, t) => {
            nh.init(e, t), eZ(e, "optin", e => "defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional"), eZ(e, "optout", e => e.def.innerType._zod.optout), eZ(e, "values", e => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
                if ("backward" === n.direction) return t.innerType._zod.run(e, n);
                let r = t.innerType._zod.run({
                    value: e.value,
                    issues: []
                }, n);
                return r instanceof Promise ? r.then(r => rk(e, r, t, n)) : rk(e, r, t, n)
            }
        }),
        rO = ((e, t) => {
            nh.init(e, t), e._zod.parse = (t, n) => ("number" == typeof t.value && Number.isNaN(t.value) || t.issues.push({
                input: t.value,
                inst: e,
                expected: "nan",
                code: "invalid_type"
            }), t)
        }, eF("$ZodPipe", (e, t) => {
            nh.init(e, t), eZ(e, "values", e => e.def.in._zod.values), eZ(e, "optin", e => e.def.in._zod.optin), eZ(e, "optout", e => e.def.out._zod.optout), eZ(e, "propValues", e => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
                if ("backward" === n.direction) {
                    let r = t.out._zod.run(e, n);
                    return r instanceof Promise ? r.then(e => rx(e, t.in, n)) : rx(r, t.in, n)
                }
                let r = t.in._zod.run(e, n);
                return r instanceof Promise ? r.then(e => rx(e, t.out, n)) : rx(r, t.out, n)
            }
        }));

    function rx(e, t, n) {
        return e.issues.some(e => "unrecognized_keys" !== e.code) ? (e.aborted = !0, e) : t._zod.run({
            value: e.value,
            issues: e.issues
        }, n)
    }

    function rS(e, t, n) {
        if (e.issues.length) return e.aborted = !0, e;
        if ("forward" === (n.direction || "forward")) {
            let r = t.transform(e.value, e);
            return r instanceof Promise ? r.then(r => rP(e, r, t.out, n)) : rP(e, r, t.out, n)
        } {
            let r = t.reverseTransform(e.value, e);
            return r instanceof Promise ? r.then(r => rP(e, r, t.in, n)) : rP(e, r, t.in, n)
        }
    }

    function rP(e, t, n, r) {
        return e.issues.length ? (e.aborted = !0, e) : n._zod.run({
            value: t,
            issues: e.issues
        }, r)
    }(e, t) => {
        nh.init(e, t), eZ(e, "values", e => e.def.in._zod.values), eZ(e, "optin", e => e.def.in._zod.optin), eZ(e, "optout", e => e.def.out._zod.optout), eZ(e, "propValues", e => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
            if ("forward" === (n.direction || "forward")) {
                let r = t.in._zod.run(e, n);
                return r instanceof Promise ? r.then(e => rS(e, t, n)) : rS(r, t, n)
            } {
                let r = t.out._zod.run(e, n);
                return r instanceof Promise ? r.then(e => rS(e, t, n)) : rS(r, t, n)
            }
        }
    }, (e, t) => {
        rO.init(e, t)
    };
    let rA = eF("$ZodReadonly", (e, t) => {
        nh.init(e, t), eZ(e, "propValues", e => e.def.innerType._zod.propValues), eZ(e, "values", e => e.def.innerType._zod.values), eZ(e, "optin", e => e.def.innerType ? ._zod ? .optin), eZ(e, "optout", e => e.def.innerType ? ._zod ? .optout), e._zod.parse = (e, n) => {
            if ("backward" === n.direction) return t.innerType._zod.run(e, n);
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise ? r.then(rZ) : rZ(r)
        }
    });

    function rZ(e) {
        return e.memo || (e.value = Object.freeze(e.value)), e
    }(e, t) => {
        nh.init(e, t);
        let n = [];
        for (let e of t.parts)
            if ("object" == typeof e && null !== e) {
                if (!e._zod.pattern) throw Error(`Invalid template literal part, no pattern found: ${[...e._zod.traits].shift()}`);
                let t = e._zod.pattern instanceof RegExp ? e._zod.pattern.source : e._zod.pattern;
                if (!t) throw Error(`Invalid template literal part: ${e._zod.traits}`);
                let r = +!!t.startsWith("^"),
                    i = t.endsWith("$") ? t.length - 1 : t.length;
                n.push(t.slice(r, i))
            } else if (null === e || L.has(typeof e)) n.push(B(`${e}`));
        else throw Error(`Invalid template literal part: ${e}`);
        e._zod.pattern = RegExp(`^${n.join("")}$`), e._zod.parse = (n, r) => ("string" != typeof n.value ? n.issues.push({
            input: n.value,
            inst: e,
            expected: "string",
            code: "invalid_type"
        }) : (e._zod.pattern.lastIndex = 0, e._zod.pattern.test(n.value) || n.issues.push({
            input: n.value,
            inst: e,
            code: "invalid_format",
            format: t.format ? ? "template_literal",
            pattern: e._zod.pattern.source
        })), n)
    }, (e, t) => {
        nh.init(e, t), O(e._zod, "innerType", () => (t._cachedInner || (t._cachedInner = t.getter()), t._cachedInner)), eZ(e, "pattern", e => e.innerType ? ._zod ? .pattern), eZ(e, "propValues", e => e.innerType ? ._zod ? .propValues), eZ(e, "optin", e => e.innerType ? ._zod ? .optin ? ? void 0), eZ(e, "optout", e => e.innerType ? ._zod ? .optout ? ? void 0), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n)
    };
    let rj = eF("$ZodCustom", (e, t) => {
        tR.init(e, t), nh.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = n => {
            let r = n.value,
                i = t.fn(r);
            if (i instanceof Promise) return i.then(t => rE(t, n, r, e));
            rE(i, n, r, e)
        }
    });

    function rE(e, t, n, r) {
        if (!e) {
            let e = {
                code: "custom",
                input: n,
                inst: r,
                path: [...r._zod.def.path ? ? []],
                continue: !r._zod.def.abort
            };
            r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(eg(e))
        }
    }

    function rT(e, t) {
        return new tU({
            check: "less_than",
            ...K(t),
            value: e,
            inclusive: !1
        })
    }

    function rI(e, t) {
        return new tU({
            check: "less_than",
            ...K(t),
            value: e,
            inclusive: !0
        })
    }

    function rN(e, t) {
        return new tJ({
            check: "greater_than",
            ...K(t),
            value: e,
            inclusive: !1
        })
    }

    function rF(e, t) {
        return new tJ({
            check: "greater_than",
            ...K(t),
            value: e,
            inclusive: !0
        })
    }

    function rR(e, t) {
        return new tL({
            check: "multiple_of",
            ...K(t),
            value: e
        })
    }

    function rD(e, t) {
        return new tG({
            check: "max_length",
            ...K(t),
            maximum: e
        })
    }

    function rC(e, t) {
        return new tX({
            check: "min_length",
            ...K(t),
            minimum: e
        })
    }

    function rM(e, t) {
        return new tH({
            check: "length_equals",
            ...K(t),
            length: e
        })
    }

    function rU(e) {
        return new t6({
            check: "overwrite",
            tx: e
        })
    }
    e.i(682358);
    var rJ, rL, rB = e.i(922143),
        rB = rB,
        rV = rB,
        rK = rB,
        rW = rB,
        rq = rB,
        rG = rB,
        rX = rB,
        rH = rB,
        rY = rB,
        rQ = rB,
        r0 = rB,
        r1 = rB,
        r4 = rB,
        r9 = rB,
        r2 = rB;

    function r6(e, ...t) {
        for (let n of t)
            for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && S(e, t, n[t]);
        return e
    }

    function r3(e) {
        let t = e ? .target ? ? "draft-2020-12";
        return "draft-4" === t && (t = "draft-04"), "draft-7" === t && (t = "draft-07"), {
            processors: e.processors ? ? {},
            metadataRegistry: e ? .metadata ? ? eq,
            target: t,
            unrepresentable: e ? .unrepresentable ? ? "throw",
            override: e ? .override ? ? (() => {}),
            io: e ? .io ? ? "output",
            counter: 0,
            seen: new Map,
            sharedDefsExtractedFor: void 0,
            sharedEmitDoneFor: void 0,
            cycles: e ? .cycles ? ? "ref",
            reused: e ? .reused ? ? "inline",
            intersections: [],
            deferred: [],
            external: e ? .external ? ? void 0
        }
    }

    function r5(e, t, n, r, i) {
        let o = "function" == typeof t.unrepresentable ? t.unrepresentable({
            zodSchema: e,
            path: r.path,
            message: i
        }) : t.unrepresentable;
        if ("any" === o) return !1;
        if (void 0 === o || "throw" === o) throw Error(i);
        return Object.assign(n, o), !0
    }

    function r8(e, t, n = {
        path: [],
        schemaPath: []
    }) {
        var r;
        let i = e._zod.def,
            o = t.seen.get(e);
        if (o) return o.count++, n.schemaPath.includes(e) && (o.cycle = n.path), o.schema;
        let a = {
            schema: {},
            count: 1,
            cycle: void 0,
            path: n.path
        };
        t.seen.set(e, a), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
        let s = e._zod.toJSONSchema ? .();
        if (s) a.schema = s;
        else {
            let r = { ...n,
                schemaPath: [...n.schemaPath, e],
                path: n.path
            };
            if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, a.schema, r);
            else {
                let n = a.schema,
                    o = t.processors[i.type];
                if (!o) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
                o(e, t, n, r)
            }
            let o = e._zod.parent;
            o && (a.ref || (a.ref = o), r8(o, t, r), t.seen.get(o).isParent = !0)
        }
        let u = t.metadataRegistry.get(e);
        return u && r6(a.schema, u), "input" === t.io && function e(t, n) {
            let r = n ? ? {
                seen: new Set
            };
            if (r.seen.has(t)) return !1;
            r.seen.add(t);
            let i = t._zod.def;
            if ("transform" === i.type) return !0;
            if ("array" === i.type) return e(i.element, r);
            if ("set" === i.type) return e(i.valueType, r);
            if ("lazy" === i.type) return e(i.getter(), r);
            if ("promise" === i.type || "optional" === i.type || "nonoptional" === i.type || "nullable" === i.type || "readonly" === i.type || "default" === i.type || "prefault" === i.type || "catch" === i.type) return e(i.innerType, r);
            if ("intersection" === i.type) return e(i.left, r) || e(i.right, r);
            if ("record" === i.type || "map" === i.type) return e(i.keyType, r) || e(i.valueType, r);
            if ("pipe" === i.type) return !!t._zod.traits.has("$ZodCodec") || e(i.in, r) || e(i.out, r);
            if ("object" === i.type) {
                for (let t in i.shape)
                    if (e(i.shape[t], r)) return !0;
                return !1
            }
            if ("union" === i.type) {
                for (let t of i.options)
                    if (e(t, r)) return !0;
                return !1
            }
            if ("tuple" === i.type) {
                for (let t of i.items)
                    if (e(t, r)) return !0;
                if (i.rest && e(i.rest, r)) return !0
            }
            return !1
        }(e) && (delete a.schema.examples, delete a.schema.default), "input" === t.io && "_prefault" in a.schema && ((r = a.schema).default ? ? (r.default = a.schema._prefault)), delete a.schema._prefault, t.seen.get(e).schema
    }

    function r7(e) {
        return e.replace(/~/g, "~0").replace(/\//g, "~1")
    }

    function ie(e, t) {
        let n = e.seen.get(t);
        if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
        if (e.external && e.sharedDefsExtractedFor === e.external) return;
        let r = new Map;
        for (let t of e.seen.entries()) {
            let n = e.metadataRegistry.get(t[0]) ? .id;
            if (n) {
                let e = r.get(n);
                if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
                r.set(n, t[0])
            }
        }
        let i = t => {
            if (t[1].schema.$ref) return;
            let r = t[1],
                {
                    ref: i,
                    defId: o
                } = (t => {
                    let r = "draft-2020-12" === e.target ? "$defs" : "definitions";
                    if (e.external) {
                        let n = e.external.registry.get(t[0]) ? .id,
                            i = e.external.uri ? ? (e => e);
                        if (n) return {
                            ref: i(n)
                        };
                        let o = t[1].defId ? ? t[1].schema.id ? ? `schema${e.counter++}`;
                        return t[1].defId = o, {
                            defId: o,
                            ref: `${i("__shared")}#/${r}/${r7(o)}`
                        }
                    }
                    let i = `#/${r}/`;
                    if (t[1] === n && !t[1].schema.id) return {
                        ref: "#"
                    };
                    let o = t[1].schema.id ? ? `__schema${e.counter++}`;
                    return {
                        defId: o,
                        ref: i + r7(o)
                    }
                })(t);
            r.def = { ...r.schema
            }, o && (r.defId = o);
            let a = r.schema;
            for (let e in a) delete a[e];
            a.$ref = i
        };
        if ("throw" === e.cycles)
            for (let t of e.seen.entries()) {
                let e = t[1];
                if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)
            }
        for (let n of e.seen.entries()) {
            let r = n[1];
            if (t === n[0]) {
                i(n);
                continue
            }
            if (e.external) {
                let r = e.external.registry.get(n[0]) ? .id;
                if (t !== n[0] && r) {
                    i(n);
                    continue
                }
            }
            if (e.metadataRegistry.get(n[0]) ? .id || r.cycle || r.count > 1 && "ref" === e.reused) {
                i(n);
                continue
            }
        }
        e.external && (e.sharedDefsExtractedFor = e.external)
    }
    let it = new Set(["type", "properties", "required", "additionalProperties"]),
        ir = ["oneOf", "anyOf"];

    function ii(e) {
        let t = e.additionalProperties;
        return void 0 === t || !1 === t || "object" != typeof t || null === t ? null : Object.keys(t).length ? t : null
    }

    function io(e) {
        let t = [];
        for (let n of e) {
            if ("object" != typeof n || "object" !== n.type) return null;
            for (let e in n)
                if (!it.has(e)) return null;
            t.push(n)
        }
        let n = {},
            r = new Set;
        for (let e of t) {
            for (let r in e.properties) {
                if (Object.prototype.hasOwnProperty.call(n, r)) continue;
                let e = [];
                for (let n of t) {
                    let t = n.properties ? .[r] ? ? ii(n);
                    null != t && (e.some(e => JSON.stringify(e) === JSON.stringify(t)) || e.push(t))
                }
                S(n, r, 1 === e.length ? e[0] : io(e) ? ? {
                    allOf: e
                })
            }
            for (let t of e.required ? ? []) r.add(t)
        }
        let i = {
            type: "object",
            properties: n
        };
        if (r.size && (i.required = [...r]), t.every(e => !1 === e.additionalProperties)) i.additionalProperties = !1;
        else {
            let e = [];
            for (let n of t) {
                let t = ii(n);
                t && !e.some(e => JSON.stringify(e) === JSON.stringify(t)) && e.push(t)
            }
            1 === e.length ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = {
                allOf: e
            })
        }
        return i
    }

    function ia(e, t) {
        let n = e.seen.get(t);
        if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
        let r = t => {
            let n = e.seen.get(t);
            if (null === n.ref) return;
            let i = n.def ? ? n.schema,
                o = { ...i
                },
                a = n.ref;
            if (n.ref = null, a) {
                r(a);
                let n = e.seen.get(a),
                    s = n.schema;
                if (s.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target) ? (i.allOf = i.allOf ? ? [], i.allOf.push(s)) : r6(i, s), r6(i, o), t._zod.parent === a)
                    for (let e in i) "$ref" !== e && "allOf" !== e && (e in o || delete i[e]);
                if (s.$ref && n.def)
                    for (let e in i) "$ref" !== e && "allOf" !== e && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e]
            }
            let s = t._zod.parent;
            if (s && s !== a) {
                r(s);
                let t = e.seen.get(s);
                if (t ? .schema.$ref && (i.$ref = t.schema.$ref, t.def))
                    for (let e in i) "$ref" !== e && "allOf" !== e && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e]
            }
            e.override({
                zodSchema: t,
                jsonSchema: i,
                path: n.path ? ? []
            })
        };
        if (!e.external || e.sharedEmitDoneFor !== e.external) {
            for (let t of [...e.seen.entries()].reverse()) r(t[0]);
            if ("openapi-3.0" !== e.target)
                for (let t of e.seen.entries()) ! function e(t) {
                    let n = t.anyOf;
                    if (!Array.isArray(n) || 0 === n.length || void 0 !== t.type) return;
                    let r = [];
                    for (let t of n) {
                        if (!t || "object" != typeof t) return;
                        e(t);
                        let n = Object.keys(t);
                        if (1 !== n.length || "type" !== n[0]) return;
                        let i = t.type;
                        for (let e of Array.isArray(i) ? i : [i]) {
                            if ("string" != typeof e) return;
                            r.includes(e) || r.push(e)
                        }
                    }
                    delete t.anyOf, t.type = 1 === r.length ? r[0] : r
                }(t[1].def ? ? t[1].schema);
            for (let t of e.deferred) t();
            if (e.intersections.length) {
                let t = new Map;
                for (let n of e.seen.values())
                    for (let e of [n.schema, n.def]) {
                        let n = e ? .allOf;
                        if (!Array.isArray(n)) continue;
                        let r = t.get(n);
                        r ? r.push(e) : t.set(n, [e])
                    }
                for (let n of e.intersections)
                    for (let e of t.get(n) ? ? []) ! function(e) {
                        let t = e.allOf;
                        if (!Array.isArray(t) || t.length < 2) return;
                        for (let t of it)
                            if (t in e) return;
                        let n = t.filter(e => ir.some(t => Array.isArray(e[t]))),
                            r = null;
                        if (n.length) {
                            let e = n[0],
                                i = ir.find(t => Array.isArray(e[t]));
                            if (1 !== Object.keys(e).length) return;
                            let o = t.filter(t => t !== e),
                                a = e[i].map(e => io([...o, e]));
                            if (a.some(e => !e)) return;
                            r = {
                                [i]: a
                            }
                        } else r = io(t);
                        r && (delete e.allOf, r6(e, r))
                    }(e)
            }
        }
        let i = {};
        if ("draft-2020-12" === e.target ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : "draft-07" === e.target ? i.$schema = "http://json-schema.org/draft-07/schema#" : "draft-04" === e.target ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external ? .uri) {
            let n = e.external.registry.get(t) ? .id;
            if (!n) throw Error("Schema is missing an `id` property");
            i.$id = e.external.uri(n)
        }
        r6(i, n.defId ? n.schema : n.def ? ? n.schema);
        let o = e.metadataRegistry.get(t) ? .id;
        void 0 !== o && i.id === o && delete i.id;
        let a = e.external ? .defs ? ? {};
        if (!e.external || e.sharedEmitDoneFor !== e.external)
            for (let t of e.seen.entries()) {
                let e = t[1];
                e.def && e.defId && (e.def.id === e.defId && delete e.def.id, S(a, e.defId, e.def))
            }
        e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(a).length > 0 && ("draft-2020-12" === e.target ? i.$defs = a : i.definitions = a);
        try {
            let n = JSON.parse(JSON.stringify(i));
            return Object.defineProperty(n, "~standard", {
                value: { ...t["~standard"],
                    jsonSchema: {
                        input: is(t, "input", e.processors),
                        output: is(t, "output", e.processors)
                    }
                },
                enumerable: !1,
                writable: !1
            }), n
        } catch (e) {
            throw Error("Error converting schema to JSON.")
        }
    }
    let is = (e, t, n = {}) => r => {
            let {
                libraryOptions: i,
                target: o
            } = r ? ? {}, a = r3({ ...i ? ? {},
                target : o,
                io : t,
                processors: n
            });
            return r8(e, a), ie(a, e), ia(a, e)
        },
        iu = {
            guid: "uuid",
            url: "uri",
            datetime: "date-time",
            json_string: "json-string",
            regex: ""
        };
    new WeakMap;
    let il = Symbol();

    function ic(e, t, n, r, i) {
        let o = !1,
            a = JSON.stringify(e, (e, t) => "bigint" != typeof t ? t : (o = !0, null));
        return o ? (r5(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), il) : JSON.parse(a)
    }
    let id = (e, t, n, r) => {
            let i = e._zod.def;
            r8(i.innerType, t, r), t.seen.get(e).ref = i.innerType
        },
        ip = new WeakSet([Object.prototype, Error.prototype]);

    function ih(e, t, n) {
        Object.defineProperty(e, t, {
            configurable: !0,
            enumerable: !1,
            get() {
                let e = n(this);
                return Object.defineProperty(this, t, {
                    value: e,
                    configurable: !0,
                    writable: !0
                }), e
            },
            set(e) {
                Object.defineProperty(this, t, {
                    value: e,
                    configurable: !0,
                    writable: !0
                })
            }
        })
    }
    let im = eF("ZodError", (e, t) => {
        nn.init(e, t), e.name = "ZodError";
        let n = Object.getPrototypeOf(e);
        ip.has(n) || (ip.add(n), ih(n, "format", e => t => (function(e, t = e => e.message) {
            let n = {
                    _errors: []
                },
                r = (e, i = []) => {
                    for (let o of e.issues)
                        if ("invalid_union" === o.code && o.errors.length) o.errors.map(e => r({
                            issues: e
                        }, [...i, ...o.path]));
                        else if ("invalid_key" === o.code) r({
                        issues: o.issues
                    }, [...i, ...o.path]);
                    else if ("invalid_element" === o.code) r({
                        issues: o.issues
                    }, [...i, ...o.path]);
                    else {
                        let e = [...i, ...o.path];
                        if (0 === e.length) n._errors.push(t(o));
                        else {
                            let r = n,
                                i = 0;
                            for (; i < e.length;) {
                                let n = e[i],
                                    a = i === e.length - 1;
                                if ("_errors" === n) {
                                    a && r._errors.push(t(o)), i++;
                                    continue
                                }
                                Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
                                    value: {
                                        _errors: []
                                    },
                                    enumerable: !0,
                                    writable: !0,
                                    configurable: !0
                                });
                                let s = r[n];
                                a && s._errors.push(t(o)), r = s, i++
                            }
                        }
                    }
                };
            return r(e), n
        })(e, t)), ih(n, "flatten", e => t => (function(e, t = e => e.message) {
            let n = {},
                r = [];
            for (let a of e.issues)
                if (a.path.length > 0) {
                    var i, o;
                    (i = a.path[0], o = () => [], !Object.prototype.hasOwnProperty.call(n, i) && ("__proto__" === i ? Object.defineProperty(n, i, {
                        value: o(),
                        writable: !0,
                        enumerable: !0,
                        configurable: !0
                    }) : n[i] = o()), n[i]).push(t(a))
                } else r.push(t(a));
            return {
                formErrors: r,
                fieldErrors: n
            }
        })(e, t)), ih(n, "addIssue", e => t => {
            e.issues.push(t), e.message = JSON.stringify(e.issues, _, 2)
        }), ih(n, "addIssues", e => t => {
            e.issues.push(...t), e.message = JSON.stringify(e.issues, _, 2)
        }), Object.defineProperty(n, "isEmpty", {
            configurable: !0,
            enumerable: !1,
            get() {
                return 0 === this.issues.length
            }
        }))
    }, void 0, {
        Parent: Error
    });
    e.s(["ZodRealError", 0, im], 789282);
    let ig = no(im),
        iv = ns(im),
        iy = nl(im),
        i_ = nd(im),
        ib = (r = no(im), i = (e, t, n, o) => r(e, t, n ? { ...n,
            direction: "backward"
        } : {
            direction: "backward"
        }, ni(i, o))),
        iz = (o = no(im), a = (e, t, n, r) => o(e, t, n, ni(a, r))),
        iw = (s = ns(im), u = async (e, t, n, r) => {
            let i = n ? { ...n,
                direction: "backward"
            } : {
                direction: "backward"
            };
            return await s(e, t, i, ni(u, r))
        }),
        ik = (l = ns(im), c = async (e, t, n, r) => await l(e, t, n, ni(c, r))),
        i$ = (e, t, n) => {
            let r = n ? { ...n,
                direction: "backward"
            } : {
                direction: "backward"
            };
            return nl(im)(e, t, r)
        },
        iO = (e, t, n) => nl(im)(e, t, n),
        ix = async (e, t, n) => {
            let r = n ? { ...n,
                direction: "backward"
            } : {
                direction: "backward"
            };
            return nd(im)(e, t, r)
        },
        iS = async (e, t, n) => nd(im)(e, t, n);

    function iP() {
        eC.memoizer || eM({
            memoizer: eW
        })
    }
    let iA = eF("ZodType", (e, t) => (eC.localeError || eM({
            localeError: (() => {
                let e = {
                        string: {
                            unit: "characters",
                            verb: "to have"
                        },
                        file: {
                            unit: "bytes",
                            verb: "to have"
                        },
                        array: {
                            unit: "items",
                            verb: "to have"
                        },
                        set: {
                            unit: "items",
                            verb: "to have"
                        },
                        map: {
                            unit: "entries",
                            verb: "to have"
                        }
                    },
                    t = {
                        regex: "input",
                        email: "email address",
                        url: "URL",
                        emoji: "emoji",
                        uuid: "UUID",
                        uuidv4: "UUIDv4",
                        uuidv6: "UUIDv6",
                        nanoid: "nanoid",
                        guid: "GUID",
                        cuid: "cuid",
                        cuid2: "cuid2",
                        ulid: "ULID",
                        xid: "XID",
                        ksuid: "KSUID",
                        datetime: "ISO datetime",
                        date: "ISO date",
                        time: "ISO time",
                        duration: "ISO duration",
                        ipv4: "IPv4 address",
                        ipv6: "IPv6 address",
                        mac: "MAC address",
                        cidrv4: "IPv4 range",
                        cidrv6: "IPv6 range",
                        base64: "base64-encoded string",
                        base64url: "base64url-encoded string",
                        json_string: "JSON string",
                        e164: "E.164 number",
                        credit_card: "credit card number",
                        jwt: "JWT",
                        template_literal: "input"
                    },
                    n = {
                        nan: "NaN"
                    };

                function r(e, t) {
                    return "number" !== e || "number" != typeof t || Number.isFinite(t) ? n[e] ? ? e : String(t)
                }
                return n => {
                    switch (n.code) {
                        case "invalid_type":
                            {
                                let e = r(n.expected),
                                    t = r(em(n.input), n.input);
                                return `Invalid input: expected ${e}, received ${t}`
                            }
                        case "invalid_value":
                            if (1 === n.values.length) return `Invalid input: expected ${q(n.values[0])}`;
                            return `Invalid option: expected one of ${y(n.values,"|")}`;
                        case "too_big":
                            {
                                let t = n.exact ? "exactly " : n.inclusive ? "<=" : "<",
                                    r = e[n.origin] ? ? null;
                                if (r) return `Too big: expected ${n.origin??"value"} to have ${t}${n.maximum.toString()} ${r.unit??"elements"}`;
                                return `Too big: expected ${n.origin??"value"} to be ${t}${n.maximum.toString()}`
                            }
                        case "too_small":
                            {
                                let t = n.exact ? "exactly " : n.inclusive ? ">=" : ">",
                                    r = e[n.origin] ? ? null;
                                if (r) return `Too small: expected ${n.origin} to have ${t}${n.minimum.toString()} ${r.unit}`;
                                return `Too small: expected ${n.origin} to be ${t}${n.minimum.toString()}`
                            }
                        case "invalid_format":
                            if ("starts_with" === n.format) return `Invalid string: must start with "${n.prefix}"`;
                            if ("ends_with" === n.format) return `Invalid string: must end with "${n.suffix}"`;
                            if ("includes" === n.format) return `Invalid string: must include "${n.includes}"`;
                            if ("regex" === n.format) return `Invalid string: must match pattern ${n.pattern}`;
                            return `Invalid ${t[n.format]??n.format}`;
                        case "not_multiple_of":
                            return `Invalid number: must be a multiple of ${n.divisor}`;
                        case "unrecognized_keys":
                            return `Unrecognized key${n.keys.length>1?"s":""}: ${y(n.keys,", ")}`;
                        case "invalid_key":
                            return `Invalid key in ${n.origin}`;
                        case "invalid_union":
                            if (n.options && Array.isArray(n.options) && n.options.length > 0) {
                                let e = n.options.map(e => `'${e}'`).join(" | ");
                                return `Invalid discriminator value. Expected ${e}`
                            }
                            if (!1 === n.inclusive) return "Invalid input: more than one option matched";
                            return "Invalid input";
                        case "invalid_element":
                            return `Invalid value in ${n.origin}`;
                        default:
                            return "Invalid input"
                    }
                }
            })()
        }), nh.init(e, t), e.def = t, e.type = t.type, e), {
            check(...e) {
                let t = this.def;
                return this.clone(rV.mergeDefs(t, {
                    checks: [...t.checks ? ? [], ...e.map(e => "function" == typeof e ? {
                        _zod: {
                            check: e,
                            def: {
                                check: "custom"
                            },
                            onattach: []
                        }
                    } : e)]
                }), {
                    parent: !0
                })
            },
            with(...e) {
                return this.check(...e)
            },
            clone(e, t) {
                return V(this, e, t)
            },
            brand() {
                return this
            },
            register(e, t) {
                return e.add(this, t), this
            },
            refine(e, t) {
                return this.check(function(e, t = {}) {
                    return new oA({
                        type: "custom",
                        check: "custom",
                        fn: e,
                        ...K(t)
                    })
                }(e, t))
            },
            superRefine(e, t) {
                return this.check(function(e, t) {
                    var n;
                    let r, i;
                    return n = t => (t.addIssue = e => {
                        "string" == typeof e ? t.issues.push(eg(e, t.value, r._zod.def)) : (e.fatal && (e.continue = !1), e.code ? ? (e.code = "custom"), "input" in e || (e.input = t.value), e.inst ? ? (e.inst = r), e.continue ? ? (e.continue = !r._zod.def.abort), t.issues.push(eg(e)))
                    }, e(t.value, t)), (i = new tR({
                        check: "custom",
                        ...K(t)
                    }))._zod.check = n, r = i
                }(e, t))
            },
            overwrite(e) {
                return this.check(rU(e))
            },
            optional() {
                return oy(this)
            },
            exactOptional() {
                var e;
                return e = this, new o_({
                    type: "optional",
                    innerType: e
                })
            },
            nullable() {
                return oz(this)
            },
            nullish() {
                return oy(oz(this))
            },
            nonoptional(e) {
                var t, n;
                return t = this, n = e, new o$({
                    type: "nonoptional",
                    innerType: t,
                    ...rq.normalizeParams(n)
                })
            },
            array() {
                return oo(this)
            },
            or(e) {
                return new ou({
                    type: "union",
                    options: [this, e],
                    ...rq.normalizeParams(void 0)
                })
            },
            and(e) {
                var t;
                return t = this, new od({
                    type: "intersection",
                    left: t,
                    right: e
                })
            },
            transform(e) {
                return oS(this, new og({
                    type: "transform",
                    transform: e
                }))
            },
            default (e) {
                var t, n;
                return t = this, n = e, new ow({
                    type: "default",
                    innerType: t,
                    get defaultValue() {
                        return "function" == typeof n ? n() : r2.shallowClone(n)
                    }
                })
            },
            prefault(e) {
                var t, n;
                return t = this, n = e, new ok({
                    type: "prefault",
                    innerType: t,
                    get defaultValue() {
                        return "function" == typeof n ? n() : r2.shallowClone(n)
                    }
                })
            },
            catch (e) {
                var t, n;
                return t = this, new oO({
                    type: "catch",
                    innerType: t,
                    catchValue: "function" == typeof(n = e) ? n : rB.constantCatch(n)
                })
            },
            pipe(e) {
                return oS(this, e)
            },
            readonly() {
                var e;
                return e = this, new oP({
                    type: "readonly",
                    innerType: e
                })
            },
            describe(e) {
                let t = this.clone();
                return eq.add(t, {
                    description: e
                }), t
            },
            meta(...e) {
                if (0 === e.length) return eq.get(this);
                let t = this.clone();
                return eq.add(t, e[0]), t
            },
            isOptional() {
                return this.safeParse(void 0).success
            },
            isNullable() {
                return this.safeParse(null).success
            },
            apply(e, ...t) {
                return 0 === t.length ? e(this) : e(this, ...t)
            },
            get "~standard" () {
                return rK.hide(this, "~standard", { ...ng(this),
                    jsonSchema: {
                        input: is(this, "input"),
                        output: is(this, "output")
                    }
                })
            },
            set "~standard" (e) {
                rW.own(this, "~standard", e)
            },
            parse: function e(t, n) {
                return ig(this, t, n, {
                    callee: e
                })
            },
            parseAsync: async function e(t, n) {
                return await iv(this, t, n, {
                    callee: e
                })
            },
            safeParse(e, t) {
                return iy(this, e, t)
            },
            async safeParseAsync(e, t) {
                return i_(this, e, t)
            },
            get spa() {
                return this ? .safeParseAsync
            },
            set spa(e) {
                rW.own(this, "spa", e)
            },
            encode: function e(t, n) {
                return ib(this, t, n, {
                    callee: e
                })
            },
            decode: function e(t, n) {
                return iz(this, t, n, {
                    callee: e
                })
            },
            encodeAsync: async function e(t, n) {
                return await iw(this, t, n, {
                    callee: e
                })
            },
            decodeAsync: async function e(t, n) {
                return await ik(this, t, n, {
                    callee: e
                })
            },
            safeEncode(e, t) {
                return i$(this, e, t)
            },
            safeDecode(e, t) {
                return iO(this, e, t)
            },
            async safeEncodeAsync(e, t) {
                return ix(this, e, t)
            },
            async safeDecodeAsync(e, t) {
                return iS(this, e, t)
            },
            toJSONSchema(e) {
                return ((e, t = {}) => n => {
                    let r = r3({ ...n,
                        processors: t
                    });
                    return r8(e, r), ie(r, e), ia(r, e)
                })(this, {})(e)
            },
            get description() {
                return eq.get(this) ? .description
            },
            get _def() {
                return this._zod.def
            }
        }),
        iZ = eF("_ZodString", (e, t) => {
            nv.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t, n) => {
                n.type = "string";
                let {
                    minimum: r,
                    maximum: i,
                    format: o,
                    patterns: a,
                    contentEncoding: s,
                    laxFormat: u
                } = e._zod.bag;
                if ("number" == typeof r && (n.minLength = r), "number" == typeof i && (n.maxLength = i), o && (n.format = iu[o] ? ? o, "" === n.format && delete n.format, ("time" === o || u) && delete n.format), s && (n.contentEncoding = s), a && a.size > 0) {
                    let e = [...a];
                    1 === e.length ? n.pattern = e[0].source : e.length > 1 && (n.allOf = [...e.map(e => ({ ..."draft-07" === t.target || "draft-04" === t.target || "openapi-3.0" === t.target ? {
                            type: "string"
                        } : {},
                        pattern: e.source
                    }))])
                }
            })(e, t, n);
            let n = e._zod.bag;
            e.format = n.format ? ? null, e.minLength = n.minimum ? ? null, e.maxLength = n.maximum ? ? null
        }, {
            regex(...e) {
                return this.check(function(e, t) {
                    return new tQ({
                        check: "string_format",
                        format: "regex",
                        ...K(t),
                        pattern: e
                    })
                }(...e))
            },
            includes(...e) {
                return this.check(function(e, t) {
                    return new t4({
                        check: "string_format",
                        format: "includes",
                        ...K(t),
                        includes: e
                    })
                }(...e))
            },
            startsWith(...e) {
                return this.check(function(e, t) {
                    return new t9({
                        check: "string_format",
                        format: "starts_with",
                        ...K(t),
                        prefix: e
                    })
                }(...e))
            },
            endsWith(...e) {
                return this.check(function(e, t) {
                    return new t2({
                        check: "string_format",
                        format: "ends_with",
                        ...K(t),
                        suffix: e
                    })
                }(...e))
            },
            min(...e) {
                return this.check(rC(...e))
            },
            max(...e) {
                return this.check(rD(...e))
            },
            length(...e) {
                return this.check(rM(...e))
            },
            nonempty(...e) {
                return this.check(rC(1, ...e))
            },
            lowercase(e) {
                return this.check(new t0({
                    check: "string_format",
                    format: "lowercase",
                    ...K(e)
                }))
            },
            uppercase(e) {
                return this.check(new t1({
                    check: "string_format",
                    format: "uppercase",
                    ...K(e)
                }))
            },
            trim() {
                return this.check(rU(e => e.trim()))
            },
            normalize(...e) {
                return this.check(function(e) {
                    return rU(t => t.normalize(e))
                }(...e))
            },
            toLowerCase() {
                return this.check(rU(e => e.toLowerCase()))
            },
            toUpperCase() {
                return this.check(rU(e => e.toUpperCase()))
            },
            slugify() {
                return this.check(rU(e => I(e)))
            }
        }),
        ij = eF("ZodString", (e, t) => {
            nv.init(e, t), iZ.init(e, t)
        }, {
            email(e) {
                return this.check(new iD({
                    type: "string",
                    format: "email",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            url(e) {
                return this.check(new iU({
                    type: "string",
                    format: "url",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            jwt(e) {
                return this.check(new i4({
                    type: "string",
                    format: "jwt",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            emoji(e) {
                return this.check(new iJ({
                    type: "string",
                    format: "emoji",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            guid(e) {
                return this.check(new iC({
                    type: "string",
                    format: "guid",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            uuid(e) {
                return this.check(new iM({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            uuidv4(e) {
                return this.check(new iM({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    version: "v4",
                    ...K(e)
                }))
            },
            uuidv6(e) {
                return this.check(new iM({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    version: "v6",
                    ...K(e)
                }))
            },
            uuidv7(e) {
                return this.check(new iM({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    version: "v7",
                    ...K(e)
                }))
            },
            nanoid(e) {
                return this.check(new iL({
                    type: "string",
                    format: "nanoid",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            cuid(e) {
                return this.check(new iB({
                    type: "string",
                    format: "cuid",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            cuid2(e) {
                return this.check(new iV({
                    type: "string",
                    format: "cuid2",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            ulid(e) {
                return this.check(new iK({
                    type: "string",
                    format: "ulid",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            base64(e) {
                return this.check(new iQ({
                    type: "string",
                    format: "base64",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            base64url(e) {
                return this.check(new i0({
                    type: "string",
                    format: "base64url",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            xid(e) {
                return this.check(new iW({
                    type: "string",
                    format: "xid",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            ksuid(e) {
                return this.check(new iq({
                    type: "string",
                    format: "ksuid",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            ipv4(e) {
                return this.check(new iG({
                    type: "string",
                    format: "ipv4",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            ipv6(e) {
                return this.check(new iX({
                    type: "string",
                    format: "ipv6",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            cidrv4(e) {
                return this.check(new iH({
                    type: "string",
                    format: "cidrv4",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            cidrv6(e) {
                return this.check(new iY({
                    type: "string",
                    format: "cidrv6",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            e164(e) {
                return this.check(new i1({
                    type: "string",
                    format: "e164",
                    check: "string_format",
                    abort: !1,
                    ...K(e)
                }))
            },
            datetime(e) {
                return this.check(new iI({
                    type: "string",
                    format: "datetime",
                    check: "string_format",
                    offset: !1,
                    local: !1,
                    precision: null,
                    ...K(e)
                }))
            },
            date(e) {
                return this.check(new iN({
                    type: "string",
                    format: "date",
                    check: "string_format",
                    ...K(e)
                }))
            },
            time(e) {
                return this.check(new iF({
                    type: "string",
                    format: "time",
                    check: "string_format",
                    precision: null,
                    ...K(e)
                }))
            },
            duration(e) {
                return this.check(new iR({
                    type: "string",
                    format: "duration",
                    check: "string_format",
                    ...K(e)
                }))
            }
        });

    function iE(e) {
        return new ij({
            type: "string",
            ...K(e)
        })
    }
    let iT = eF("ZodStringFormat", (e, t) => {
            ny.init(e, t), iZ.init(e, t)
        }),
        iI = eF("ZodISODateTime", (e, t) => {
            nj.init(e, t), iT.init(e, t)
        }),
        iN = eF("ZodISODate", (e, t) => {
            nE.init(e, t), iT.init(e, t)
        }),
        iF = eF("ZodISOTime", (e, t) => {
            nT.init(e, t), iT.init(e, t)
        }),
        iR = eF("ZodISODuration", (e, t) => {
            nI.init(e, t), iT.init(e, t)
        }),
        iD = eF("ZodEmail", (e, t) => {
            nz.init(e, t), iT.init(e, t)
        }),
        iC = eF("ZodGUID", (e, t) => {
            n_.init(e, t), iT.init(e, t)
        }),
        iM = eF("ZodUUID", (e, t) => {
            nb.init(e, t), iT.init(e, t)
        }),
        iU = eF("ZodURL", (e, t) => {
            nk.init(e, t), iT.init(e, t)
        }),
        iJ = eF("ZodEmoji", (e, t) => {
            n$.init(e, t), iT.init(e, t)
        }),
        iL = eF("ZodNanoID", (e, t) => {
            nO.init(e, t), iT.init(e, t)
        }),
        iB = eF("ZodCUID", (e, t) => {
            nx.init(e, t), iT.init(e, t)
        }),
        iV = eF("ZodCUID2", (e, t) => {
            nS.init(e, t), iT.init(e, t)
        }),
        iK = eF("ZodULID", (e, t) => {
            nP.init(e, t), iT.init(e, t)
        }),
        iW = eF("ZodXID", (e, t) => {
            nA.init(e, t), iT.init(e, t)
        }),
        iq = eF("ZodKSUID", (e, t) => {
            nZ.init(e, t), iT.init(e, t)
        }),
        iG = eF("ZodIPv4", (e, t) => {
            nN.init(e, t), iT.init(e, t)
        }),
        iX = eF("ZodIPv6", (e, t) => {
            nD.init(e, t), iT.init(e, t)
        }),
        iH = eF("ZodCIDRv4", (e, t) => {
            nC.init(e, t), iT.init(e, t)
        }),
        iY = eF("ZodCIDRv6", (e, t) => {
            nM.init(e, t), iT.init(e, t)
        }),
        iQ = eF("ZodBase64", (e, t) => {
            nJ.init(e, t), iT.init(e, t)
        }),
        i0 = eF("ZodBase64URL", (e, t) => {
            nL.init(e, t), iT.init(e, t)
        }),
        i1 = eF("ZodE164", (e, t) => {
            nB.init(e, t), iT.init(e, t)
        }),
        i4 = eF("ZodJWT", (e, t) => {
            nK.init(e, t), iT.init(e, t)
        }),
        i9 = eF("ZodNumber", (e, t) => {
            nW.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t, n, r) => {
                let {
                    minimum: i,
                    maximum: o,
                    format: a,
                    multipleOf: s,
                    exclusiveMaximum: u,
                    exclusiveMinimum: l
                } = e._zod.bag;
                "string" == typeof a && a.includes("int") ? n.type = "integer" : n.type = "number";
                let c = "number" == typeof l && l >= (i ? ? -1 / 0),
                    d = "number" == typeof u && u <= (o ? ? 1 / 0),
                    p = "draft-04" === t.target || "openapi-3.0" === t.target;
                c ? p ? (n.minimum = l, n.exclusiveMinimum = !0) : n.exclusiveMinimum = l : "number" == typeof i && (n.minimum = i), d ? p ? (n.maximum = u, n.exclusiveMaximum = !0) : n.exclusiveMaximum = u : "number" == typeof o && (n.maximum = o), "number" == typeof s && (Number.isFinite(s) && 0 !== s ? n.multipleOf = Math.abs(s) : r5(e, t, n, r, `A multipleOf divisor of ${s} cannot be represented in JSON Schema`))
            })(e, t, n, r);
            let n = e._zod.bag;
            e.minValue = Math.max(n.minimum ? ? -1 / 0, n.exclusiveMinimum ? ? -1 / 0) ? ? null, e.maxValue = Math.min(n.maximum ? ? 1 / 0, n.exclusiveMaximum ? ? 1 / 0) ? ? null, e.isInt = (n.format ? ? "").includes("int") || Number.isSafeInteger(n.multipleOf ? ? .5), e.isFinite = !0, e.format = n.format ? ? null
        }, {
            gt(e, t) {
                return this.check(rN(e, t))
            },
            gte(e, t) {
                return this.check(rF(e, t))
            },
            min(e, t) {
                return this.check(rF(e, t))
            },
            lt(e, t) {
                return this.check(rT(e, t))
            },
            lte(e, t) {
                return this.check(rI(e, t))
            },
            max(e, t) {
                return this.check(rI(e, t))
            },
            int(e) {
                return this.check(i3(e))
            },
            safe(e) {
                return this.check(i3(e))
            },
            positive(e) {
                return this.check(rN(0, e))
            },
            nonnegative(e) {
                return this.check(rF(0, e))
            },
            negative(e) {
                return this.check(rT(0, e))
            },
            nonpositive(e) {
                return this.check(rI(0, e))
            },
            multipleOf(e, t) {
                return this.check(rR(e, t))
            },
            step(e, t) {
                return this.check(rR(e, t))
            },
            finite() {
                return this
            }
        });

    function i2(e) {
        return new i9({
            type: "number",
            checks: [],
            ...K(e)
        })
    }
    let i6 = eF("ZodNumberFormat", (e, t) => {
        nq.init(e, t), i9.init(e, t)
    });

    function i3(e) {
        return new i6({
            type: "number",
            check: "number_format",
            abort: !1,
            format: "safeint",
            ...K(e)
        })
    }
    let i5 = eF("ZodBoolean", (e, t) => {
        nG.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (e, t, n) => {
            t.type = "boolean"
        }
    });

    function i8(e) {
        return new i5({
            type: "boolean",
            ...K(e)
        })
    }
    let i7 = eF("ZodBigInt", (e, t) => {
            nX.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                r5(e, t, n, r, "BigInt cannot be represented in JSON Schema")
            };
            let n = e._zod.bag;
            e.minValue = n.minimum ? ? null, e.maxValue = n.maximum ? ? null, e.format = n.format ? ? null
        }, {
            gte(e, t) {
                return this.check(rF(e, t))
            },
            min(e, t) {
                return this.check(rF(e, t))
            },
            gt(e, t) {
                return this.check(rN(e, t))
            },
            lt(e, t) {
                return this.check(rT(e, t))
            },
            lte(e, t) {
                return this.check(rI(e, t))
            },
            max(e, t) {
                return this.check(rI(e, t))
            },
            positive(e) {
                return this.check(rN(BigInt(0), e))
            },
            negative(e) {
                return this.check(rT(BigInt(0), e))
            },
            nonpositive(e) {
                return this.check(rI(BigInt(0), e))
            },
            nonnegative(e) {
                return this.check(rF(BigInt(0), e))
            },
            multipleOf(e, t) {
                return this.check(rR(e, t))
            }
        }),
        oe = eF("ZodUnknown", (e, t) => {
            nH.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0
        });

    function ot() {
        return new oe({
            type: "unknown"
        })
    }
    let on = eF("ZodNever", (e, t) => {
            nY.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (e, t, n) => {
                t.not = {}
            }
        }),
        or = eF("ZodDate", (e, t) => {
            nQ.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                r5(e, t, n, r, "Date cannot be represented in JSON Schema")
            }, e.min = (t, n) => e.check(rF(t, n)), e.max = (t, n) => e.check(rI(t, n));
            let n = e._zod.bag;
            e.minDate = n.minimum ? new Date(n.minimum) : null, e.maxDate = n.maximum ? new Date(n.maximum) : null
        }),
        oi = eF("ZodArray", (e, t) => {
            iP(), n1.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t, n, r) => {
                let i = e._zod.def,
                    {
                        minimum: o,
                        maximum: a
                    } = e._zod.bag;
                "number" == typeof o && (n.minItems = o), "number" == typeof a && (n.maxItems = a), n.type = "array", n.items = r8(i.element, t, { ...r,
                    path: [...r.path, "items"]
                })
            })(e, t, n, r), e.element = t.element
        }, {
            min(e, t) {
                return this.check(rC(e, t))
            },
            nonempty(e) {
                return this.check(rC(1, e))
            },
            max(e, t) {
                return this.check(rD(e, t))
            },
            length(e, t) {
                return this.check(rM(e, t))
            },
            unwrap() {
                return this.element
            }
        });

    function oo(e, t) {
        return new oi({
            type: "array",
            element: e,
            ...K(t)
        })
    }
    let oa = eF("ZodObject", (e, t) => {
        iP(), n8.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t, n, r) => {
            let i = e._zod.def,
                o = i.shape;
            if (Object.getOwnPropertySymbols(o).length && r5(e, t, n, r, "Symbol keys cannot be represented in JSON Schema")) return;
            for (let e in n.type = "object", n.properties = {}, o) S(n.properties, e, r8(o[e], t, { ...r,
                path: [...r.path, "properties", e]
            }));
            let a = new Set([...new Set(Object.keys(o))].filter(e => {
                let n = i.shape[e];
                return "input" === t.io ? void 0 === function e(t) {
                    let n = t._zod.def;
                    return "pipe" === n.type && n.in._zod.traits.has("$ZodTransform") ? e(n.out) : "catch" === n.type ? e(n.innerType) : t._zod.optin
                }(n) : void 0 === n._zod.optout
            }));
            a.size > 0 && (n.required = Array.from(a)), i.catchall ? ._zod.def.type === "never" ? n.additionalProperties = !1 : i.catchall ? i.catchall && (n.additionalProperties = r8(i.catchall, t, { ...r,
                path: [...r.path, "additionalProperties"]
            })) : "output" === t.io && (n.additionalProperties = !1)
        })(e, t, n, r), r4.installLazyProp(e, "shape", e => e._zod.def.shape, !1)
    }, {
        keyof() {
            return of(Object.keys(this._zod.def.shape))
        },
        catchall(e) {
            return this.clone({ ...this._zod.def,
                catchall: e
            })
        },
        passthrough() {
            return this.clone({ ...this._zod.def,
                catchall: ot()
            })
        },
        loose() {
            return this.clone({ ...this._zod.def,
                catchall: ot()
            })
        },
        strict() {
            return this.clone({ ...this._zod.def,
                catchall: new on({
                    type: "never",
                    ...K(void 0)
                })
            })
        },
        strip() {
            return this.clone({ ...this._zod.def,
                catchall: void 0
            })
        },
        extend(e) {
            return rG.extend(this, e)
        },
        safeExtend(e) {
            return rX.safeExtend(this, e)
        },
        merge(e) {
            return rH.merge(this, e)
        },
        pick(e) {
            return rY.pick(this, e)
        },
        omit(e) {
            return rQ.omit(this, e)
        },
        partial(...e) {
            return r0.partial(ov, this, e[0])
        },
        exactPartial(...e) {
            return r0.partial(o_, this, e[0], "exactPartial")
        },
        required(...e) {
            return r1.required(o$, this, e[0])
        }
    });

    function os(e, t) {
        return new oa({
            type: "object",
            shape: e ? ? {},
            ...rq.normalizeParams(t)
        })
    }
    let ou = eF("ZodUnion", (e, t) => {
            re.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                var i, o, a, s;
                let u, l, c;
                return i = e, o = t, a = n, s = r, l = !1 === (u = i._zod.def).inclusive, c = u.options.map((e, t) => r8(e, o, { ...s,
                    path: [...s.path, l ? "oneOf" : "anyOf", t]
                })), void(l ? a.oneOf = c : a.anyOf = c)
            }, e.options = t.options
        }),
        ol = eF("ZodDiscriminatedUnion", (e, t) => {
            ou.init(e, t), rn.init(e, t)
        });

    function oc(e, t, n) {
        return new ol({
            type: "union",
            options: t,
            discriminator: e,
            ...rq.normalizeParams(n)
        })
    }
    let od = eF("ZodIntersection", (e, t) => {
            rr.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                let i, o, a, s, u;
                return o = r8((i = e._zod.def).left, t, { ...r,
                    path: [...r.path, "allOf", 0]
                }), a = r8(i.right, t, { ...r,
                    path: [...r.path, "allOf", 1]
                }), void(n.allOf = u = [...(s = e => "allOf" in e && 1 === Object.keys(e).length)(o) ? o.allOf : [o], ...s(a) ? a.allOf : [a]], t.intersections.push(u))
            }
        }),
        op = eF("ZodEnum", (e, t) => {
            rd.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t) => {
                let n = v(e._zod.def.entries);
                if (0 === n.length) {
                    t.not = {};
                    return
                }
                n.every(e => "number" == typeof e) && (t.type = "number"), n.every(e => "string" == typeof e) && (t.type = "string"), t.enum = n
            })(e, n), e.enum = t.entries, e.options = Object.values(t.entries);
            let n = new Set(Object.keys(t.entries));
            e.extract = (e, r) => {
                let i = {};
                for (let r of e)
                    if (n.has(r)) i[r] = t.entries[r];
                    else throw Error(`Key ${r} not found in enum`);
                return new op({ ...t,
                    checks: [],
                    ...rq.normalizeParams(r),
                    entries: i
                })
            }, e.exclude = (e, r) => {
                let i = { ...t.entries
                };
                for (let t of e)
                    if (n.has(t)) delete i[t];
                    else throw Error(`Key ${t} not found in enum`);
                return new op({ ...t,
                    checks: [],
                    ...rq.normalizeParams(r),
                    entries: i
                })
            }
        });

    function of (e, t) {
        return new op({
            type: "enum",
            entries: Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e,
            ...rq.normalizeParams(t)
        })
    }
    let oh = eF("ZodLiteral", (e, t) => {
        rp.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t, n, r) => {
            let i = e._zod.def;
            if (0 === i.values.length) {
                n.not = {};
                return
            }
            let o = [];
            for (let a of i.values)
                if (void 0 === a) {
                    if (r5(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema")) return
                } else if ("bigint" == typeof a) {
                if (r5(e, t, n, r, "BigInt literals cannot be represented in JSON Schema")) return;
                o.push(Number(a))
            } else o.push(a);
            if (0 === o.length);
            else if (1 === o.length) {
                let e = o[0];
                n.type = null === e ? "null" : typeof e, "draft-04" === t.target || "openapi-3.0" === t.target ? n.enum = [e] : n.const = e
            } else o.every(e => "number" == typeof e) && (n.type = "number"), o.every(e => "string" == typeof e) && (n.type = "string"), o.every(e => "boolean" == typeof e) && (n.type = "boolean"), o.every(e => null === e) && (n.type = "null"), n.enum = o
        })(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
            get() {
                if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
                return t.values[0]
            }
        })
    });

    function om(e, t) {
        return new oh({
            type: "literal",
            values: Array.isArray(e) ? e : [e],
            ...rq.normalizeParams(t)
        })
    }
    let og = eF("ZodTransform", (e, t) => {
            iP(), rf.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                r5(e, t, n, r, "Transforms cannot be represented in JSON Schema")
            }, e._zod.parse = (n, r) => {
                if ("backward" === r.direction) throw new eD(e.constructor.name);
                n.addIssue = r => {
                    "string" == typeof r ? n.issues.push(r9.issue(r, n.value, t)) : (r.fatal && (r.continue = !1), r.code ? ? (r.code = "custom"), "input" in r || (r.input = n.value), r.inst ? ? (r.inst = e), n.issues.push(r9.issue(r)))
                };
                let i = t.transform(n.value, n);
                return i instanceof Promise ? i.then(e => (n.value = e, n)) : (n.value = i, n)
            }
        }),
        ov = eF("ZodOptional", (e, t) => {
            rm.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => id(e, t, n, r), e.unwrap = () => e._zod.def.innerType
        });

    function oy(e) {
        return new ov({
            type: "optional",
            innerType: e
        })
    }
    let o_ = eF("ZodExactOptional", (e, t) => {
            rg.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => id(e, t, n, r), e.unwrap = () => e._zod.def.innerType
        }),
        ob = eF("ZodNullable", (e, t) => {
            rv.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                let i, o, a;
                return o = r8((i = e._zod.def).innerType, t, r), a = t.seen.get(e), void("openapi-3.0" === t.target ? (a.ref = i.innerType, n.nullable = !0) : n.anyOf = [o, {
                    type: "null"
                }])
            }, e.unwrap = () => e._zod.def.innerType
        });

    function oz(e) {
        return new ob({
            type: "nullable",
            innerType: e
        })
    }
    let ow = eF("ZodDefault", (e, t) => {
            ry.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                let i, o;
                return r8((i = e._zod.def).innerType, t, r), t.seen.get(e).ref = i.innerType, void((o = ic(i.defaultValue, e, t, n, r)) !== il && (n.default = o))
            }, e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap
        }),
        ok = eF("ZodPrefault", (e, t) => {
            rb.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t, n, r) => {
                let i = e._zod.def;
                if (r8(i.innerType, t, r), t.seen.get(e).ref = i.innerType, "input" !== t.io) return;
                let o = ic(i.defaultValue, e, t, n, r);
                o !== il && (n._prefault = o)
            })(e, t, n, r), e.unwrap = () => e._zod.def.innerType
        }),
        o$ = eF("ZodNonOptional", (e, t) => {
            rz.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                let i;
                r8((i = e._zod.def).innerType, t, r), t.seen.get(e).ref = i.innerType
            }, e.unwrap = () => e._zod.def.innerType
        }),
        oO = eF("ZodCatch", (e, t) => {
            r$.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => ((e, t, n, r) => {
                let i, o = e._zod.def;
                r8(o.innerType, t, r), t.seen.get(e).ref = o.innerType;
                try {
                    i = o.catchValue(void 0)
                } catch {
                    r5(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
                    return
                }
                n.default = i
            })(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap
        }),
        ox = eF("ZodPipe", (e, t) => {
            rO.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                let i, o, a;
                return o = (i = e._zod.def).in._zod.traits.has("$ZodTransform"), void(r8(a = "input" === t.io ? o ? i.out : i.in : i.out, t, r), t.seen.get(e).ref = a)
            }, e.in = t.in, e.out = t.out
        });

    function oS(e, t) {
        return new ox({
            type: "pipe",
            in: e,
            out: t
        })
    }
    let oP = eF("ZodReadonly", (e, t) => {
            rA.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                let i;
                r8((i = e._zod.def).innerType, t, r), t.seen.get(e).ref = i.innerType, n.readOnly = !0
            }, e.unwrap = () => e._zod.def.innerType
        }),
        oA = eF("ZodCustom", (e, t) => {
            rj.init(e, t), iA.init(e, t), e._zod.processJSONSchema = (t, n, r) => {
                r5(e, t, n, r, "Custom types cannot be represented in JSON Schema")
            }
        });
    e.s(["ZodBigInt", 0, i7, "ZodBoolean", 0, i5, "ZodDate", 0, or, "ZodNumber", 0, i9, "ZodString", 0, ij, "array", 0, oo, "boolean", 0, i8, "discriminatedUnion", 0, oc, "enum", 0, of , "literal", 0, om, "number", 0, i2, "object", 0, os, "string", 0, iE], 362201), e.i(362201), e.s([], 430421), e.i(430421), e.i(789282), e.s([], 100364), e.i(100364), e.s([], 458829), e.i(458829), e.s(["bigint", 0, function(e) {
        return new i7({
            type: "bigint",
            coerce: !0,
            ...K(e)
        })
    }, "boolean", 0, function(e) {
        return new i5({
            type: "boolean",
            coerce: !0,
            ...K(e)
        })
    }, "date", 0, function(e) {
        return new or({
            type: "date",
            coerce: !0,
            ...K(e)
        })
    }, "number", 0, function(e) {
        return new i9({
            type: "number",
            coerce: !0,
            checks: [],
            ...K(e)
        })
    }, "string", 0, function(e) {
        return new ij({
            type: "string",
            coerce: !0,
            ...K(e)
        })
    }], 313657);
    var oZ = e.i(313657);
    e.s(["array", 0, oo, "boolean", 0, i8, "coerce", 0, oZ, "discriminatedUnion", 0, oc, "enum", 0, of , "literal", 0, om, "number", 0, i2, "object", 0, os, "string", 0, iE], 722219);
    var oj = e.i(722219);
    e.s(["z", 0, oj], 411382)
}]);