! function() {
    function t(e) {
        return t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        } : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }, t(e)
    }

    function e(e, n, i) {
        return (n = function(e) {
            var n = function(e) {
                if ("object" != t(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                    var i = n.call(e, "string");
                    if ("object" != t(i)) return i;
                    throw new TypeError("@@toPrimitive must return a primitive value.")
                }
                return String(e)
            }(e);
            return "symbol" == t(n) ? n : n + ""
        }(n)) in e ? Object.defineProperty(e, n, {
            value: i,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[n] = i, e
    }

    function n(t, e) {
        var n = Object.keys(t);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(t);
            e && (i = i.filter(function(e) {
                return Object.getOwnPropertyDescriptor(t, e).enumerable
            })), n.push.apply(n, i)
        }
        return n
    }

    function i(t) {
        for (var i = 1; arguments.length > i; i++) {
            var r = null != arguments[i] ? arguments[i] : {};
            i % 2 ? n(Object(r), !0).forEach(function(n) {
                e(t, n, r[n])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach(function(e) {
                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
            })
        }
        return t
    }

    function r(t, e, n, i, r, s, o) {
        try {
            var a = t[s](o),
                l = a.value
        } catch (t) {
            return void n(t)
        }
        a.done ? e(l) : Promise.resolve(l).then(i, r)
    }

    function s(t) {
        return function() {
            var e = this,
                n = arguments;
            return new Promise(function(i, s) {
                var o = t.apply(e, n);

                function a(t) {
                    r(o, i, s, a, l, "next", t)
                }

                function l(t) {
                    r(o, i, s, a, l, "throw", t)
                }
                a(void 0)
            })
        }
    }
    const o = ["type"];
    var a = function(t) {
            return t[t.DomContentLoaded = 0] = "DomContentLoaded", t[t.Load = 1] = "Load", t[t.FullSnapshot = 2] = "FullSnapshot", t[t.IncrementalSnapshot = 3] = "IncrementalSnapshot", t[t.Meta = 4] = "Meta", t[t.Custom = 5] = "Custom", t[t.Plugin = 6] = "Plugin", t
        }({}),
        l = function(t) {
            return t[t.Mutation = 0] = "Mutation", t[t.MouseMove = 1] = "MouseMove", t[t.MouseInteraction = 2] = "MouseInteraction", t[t.Scroll = 3] = "Scroll", t[t.ViewportResize = 4] = "ViewportResize", t[t.Input = 5] = "Input", t[t.TouchMove = 6] = "TouchMove", t[t.MediaInteraction = 7] = "MediaInteraction", t[t.StyleSheetRule = 8] = "StyleSheetRule", t[t.CanvasMutation = 9] = "CanvasMutation", t[t.Font = 10] = "Font", t[t.Log = 11] = "Log", t[t.Drag = 12] = "Drag", t[t.StyleDeclaration = 13] = "StyleDeclaration", t[t.Selection = 14] = "Selection", t[t.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", t[t.CustomElement = 16] = "CustomElement", t
        }({}),
        u = function(t) {
            return t[t.MouseUp = 0] = "MouseUp", t[t.MouseDown = 1] = "MouseDown", t[t.Click = 2] = "Click", t[t.ContextMenu = 3] = "ContextMenu", t[t.DblClick = 4] = "DblClick", t[t.Focus = 5] = "Focus", t[t.Blur = 6] = "Blur", t[t.TouchStart = 7] = "TouchStart", t[t.TouchMove_Departed = 8] = "TouchMove_Departed", t[t.TouchEnd = 9] = "TouchEnd", t[t.TouchCancel = 10] = "TouchCancel", t
        }({}),
        c = function(t) {
            return t[t.Mouse = 0] = "Mouse", t[t.Pen = 1] = "Pen", t[t.Touch = 2] = "Touch", t
        }({}),
        h = function(t) {
            return t[t["2D"] = 0] = "2D", t[t.WebGL = 1] = "WebGL", t[t.WebGL2 = 2] = "WebGL2", t
        }({}),
        d = function(t) {
            return t[t.Play = 0] = "Play", t[t.Pause = 1] = "Pause", t[t.Seeked = 2] = "Seeked", t[t.VolumeChange = 3] = "VolumeChange", t[t.RateChange = 4] = "RateChange", t
        }({}),
        f = function(t) {
            return t[t.Document = 0] = "Document", t[t.DocumentType = 1] = "DocumentType", t[t.Element = 2] = "Element", t[t.Text = 3] = "Text", t[t.CDATA = 4] = "CDATA", t[t.Comment = 5] = "Comment", t
        }({});

    function v(t, e) {
        return -1 !== t.indexOf(e)
    }
    Date, Date, Object.values({
        process_person_profile: "$process_person_profile",
        cookieless_mode: "$cookieless_mode",
        disable_skew_correction: "$ignore_sent_at",
        product_tour_id: "$product_tour_id"
    });
    var p = {
            Node: ["childNodes", "parentNode", "parentElement", "textContent", "previousSibling", "nextSibling", "lastChild"],
            ShadowRoot: ["host", "styleSheets"],
            Element: ["shadowRoot"],
            MutationObserver: []
        },
        m = {
            Node: ["contains", "getRootNode"],
            ShadowRoot: ["getSelection"],
            Element: ["querySelector", "querySelectorAll"],
            MutationObserver: ["constructor"]
        },
        g = {};

    function y(t) {
        if (g[t]) return g[t];
        const e = function(t) {
                var e, n;
                const i = null === (e = globalThis) || void 0 === e || null === (e = e.Zone) || void 0 === e || null === (n = e.__symbol__) || void 0 === n ? void 0 : n.call(e, t);
                return i && globalThis[i] ? globalThis[i] : void 0
            }(t) || globalThis[t],
            n = e.prototype,
            i = t in p ? p[t] : void 0,
            r = Boolean(i && i.every(t => {
                var e;
                return Boolean(null === (e = Object.getOwnPropertyDescriptor(n, t)) || void 0 === e || null === (e = e.get) || void 0 === e ? void 0 : e.toString().includes("[native code]"))
            })),
            s = t in m ? m[t] : void 0,
            o = Boolean(s && s.every(t => {
                var e;
                return "function" == typeof n[t] && (null === (e = n[t]) || void 0 === e ? void 0 : e.toString().includes("[native code]"))
            }));
        if (r && o) return g[t] = e.prototype, e.prototype;
        const a = document.createElement("iframe");
        a.style.display = "none";
        let l = !1;
        try {
            document.body.appendChild(a);
            const i = a.contentWindow;
            if (!i) return e.prototype;
            const r = i[t].prototype;
            return r ? (v(u = navigator.userAgent, "AppleWebKit") && !v(u, "Chrome") && (a.classList.add("rr-block", "ph-no-capture"), a.setAttribute("__rrwebUntaintedPrototype", t), l = !0), g[t] = r) : n
        } catch (t) {
            return n
        } finally {
            !l && a.parentNode && document.body.removeChild(a)
        }
        var u
    }
    var b = Object.create(null);

    function w(t, e, n) {
        var i;
        const r = b[t],
            s = r[n];
        if (s) return s.call(e);
        const o = y(t),
            a = null === (i = Object.getOwnPropertyDescriptor(o, n)) || void 0 === i ? void 0 : i.get;
        return a ? (r[n] = a, a.call(e)) : e[n]
    }
    b.Node = Object.create(null), b.ShadowRoot = Object.create(null), b.MutationObserver = Object.create(null), b.Element = Object.create(null);
    var k, _ = {};

    function S(t, e, n) {
        const i = `${t}.${String(n)}`;
        if (_[i]) return _[i].bind(e);
        const r = y(t)[n];
        return "function" != typeof r ? e[n] : (_[i] = r, r.bind(e))
    }

    function C() {
        return y("MutationObserver").constructor
    }

    function M(t, e, n) {
        try {
            if (!(e in t)) return () => {};
            const i = t[e],
                r = {
                    next: i
                },
                s = n(function(...t) {
                    return r.next.apply(this, t)
                });
            return "function" == typeof s && (s.prototype = s.prototype || {}, Object.defineProperties(s, {
                __rrweb_original__: {
                    enumerable: !1,
                    value: i
                },
                __rrweb_layer__: {
                    enumerable: !1,
                    value: r
                }
            })), t[e] = s, () => {
                if (t[e] === s) return void(t[e] = r.next);
                const n = t => {
                    var e;
                    return "function" == typeof t ? null !== (e = t.__rrweb_layer__) && void 0 !== e ? e : t.__posthog_layer__ : void 0
                };
                let i = t[e],
                    o = n(i);
                for (; o;) {
                    if (o.next === s) return void(o.next = r.next);
                    i = o.next, o = n(i)
                }
            }
        } catch (t) {
            return () => {}
        }
    }
    var I = {
            childNodes: t => w("Node", t, "childNodes"),
            parentNode: t => w("Node", t, "parentNode"),
            parentElement: t => w("Node", t, "parentElement"),
            textContent: t => w("Node", t, "textContent"),
            previousSibling: t => w("Node", t, "previousSibling"),
            nextSibling: t => w("Node", t, "nextSibling"),
            lastChild: t => w("Node", t, "lastChild"),
            isConnected(t) {
                if (void 0 === k) {
                    var e;
                    const t = null === (e = Object.getOwnPropertyDescriptor(y("Node"), "isConnected")) || void 0 === e ? void 0 : e.get;
                    k = (null == t ? void 0 : t.toString().includes("[native code]")) ? t : null
                }
                return null == k ? void 0 : k.call(t)
            },
            contains: (t, e) => S("Node", t, "contains")(e),
            getRootNode: t => S("Node", t, "getRootNode")(),
            host: t => t && "host" in t ? w("ShadowRoot", t, "host") : null,
            styleSheets: t => t.styleSheets,
            shadowRoot: t => t && "shadowRoot" in t ? w("Element", t, "shadowRoot") : null,
            iframeDocument(t) {
                const e = t.contentWindow;
                if (!e) return null;
                try {
                    if (!e.document) return null
                } catch (t) {
                    return null
                }
                return t.contentDocument
            },
            querySelector: (t, e) => S("Element", t, "querySelector")(e),
            querySelectorAll: (t, e) => S("Element", t, "querySelectorAll")(e),
            mutationObserver: C,
            patch: M
        },
        R = new WeakMap;

    function x(t) {
        let e = Object.getPrototypeOf(t);
        for (; e;) {
            const t = R.get(e);
            if (t) return t;
            e = Object.getPrototypeOf(e)
        }
    }
    var A = new WeakMap,
        T = new WeakSet,
        O = new WeakSet,
        E = !1;

    function F(t) {
        return /(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(t)
    }

    function D(t) {
        return !!t.includes("var(") && (!!/["'\\]|\/\*|url\(/i.test(t) || t.replace(/\{[^{};]*(?:;\s*)?\}/g, "{}").replace(/(^|[;{])\s*(?:--[\w-]+|color|background-color|width|height|min-width|max-width|min-height|max-height|font-size|font-weight|line-height|opacity|z-index|top|right|bottom|left)\s*:[^;{}]*/gi, "$1").includes("var("))
    }

    function L(t) {
        try {
            for (; t;) A.delete(t), t = t.parentRule
        } catch (t) {
            z()
        }
    }

    function N(t, e) {
        try {
            if (L(t), E || O.has(t) || "string" != typeof e || !D(e)) return;
            if ("cssRules" in t && t.cssRules.length > 0) {
                var n;
                let e = t.parentStyleSheet;
                for (; null == e ? void 0 : e.ownerRule;) e = e.ownerRule.parentStyleSheet;
                if ("LINK" === (null == e || null === (n = e.ownerNode) || void 0 === n ? void 0 : n.nodeName)) return
            }
            const i = t.cssText;
            if (F(i)) {
                A.set(t, {
                    text: e,
                    cssText: i,
                    realm: x(t)
                });
                let n = t.parentRule;
                for (; n;) T.add(n), n = n.parentRule
            }
        } catch (t) {}
    }

    function P(t, e) {
        try {
            if (E || "string" != typeof e || !D(e)) return;
            const n = Array.from(t.cssRules);
            if (!n.some(t => F(t.cssText))) return;
            const i = function(t) {
                const e = [];
                let n = 0,
                    i = 0,
                    r = 0,
                    s = 0,
                    o = "",
                    a = !1,
                    l = !1;
                for (let u = 0; t.length > u; u++) {
                    const c = t[u];
                    if (a) "*" === c && "/" === t[u + 1] && (a = !1, u++);
                    else if ("\\" !== c)
                        if (o) c === o && (o = "");
                        else if ("/" !== c || "*" !== t[u + 1]) {
                        if (!l) {
                            const e = t.startsWith("\x3c!--", u) ? 4 : t.startsWith("--\x3e", u) ? 3 : 0;
                            if (e) {
                                u += e - 1, n = u + 1;
                                continue
                            }
                        } - 1 === " \t\n\r\f".indexOf(c) && (l = !0), '"' !== c && "'" !== c ? ("(" === c ? r++ : ")" === c ? r-- : "[" === c ? s++ : "]" === c && s--, r || s || ("{" === c ? i++ : "}" === c && i--, ("}" === c && 0 === i || ";" === c && 0 === i) && (e.push(t.slice(n, u + 1).trim()), n = u + 1, l = !1))) : o = c
                    } else a = !0, u++;
                    else l = !0, u++
                }
                return i || r || s || o || a ? [] : e
            }(e);
            if (i.length !== n.length) return;
            n.forEach((t, e) => N(t, i[e]))
        } catch (t) {}
    }

    function j(t) {
        var e;
        const n = A.get(t);
        if (n) {
            if (!1 !== (null === (e = n.realm) || void 0 === e ? void 0 : e.active) && n.cssText === t.cssText) return n.text;
            A.delete(t)
        }
    }

    function B(t) {
        L(t);
        try {
            let e = t;
            for (; e;) O.add(e), e = e.parentRule
        } catch (t) {
            z()
        }
    }

    function W() {
        A = new WeakMap, T = new WeakSet
    }

    function z() {
        W(), E = !0
    }

    function U() {
        try {
            if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (t) {}
        return Date.now()
    }
    var q = 0,
        H = 0;

    function G() {
        q += 1
    }

    function V() {
        return q
    }

    function J(t, e) {
        return (e !== q || t > 6e4) && (H += 1, !0)
    }
    var Z = 0,
        Q = 0,
        X = 0,
        K = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
        },
        Y = null,
        tt = null,
        et = [],
        nt = 0,
        it = 0,
        rt = {
            slowestBatchMs: 0
        },
        st = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
        };

    function ot(t) {
        var e;
        (Z += 1) > 1 || (K = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
        }, et = [], nt = 0, tt = (e = t) && e > 0 ? e : null, Q = U(), X = q)
    }

    function at() {
        return 0 === Z ? Y || {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
        } : (Z -= 1) > 0 ? K : (K.durationMs = U() - Q, K.deferredStylesheetCount = nt, st.deferredCount += nt, tt = null, J(K.durationMs, X) ? K : Y = K)
    }

    function lt(t, e, n) {
        let i = t.length;
        if (n >= 32) return i;
        for (let r = 0; t.length > r; r++) {
            const s = t[r];
            try {
                const t = s.cssRules;
                if (t && t.length) i += lt(t, e, n + 1);
                else if (e && s.styleSheet) {
                    const t = s.styleSheet;
                    if (!e.has(t)) {
                        e.add(t);
                        const r = t.rules || t.cssRules;
                        r && (i += lt(r, e, n + 1))
                    }
                }
            } catch (t) {}
        }
        return i
    }

    function ut(t) {
        if (0 === Z) return;
        const e = lt(t, null, 0);
        K.cssRuleCount += e, it > 0 && (K.nonDeferrableCssRuleCount += e)
    }

    function ct(t) {
        it += 1;
        try {
            return t()
        } finally {
            it -= 1
        }
    }

    function ht(t) {
        Z > 0 && (K.stylesheetMs += t)
    }

    function dt(t) {
        if (0 === Z || null === tt) return !1;
        const e = K.cssRuleCount - K.nonDeferrableCssRuleCount;
        return e >= tt || e + function(t) {
            try {
                const e = t && (t.rules || t.cssRules);
                if (!e) return 0;
                const n = new WeakSet;
                return n.add(t), lt(e, n, 0)
            } catch (t) {
                return 0
            }
        }(t) > tt
    }

    function ft() {
        const t = et;
        return et = [], t
    }

    function vt() {
        st.failedCount += 1
    }

    function pt(t) {
        t > 0 && (st.abandonedCount += t)
    }

    function mt(t) {
        return mt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        } : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }, mt(t)
    }

    function gt(t, e, n) {
        return (e = function(t) {
            var e = function(t) {
                if ("object" != mt(t) || !t) return t;
                var e = t[Symbol.toPrimitive];
                if (void 0 !== e) {
                    var n = e.call(t, "string");
                    if ("object" != mt(n)) return n;
                    throw new TypeError("@@toPrimitive must return a primitive value.")
                }
                return String(t)
            }(t);
            return "symbol" == mt(e) ? e : e + ""
        }(e)) in t ? Object.defineProperty(t, e, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : t[e] = n, t
    }

    function yt(t) {
        return t.nodeType === t.ELEMENT_NODE
    }

    function bt(t) {
        const e = t && "host" in t && "mode" in t && I.host(t) || null;
        return Boolean(e && "shadowRoot" in e && I.shadowRoot(e) === t)
    }

    function wt(t) {
        return "[object ShadowRoot]" === {}.toString.call(t)
    }

    function kt(t) {
        return t.includes(" background-clip: text;") && !t.includes(" -webkit-background-clip: text;") && (t = t.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), t
    }

    function _t(t) {
        const {
            cssText: e
        } = t;
        if (3 > e.split('"').length) return e;
        const n = ["@import", `url(${JSON.stringify(t.href)})`];
        return "" === t.layerName ? n.push("layer") : t.layerName && n.push(`layer(${t.layerName})`), t.supportsText && n.push(`supports(${t.supportsText})`), t.media.length && n.push(t.media.mediaText), n.join(" ") + ";"
    }
    var St = 0;

    function Ct(t) {
        const e = 0 === St,
            n = e ? U() : 0;
        St += 1;
        try {
            const e = t.rules || t.cssRules;
            if (!e) return null;
            ut(e);
            let n = t.href;
            return !n && t.ownerNode && (n = t.ownerNode.baseURI), kt(Array.from(e, t => Mt(t, n)).join(""))
        } catch (t) {
            return null
        } finally {
            St -= 1, e && ht(U() - n)
        }
    }

    function Mt(t, e) {
        if (Rt(t)) {
            let e;
            try {
                e = Ct(t.styleSheet) || _t(t)
            } catch (n) {
                e = t.cssText
            }
            try {
                var n;
                if (e && (null === (n = t.styleSheet) || void 0 === n ? void 0 : n.href)) return Ht(e, t.styleSheet.href)
            } catch (t) {}
            return e
        } {
            var i;
            let n = j(t);
            if (void 0 === n && function(t) {
                    return T.has(t)
                }(t)) {
                const e = Ot(t);
                null !== e && (n = e + Array.from(t.cssRules, t => Mt(t, null)).join("") + "}")
            }
            return null !== (i = n) && void 0 !== i || (n = t.cssText), xt(t) && t.selectorText.includes(":") && (n = It(n)), e ? Ht(n, e) : n
        }
    }

    function It(t) {
        return t.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
    }

    function Rt(t) {
        return "styleSheet" in t
    }

    function xt(t) {
        return "selectorText" in t
    }
    var At = /^-?[A-Za-z_][\w-]*$/,
        Tt = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;

    function Ot(t) {
        const e = t;
        if (!e.cssRules || 0 === e.cssRules.length) return null;
        if (e.media && "string" == typeof e.media.mediaText) return `@media ${e.media.mediaText} {`;
        if (xt(t)) {
            if ("number" == typeof e.type && 1 !== e.type) return null;
            const n = e.style ? e.style.cssText : "";
            return `${t.selectorText} {${n?" "+n:""}`
        }
        if ("containerName" in e) return "string" != typeof e.containerQuery || e.containerName && !At.test(e.containerName) ? null : `@container ${e.containerName?`${e.containerName} `:""}${e.containerQuery} {`;
        if ("string" == typeof e.conditionText) {
            let i = "";
            try {
                var n;
                i = (null === (n = t.constructor) || void 0 === n ? void 0 : n.name) || ""
            } catch (t) {
                return null
            }
            return "" === i || "Object" === i || "CSSSupportsRule" === i ? `@supports ${e.conditionText} {` : null
        }
        return "string" == typeof e.name ? "keyText" in e.cssRules[0] ? At.test(e.name) ? `@keyframes ${e.name} {` : null : "" === e.name ? "@layer {" : Tt.test(e.name) ? `@layer ${e.name} {` : null : null
    }
    var Et = class {
        constructor() {
            gt(this, "idNodeMap", new Map), gt(this, "nodeMetaMap", new WeakMap)
        }
        getId(t) {
            var e, n;
            return t && null !== (e = null === (n = this.getMeta(t)) || void 0 === n ? void 0 : n.id) && void 0 !== e ? e : -1
        }
        getNode(t) {
            return this.idNodeMap.get(t) || null
        }
        getIds() {
            return Array.from(this.idNodeMap.keys())
        }
        getMeta(t) {
            return this.nodeMetaMap.get(t) || null
        }
        removeNodeFromMap(t) {
            const e = this.getId(t);
            if (this.idNodeMap.delete(e), t.childNodes && t.childNodes.forEach(t => this.removeNodeFromMap(t)), yt(t)) {
                const e = I.shadowRoot(t);
                e && this.removeNodeFromMap(e);
                const n = "IFRAME" === t.nodeName ? I.iframeDocument(t) : null;
                n && this.removeNodeFromMap(n)
            }
        }
        has(t) {
            return this.idNodeMap.has(t)
        }
        hasNode(t) {
            return this.nodeMetaMap.has(t)
        }
        add(t, e) {
            this.idNodeMap.set(e.id, t), this.nodeMetaMap.set(t, e)
        }
        replace(t, e) {
            const n = this.getNode(t);
            if (n) {
                const t = this.nodeMetaMap.get(n);
                t && this.nodeMetaMap.set(e, t)
            }
            this.idNodeMap.set(t, e)
        }
        reset() {
            this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
    };

    function Ft({
        element: t,
        maskInputOptions: e,
        tagName: n,
        type: i,
        value: r,
        maskInputFn: s
    }) {
        let o = r || "";
        const a = i && $t(i);
        return (e[n.toLowerCase()] || a && e[a]) && (o = s ? s(o, t) : "*".repeat(o.length)), o
    }

    function $t(t) {
        return t.toLowerCase()
    }
    var Dt = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

    function Lt({
        element: t,
        name: e,
        value: n,
        maskAllElementAttributes: i,
        maskAttributeFn: r,
        isGenerated: s = !1
    }) {
        return n ? i ? s && Dt.has($t(e)) ? n : "*".repeat(n.length) : r ? r(e, n, t) : n : n
    }
    var Nt = "__rrweb_original__";

    function Pt(t) {
        try {
            const e = t.type;
            return t.hasAttribute("data-rr-is-password") ? "password" : e ? $t(e) : null
        } catch (t) {
            return null
        }
    }
    var jt = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Bt = /^(?:[a-z+]+:)?\/\//i,
        Wt = /^www\..*/i,
        zt = /^(data:)([^,]*),(.*)/i,
        Ut = /^blob:/i,
        qt = /^#/;

    function Ht(t, e) {
        return (t || "").replace(jt, (t, n, i, r, s, o) => {
            const a = (i || s || o || "").trim(),
                l = n || r || "";
            if (!a) return t;
            if (Bt.test(a) || Wt.test(a)) return `url(${l}${a}${l})`;
            if (zt.test(a) || Ut.test(a) || qt.test(a)) return `url(${l}${a}${l})`;
            if ("/" === a[0]) return `url(${l}${function(t){let e="";return e=t.indexOf("//")>-1?t.split("/").slice(0,3).join("/"):t.split("/")[0],e=e.split("?")[0],e}(e)+a}${l})`;
            const u = a.split("#")[0],
                c = a.substring(u.length),
                h = e.split("#")[0].split("/"),
                d = u.split("/");
            h.pop();
            for (const t of d) "." !== t && (".." === t ? h.pop() : h.push(t));
            return `url(${l}${h.join("/")}${c}${l})`
        })
    }
    var Gt = new Map;

    function Vt(t) {
        return "http://www.w3.org/1999/xhtml" === t.namespaceURI ? t.localName : void 0
    }

    function Jt(t, e, n, r = void 0) {
        if (!n || "select" !== Vt(t)) return e;
        const s = null == r ? void 0 : r.input.get(t);
        if (s) return s;
        let o;
        try {
            o = "unmasked" !== n(t)
        } catch (t) {
            o = !0
        }
        const a = i(i({}, e), {}, {
            select: o
        });
        return null == r || r.input.set(t, a), a
    }

    function Zt(t, e, n, i) {
        if (!n) return !1;
        let r = I.parentNode(t);
        const s = [];
        let o = !1;
        for (; r;) {
            const t = null == i ? void 0 : i.content.get(r);
            if (void 0 !== t) {
                o = t;
                break
            }
            if (s.push(r), yt(r) && "selectedcontent" === Vt(r)) {
                let t = I.parentElement(r);
                for (; t;) {
                    const r = t.localName;
                    if ("option" === r) break;
                    if ("select" === r) {
                        "select" === Vt(t) && Jt(t, e, n, i).select && (o = !0);
                        break
                    }
                    t = I.parentElement(t)
                }
                if (o) break
            }
            r = bt(r) ? I.host(r) : I.parentNode(r)
        }
        for (const t of s) null == i || i.content.set(t, o);
        return o
    }
    var Qt, Xt, Kt = 1,
        Yt = new RegExp("[^a-z0-9-_:]");

    function te() {
        return Kt++
    }
    var ee = !1,
        ne = /^[^ \t\n\r\u000c]+/,
        ie = /^[, \t\n\r\u000c]+/,
        re = new WeakMap;

    function se(t, e) {
        return e && "" !== e.trim() ? oe(t, e) : e
    }

    function oe(t, e) {
        let n = re.get(t);
        if (n || (n = t.createElement("a"), re.set(t, n)), e) {
            if (e.startsWith("blob:") || e.startsWith("data:")) return e
        } else e = "";
        return n.setAttribute("href", e), n.href
    }

    function ae(t, e) {
        return (null == e ? void 0 : e.maxBase64ImageLength) ? function(t, e) {
            return e && t.length > e ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : t
        }(t, e.maxBase64ImageLength) : t
    }

    function le(t, e, n, i, r, s) {
        if (!i) return i;
        if ("src" === n || "href" === n && ("use" !== e || "#" !== i[0])) {
            const n = se(t, i);
            if (n.startsWith("data:")) {
                if ("img" === e && r) {
                    let t = n;
                    return ((null == s ? void 0 : s.type) || void 0 !== (null == s ? void 0 : s.quality)) && (t = function(t, e, n, i) {
                        if (1e5 > e.length) return e;
                        if (!t.complete || 0 === t.naturalWidth) return e;
                        if (t.naturalWidth > 4096 || t.naturalHeight > 4096) return e;
                        const r = Gt.get(e);
                        if (r && r.type === n && r.quality === i) return r.result;
                        try {
                            const r = document.createElement("canvas");
                            r.width = t.naturalWidth, r.height = t.naturalHeight;
                            const s = r.getContext("2d");
                            if (!s) return e;
                            s.drawImage(t, 0, 0);
                            const o = r.toDataURL(n || "image/webp", null != i ? i : .4),
                                a = e.length > o.length ? o : e;
                            if (Gt.size >= 10) {
                                const t = Gt.keys().next().value;
                                void 0 !== t && Gt.delete(t)
                            }
                            return Gt.set(e, {
                                type: n,
                                quality: i,
                                result: a
                            }), a
                        } catch (t) {
                            return e
                        }
                    }(r, n, s.type, s.quality)), ae(t, s)
                }
                if ("image" === e) return ae(n, s)
            }
            return n
        }
        if ("xlink:href" === n && "#" !== i[0]) {
            const n = se(t, i);
            return "image" === e && n.startsWith("data:") ? ae(n, s) : n
        }
        return "background" !== n || "table" !== e && "td" !== e && "th" !== e ? "srcset" === n ? function(t, e) {
            if ("" === e.trim()) return e;
            let n = 0;

            function i(t) {
                let i;
                const r = t.exec(e.substring(n));
                return r ? (i = r[0], n += i.length, i) : ""
            }
            const r = [];
            for (; i(ie), e.length > n;) {
                let s = i(ne);
                if ("," === s.slice(-1)) s = se(t, s.substring(0, s.length - 1)), r.push(s);
                else {
                    let i = "";
                    s = se(t, s);
                    let o = !1;
                    for (;;) {
                        const t = e.charAt(n);
                        if ("" === t) {
                            r.push((s + i).trim());
                            break
                        }
                        if (o) ")" === t && (o = !1);
                        else {
                            if ("," === t) {
                                n += 1, r.push((s + i).trim());
                                break
                            }
                            "(" === t && (o = !0)
                        }
                        i += t, n += 1
                    }
                }
            }
            return r.join(", ")
        }(t, i) : "style" === n ? Ht(i, oe(t)) : "object" === e && "data" === n ? se(t, i) : i : se(t, i)
    }

    function ue(t, e, n) {
        return ("video" === t || "audio" === t) && "autoplay" === $t(e)
    }

    function ce(t) {
        return "string" == typeof t && $t(t).split(/\s+/).includes("stylesheet")
    }

    function he(t, e, n) {
        try {
            if ("string" == typeof e) {
                if (t.classList.contains(e)) return !0
            } else if (fe(t, e, !1)) return !0;
            if (n) return t.matches(n)
        } catch (t) {}
        return !1
    }

    function de(t) {
        if (t.nodeType !== t.DOCUMENT_NODE || t === document) return null;
        try {
            var e, n;
            return null !== (e = null === (n = t.defaultView) || void 0 === n ? void 0 : n.frameElement) && void 0 !== e ? e : null
        } catch (t) {
            return null
        }
    }

    function fe(t, e, n) {
        if (!t || !e) return !1;
        if (t.nodeType !== t.ELEMENT_NODE) return !!n && fe(I.parentNode(t), e, n);
        const i = e.global || e.sticky ? new RegExp(e) : e;
        for (let e = t.classList.length; e--;)
            if (i.test(t.classList[e])) return !0;
        return !!n && fe(I.parentNode(t), e, n)
    }

    function ve(t, e, n, i) {
        let r;
        if (yt(t)) {
            if (r = t, !I.childNodes(r).length && !I.shadowRoot(r) && "IFRAME" !== r.tagName) return !1
        } else {
            var s;
            const e = I.parentNode(t),
                n = null !== (s = I.parentElement(t)) && void 0 !== s ? s : e && bt(e) ? I.host(e) : null;
            if (!n) return !1;
            r = n
        }
        try {
            if (!i) {
                if ("string" == typeof e) {
                    if (r.classList.contains(e)) return !0
                } else if (fe(r, e, !1)) return !0;
                return !!n && r.matches(n)
            }
            let t = r;
            for (; t;) {
                if ("string" == typeof e) {
                    if (t.closest(`.${e}`)) return !0
                } else if (fe(t, e, !0)) return !0;
                if (n && t.closest(n)) return !0;
                const i = I.getRootNode(t);
                t = bt(i) ? I.host(i) : de(i)
            }
        } catch (t) {}
        return !1
    }

    function pe(t, e, n) {
        const i = t.removeEventListener;
        "function" == typeof i && i.call(t, e, n)
    }
    var me = new Map;

    function ge(t = {}) {
        me.forEach((e, n) => {
            t.keepChangedLinks && e.changedLinkBaseline || (e.controller.abort(), me.delete(n))
        })
    }

    function ye(t) {
        try {
            return t.sheet
        } catch (t) {
            return null
        }
    }

    function be(t, e, n, i, r) {
        const s = new AbortController,
            o = () => {
                var e;
                (null === (e = me.get(t)) || void 0 === e ? void 0 : e.controller) === s && me.delete(t), s.abort()
            };
        let a = !1;
        const l = () => {
            if (!a) {
                a = !0;
                try {
                    e()
                } finally {
                    o()
                }
            }
        };
        t.addEventListener("load", l, {
            signal: s.signal,
            once: !0
        }), t.addEventListener("error", o, {
            signal: s.signal,
            once: !0
        });
        const u = Date.now() + 6e4;
        let c;
        const h = e => {
            const r = i.length > e ? i[e] : Math.max(i[i.length - 1], 1e3);
            c = setTimeout(() => {
                t.isConnected ? n() ? l() : Date.now() < u ? h(e + 1) : o() : o()
            }, r)
        };
        s.signal.addEventListener("abort", () => clearTimeout(c), {
            once: !0
        }), h(0), me.set(t, {
            controller: s,
            changedLinkBaseline: r
        })
    }
    var we = [100, 200, 400, 800, 1600, 3200, 6400, 12800, 25600];

    function ke(t, e) {
        return Array.from(t.styleSheets).find(t => t.href === e)
    }

    function _e(t) {
        return null == t ? "" : t.toLowerCase()
    }
    var Se = !1,
        Ce = !1;

    function Me(t, e, n = void 0) {
        const {
            doc: i,
            mirror: r,
            blockClass: s,
            blockSelector: o,
            maskTextClass: a,
            maskTextSelector: l,
            skipChild: u = !1,
            inlineStylesheet: c = !0,
            maskInputOptions: h = {},
            maskTextFn: d,
            maskInputFn: v,
            selectMaskingFn: p,
            maskAllElementAttributes: m = !1,
            maskAttributeFn: g,
            slimDOMOptions: y,
            dataURLOptions: b = {},
            inlineImages: w = !1,
            recordCanvas: k = !1,
            canvasMaskingConfigured: _,
            onSerialize: S,
            onIframeLoad: C,
            iframeLoadTimeout: M = 5e3,
            onIframeListenerRegistered: R,
            onStylesheetLoad: x,
            stylesheetLoadTimeout: A = 5e3,
            keepIframeSrcFn: T = () => !1,
            newlyAddedElement: O = !1,
            depth: E = 0,
            maxDepth: D = 50
        } = e;
        let {
            needsMask: L
        } = e, {
            preserveWhiteSpace: N = !0
        } = e;
        if (p && !n && (n = {
                input: new WeakMap,
                content: new WeakMap,
                owner: new WeakMap
            }), p && Zt(t, h, p, n)) return null;
        if (E >= D) return Ce = !0, Se || (Se = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${D}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        L || (L = ve(t, a, l, void 0 === L)), Z > 0 && (K.nodeCount += 1);
        const P = function(t, e, n) {
            const {
                doc: i,
                mirror: r,
                blockClass: s,
                blockSelector: o,
                needsMask: a,
                inlineStylesheet: l,
                maskInputOptions: u = {},
                maskTextFn: c,
                maskInputFn: h,
                selectMaskingFn: d,
                maskAllElementAttributes: v = !1,
                maskAttributeFn: p,
                dataURLOptions: m = {},
                inlineImages: g,
                recordCanvas: y,
                canvasMaskingConfigured: b,
                keepIframeSrcFn: w,
                newlyAddedElement: k = !1
            } = e, _ = function(t, e) {
                if (!e.hasNode(t)) return;
                const n = e.getId(t);
                return 1 === n ? void 0 : n
            }(i, r);
            switch (t.nodeType) {
                case t.DOCUMENT_NODE:
                    return "CSS1Compat" !== t.compatMode ? {
                        type: f.Document,
                        childNodes: [],
                        compatMode: t.compatMode
                    } : {
                        type: f.Document,
                        childNodes: []
                    };
                case t.DOCUMENT_TYPE_NODE:
                    return {
                        type: f.DocumentType,
                        name: t.name,
                        publicId: t.publicId,
                        systemId: t.systemId,
                        rootId: _
                    };
                case t.ELEMENT_NODE:
                    return function(t, e, n) {
                        const {
                            doc: i,
                            blockClass: r,
                            blockSelector: s,
                            inlineStylesheet: o,
                            maskInputOptions: a = {},
                            maskInputFn: l,
                            selectMaskingFn: u,
                            maskAllElementAttributes: c = !1,
                            maskAttributeFn: h,
                            dataURLOptions: d = {},
                            inlineImages: v,
                            recordCanvas: p,
                            canvasMaskingConfigured: m,
                            keepIframeSrcFn: g,
                            newlyAddedElement: y = !1,
                            rootId: b
                        } = e, w = he(t, r, s), k = u && Vt(t), _ = "select" === k || "option" === k || "selectedcontent" === k ? k : function(t) {
                            if (t instanceof HTMLFormElement) return "form";
                            const e = $t(t.tagName);
                            return Yt.test(e) ? "div" : e
                        }(t);
                        let S = a;
                        if (u && !w && ("select" === _ || "option" === _)) {
                            const e = "option" === _ ? function(t, e) {
                                let n = I.parentElement(t);
                                const i = [];
                                for (; n && "select" !== Vt(n);) {
                                    const t = null == e ? void 0 : e.owner.get(n);
                                    if (void 0 !== t) {
                                        n = t;
                                        break
                                    }
                                    i.push(n), n = I.parentElement(n)
                                }
                                for (const t of i) null == e || e.owner.set(t, n);
                                return n
                            }(t, n) : t;
                            e && (S = Jt(e, a, u, n))
                        }
                        const C = new Set;
                        let M = {};
                        const R = t.attributes.length;
                        for (let e = 0; R > e; e++) {
                            const n = t.attributes[e];
                            ue(_, n.name) || (M[n.name] = le(i, _, $t(n.name), n.value, t, d))
                        }
                        if ("link" === _ && "string" == typeof M.href) {
                            var x;
                            const e = null === (x = ye(t)) || void 0 === x ? void 0 : x.href;
                            e && (M.href = e)
                        }
                        if ("link" === _ && o && !w && ce(M.rel)) {
                            let e = t.sheet;
                            if (!e) {
                                const n = function(t) {
                                    return t.href
                                }(t);
                                n && (e = ke(i, n), !e && n.includes(".css")) && (e = ke(i, window.location.origin + "/" + n.replace(window.location.href, "")))
                            }
                            let n = null;
                            e && (dt(e) ? Z > 0 && (et.push(t), nt += 1) : n = Ct(e)), n && (delete M.rel, delete M.href, M._cssText = n)
                        }
                        var A;
                        if ("style" === _ && t.sheet && !(t.innerText || I.textContent(t) || "").trim().length) {
                            const e = ct(() => Ct(t.sheet));
                            e && (M._cssText = e)
                        }
                        if ("input" === _ || "textarea" === _ || "select" === _) {
                            var T;
                            const e = "select" === _ ? t.selectedOptions : void 0,
                                n = e ? (null === (T = Array.from(e).find(e => {
                                    let n = e;
                                    for (; n && n !== t;) {
                                        if (he(n, r, s)) return !1;
                                        n = I.parentElement(n)
                                    }
                                    return !0
                                })) || void 0 === T ? void 0 : T.value) || "" : t.value,
                                i = t.checked;
                            "radio" !== M.type && "checkbox" !== M.type && "submit" !== M.type && "button" !== M.type && (e || n) ? M.value = n ? Ft({
                                element: t,
                                type: Pt(t),
                                tagName: _,
                                value: n,
                                maskInputOptions: S,
                                maskInputFn: l
                            }) : "" : i && (M.checked = i)
                        }
                        if ("select" === _ && (u || S.select && !l) && (M.rr_maskedSelect = !!S.select || null, C.add("rr_maskedSelect")), "option" === _ && (t.selected && !S.select ? M.selected = !0 : delete M.selected), "dialog" === _ && t.open) {
                            try {
                                M.rr_open_mode = t.matches("dialog:modal") ? "modal" : "non-modal"
                            } catch (t) {
                                M.rr_open_mode = "modal", M.ph_rr_could_not_detect_modal = !0
                            }
                            C.add("rr_open_mode")
                        }
                        if ("canvas" === _ && p && !(null == m ? void 0 : m())) try {
                            if ("2d" === t.__context)(function(t) {
                                const e = t.getContext("2d");
                                if (!e) return !0;
                                for (let n = 0; t.width > n; n += 50)
                                    for (let i = 0; t.height > i; i += 50) {
                                        const r = e.getImageData,
                                            s = Nt in r ? r[Nt] : r;
                                        let o;
                                        try {
                                            o = s.call(e, n, i, Math.min(50, t.width - n), Math.min(50, t.height - i))
                                        } catch (t) {
                                            return !1
                                        }
                                        if (new Uint32Array(o.data.buffer).some(t => 0 !== t)) return !1
                                    }
                                return !0
                            })(t) || (M.rr_dataURL = t.toDataURL(d.type, d.quality));
                            else if (!("__context" in t)) {
                                const e = t.toDataURL(d.type, d.quality),
                                    n = i.createElement("canvas");
                                n.width = t.width, n.height = t.height, e !== n.toDataURL(d.type, d.quality) && (M.rr_dataURL = e)
                            }
                        } catch (t) {
                            "SecurityError" === (null == (A = t) ? void 0 : A.name) ? ee || (ee = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", A)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", A)
                        }
                        let O, E = !1;
                        if ("img" === _ && v) {
                            Qt || (Qt = i.createElement("canvas"), Xt = Qt.getContext("2d"));
                            const e = t,
                                n = e.currentSrc || e.getAttribute("src") || "<unknown-src>",
                                r = e.crossOrigin,
                                s = (e, n) => E ? Lt({
                                    element: t,
                                    name: e,
                                    value: n,
                                    maskAllElementAttributes: c,
                                    maskAttributeFn: h
                                }) : n,
                                o = () => {
                                    pe(e, "load", o);
                                    try {
                                        Qt.width = e.naturalWidth, Qt.height = e.naturalHeight, Xt.drawImage(e, 0, 0);
                                        const t = Qt.toDataURL(d.type, d.quality);
                                        M.rr_dataURL = s("rr_dataURL", t)
                                    } catch (t) {
                                        if ("anonymous" !== e.crossOrigin) return e.crossOrigin = "anonymous", void(e.complete && 0 !== e.naturalWidth ? o() : e.addEventListener("load", o));
                                        console.warn(`Cannot inline img src=${n}! Error: ${t}`)
                                    }
                                    "anonymous" === e.crossOrigin && (r ? M.crossOrigin = s("crossOrigin", r) : e.removeAttribute("crossorigin"))
                                };
                            e.complete && 0 !== e.naturalWidth ? o() : e.addEventListener("load", o)
                        }
                        if ("audio" === _ || "video" === _) {
                            const e = M;
                            e.rr_mediaState = t.paused ? "paused" : "played", C.add("rr_mediaState"), e.rr_mediaCurrentTime = t.currentTime, e.rr_mediaPlaybackRate = t.playbackRate, e.rr_mediaMuted = t.muted, e.rr_mediaLoop = t.loop, e.rr_mediaVolume = t.volume
                        }
                        if (y || function(t) {
                                return "function" != typeof t.checkVisibility || t.checkVisibility({
                                    contentVisibilityAuto: !0
                                })
                            }(t) && (t.scrollLeft && (M.rr_scrollLeft = t.scrollLeft), t.scrollTop && (M.rr_scrollTop = t.scrollTop)), w) {
                            var F, D, L;
                            const {
                                width: e,
                                height: n,
                                left: r,
                                top: s
                            } = t.getBoundingClientRect(), o = null === (F = i.defaultView) || void 0 === F ? void 0 : F.getComputedStyle(t);
                            M = {
                                class: M.class,
                                rr_width: `${e}px`,
                                rr_height: `${n}px`,
                                rr_left: `${Math.floor(r+((null===(D=i.defaultView)||void 0===D?void 0:D.scrollX)||0))}px`,
                                rr_top: `${Math.floor(s+((null===(L=i.defaultView)||void 0===L?void 0:L.scrollY)||0))}px`
                            }, C.add("rr_width"), C.add("rr_height"), C.add("rr_left"), C.add("rr_top"), o && (M.rr_position = o.position || "static", C.add("rr_position"), o.transform && "none" !== o.transform && (M.rr_transform = o.transform, C.add("rr_transform")), o.display && o.display.startsWith("inline") && (M.rr_display = o.display, C.add("rr_display")))
                        }
                        if ("iframe" !== _ || g(M.src) || (I.iframeDocument(t) || (M.rr_src = M.src), delete M.src), c || h)
                            for (const [e, n] of Object.entries(M)) "string" != typeof n && null !== n || (M[e] = Lt({
                                element: t,
                                name: e,
                                value: n,
                                maskAllElementAttributes: c,
                                maskAttributeFn: h,
                                isGenerated: C.has(e)
                            }));
                        E = !0;
                        try {
                            customElements.get(_) && (O = !0)
                        } catch (t) {}
                        return {
                            type: f.Element,
                            tagName: _,
                            attributes: M,
                            childNodes: [],
                            isSVG: (N = t, Boolean("svg" === N.tagName || N.ownerSVGElement) || void 0),
                            needBlock: w,
                            rootId: b,
                            isCustom: O
                        };
                        var N
                    }(t, {
                        doc: i,
                        blockClass: s,
                        blockSelector: o,
                        inlineStylesheet: l,
                        maskInputOptions: u,
                        maskInputFn: h,
                        selectMaskingFn: d,
                        maskAllElementAttributes: v,
                        maskAttributeFn: p,
                        dataURLOptions: m,
                        inlineImages: g,
                        recordCanvas: y,
                        canvasMaskingConfigured: b,
                        keepIframeSrcFn: w,
                        newlyAddedElement: k,
                        rootId: _
                    }, n);
                case t.TEXT_NODE:
                case t.CDATA_SECTION_NODE:
                    return function(t, e) {
                        const {
                            needsMask: n,
                            maskTextFn: i,
                            rootId: r
                        } = e, s = I.parentNode(t), o = s && s.tagName;
                        let a = I.textContent(t);
                        const l = "STYLE" === o || void 0,
                            u = "string" == typeof o && "SCRIPT" === o.toUpperCase();
                        if (l && a) {
                            try {
                                var c;
                                if (t.nextSibling || t.previousSibling);
                                else if (dt(s.sheet));
                                else if (null === (c = s.sheet) || void 0 === c ? void 0 : c.cssRules) {
                                    const t = Ct(s.sheet);
                                    t && !F(t) && (a = t)
                                }
                            } catch (e) {
                                console.warn(`Cannot get CSS styles from text's parentNode. Error: ${e}`, t)
                            }
                            a = Ht(a, oe(e.doc))
                        }
                        return u && (a = "SCRIPT_PLACEHOLDER"), !l && !u && a && n && (a = i ? i(a, I.parentElement(t)) : a.replace(/[\S]/g, "*")), {
                            type: f.Text,
                            textContent: a || "",
                            isStyle: l,
                            rootId: r
                        }
                    }(t, {
                        doc: i,
                        needsMask: a,
                        maskTextFn: c,
                        rootId: _
                    });
                case t.COMMENT_NODE:
                    return {
                        type: f.Comment,
                        textContent: I.textContent(t) || "",
                        rootId: _
                    };
                default:
                    return !1
            }
        }(t, {
            doc: i,
            mirror: r,
            blockClass: s,
            blockSelector: o,
            needsMask: L,
            inlineStylesheet: c,
            maskInputOptions: h,
            maskTextFn: d,
            maskInputFn: v,
            selectMaskingFn: p,
            maskAllElementAttributes: m,
            maskAttributeFn: g,
            dataURLOptions: b,
            inlineImages: w,
            recordCanvas: k,
            canvasMaskingConfigured: _,
            keepIframeSrcFn: T,
            newlyAddedElement: O
        }, n);
        if (!P) return console.warn(t, "not serialized"), null;
        let j;
        j = r.hasNode(t) ? r.getId(t) : function(t, e) {
            if (e.comment && t.type === f.Comment) return !0;
            if (t.type === f.Element) {
                if (e.script && ("script" === t.tagName || "link" === t.tagName && ("preload" === t.attributes.rel && "script" === t.attributes.as || "modulepreload" === t.attributes.rel) || "link" === t.tagName && "prefetch" === t.attributes.rel && "string" == typeof t.attributes.href && "js" === function(t) {
                        var e;
                        let n;
                        try {
                            n = new URL(t, window.location.href)
                        } catch (t) {
                            return null
                        }
                        const i = n.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                        return null !== (e = null == i ? void 0 : i[1]) && void 0 !== e ? e : null
                    }(t.attributes.href))) return !0;
                if (e.headFavicon && ("link" === t.tagName && "shortcut icon" === t.attributes.rel || "meta" === t.tagName && (_e(t.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === _e(t.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(_e(t.attributes.rel))))) return !0;
                if ("meta" === t.tagName) {
                    if (e.headMetaDescKeywords && _e(t.attributes.name).match(/^description|keywords$/)) return !0;
                    if (e.headMetaSocial && (_e(t.attributes.property).match(/^(og|twitter|fb):/) || _e(t.attributes.name).match(/^(og|twitter):/) || "pinterest" === _e(t.attributes.name))) return !0;
                    if (e.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(_e(t.attributes.name))) return !0;
                    if (e.headMetaHttpEquiv && void 0 !== t.attributes["http-equiv"]) return !0;
                    if (e.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(_e(t.attributes.name)) || _e(t.attributes.property).match(/^article:/) || _e(t.attributes.property).match(/^product:/))) return !0;
                    if (e.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(_e(t.attributes.name))) return !0
                }
            }
            return !1
        }(P, y) || !N && P.type === f.Text && !P.isStyle && !P.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : te();
        const B = Object.assign(P, {
            id: j
        });
        if (r.add(t, B), -2 === j) return null;
        S && S(t);
        let W = !u;
        if (B.type === f.Element) {
            W = W && !B.needBlock, delete B.needBlock;
            const e = I.shadowRoot(t);
            e && wt(e) && (B.isShadowHost = !0)
        }
        if ((B.type === f.Document || B.type === f.Element) && W) {
            y.headWhitespace && B.type === f.Element && "head" === B.tagName && (N = !1);
            const e = {
                doc: i,
                mirror: r,
                blockClass: s,
                blockSelector: o,
                needsMask: L,
                maskTextClass: a,
                maskTextSelector: l,
                skipChild: u,
                inlineStylesheet: c,
                maskInputOptions: h,
                maskTextFn: d,
                maskInputFn: v,
                selectMaskingFn: p,
                maskAllElementAttributes: m,
                maskAttributeFn: g,
                slimDOMOptions: y,
                dataURLOptions: b,
                inlineImages: w,
                recordCanvas: k,
                canvasMaskingConfigured: _,
                preserveWhiteSpace: N,
                onSerialize: S,
                onIframeLoad: C,
                iframeLoadTimeout: M,
                onIframeListenerRegistered: R,
                onStylesheetLoad: x,
                stylesheetLoadTimeout: A,
                keepIframeSrcFn: T,
                depth: E + 1,
                maxDepth: D
            };
            if (B.type === f.Element && "textarea" === B.tagName && void 0 !== B.attributes.value);
            else
                for (const i of Array.from(I.childNodes(t))) {
                    const t = Me(i, e, n);
                    t && B.childNodes.push(t)
                }
            let O = null;
            if (yt(t) && (O = I.shadowRoot(t)))
                for (const t of Array.from(I.childNodes(O))) {
                    const i = Me(t, e, n);
                    i && (wt(O) && (i.isShadow = !0), B.childNodes.push(i))
                }
        }
        const z = I.parentNode(t);
        if (z && bt(z) && wt(z) && (B.isShadow = !0), B.type === f.Element && "iframe" === B.tagName && !he(t, s, o)) {
            const e = function(t, e, n) {
                const i = () => {},
                    r = t.contentWindow;
                if (!r) return i;
                let s;
                try {
                    s = r.document.readyState
                } catch (t) {
                    return i
                }
                const o = () => e();
                if ("complete" !== s) {
                    let i = !1,
                        r = null;
                    const s = () => {
                            i || (i = !0, null !== r && (clearTimeout(r), r = null), pe(t, "load", a), t.addEventListener("load", o), e())
                        },
                        a = () => s();
                    return r = setTimeout(s, n), t.addEventListener("load", a), () => {
                        null !== r && (clearTimeout(r), r = null), i ? pe(t, "load", o) : (i = !0, pe(t, "load", a))
                    }
                }
                const a = "about:blank";
                let l;
                try {
                    l = r.location.href
                } catch (t) {
                    return i
                }
                if (l !== a || t.src === a || "" === t.src) {
                    const n = setTimeout(e, 0);
                    return t.addEventListener("load", o), () => {
                        clearTimeout(n), pe(t, "load", o)
                    }
                }
                return t.addEventListener("load", o), () => {
                    pe(t, "load", o)
                }
            }(t, () => {
                if (function(t, e, n) {
                        let i = t;
                        for (; i;) {
                            if (i.nodeType === i.ELEMENT_NODE && he(i, e, n)) return !0;
                            let t = I.parentNode(i);
                            t && bt(t) && (t = I.host(t)), t || (t = de(i)), i = t
                        }
                        return !1
                    }(t, s, o)) return;
                const e = I.iframeDocument(t);
                if (e && C) {
                    const n = Me(e, {
                        doc: e,
                        mirror: r,
                        blockClass: s,
                        blockSelector: o,
                        needsMask: L,
                        maskTextClass: a,
                        maskTextSelector: l,
                        skipChild: !1,
                        inlineStylesheet: c,
                        maskInputOptions: h,
                        maskTextFn: d,
                        maskInputFn: v,
                        selectMaskingFn: p,
                        maskAllElementAttributes: m,
                        maskAttributeFn: g,
                        slimDOMOptions: y,
                        dataURLOptions: b,
                        inlineImages: w,
                        recordCanvas: k,
                        canvasMaskingConfigured: _,
                        preserveWhiteSpace: N,
                        onSerialize: S,
                        onIframeLoad: C,
                        iframeLoadTimeout: M,
                        onIframeListenerRegistered: R,
                        onStylesheetLoad: x,
                        stylesheetLoadTimeout: A,
                        keepIframeSrcFn: T,
                        depth: 0,
                        maxDepth: D
                    });
                    n && C(t, n)
                }
            }, M);
            null == R || R(t, e)
        }
        var U, q, H;
        return B.type === f.Element && "link" === B.tagName && ce(B.attributes.rel) && (q = () => {
            if (x) {
                const e = r.getMeta(t),
                    n = Me(t, {
                        doc: i,
                        mirror: r,
                        blockClass: s,
                        blockSelector: o,
                        needsMask: L,
                        maskTextClass: a,
                        maskTextSelector: l,
                        skipChild: !1,
                        inlineStylesheet: c,
                        maskInputOptions: h,
                        maskTextFn: d,
                        maskInputFn: v,
                        selectMaskingFn: p,
                        maskAllElementAttributes: m,
                        maskAttributeFn: g,
                        slimDOMOptions: y,
                        dataURLOptions: b,
                        inlineImages: w,
                        recordCanvas: k,
                        canvasMaskingConfigured: _,
                        preserveWhiteSpace: N,
                        onSerialize: S,
                        onIframeLoad: C,
                        iframeLoadTimeout: M,
                        onStylesheetLoad: x,
                        stylesheetLoadTimeout: A,
                        keepIframeSrcFn: T,
                        depth: E,
                        maxDepth: D
                    });
                n && x(t, n, e)
            }
        }, H = A, me.has(U = t) || ye(U) || be(U, q, () => Boolean(ye(U)), [H])), B
    }

    function Ie(t) {
        return !0 === t || "all" === t ? {
            script: !0,
            comment: !0,
            headFavicon: !0,
            headWhitespace: !0,
            headMetaSocial: !0,
            headMetaRobots: !0,
            headMetaHttpEquiv: !0,
            headMetaVerification: !0,
            headMetaAuthorship: "all" === t,
            headMetaDescKeywords: "all" === t,
            headTitleMutations: "all" === t
        } : !1 === t ? {} : t
    }
    var Re = class t {
        constructor(...t) {
            gt(this, "parentElement", null), gt(this, "parentNode", null), gt(this, "ownerDocument", void 0), gt(this, "firstChild", null), gt(this, "lastChild", null), gt(this, "previousSibling", null), gt(this, "nextSibling", null), gt(this, "ELEMENT_NODE", 1), gt(this, "TEXT_NODE", 3), gt(this, "nodeType", void 0), gt(this, "nodeName", void 0), gt(this, "RRNodeType", void 0)
        }
        get childNodes() {
            const t = [];
            let e = this.firstChild;
            for (; e;) t.push(e), e = e.nextSibling;
            return t
        }
        contains(e) {
            if (!(e instanceof t)) return !1;
            if (e.ownerDocument !== this.ownerDocument) return !1;
            if (e === this) return !0;
            for (; e.parentNode;) {
                if (e.parentNode === this) return !0;
                e = e.parentNode
            }
            return !1
        }
        appendChild(t) {
            throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(t, e) {
            throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(t) {
            throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
            return "RRNode"
        }
    };

    function xe(t, e, n = document) {
        const i = {
            capture: !0,
            passive: !0
        };
        return n.addEventListener(t, e, i), () => Ae(n, t, e, i)
    }

    function Ae(t, e, n, i) {
        Te(() => {
            const r = t.removeEventListener;
            "function" == typeof r && (void 0 !== i ? r.call(t, e, n, i) : r.call(t, e, n))
        })
    }

    function Te(t) {
        try {
            t()
        } catch (t) {
            if (!(t instanceof DOMException && "SecurityError" === t.name)) throw t
        }
    }

    function Oe(t) {
        t.forEach(t => {
            if ("function" == typeof t) try {
                t()
            } catch (t) {}
        })
    }
    var Ee = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Fe = {
            map: {},
            getId() {
                return console.warn(Ee), -1
            },
            getNode() {
                return console.warn(Ee), null
            },
            removeNodeFromMap() {
                console.warn(Ee)
            },
            has() {
                return console.warn(Ee), !1
            },
            reset() {
                console.warn(Ee)
            }
        };

    function $e(t, e, n = {}) {
        let i = null,
            r = 0;
        return function(...s) {
            const o = Date.now();
            r || !1 !== n.leading || (r = o);
            const a = e - (o - r),
                l = this;
            0 >= a || a > e ? (i && (clearTimeout(i), i = null), r = o, t.apply(l, s)) : i || !1 === n.trailing || (i = setTimeout(() => {
                r = !1 === n.leading ? 0 : Date.now(), i = null, t.apply(l, s)
            }, a))
        }
    }

    function De(t) {
        let e = "function" == typeof t.setTimeout ? t.setTimeout : void 0;
        try {
            var n, i;
            const r = null === (n = t.Zone) || void 0 === n || null === (i = n.__symbol__) || void 0 === i ? void 0 : i.call(n, "setTimeout"),
                s = r ? t[r] : void 0;
            "function" == typeof s && (e = s)
        } catch (t) {}
        if (!e) return () => {};
        const r = e;
        return e => {
            try {
                r.call(t, e, 0)
            } catch (t) {}
        }
    }

    function Le(t, e, n, i, r = window) {
        const s = r.Object.getOwnPropertyDescriptor(t, e),
            o = () => Le(t, e, s || {}, !0);
        if (i) return r.Object.defineProperty(t, e, n), o;
        const a = De(r);
        return r.Object.defineProperty(t, e, {
            set(t) {
                if (a(() => {
                        try {
                            n.set.call(this, t)
                        } catch (t) {}
                    }), s && s.set) {
                    if (s.get) try {
                        s.get.call(this)
                    } catch (t) {
                        return
                    }
                    s.set.call(this, t)
                }
            }
        }), o
    }
    "undefined" != typeof window && window.Proxy && window.Reflect && (Fe = new Proxy(Fe, {
        get(t, e, n) {
            return "map" === e && console.warn(Ee), Reflect.get(t, e, n)
        }
    }));
    var Ne = Date.now;

    function Pe(t) {
        var e, n, i, r;
        const s = t.document;
        return {
            left: s.scrollingElement ? s.scrollingElement.scrollLeft : void 0 !== t.pageXOffset ? t.pageXOffset : s.documentElement.scrollLeft || (null == s ? void 0 : s.body) && (null === (e = I.parentElement(s.body)) || void 0 === e ? void 0 : e.scrollLeft) || (null == s || null === (n = s.body) || void 0 === n ? void 0 : n.scrollLeft) || 0,
            top: s.scrollingElement ? s.scrollingElement.scrollTop : void 0 !== t.pageYOffset ? t.pageYOffset : (null == s ? void 0 : s.documentElement.scrollTop) || (null == s ? void 0 : s.body) && (null === (i = I.parentElement(s.body)) || void 0 === i ? void 0 : i.scrollTop) || (null == s || null === (r = s.body) || void 0 === r ? void 0 : r.scrollTop) || 0
        }
    }

    function je() {
        const t = "CSS1Compat" === document.compatMode ? document.documentElement : document.body;
        return t && window.innerWidth && window.innerWidth < t.clientWidth ? {
            width: t.clientWidth,
            height: Math.max(window.innerHeight, t.clientHeight)
        } : null
    }

    function Be() {
        const t = je();
        return t ? t.height : window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function We() {
        const t = je();
        return t ? t.width : window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function ze(t) {
        return t ? t.nodeType === t.ELEMENT_NODE ? t : I.parentElement(t) : null
    }

    function Ue(t, e, n, i) {
        if (!t) return !1;
        const r = ze(t);
        if (!r) return !1;
        try {
            if ("string" == typeof e) {
                if (r.classList.contains(e)) return !0;
                if (i && null !== r.closest("." + e)) return !0
            } else if (fe(r, e, i)) return !0
        } catch (t) {}
        if (n) try {
            if (r.matches(n)) return !0;
            if (i && null !== r.closest(n)) return !0
        } catch (t) {}
        return !1
    }

    function qe(t, e, n) {
        const i = e && "string" != typeof e && (e.global || e.sticky) ? new RegExp(e) : null;
        for (; t;) {
            if (i && (i.lastIndex = 0), Ue(t, i || e, n, !0)) return !0;
            const r = "getRootNode" in t ? I.getRootNode(t) : null;
            t = (null == r ? void 0 : r.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? I.host(r) : null
        }
        return !1
    }

    function He(t, e, n) {
        return !("TITLE" !== t.tagName || !n.headTitleMutations) || -2 === e.getId(t)
    }

    function Ge(t, e) {
        if (bt(t)) return !1;
        const n = e.getId(t);
        if (!e.has(n)) return !0;
        const i = I.parentNode(t);
        return (!i || i.nodeType !== t.DOCUMENT_NODE) && (!i || Ge(i, e))
    }

    function Ve(t) {
        return Boolean(t.changedTouches)
    }

    function Je(t, e) {
        return Boolean("IFRAME" === t.nodeName && e.getMeta(t))
    }

    function Ze(t, e) {
        return Boolean("LINK" === t.nodeName && t.nodeType === t.ELEMENT_NODE && t.getAttribute && "stylesheet" === t.getAttribute("rel") && e.getMeta(t))
    }

    function Qe(t) {
        return !!t && (t instanceof Re && "shadowRoot" in t ? Boolean(t.shadowRoot) : Boolean(I.shadowRoot(t)))
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ne = () => (new Date).getTime());
    var Xe = class {
        constructor() {
            gt(this, "id", 1), gt(this, "styleIDMap", new WeakMap), gt(this, "idStyleMap", new Map)
        }
        getId(t) {
            var e;
            return null !== (e = this.styleIDMap.get(t)) && void 0 !== e ? e : -1
        }
        has(t) {
            return this.styleIDMap.has(t)
        }
        add(t, e) {
            if (this.has(t)) return this.getId(t);
            let n;
            return n = void 0 === e ? this.id++ : e, this.styleIDMap.set(t, n), this.idStyleMap.set(n, t), n
        }
        getStyle(t) {
            return this.idStyleMap.get(t) || null
        }
        reset() {
            this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
            return this.id++
        }
    };

    function Ke(t) {
        var e;
        let n = null;
        return "getRootNode" in t && (null === (e = I.getRootNode(t)) || void 0 === e ? void 0 : e.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && I.host(I.getRootNode(t)) && (n = I.host(I.getRootNode(t))), n
    }

    function Ye(t) {
        const e = t.ownerDocument;
        if (!e) return !1;
        if (I.contains(e, t)) return !0;
        const n = I.isConnected(t);
        return "boolean" == typeof n ? n : function(t) {
            const e = t.ownerDocument;
            if (!e) return !1;
            const n = function(t) {
                let e, n = t;
                for (; e = Ke(n);) n = e;
                return n
            }(t);
            return I.contains(e, n)
        }(t)
    }
    var tn, en = new WeakMap,
        nn = (t, e) => `${t}@${e}`,
        rn = class {
            constructor() {
                gt(this, "frozen", !1), gt(this, "locked", !1), gt(this, "takePendingRecords", void 0), gt(this, "texts", new Map), gt(this, "attributes", new Map), gt(this, "generatedAttributes", new WeakMap), gt(this, "selectedAttributeChanges", new Set), gt(this, "removes", []), gt(this, "mapRemoves", new Set), gt(this, "movedMap", {}), gt(this, "addedSet", new Set), gt(this, "movedSet", new Set), gt(this, "droppedSet", new Set), gt(this, "removesSubTreeCache", new Set), gt(this, "mutationCb", void 0), gt(this, "blockClass", void 0), gt(this, "blockSelector", void 0), gt(this, "maskTextClass", void 0), gt(this, "maskTextSelector", void 0), gt(this, "inlineStylesheet", void 0), gt(this, "maskInputOptions", void 0), gt(this, "maskTextFn", void 0), gt(this, "maskInputFn", void 0), gt(this, "selectMaskingFn", void 0), gt(this, "maskAllElementAttributes", void 0), gt(this, "maskAttributeFn", void 0), gt(this, "keepIframeSrcFn", void 0), gt(this, "recordCanvas", void 0), gt(this, "canvasMaskingConfigured", void 0), gt(this, "inlineImages", void 0), gt(this, "slimDOMOptions", void 0), gt(this, "maxDepth", void 0), gt(this, "dataURLOptions", void 0), gt(this, "doc", void 0), gt(this, "mirror", void 0), gt(this, "iframeManager", void 0), gt(this, "stylesheetManager", void 0), gt(this, "shadowDomManager", void 0), gt(this, "canvasManager", void 0), gt(this, "processedNodeManager", void 0), gt(this, "unattachedDoc", void 0), gt(this, "canvasManagerReleased", !1), gt(this, "processMutations", t => {
                    this.iframeManager.releaseBlockedRelayingIframes(t), this.iframeManager.isBlockedDocument(this.doc) || (t.forEach(this.processMutation), this.emit())
                }), gt(this, "emit", () => {
                    if (this.frozen || this.locked) return;
                    if (this.iframeManager.isBlockedDocument(this.doc)) return this.clearBufferedMutations(), void this.selectedAttributeChanges.clear();
                    const t = U(),
                        e = V();
                    try {
                        this.processBufferedMutations()
                    } finally {
                        n = U() - t, i = e, Z > 0 || J(n, null != i ? i : q) || n > rt.slowestBatchMs && (rt.slowestBatchMs = n)
                    }
                    var n, i
                }), gt(this, "processBufferedMutations", () => {
                    const t = [],
                        e = new Set,
                        n = this.selectMaskingFn ? {
                            input: new WeakMap,
                            content: new WeakMap,
                            owner: new WeakMap
                        } : void 0,
                        r = t => {
                            let e = t,
                                n = -2;
                            for (; - 2 === n;) e = e && I.nextSibling(e), n = e && this.mirror.getId(e);
                            return n
                        };
                    let s;
                    const o = i => {
                        var o;
                        const a = I.parentNode(i);
                        if (!a || !Ye(i) || "TEXTAREA" === a.tagName) return !0;
                        if (this.isBlockedAtEmission(a, n)) return !0;
                        if (this.selectMaskingFn && Zt(i, this.maskInputOptions, this.selectMaskingFn, n)) return !0;
                        const l = bt(a) ? this.mirror.getId(Ke(i)) : this.mirror.getId(a),
                            u = r(i);
                        if (-1 === l || -1 === u) return !1;
                        null !== (o = s) && void 0 !== o || (s = this.buildSerializationOptions());
                        const c = Me(i, s, n);
                        return c && (t.push({
                            parentId: l,
                            nextId: u,
                            node: c
                        }), e.add(c.id)), !0
                    };
                    for (const t of this.mapRemoves) this.mapRemoves.delete(t), this.mirror.removeNodeFromMap(t);
                    for (const t of this.movedSet) on(this.removesSubTreeCache, t) && !this.movedSet.has(I.parentNode(t)) || this.addedSet.add(t);
                    for (const t of Array.from(this.addedSet)) {
                        const e = an(this.droppedSet, t),
                            n = on(this.removesSubTreeCache, t),
                            i = this.movedSet.has(t) || an(this.movedSet, t);
                        !e && !n || i || (this.droppedSet.add(t), this.addedSet.delete(t))
                    }
                    const a = new Set;
                    let l = null;
                    const u = this.addedSet.values();
                    let c = u.next();
                    for (; this.addedSet.size;) {
                        let t = null;
                        if (null !== l)
                            for (t = I.previousSibling(l); t && -2 === this.mirror.getId(t);) t = I.previousSibling(t);
                        if (t && this.addedSet.has(t)) l = t;
                        else {
                            for (this.addedSet.has(c.value) || (c = u.next()), l = c.value;;) {
                                const t = I.parentNode(l),
                                    e = t && t.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? I.host(t) : t;
                                if (!e || !this.addedSet.has(e)) break;
                                l = e
                            }
                            const t = I.parentNode(l);
                            if (t && this.addedSet.has(I.lastChild(t))) l = I.lastChild(t);
                            else if (t)
                                for (;;) {
                                    let t = I.nextSibling(l);
                                    for (; t && -2 === this.mirror.getId(t);) t = I.nextSibling(t);
                                    if (!t || !this.addedSet.has(t)) break;
                                    l = t
                                }
                        }
                        this.addedSet.delete(l);
                        const e = I.parentNode(l),
                            n = e && e.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? I.host(e) : e;
                        n && a.has(n) ? a.add(l) : o(l) || a.add(l)
                    }
                    a.size > 0 && console.warn(`[rrweb] dropped ${a.size} node(s) with unresolved parent at emit`);
                    const h = {
                            texts: Array.from(this.texts, ([t, e]) => ({
                                node: t,
                                value: e
                            })).filter(t => !this.isBlockedAtEmission(t.node, n)).map(t => {
                                const e = t.node,
                                    n = I.parentNode(e);
                                return n && "TEXTAREA" === n.tagName && this.genTextAreaValueMutation(n), {
                                    id: this.mirror.getId(e),
                                    value: t.value
                                }
                            }).filter(t => !e.has(t.id)).filter(t => this.mirror.has(t.id)),
                            attributes: Array.from(this.attributes.values()).filter(t => !this.isBlockedAtEmission(t.node, n)).map(t => {
                                const {
                                    attributes: e
                                } = t;
                                if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof e.style) {
                                    const n = JSON.stringify(t.styleDiff),
                                        i = JSON.stringify(t._unchangedStyles);
                                    e.style.length > n.length && (n + i).split("var(").length === e.style.split("var(").length && (e.style = t.styleDiff)
                                }
                                if (this.maskAllElementAttributes || this.maskAttributeFn)
                                    for (const [i, r] of Object.entries(e))
                                        if ("string" == typeof r || null === r) {
                                            var n;
                                            e[i] = Lt({
                                                element: t.node,
                                                name: i,
                                                value: r,
                                                maskAllElementAttributes: this.maskAllElementAttributes,
                                                maskAttributeFn: this.maskAttributeFn,
                                                isGenerated: null === (n = this.generatedAttributes.get(t.node)) || void 0 === n ? void 0 : n.has(i)
                                            })
                                        }
                                return {
                                    id: this.mirror.getId(t.node),
                                    attributes: e
                                }
                            }).filter(t => !e.has(t.id)).filter(t => this.mirror.has(t.id)),
                            removes: this.removes,
                            adds: t
                        },
                        d = [];
                    if (this.inlineStylesheet)
                        for (const {
                                id: t,
                                attributes: e
                            } of h.attributes) {
                            if (!("rel" in e) && !("href" in e)) continue;
                            const n = this.mirror.getNode(t);
                            n && "link" === $t(n.nodeName) && ce(n.getAttribute("rel")) && n.getAttribute("href") && !n.disabled && d.push(n)
                        }
                    this.clearBufferedMutations();
                    const f = this.selectedAttributeChanges;
                    this.selectedAttributeChanges = new Set, (h.texts.length || h.attributes.length || h.removes.length || h.adds.length) && this.mutationCb(h);
                    for (const t of f) {
                        var v;
                        null === (v = en.get(t.ownerDocument)) || void 0 === v || v.forEach(e => e(t))
                    }
                    for (const t of d) this.stylesheetManager.inlineLinkStylesheetAfterChange(t, {
                        currentId: () => this.mirror.getId(t),
                        reserializeWithoutCss: () => ({
                            previous: this.mirror.getMeta(t),
                            current: Me(t, i(i({}, this.buildSerializationOptions()), {}, {
                                inlineStylesheet: !1
                            }))
                        }),
                        lastSerialization: () => this.mirror.getMeta(t),
                        readdAsMove: () => this.recordReinsertion(t)
                    })
                }), gt(this, "bufferBelongsToIframe", t => this.doc === I.iframeDocument(t)), gt(this, "genTextAreaValueMutation", t => {
                    let e = this.attributes.get(t);
                    e || (e = {
                        node: t,
                        attributes: {},
                        styleDiff: {},
                        _unchangedStyles: {}
                    }, this.attributes.set(t, e));
                    const n = Array.from(I.childNodes(t), t => I.textContent(t) || "").join("");
                    e.attributes.value = Ft({
                        element: t,
                        maskInputOptions: this.maskInputOptions,
                        tagName: t.tagName,
                        type: Pt(t),
                        value: n,
                        maskInputFn: this.maskInputFn
                    })
                }), gt(this, "processMutation", t => {
                    if (!He(t.target, this.mirror, this.slimDOMOptions)) {
                        if (this.selectMaskingFn) {
                            var e;
                            const n = null === (e = ze(t.target)) || void 0 === e ? void 0 : e.closest("select");
                            n && this.selectedAttributeChanges.add(n)
                        }
                        switch (t.type) {
                            case "characterData":
                                {
                                    const e = I.textContent(t.target);Ue(t.target, this.blockClass, this.blockSelector, !1) || e === t.oldValue || this.texts.set(t.target, ve(t.target, this.maskTextClass, this.maskTextSelector, !0) && e ? this.maskTextFn ? this.maskTextFn(e, ze(t.target)) : e.replace(/[\S]/g, "*") : e);
                                    break
                                }
                            case "attributes":
                                {
                                    var n;
                                    const e = t.target,
                                        r = !this.selectMaskingFn || "http://www.w3.org/1999/xhtml" !== e.namespaceURI || "select" !== e.localName && "option" !== e.localName ? $t(e.tagName) : e.localName,
                                        s = t.attributeName,
                                        o = null !== (n = t.attributeNamespace) && void 0 !== n ? n : null;
                                    let a = function(t, e, n) {
                                            if (!n) return e;
                                            const i = t.getAttributeNodeNS(n, e);
                                            if (i) return i.name;
                                            if ("http://www.w3.org/1999/xlink" === n) return `xlink:${e}`;
                                            if ("http://www.w3.org/XML/1998/namespace" === n) return `xml:${e}`;
                                            if ("http://www.w3.org/2000/xmlns/" === n) return "xmlns" === e ? e : `xmlns:${e}`;
                                            const r = t.lookupPrefix(n);
                                            return r ? `${r}:${e}` : e
                                        }(e, s, o),
                                        l = o ? e.getAttributeNS(o, s) : t.target.getAttribute(s);
                                    if ("option" === r && "selected" === a && (this.selectMaskingFn || this.maskInputOptions.select)) {
                                        let n = I.parentElement(e);
                                        if ("OPTGROUP" === (null == n ? void 0 : n.tagName) && (n = I.parentElement(n)), this.selectMaskingFn || !this.maskInputFn || "SELECT" !== (null == n ? void 0 : n.tagName) || !n.multiple) return void(l !== t.oldValue && "SELECT" === (null == n ? void 0 : n.tagName) && this.selectedAttributeChanges.add(n))
                                    }
                                    if ("value" === a) {
                                        const t = e,
                                            n = Pt(t);
                                        l = Ft({
                                            element: t,
                                            maskInputOptions: Jt(t, this.maskInputOptions, this.selectMaskingFn),
                                            tagName: this.selectMaskingFn && "select" === r ? "select" : e.tagName,
                                            type: n,
                                            value: l,
                                            maskInputFn: this.maskInputFn
                                        })
                                    }
                                    if (Ue(t.target, this.blockClass, this.blockSelector, !1) || l === t.oldValue) return;
                                    let u = this.attributes.get(t.target);
                                    const c = "iframe" === r && "src" === a;
                                    if (c && !this.keepIframeSrcFn(l) && I.iframeDocument(e)) return;
                                    if ("type" === a && "input" === r && "password" === (t.oldValue || "").toLowerCase() && e.setAttribute("data-rr-is-password", "true"), !ue(r, a)) {
                                        var i;
                                        u || (u = {
                                            node: t.target,
                                            attributes: {},
                                            styleDiff: {},
                                            _unchangedStyles: {}
                                        }, this.attributes.set(t.target, u));
                                        const n = le(this.doc, r, $t(a), l, e, this.dataURLOptions);
                                        if (c && !this.keepIframeSrcFn(l) && (a = "rr_src"), u.attributes[a] = n, null === (i = this.generatedAttributes.get(t.target)) || void 0 === i || i.delete(a), "style" === a) {
                                            if (!this.unattachedDoc) try {
                                                this.unattachedDoc = document.implementation.createHTMLDocument()
                                            } catch (t) {
                                                this.unattachedDoc = this.doc
                                            }
                                            const n = this.unattachedDoc.createElement("span"),
                                                i = e.style;
                                            t.oldValue && (n.style.cssText = t.oldValue);
                                            for (const t of Array.from(i)) {
                                                const e = i.getPropertyValue(t),
                                                    r = i.getPropertyPriority(t);
                                                e !== n.style.getPropertyValue(t) || r !== n.style.getPropertyPriority(t) ? u.styleDiff[t] = "" === r ? e : [e, r] : u._unchangedStyles[t] = [e, r]
                                            }
                                            for (const t of Array.from(n.style)) "" === i.getPropertyValue(t) && (u.styleDiff[t] = !1)
                                        } else if ("open" === a && "dialog" === r) {
                                            u.attributes.rr_open_mode = e.matches("dialog:modal") ? "modal" : "non-modal";
                                            let n = this.generatedAttributes.get(t.target);
                                            n || (n = new Set, this.generatedAttributes.set(t.target, n)), n.add("rr_open_mode")
                                        }
                                    }
                                    break
                                }
                            case "childList":
                                if (t.removedNodes.forEach(t => {
                                        Ye(t) || this.shadowDomManager.removeShadowRootsIn(t)
                                    }), Ue(t.target, this.blockClass, this.blockSelector, !0)) return;
                                if ("TEXTAREA" === t.target.tagName) return void this.genTextAreaValueMutation(t.target);
                                t.addedNodes.forEach(e => this.genAdds(e, t.target)), t.removedNodes.forEach(e => {
                                    const n = this.mirror.getId(e),
                                        i = bt(t.target) ? this.mirror.getId(I.host(t.target)) : this.mirror.getId(t.target);
                                    Ue(t.target, this.blockClass, this.blockSelector, !1) || He(e, this.mirror, this.slimDOMOptions) || ! function(t, e) {
                                        return -1 !== e.getId(t)
                                    }(e, this.mirror) || (this.addedSet.has(e) ? (sn(this.addedSet, e), this.droppedSet.add(e)) : this.addedSet.has(t.target) && -1 === n || Ge(t.target, this.mirror) || (this.movedSet.has(e) && this.movedMap[nn(n, i)] ? sn(this.movedSet, e) : (this.removes.push({
                                        parentId: i,
                                        id: n,
                                        isShadow: !(!bt(t.target) || !wt(t.target)) || void 0
                                    }), function(t, e) {
                                        const n = [t];
                                        for (; n.length;) {
                                            const t = n.pop();
                                            e.has(t) || (e.add(t), I.childNodes(t).forEach(t => n.push(t)))
                                        }
                                    }(e, this.removesSubTreeCache))), this.mapRemoves.add(e))
                                })
                        }
                    }
                }), gt(this, "genAdds", (t, e) => {
                    if (!this.processedNodeManager.inOtherBuffer(t, this)) {
                        if (this.addedSet.has(t)) return this.addedSet.delete(t), void this.addedSet.add(t);
                        if (!this.movedSet.has(t)) {
                            if (this.mirror.hasNode(t)) {
                                if (He(t, this.mirror, this.slimDOMOptions)) return;
                                this.movedSet.add(t);
                                let n = null;
                                e && this.mirror.hasNode(e) && (n = this.mirror.getId(e)), n && -1 !== n && (this.movedMap[nn(this.mirror.getId(t), n)] = !0)
                            } else this.addedSet.add(t), this.droppedSet.delete(t);
                            if (!Ue(t, this.blockClass, this.blockSelector, !1)) {
                                if (t.nodeType === t.TEXT_NODE) return;
                                const e = I.childNodes(t);
                                for (let t = 0, n = e.length; n > t; t++) {
                                    const n = e[t];
                                    n && this.genAdds(n)
                                }
                                if (Qe(t)) {
                                    const e = I.childNodes(I.shadowRoot(t));
                                    for (let n = 0, i = e.length; i > n; n++) {
                                        const i = e[n];
                                        i && (this.processedNodeManager.add(i, this), this.genAdds(i, t))
                                    }
                                }
                            }
                        }
                    }
                })
            }
            init(t) {
                ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "selectMaskingFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "maxDepth", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach(e => {
                    this[e] = t[e]
                }), this.canvasManager.acquire()
            }
            freeze() {
                this.frozen = !0, this.canvasManager.freeze()
            }
            unfreeze() {
                this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
            }
            isFrozen() {
                return this.frozen
            }
            lock() {
                this.locked = !0, this.canvasManager.lock()
            }
            unlock() {
                this.locked = !1, this.canvasManager.unlock(), this.emit()
            }
            readPendingRecordsFrom(t) {
                this.takePendingRecords = () => t.takeRecords()
            }
            reset() {
                this.releaseCanvasManager()
            }
            releaseCanvasManager() {
                this.canvasManagerReleased || (this.canvasManagerReleased = !0, this.canvasManager.reset())
            }
            bufferDoc() {
                return this.doc
            }
            destroy() {
                this.selectedAttributeChanges.clear();
                for (const t of this.mapRemoves) this.mapRemoves.delete(t), this.mirror.removeNodeFromMap(t)
            }
            clearBufferedMutations() {
                this.texts.clear(), this.attributes.clear(), this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}
            }
            isBlockedAtEmission(t, e) {
                return qe(t, this.blockClass, this.blockSelector) || !!this.selectMaskingFn && !!t && Zt(t, this.maskInputOptions, this.selectMaskingFn, e)
            }
            recordReinsertion(t) {
                var e;
                const n = I.parentNode(t);
                if (!n) return;
                null === (e = this.takePendingRecords) || void 0 === e || e.call(this).forEach(this.processMutation);
                const i = (t, e) => ({
                    type: "childList",
                    target: n,
                    removedNodes: t,
                    addedNodes: e,
                    oldValue: null,
                    attributeName: null
                });
                this.processMutation(i([t], [])), this.processMutation(i([], [t])), this.emit()
            }
            buildSerializationOptions() {
                return {
                    doc: this.doc,
                    mirror: this.mirror,
                    blockClass: this.blockClass,
                    blockSelector: this.blockSelector,
                    maskTextClass: this.maskTextClass,
                    maskTextSelector: this.maskTextSelector,
                    skipChild: !0,
                    newlyAddedElement: !0,
                    inlineStylesheet: this.inlineStylesheet,
                    maskInputOptions: this.maskInputOptions,
                    maskTextFn: this.maskTextFn,
                    maskInputFn: this.maskInputFn,
                    selectMaskingFn: this.selectMaskingFn,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn,
                    slimDOMOptions: this.slimDOMOptions,
                    maxDepth: this.maxDepth,
                    dataURLOptions: this.dataURLOptions,
                    recordCanvas: this.recordCanvas,
                    canvasMaskingConfigured: this.canvasMaskingConfigured,
                    inlineImages: this.inlineImages,
                    onSerialize: t => {
                        Je(t, this.mirror) && this.iframeManager.addIframe(t), Ze(t, this.mirror) && this.stylesheetManager.trackLinkElement(t), Qe(t) && !Ue(t, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(I.shadowRoot(t), this.doc)
                    },
                    onIframeLoad: (t, e) => {
                        this.iframeManager.attachIframe(t, e), this.shadowDomManager.observeAttachShadow(t)
                    },
                    onIframeListenerRegistered: (t, e) => {
                        this.iframeManager.registerLoadListenerDisposer(t, e)
                    },
                    onStylesheetLoad: (t, e, n) => {
                        this.stylesheetManager.attachLinkElement(t, e, n)
                    }
                }
            }
        };

    function sn(t, e) {
        const n = [e];
        for (; n.length;) {
            const e = n.pop();
            if (t.delete(e), e.nodeType === e.TEXT_NODE) continue;
            const i = I.childNodes(e);
            for (let t = 0, e = i.length; e > t; t++) {
                const e = i[t];
                e && n.push(e)
            }
        }
    }

    function on(t, e, n) {
        return 0 !== t.size && function(t, e) {
            const n = I.parentNode(e);
            return !!n && t.has(n)
        }(t, e)
    }

    function an(t, e) {
        if (0 === t.size) return !1;
        let n = I.parentNode(e);
        for (; n;) {
            if (t.has(n)) return !0;
            n = I.parentNode(n)
        }
        return !1
    }

    function ln(t) {
        tn = t
    }

    function un() {
        tn = void 0
    }
    var cn = (t, e = "rrweb") => tn ? (...n) => {
            try {
                return t(...n)
            } catch (t) {
                if (tn && !0 === tn(t, e)) return;
                throw t
            }
        } : t,
        hn = [];

    function dn(t) {
        try {
            if ("composedPath" in t) {
                const e = t.composedPath();
                if (e.length) return e[0]
            } else if ("path" in t && t.path.length) return t.path[0]
        } catch (t) {}
        return t && t.target
    }

    function fn(t, e) {
        const n = new rn;
        let i;
        n.init(t);
        try {
            i = new(C())(cn(n.processMutations.bind(n)));
            const r = {
                attributes: !0,
                attributeOldValue: !0,
                characterData: !0,
                characterDataOldValue: !0,
                childList: !0,
                subtree: !0
            };
            return t.attributeFilter && t.attributeFilter.length > 0 && (r.attributeFilter = t.attributeFilter), i.observe(e, r), n.readPendingRecordsFrom(i), hn.push(n), {
                observer: i,
                buffer: n
            }
        } catch (t) {
            try {
                null == i || i.disconnect(), n.destroy(), n.reset()
            } catch (t) {}
            throw t
        }
    }

    function vn({
        scrollCb: t,
        doc: e,
        mirror: n,
        blockClass: i,
        blockSelector: r,
        sampling: s
    }) {
        const o = new Map,
            a = s => {
                const a = dn(s);
                if (!a || Ue(a, i, r, !0)) return;
                const l = n.getId(a);
                let u, c;
                if (a === e && e.defaultView) {
                    const t = Pe(e.defaultView);
                    u = t.left, c = t.top
                } else u = a.scrollLeft, c = a.scrollTop;
                const h = `${u},${c}`;
                o.get(l) !== h && (o.set(l, h), t({
                    id: l,
                    x: u,
                    y: c
                }))
            },
            l = cn(a),
            u = new WeakMap,
            c = [xe("scroll", cn(t => {
                const e = t.target;
                if (!e) return;
                let n = u.get(e);
                n || (n = $e(l, s.scroll || 100), u.set(e, n)), n(t)
            }), e)];
        return "onscrollend" in e && c.push(xe("scrollend", cn(a), e)), () => c.forEach(t => t())
    }

    function pn(t, e) {
        for (let n = hn.length - 1; n >= 0; n--) {
            const i = hn[n];
            if (!i) continue;
            let r = i.bufferBelongsToIframe(t);
            !r && e && e.has(i.bufferDoc()) && (r = !0), r && (i.reset(), hn.splice(n, 1))
        }
    }
    var mn = ["INPUT", "TEXTAREA", "SELECT"],
        gn = new WeakMap,
        yn = new WeakMap;

    function bn(t) {
        return function t(e, n) {
            if (In("CSSGroupingRule") && e.parentRule instanceof CSSGroupingRule || In("CSSMediaRule") && e.parentRule instanceof CSSMediaRule || In("CSSSupportsRule") && e.parentRule instanceof CSSSupportsRule || In("CSSConditionRule") && e.parentRule instanceof CSSConditionRule) {
                const i = Array.from(e.parentRule.cssRules).indexOf(e);
                return n.unshift(i), t(e.parentRule, n)
            }
            if (e.parentStyleSheet) {
                const t = Array.from(e.parentStyleSheet.cssRules).indexOf(e);
                n.unshift(t)
            }
            return n
        }(t, [])
    }

    function wn(t, e, n) {
        let i, r;
        return t ? (t.ownerNode ? i = e.getId(t.ownerNode) : r = n.getId(t), {
            styleId: r,
            id: i
        }) : {}
    }
    var kn = Symbol.for("rrweb.adoptedStyleSheets.rejected"),
        _n = new WeakMap;

    function Sn({
        mirror: t,
        stylesheetManager: e
    }, n) {
        var i, r;
        let s = null;
        s = t.getId("#document" === n.nodeName ? n : I.host(n));
        const o = "#document" === n.nodeName ? null === (i = n.defaultView) || void 0 === i ? void 0 : i.Document : null === (r = n.ownerDocument) || void 0 === r || null === (r = r.defaultView) || void 0 === r ? void 0 : r.ShadowRoot,
            a = Object.getOwnPropertyDescriptor(n, "adoptedStyleSheets"),
            l = null != a ? a : (null == o ? void 0 : o.prototype) ? Object.getOwnPropertyDescriptor(o.prototype, "adoptedStyleSheets") : void 0;
        if (null === s || -1 === s || !o || !1 === (null == a ? void 0 : a.configurable) || !(null == l ? void 0 : l.get) || !(null == l ? void 0 : l.set)) return () => {};
        const u = {
                stylesheetManager: e,
                previousDescriptor: a,
                get: void 0
            },
            c = {
                configurable: !0,
                enumerable: l.enumerable,
                get() {
                    var t;
                    return null === (t = l.get) || void 0 === t ? void 0 : t.call(this)
                },
                set(t) {
                    let e;
                    try {
                        var n;
                        e = null === (n = l.set) || void 0 === n ? void 0 : n.call(this, t)
                    } catch (t) {
                        if (t && "object" == typeof t && "NotAllowedError" === t.name) return kn;
                        throw t
                    }
                    if (e === kn) return e;
                    if (u.stylesheetManager && null !== s && -1 !== s) try {
                        u.stylesheetManager.adoptStyleSheets(t, s)
                    } catch (t) {}
                    return e
                }
            };
        try {
            Object.defineProperty(n, "adoptedStyleSheets", c)
        } catch (t) {
            return () => {}
        }
        return u.get = c.get, _n.set(c.set, u), cn(() => {
            u.stylesheetManager = void 0;
            const t = Object.getOwnPropertyDescriptor(n, "adoptedStyleSheets");
            if (!(null == t ? void 0 : t.configurable) || t.get !== c.get || t.set !== c.set) return;
            let e = a;
            for (; null == e ? void 0 : e.set;) {
                const t = _n.get(e.set);
                if (!t || t.stylesheetManager || t.get !== e.get) break;
                e = t.previousDescriptor
            }
            e ? Object.defineProperty(n, "adoptedStyleSheets", e) : delete n.adoptedStyleSheets
        })
    }
    var Cn = new Set;

    function Mn(t, e = {}) {
        const n = t.doc.defaultView;
        if (!n) return () => {};
        let r, s;
        ! function(t, e) {
            const {
                mutationCb: n,
                mousemoveCb: i,
                mouseInteractionCb: r,
                scrollCb: s,
                viewportResizeCb: o,
                inputCb: a,
                mediaInteractionCb: l,
                styleSheetRuleCb: u,
                styleDeclarationCb: c,
                canvasMutationCb: h,
                fontCb: d,
                selectionCb: f,
                customElementCb: v
            } = t;
            t.mutationCb = (...t) => {
                e.mutation && e.mutation(...t), n(...t)
            }, t.mousemoveCb = (...t) => {
                e.mousemove && e.mousemove(...t), i(...t)
            }, t.mouseInteractionCb = (...t) => {
                e.mouseInteraction && e.mouseInteraction(...t), r(...t)
            }, t.scrollCb = (...t) => {
                e.scroll && e.scroll(...t), s(...t)
            }, t.viewportResizeCb = (...t) => {
                e.viewportResize && e.viewportResize(...t), o(...t)
            }, t.inputCb = (...t) => {
                e.input && e.input(...t), a(...t)
            }, t.mediaInteractionCb = (...t) => {
                e.mediaInteaction && e.mediaInteaction(...t), l(...t)
            }, t.styleSheetRuleCb = (...t) => {
                e.styleSheetRule && e.styleSheetRule(...t), u(...t)
            }, t.styleDeclarationCb = (...t) => {
                e.styleDeclaration && e.styleDeclaration(...t), c(...t)
            }, t.canvasMutationCb = (...t) => {
                e.canvasMutation && e.canvasMutation(...t), h(...t)
            }, t.fontCb = (...t) => {
                e.font && e.font(...t), d(...t)
            }, t.selectionCb = (...t) => {
                e.selection && e.selection(...t), f(...t)
            }, t.customElementCb = (...t) => {
                e.customElement && e.customElement(...t), v(...t)
            }
        }(t, e);
        const o = [],
            a = cn(() => {
                try {
                    if (s) try {
                        s.destroy(), s.reset()
                    } finally {
                        const t = hn.indexOf(s); - 1 !== t && hn.splice(t, 1)
                    }
                    t.shadowDomManager.resetForDoc(t.doc), null == r || r.disconnect()
                } finally {
                    Oe(o)
                }
            }),
            h = (t, e) => {
                const n = cn(() => {
                    try {
                        return e()
                    } catch (e) {
                        throw Cn.add(t), e
                    }
                })();
                "function" == typeof n && o.push(n)
            };
        try {
            if (t.recordDOM && h("mutation", () => {
                    const e = fn(t, t.doc);
                    r = e.observer, s = e.buffer
                }), h("move", () => function({
                    mousemoveCb: t,
                    sampling: e,
                    doc: n,
                    mirror: i
                }) {
                    if (!1 === e.mousemove) return () => {};
                    const r = "number" == typeof e.mousemove ? e.mousemove : 50,
                        s = "number" == typeof e.mousemoveCallback ? e.mousemoveCallback : 500;
                    let o, a = [];
                    const u = $e(cn(e => {
                            const n = Date.now() - o;
                            t(a.map(t => (t.timeOffset -= n, t)), e), a = [], o = null
                        }), s),
                        c = cn($e(cn(t => {
                            const e = dn(t),
                                {
                                    clientX: n,
                                    clientY: r
                                } = Ve(t) ? t.changedTouches[0] : t;
                            o || (o = Ne()), a.push({
                                x: n,
                                y: r,
                                id: i.getId(e),
                                timeOffset: Ne() - o
                            }), u("drag" === t.type ? l.Drag : "touchmove" === t.type ? l.TouchMove : l.MouseMove)
                        }), r, {
                            trailing: !1
                        })),
                        h = [xe("mousemove", c, n), xe("touchmove", c, n), xe("drag", c, n)];
                    return cn(() => {
                        h.forEach(t => t())
                    })
                }(t)), h("mouseInteraction", () => function({
                    mouseInteractionCb: t,
                    doc: e,
                    mirror: n,
                    blockClass: r,
                    blockSelector: s,
                    sampling: o
                }) {
                    if (!1 === o.mouseInteraction) return () => {};
                    const a = !0 === o.mouseInteraction || void 0 === o.mouseInteraction ? {} : o.mouseInteraction,
                        l = [];
                    let h = null;
                    return Object.keys(u).filter(t => Number.isNaN(Number(t)) && !t.endsWith("_Departed") && !1 !== a[t]).forEach(o => {
                        let a = $t(o);
                        const d = (e => o => {
                            const a = dn(o);
                            if (Ue(a, r, s, !0)) return;
                            let l = null,
                                d = e;
                            if ("pointerType" in o) {
                                switch (o.pointerType) {
                                    case "mouse":
                                        l = c.Mouse;
                                        break;
                                    case "touch":
                                        l = c.Touch;
                                        break;
                                    case "pen":
                                        l = c.Pen
                                }
                                l === c.Touch && (u[e] === u.MouseDown ? d = "TouchStart" : u[e] === u.MouseUp && (d = "TouchEnd"))
                            } else Ve(o) && (l = c.Touch);
                            null !== l ? (h = l, (d.startsWith("Touch") && l === c.Touch || d.startsWith("Mouse") && l === c.Mouse) && (l = null)) : u[e] === u.Click && (l = h, h = null);
                            const f = Ve(o) ? o.changedTouches[0] : o;
                            if (!f) return;
                            const v = n.getId(a),
                                {
                                    clientX: p,
                                    clientY: m
                                } = f;
                            cn(t)(i({
                                type: u[d],
                                id: v,
                                x: p,
                                y: m
                            }, null !== l && {
                                pointerType: l
                            }))
                        })(o);
                        if (window.PointerEvent) switch (u[o]) {
                            case u.MouseDown:
                            case u.MouseUp:
                                a = a.replace("mouse", "pointer");
                                break;
                            case u.TouchStart:
                            case u.TouchEnd:
                                return
                        }
                        l.push(xe(a, d, e))
                    }), cn(() => {
                        l.forEach(t => t())
                    })
                }(t)), h("scroll", () => vn(t)), h("viewportResize", () => function({
                    viewportResizeCb: t
                }, {
                    win: e
                }) {
                    let n = -1,
                        i = -1;
                    return xe("resize", cn($e(cn(() => {
                        const e = Be(),
                            r = We();
                        n === e && i === r || (t({
                            width: Number(r),
                            height: Number(e)
                        }), n = e, i = r)
                    }), 200)), e)
                }(t, {
                    win: n
                })), h("input", () => function({
                    inputCb: t,
                    doc: e,
                    mirror: n,
                    blockClass: r,
                    blockSelector: s,
                    ignoreClass: o,
                    ignoreSelector: a,
                    maskInputOptions: l,
                    maskInputFn: u,
                    selectMaskingFn: c,
                    sampling: h,
                    userTriggeredOnInput: d
                }) {
                    let v = !0;
                    const p = new Map;
                    let m = !1;

                    function g(t) {
                        return "SELECT" === t.tagName || !!c && "select" === t.localName && "http://www.w3.org/1999/xhtml" === t.namespaceURI
                    }

                    function y(t) {
                        const n = e.defaultView;
                        if (t && n && !(t instanceof n.HTMLElement)) return null;
                        if (c && "option" === (null == t ? void 0 : t.localName) && "http://www.w3.org/1999/xhtml" === t.namespaceURI) {
                            let e = I.parentElement(t);
                            for (; e && ("select" !== e.localName || "http://www.w3.org/1999/xhtml" !== e.namespaceURI);) e = I.parentElement(e);
                            return e
                        }
                        return t && "OPTION" === t.tagName && (t = I.parentElement(t)) && "OPTGROUP" === t.tagName && (t = I.parentElement(t)), t
                    }

                    function b(t) {
                        k(y(dn(t)), t.isTrusted)
                    }

                    function w(t) {
                        return Array.from(t.selectedOptions).filter(t => !Ue(t, r, s, !0))
                    }

                    function k(t, h, p = !1, m = !1) {
                        var y;
                        const b = t && (g(t) ? "SELECT" : t.tagName);
                        var k;
                        if (c && "SELECT" === b && ((null === (k = hn[0]) || void 0 === k ? void 0 : k.isFrozen()) && [...hn].forEach(t => t.unfreeze()), !v)) return;
                        if (!t || !b || 0 > mn.indexOf(b) || Ue(t, r, s, !0)) return;
                        if (t.classList.contains(o) || a && t.matches(a)) return;
                        const S = Pt(t) || "",
                            M = Jt(t, l, c);
                        if (c && (!v || Ue(t, r, s, !0))) return;
                        const I = M[b.toLowerCase()] || M[S];
                        let R = "SELECT" === b ? w(t) : void 0;
                        if (R && (0 >= n.getId(t) || R.some(t => 0 >= n.getId(t)))) {
                            var x;
                            if (null === (x = hn[0]) || void 0 === x ? void 0 : x.isFrozen()) {
                                if ([...hn].forEach(t => t.unfreeze()), !v) return;
                                R = w(t)
                            }
                            if (!p) return void _(t, h, m);
                            if (0 >= n.getId(t) || !I && R.some(t => 0 >= n.getId(t))) return
                        }
                        let A, T = R ? (null === (y = R[0]) || void 0 === y ? void 0 : y.value) || "" : t.value,
                            O = !1;
                        "radio" === S || "checkbox" === S ? O = t.checked : I ? T = Ft({
                            element: t,
                            maskInputOptions: M,
                            tagName: b,
                            type: S,
                            value: T,
                            maskInputFn: u
                        }) : R && (A = R.map(t => n.getId(t)));
                        const E = {
                            text: T,
                            isChecked: O
                        };
                        A && (E.selectedOptionIds = A), c && R && function(t, e, n) {
                            if ("SELECT" !== t.nodeName) return;
                            const r = e.getMeta(t),
                                s = !!n || null;
                            (null == r ? void 0 : r.type) !== f.Element || !0 !== r.attributes.rr_maskedSelect && null !== r.attributes.rr_maskedSelect || r.attributes.rr_maskedSelect === s || e.add(t, i(i({}, r), {}, {
                                attributes: i(i({}, r.attributes), {}, {
                                    rr_maskedSelect: s
                                })
                            }))
                        }(t, n, !!I), d && (E.userTriggered = h), C(t, E, m);
                        const F = t.name;
                        "radio" === S && F && O && e.querySelectorAll(`input[type="radio"][name="${F}"]`).forEach(e => {
                            if (e !== t) {
                                const t = e.value;
                                C(e, d ? {
                                    text: t,
                                    isChecked: !O,
                                    userTriggered: !1
                                } : {
                                    text: t,
                                    isChecked: !O
                                })
                            }
                        })
                    }

                    function _(t, e, n = !1) {
                        var i;
                        const r = p.get(t);
                        p.set(t, {
                            userTriggered: e || (null == r ? void 0 : r.userTriggered) || !1,
                            fromMutation: n && (null === (i = null == r ? void 0 : r.fromMutation) || void 0 === i || i)
                        }), m || (m = !0, x(S))
                    }

                    function S() {
                        m = !1;
                        const t = Array.from(p);
                        p.clear(), Oe(t.map(([t, {
                            userTriggered: e,
                            fromMutation: n
                        }]) => () => {
                            v && cn(k)(t, e, !0, n)
                        }))
                    }

                    function C(e, r, s = !1) {
                        var o, a, l;
                        const u = g(e) ? yn : gn,
                            c = u.get(e);
                        if (!c || c.text !== r.text || c.isChecked !== r.isChecked || (null === (o = c.selectedOptionIds) || void 0 === o ? void 0 : o.length) !== (null === (a = r.selectedOptionIds) || void 0 === a ? void 0 : a.length) || (null === (l = r.selectedOptionIds) || void 0 === l ? void 0 : l.some((t, e) => {
                                var n;
                                return t !== (null === (n = c.selectedOptionIds) || void 0 === n ? void 0 : n[e])
                            }))) {
                            u.set(e, r);
                            const o = n.getId(e);
                            cn(t)(i(i({}, r), {}, {
                                id: o
                            }), s)
                        }
                    }
                    const M = ("last" === h.input ? ["change"] : ["input", "change"]).map(t => xe(t, cn(b), e)),
                        R = e.defaultView;
                    if (!R) return () => {
                        M.forEach(t => t())
                    };
                    const x = De(R),
                        A = R.Object.getOwnPropertyDescriptor(R.HTMLInputElement.prototype, "value");
                    return A && A.set && M.push(...[
                        [R.HTMLInputElement.prototype, "value"],
                        [R.HTMLInputElement.prototype, "checked"],
                        [R.HTMLSelectElement.prototype, "value"],
                        [R.HTMLTextAreaElement.prototype, "value"],
                        [R.HTMLSelectElement.prototype, "selectedIndex"],
                        [R.HTMLOptionElement.prototype, "selected"]
                    ].map(t => Le(t[0], t[1], {
                        set() {
                            if (!v) return;
                            const t = cn(y)(this);
                            t && (g(t) ? _(t, !1) : cn(k)(t, !1))
                        }
                    }, !1, R))), M.unshift(function(t, e) {
                        const n = en.get(t) || new Set;
                        return en.set(t, n), n.add(e), () => {
                            n.delete(e), n.size || en.get(t) !== n || en.delete(t)
                        }
                    }(e, cn(t => {
                        n.getId(t) > 0 && Ye(t) && !qe(t, r, s) && k(t, !1, !1, !!c)
                    }))), cn(() => {
                        Oe([S]), v = !1, p.clear(), Oe(M)
                    })
                }(t)), h("mediaInteraction", () => function({
                    mediaInteractionCb: t,
                    blockClass: e,
                    blockSelector: n,
                    mirror: i,
                    sampling: r,
                    doc: s
                }) {
                    const o = cn(s => $e(cn(r => {
                            const o = dn(r);
                            if (! function(t) {
                                    const e = null == t ? void 0 : t.tagName;
                                    if ("string" != typeof e) return !1;
                                    const n = $t(e);
                                    return "video" === n || "audio" === n
                                }(o) || Ue(o, e, n, !0)) return;
                            const {
                                currentTime: a,
                                volume: l,
                                muted: u,
                                playbackRate: c,
                                loop: h
                            } = o;
                            t({
                                type: s,
                                id: i.getId(o),
                                currentTime: a,
                                volume: l,
                                muted: u,
                                playbackRate: c,
                                loop: h
                            })
                        }), r.media || 500)),
                        a = [xe("play", o(d.Play), s), xe("pause", o(d.Pause), s), xe("seeked", o(d.Seeked), s), xe("volumechange", o(d.VolumeChange), s), xe("ratechange", o(d.RateChange), s)];
                    return cn(() => {
                        a.forEach(t => t())
                    })
                }(t)), t.recordDOM) {
                const e = function(t) {
                    const e = new Map,
                        n = new Set;
                    let i = !0;
                    const r = t => {
                            if (i) try {
                                t()
                            } catch (t) {}
                        },
                        s = t => {
                            var n;
                            const i = e.get(t);
                            if (i) {
                                for (; null === (n = i[0]) || void 0 === n ? void 0 : n.ready;) {
                                    const t = i.shift();
                                    (null == t ? void 0 : t.emit) && r(t.emit)
                                }
                                0 === i.length && e.delete(t)
                            }
                        };
                    return {
                        queueMutation(t, n) {
                            if (!t) return void r(n);
                            const i = e.get(t);
                            i ? (i.push({
                                emit: n,
                                ready: !0
                            }), s(t)) : r(n)
                        },
                        queuePendingMutation(o, a, l) {
                            if (!i) return () => {};
                            let u = e.get(o);
                            u || (u = [], e.set(o, u));
                            const c = {
                                emit: a,
                                ready: !1
                            };
                            u.push(c);
                            let h, d = !1,
                                f = !1;
                            const v = () => {
                                d || f || (d = !0, void 0 !== h && n.delete(h), c.ready = !0, c.emit = void 0, s(o))
                            };
                            try {
                                h = t.setTimeout(v, 5e3), d || f ? t.clearTimeout(h) : n.add(h)
                            } catch (t) {
                                v()
                            }
                            return e => {
                                !f && i && (f = !0, void 0 !== h && (t.clearTimeout(h), n.delete(h)), d ? e && r(l) : (c.ready = !0, e || (c.emit = void 0), s(o)))
                            }
                        },
                        reset() {
                            i = !1, n.forEach(e => t.clearTimeout(e)), n.clear(), e.clear()
                        }
                    }
                }(n);
                o.push(e.reset), h("styleSheet", () => function({
                    styleSheetRuleCb: t,
                    mirror: e,
                    stylesheetManager: n
                }, {
                    win: i,
                    mutationQueue: r
                }) {
                    if (!i.CSSStyleSheet || !i.CSSStyleSheet.prototype) return () => {};
                    const s = i.CSSStyleSheet.prototype.insertRule;
                    i.CSSStyleSheet.prototype.insertRule = new Proxy(s, {
                        apply: cn((i, s, o) => {
                            const [a] = o, l = i.apply(s, o);
                            N(s.cssRules[l], a), n.onCssomSheetMutation(s);
                            const {
                                id: u,
                                styleId: c
                            } = wn(s, e, n.styleMirror);
                            return (u && -1 !== u || c && -1 !== c) && r.queueMutation(s, () => t({
                                id: u,
                                styleId: c,
                                adds: [{
                                    rule: a,
                                    index: l
                                }]
                            })), l
                        }, "host")
                    }), i.CSSStyleSheet.prototype.addRule = function(t, e, n = this.cssRules.length) {
                        return i.CSSStyleSheet.prototype.insertRule.apply(this, [`${t} { ${e} }`, n])
                    };
                    const o = i.CSSStyleSheet.prototype.deleteRule;
                    let a, l;
                    i.CSSStyleSheet.prototype.deleteRule = new Proxy(o, {
                        apply: cn((i, s, o) => {
                            const [a] = o, l = i.apply(s, o);
                            n.onCssomSheetMutation(s);
                            const {
                                id: u,
                                styleId: c
                            } = wn(s, e, n.styleMirror);
                            return (u && -1 !== u || c && -1 !== c) && r.queueMutation(s, () => t({
                                id: u,
                                styleId: c,
                                removes: [{
                                    index: a
                                }]
                            })), l
                        }, "host")
                    }), i.CSSStyleSheet.prototype.removeRule = function(t) {
                        return i.CSSStyleSheet.prototype.deleteRule.apply(this, [t])
                    }, i.CSSStyleSheet.prototype.replace && (a = i.CSSStyleSheet.prototype.replace, i.CSSStyleSheet.prototype.replace = new Proxy(a, {
                        apply: cn((i, s, o) => {
                            const [a] = o, l = i.apply(s, o);
                            try {
                                const i = null == l ? void 0 : l.then;
                                if (s.ownerNode || !l || "function" != typeof i) return l;
                                const o = n.onCssomSheetMutation(s),
                                    {
                                        id: u,
                                        styleId: c
                                    } = wn(s, e, n.styleMirror),
                                    h = u && -1 !== u || c && -1 !== c ? r.queuePendingMutation(s, () => t({
                                        id: u,
                                        styleId: c,
                                        replace: a
                                    }), () => {
                                        const e = Ct(s);
                                        null !== e && t({
                                            id: u,
                                            styleId: c,
                                            replace: e
                                        })
                                    }) : void 0;
                                try {
                                    i.call(l, () => {
                                        n.isCurrentCssomMutation(s, o) && P(s, a), null == h || h(!0)
                                    }, () => null == h ? void 0 : h(!1))
                                } catch (t) {
                                    null == h || h(!1)
                                }
                            } catch (t) {}
                            return l
                        }, "host")
                    })), i.CSSStyleSheet.prototype.replaceSync && (l = i.CSSStyleSheet.prototype.replaceSync, i.CSSStyleSheet.prototype.replaceSync = new Proxy(l, {
                        apply: cn((i, s, o) => {
                            const [a] = o, l = i.apply(s, o);
                            P(s, a), n.onCssomSheetMutation(s);
                            const {
                                id: u,
                                styleId: c
                            } = wn(s, e, n.styleMirror);
                            return (u && -1 !== u || c && -1 !== c) && r.queueMutation(s, () => t({
                                id: u,
                                styleId: c,
                                replaceSync: a
                            })), l
                        }, "host")
                    }));
                    const u = {};
                    Rn("CSSGroupingRule") ? u.CSSGroupingRule = i.CSSGroupingRule : (Rn("CSSMediaRule") && (u.CSSMediaRule = i.CSSMediaRule), Rn("CSSConditionRule") && (u.CSSConditionRule = i.CSSConditionRule), Rn("CSSSupportsRule") && (u.CSSSupportsRule = i.CSSSupportsRule));
                    const c = {};
                    return Object.entries(u).forEach(([i, s]) => {
                        c[i] = {
                            insertRule: s.prototype.insertRule,
                            deleteRule: s.prototype.deleteRule
                        }, s.prototype.insertRule = new Proxy(c[i].insertRule, {
                            apply: cn((i, s, o) => {
                                const [a] = o, l = i.apply(s, o);
                                N(s.cssRules[l], a), n.onCssomSheetMutation(s.parentStyleSheet);
                                const {
                                    id: u,
                                    styleId: c
                                } = wn(s.parentStyleSheet, e, n.styleMirror);
                                if (s.parentStyleSheet && (u && -1 !== u || c && -1 !== c)) {
                                    const e = [...bn(s), l];
                                    r.queueMutation(s.parentStyleSheet, () => t({
                                        id: u,
                                        styleId: c,
                                        adds: [{
                                            rule: a,
                                            index: e
                                        }]
                                    }))
                                }
                                return l
                            }, "host")
                        }), s.prototype.deleteRule = new Proxy(c[i].deleteRule, {
                            apply: cn((i, s, o) => {
                                const [a] = o, l = i.apply(s, o);
                                L(s), n.onCssomSheetMutation(s.parentStyleSheet);
                                const {
                                    id: u,
                                    styleId: c
                                } = wn(s.parentStyleSheet, e, n.styleMirror);
                                if (s.parentStyleSheet && (u && -1 !== u || c && -1 !== c)) {
                                    const e = [...bn(s), a];
                                    r.queueMutation(s.parentStyleSheet, () => t({
                                        id: u,
                                        styleId: c,
                                        removes: [{
                                            index: e
                                        }]
                                    }))
                                }
                                return l
                            }, "host")
                        })
                    }), cn(() => {
                        i.CSSStyleSheet.prototype.insertRule = s, i.CSSStyleSheet.prototype.deleteRule = o, a && (i.CSSStyleSheet.prototype.replace = a), l && (i.CSSStyleSheet.prototype.replaceSync = l), Object.entries(u).forEach(([t, e]) => {
                            e.prototype.insertRule = c[t].insertRule, e.prototype.deleteRule = c[t].deleteRule
                        })
                    })
                }(t, {
                    win: n,
                    mutationQueue: e
                })), h("adoptedStyleSheet", () => Sn(t, t.doc)), h("styleDeclaration", () => function({
                    styleDeclarationCb: t,
                    mirror: e,
                    ignoreCSSAttributes: n,
                    stylesheetManager: i
                }, {
                    win: r,
                    mutationQueue: s
                }) {
                    const o = r.CSSStyleDeclaration.prototype.setProperty;
                    r.CSSStyleDeclaration.prototype.setProperty = new Proxy(o, {
                        apply: cn((r, o, a) => {
                            var l;
                            const [u, c, h] = a, d = r.apply(o, a);
                            if (L(o.parentRule), n.has(u)) return d;
                            const f = null === (l = o.parentRule) || void 0 === l ? void 0 : l.parentStyleSheet;
                            i.onCssomSheetMutation(f);
                            const {
                                id: v,
                                styleId: p
                            } = wn(f, e, i.styleMirror);
                            if (v && -1 !== v || p && -1 !== p) {
                                const e = bn(o.parentRule);
                                s.queueMutation(f, () => t({
                                    id: v,
                                    styleId: p,
                                    set: {
                                        property: u,
                                        value: c,
                                        priority: h
                                    },
                                    index: e
                                }))
                            }
                            return d
                        }, "host")
                    });
                    const a = r.CSSStyleDeclaration.prototype.removeProperty;
                    return r.CSSStyleDeclaration.prototype.removeProperty = new Proxy(a, {
                        apply: cn((r, o, a) => {
                            var l;
                            const [u] = a, c = r.apply(o, a);
                            if (L(o.parentRule), n.has(u)) return c;
                            const h = null === (l = o.parentRule) || void 0 === l ? void 0 : l.parentStyleSheet;
                            i.onCssomSheetMutation(h);
                            const {
                                id: d,
                                styleId: f
                            } = wn(h, e, i.styleMirror);
                            if (d && -1 !== d || f && -1 !== f) {
                                const e = bn(o.parentRule);
                                s.queueMutation(h, () => t({
                                    id: d,
                                    styleId: f,
                                    remove: {
                                        property: u
                                    },
                                    index: e
                                }))
                            }
                            return c
                        }, "host")
                    }), cn(() => {
                        r.CSSStyleDeclaration.prototype.setProperty = o, r.CSSStyleDeclaration.prototype.removeProperty = a
                    })
                }(t, {
                    win: n,
                    mutationQueue: e
                })), t.collectFonts && h("font", () => function({
                    fontCb: t,
                    doc: e
                }) {
                    const n = e.defaultView;
                    if (!n) return () => {};
                    const i = [],
                        r = new WeakMap,
                        s = n.FontFace;
                    n.FontFace = function(t, e, n) {
                        const i = new s(t, e, n);
                        return r.set(i, {
                            family: t,
                            buffer: "string" != typeof e,
                            descriptors: n,
                            fontSource: "string" == typeof e ? e : JSON.stringify(Array.from(new Uint8Array(e)))
                        }), i
                    };
                    const o = M(e.fonts, "add", function(e) {
                        return function(n) {
                            return setTimeout(cn(() => {
                                const e = r.get(n);
                                e && (t(e), r.delete(n))
                            }), 0), e.apply(this, [n])
                        }
                    });
                    return i.push(() => {
                        n.FontFace = s
                    }), i.push(o), cn(() => {
                        i.forEach(t => t())
                    })
                }(t))
            }
            h("selection", () => function(t) {
                const {
                    doc: e,
                    mirror: n,
                    blockClass: i,
                    blockSelector: r,
                    selectionCb: s
                } = t;
                let o = !0;
                const a = cn(() => {
                    const t = e.getSelection();
                    if (!t || o && (null == t ? void 0 : t.isCollapsed)) return;
                    o = t.isCollapsed || !1;
                    const a = [],
                        l = t.rangeCount || 0;
                    for (let e = 0; l > e; e++) {
                        const {
                            startContainer: s,
                            startOffset: o,
                            endContainer: l,
                            endOffset: u
                        } = t.getRangeAt(e);
                        Ue(s, i, r, !0) || Ue(l, i, r, !0) || a.push({
                            start: n.getId(s),
                            startOffset: o,
                            end: n.getId(l),
                            endOffset: u
                        })
                    }
                    s({
                        ranges: a
                    })
                });
                return a(), xe("selectionchange", a)
            }(t)), h("customElement", () => function({
                doc: t,
                customElementCb: e
            }) {
                const n = t.defaultView;
                return n && n.customElements ? M(n.customElements, "define", function(t) {
                    return function(n, i, r) {
                        try {
                            e({
                                define: {
                                    name: n
                                }
                            })
                        } catch (t) {
                            console.warn(`Custom element callback failed for ${n}`)
                        }
                        return t.apply(this, [n, i, r])
                    }
                }) : () => {}
            }(t));
            for (const e of t.plugins) h(`plugin:${e.name}`, () => e.observer(e.callback, n, e.options))
        } catch (t) {
            try {
                a()
            } catch (t) {}
            throw t
        }
        return a
    }

    function In(t) {
        return void 0 !== window[t]
    }

    function Rn(t) {
        return Boolean(void 0 !== window[t] && window[t].prototype && "insertRule" in window[t].prototype && "deleteRule" in window[t].prototype)
    }

    function xn(t) {
        const e = window;
        if ("function" == typeof e.requestIdleCallback) {
            const n = e.requestIdleCallback(t, {
                timeout: 2e3
            });
            return {
                cancel() {
                    var t;
                    return null === (t = e.cancelIdleCallback) || void 0 === t ? void 0 : t.call(e, n)
                }
            }
        }
        const n = setTimeout(t, 250);
        return {
            cancel: () => clearTimeout(n)
        }
    }
    var An, Tn, On = class {
            constructor(t) {
                gt(this, "generateIdFn", void 0), gt(this, "iframeRemoteIdToLocalIdMap", new WeakMap), gt(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = t
            }
            getId(t, e, n, i) {
                if (0 > e) return e;
                const r = n || this.getRemoteIdToLocalIdMap(t),
                    s = i || this.getLocalIdToRemoteIdMap(t);
                let o = r.get(e);
                return void 0 === o && (o = this.generateIdFn(), r.set(e, o), s.set(o, e)), o
            }
            getIds(t, e) {
                const n = this.getRemoteIdToLocalIdMap(t),
                    i = this.getLocalIdToRemoteIdMap(t);
                return e.map(e => this.getId(t, e, n, i))
            }
            getRemoteId(t, e, n) {
                var i;
                return "number" != typeof e || 0 > e ? e : null !== (i = (n || this.getLocalIdToRemoteIdMap(t)).get(e)) && void 0 !== i ? i : -1
            }
            getRemoteIds(t, e) {
                const n = this.getLocalIdToRemoteIdMap(t);
                return e.map(e => this.getRemoteId(t, e, n))
            }
            reset(t) {
                if (!t) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
                this.iframeRemoteIdToLocalIdMap.delete(t), this.iframeLocalIdToRemoteIdMap.delete(t)
            }
            getRemoteIdToLocalIdMap(t) {
                let e = this.iframeRemoteIdToLocalIdMap.get(t);
                return e || (e = new Map, this.iframeRemoteIdToLocalIdMap.set(t, e)), e
            }
            getLocalIdToRemoteIdMap(t) {
                let e = this.iframeLocalIdToRemoteIdMap.get(t);
                return e || (e = new Map, this.iframeLocalIdToRemoteIdMap.set(t, e)), e
            }
        },
        En = class {
            constructor(t) {
                gt(this, "iframes", new WeakMap), gt(this, "crossOriginIframeMap", new WeakMap), gt(this, "crossOriginIframeMirror", new On(te)), gt(this, "crossOriginIframeStyleMirror", void 0), gt(this, "crossOriginIframeRootIdMap", new WeakMap), gt(this, "mirror", void 0), gt(this, "mutationCb", void 0), gt(this, "wrappedEmit", void 0), gt(this, "loadListener", void 0), gt(this, "pageHideListener", void 0), gt(this, "blockedListener", void 0), gt(this, "stylesheetManager", void 0), gt(this, "recordCrossOriginIframes", void 0), gt(this, "blockClass", void 0), gt(this, "blockSelector", void 0), gt(this, "messageHandler", void 0), gt(this, "nestedIframeListeners", new Map), gt(this, "attachedWindows", new WeakMap), gt(this, "attachedDocuments", new WeakMap), gt(this, "attachedIframes", new Map), gt(this, "loadListenerDisposers", new WeakMap), gt(this, "iframeElementsById", new Map), gt(this, "blockedDocuments", new WeakSet), gt(this, "relayingIframes", new Set), gt(this, "blockedRelayWindows", new WeakSet), gt(this, "pageHideHandlers", new WeakMap), this.blockClass = t.blockClass, this.blockSelector = t.blockSelector, this.mutationCb = t.mutationCb, this.wrappedEmit = t.wrappedEmit, this.stylesheetManager = t.stylesheetManager, this.recordCrossOriginIframes = t.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new On(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = t.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
            }
            addIframe(t) {
                he(t, this.blockClass, this.blockSelector) || this.isIframeBlocked(t) ? this.releaseBlockedIframe(t) : (Te(() => {
                    const e = I.iframeDocument(t);
                    e && this.blockedDocuments.delete(e)
                }), this.iframes.set(t, !0), t.contentWindow && this.crossOriginIframeMap.set(t.contentWindow, t), this.recordCrossOriginIframes && this.relayingIframes.add(t))
            }
            releaseBlockedRelayingIframes(t) {
                var e;
                if (0 === this.relayingIframes.size) return;
                if (!t.some(t => "attributes" === t.type && "class" === t.attributeName)) return;
                let n;
                for (const i of t) "attributes" === i.type && this.oldValueBlocked(i) && (null !== (e = n) && void 0 !== e ? e : n = new Set).add(i.target);
                for (const t of [...this.relayingIframes]) {
                    if (n && this.hasAncestorIn(t, n)) {
                        this.releaseBlockedIframe(t);
                        continue
                    }
                    let e = !1;
                    try {
                        e = Boolean(I.iframeDocument(t))
                    } catch (t) {}!e && this.isIframeBlocked(t) && this.releaseBlockedIframe(t)
                }
            }
            hasAncestorIn(t, e) {
                let n = t;
                for (; n;) {
                    if (e.has(n)) return !0;
                    let t = I.parentNode(n);
                    if (t && bt(t) && (t = I.host(t)), !t && n.nodeType === n.DOCUMENT_NODE && n !== document) try {
                        var i, r;
                        t = null !== (i = null === (r = n.defaultView) || void 0 === r ? void 0 : r.frameElement) && void 0 !== i ? i : null
                    } catch (e) {
                        t = null
                    }
                    n = t
                }
                return !1
            }
            oldValueBlocked(t) {
                if ("class" !== t.attributeName || !t.oldValue) return !1;
                const e = t.target.ownerDocument.createElement("div");
                return e.className = t.oldValue, he(e, this.blockClass, null)
            }
            registerLoadListenerDisposer(t, e) {
                let n = this.loadListenerDisposers.get(t);
                n || (n = new Set, this.loadListenerDisposers.set(t, n)), n.add(e);
                const i = this.mirror.getId(t); - 1 !== i && this.iframeElementsById.set(i, t)
            }
            getIframeElementById(t) {
                var e, n, i;
                return null !== (e = null !== (n = null === (i = this.attachedIframes.get(t)) || void 0 === i ? void 0 : i.element) && void 0 !== n ? n : this.iframeElementsById.get(t)) && void 0 !== e ? e : null
            }
            forgetIframeId(t) {
                this.attachedIframes.delete(t), this.iframeElementsById.delete(t)
            }
            disposeLoadListeners(t) {
                const e = this.loadListenerDisposers.get(t);
                e && (e.forEach(t => Te(t)), this.loadListenerDisposers.delete(t))
            }
            removePageHideListener(t) {
                const e = this.pageHideHandlers.get(t);
                e && (e.forEach(({
                    win: t,
                    handler: e
                }) => {
                    Ae(t, "pagehide", e)
                }), this.pageHideHandlers.delete(t))
            }
            addLoadListener(t) {
                this.loadListener = t
            }
            addPageHideListener(t) {
                this.pageHideListener = t
            }
            addBlockedListener(t) {
                this.blockedListener = t
            }
            removeLoadListener() {
                this.loadListener = void 0
            }
            trackIframeContent(t, e) {
                const n = this.mirror.getId(t);
                return this.attachedIframes.set(n, {
                    element: t,
                    content: e
                }), n
            }
            attachIframe(t, e) {
                var n;
                if (this.releaseIfBlocked(t)) {
                    const e = I.iframeDocument(t);
                    return void(e && Te(() => this.mirror.removeNodeFromMap(e)))
                }
                const i = this.trackIframeContent(t, e),
                    r = I.iframeDocument(t);
                if (r) {
                    let e = this.attachedDocuments.get(t);
                    e || (e = new Set, this.attachedDocuments.set(t, e)), e.add(r)
                }
                this.mutationCb({
                    adds: [{
                        parentId: i,
                        nextId: null,
                        node: e
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                });
                const s = t.contentWindow;
                if (this.recordCrossOriginIframes && s && !this.nestedIframeListeners.has(s)) {
                    const e = this.handleMessage.bind(this);
                    Te(() => {
                        s.addEventListener("message", e), this.nestedIframeListeners.set(s, e);
                        let n = this.attachedWindows.get(t);
                        n || (n = new Set, this.attachedWindows.set(t, n)), n.add(s)
                    })
                }
                Te(() => {
                    const e = t.contentWindow;
                    if (!e) return;
                    let n = this.pageHideHandlers.get(t);
                    if (n)
                        for (const t of n)
                            if (t.win === e) return;
                    const i = () => {
                        var e;
                        null === (e = this.pageHideListener) || void 0 === e || e.call(this, t);
                        const n = I.iframeDocument(t);
                        n && this.mirror.removeNodeFromMap(n)
                    };
                    e.addEventListener("pagehide", i), n || (n = new Set, this.pageHideHandlers.set(t, n)), n.add({
                        win: e,
                        handler: i
                    })
                }), null === (n = this.loadListener) || void 0 === n || n.call(this, t);
                const o = I.iframeDocument(t);
                o && o.adoptedStyleSheets && o.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(o.adoptedStyleSheets, this.mirror.getId(o))
            }
            handleMessage(t) {
                const e = t;
                if ("rrweb" !== e.data.type || e.origin !== e.data.origin) return;
                const n = t.source;
                if (!n || this.blockedRelayWindows.has(n)) return;
                const i = this.crossOriginIframeMap.get(t.source);
                if (!i || this.releaseIfBlocked(i)) return;
                const r = this.transformCrossOriginEvent(i, e.data.event);
                r && this.wrappedEmit(r, e.data.isCheckout, !0 === e.data.nonInteractive)
            }
            transformCrossOriginEvent(t, e) {
                switch (e.type) {
                    case a.FullSnapshot:
                        {
                            this.crossOriginIframeMirror.reset(t),
                            this.crossOriginIframeStyleMirror.reset(t),
                            this.replaceIdOnNode(e.data.node, t);
                            const n = e.data.node.id;
                            return this.crossOriginIframeRootIdMap.set(t, n),
                            this.patchRootIdOnNode(e.data.node, n),
                            this.trackIframeContent(t, e.data.node),
                            {
                                timestamp: e.timestamp,
                                type: a.IncrementalSnapshot,
                                data: {
                                    source: l.Mutation,
                                    adds: [{
                                        parentId: this.mirror.getId(t),
                                        nextId: null,
                                        node: e.data.node
                                    }],
                                    removes: [],
                                    texts: [],
                                    attributes: [],
                                    isAttachIframe: !0
                                }
                            }
                        }
                    case a.Meta:
                    case a.Load:
                    case a.DomContentLoaded:
                        return !1;
                    case a.Plugin:
                        return e;
                    case a.Custom:
                        return this.replaceIds(e.data.payload, t, ["id", "parentId", "previousId", "nextId"]), e;
                    case a.IncrementalSnapshot:
                        switch (e.data.source) {
                            case l.Mutation:
                                return e.data.adds.forEach(e => {
                                    this.replaceIds(e, t, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(e.node, t);
                                    const n = this.crossOriginIframeRootIdMap.get(t);
                                    n && this.patchRootIdOnNode(e.node, n)
                                }), e.data.removes.forEach(e => {
                                    this.replaceIds(e, t, ["parentId", "id"])
                                }), e.data.attributes.forEach(e => {
                                    this.replaceIds(e, t, ["id"])
                                }), e.data.texts.forEach(e => {
                                    this.replaceIds(e, t, ["id"])
                                }), e;
                            case l.Drag:
                            case l.TouchMove:
                            case l.MouseMove:
                                return e.data.positions.forEach(e => {
                                    this.replaceIds(e, t, ["id"])
                                }), e;
                            case l.ViewportResize:
                                return !1;
                            case l.MediaInteraction:
                            case l.MouseInteraction:
                            case l.Scroll:
                            case l.CanvasMutation:
                                return this.replaceIds(e.data, t, ["id"]), e;
                            case l.Input:
                                return this.replaceIds(e.data, t, ["id", "selectedOptionIds"]), e;
                            case l.StyleSheetRule:
                            case l.StyleDeclaration:
                                return this.replaceIds(e.data, t, ["id"]), this.replaceStyleIds(e.data, t, ["styleId"]), e;
                            case l.Font:
                                return e;
                            case l.Selection:
                                return e.data.ranges.forEach(e => {
                                    this.replaceIds(e, t, ["start", "end"])
                                }), e;
                            case l.AdoptedStyleSheet:
                                var n;
                                return this.replaceIds(e.data, t, ["id"]), this.replaceStyleIds(e.data, t, ["styleIds"]), null === (n = e.data.styles) || void 0 === n || n.forEach(e => {
                                    this.replaceStyleIds(e, t, ["styleId"])
                                }), e
                        }
                }
                return !1
            }
            replace(t, e, n, i) {
                for (const r of i)(Array.isArray(e[r]) || "number" == typeof e[r]) && (e[r] = Array.isArray(e[r]) ? t.getIds(n, e[r]) : t.getId(n, e[r]));
                return e
            }
            replaceIds(t, e, n) {
                return this.replace(this.crossOriginIframeMirror, t, e, n)
            }
            replaceStyleIds(t, e, n) {
                return this.replace(this.crossOriginIframeStyleMirror, t, e, n)
            }
            replaceIdOnNode(t, e) {
                this.replaceIds(t, e, ["id", "rootId"]), "childNodes" in t && t.childNodes.forEach(t => {
                    this.replaceIdOnNode(t, e)
                })
            }
            patchRootIdOnNode(t, e) {
                t.type === f.Document || t.rootId || (t.rootId = e), "childNodes" in t && t.childNodes.forEach(t => {
                    this.patchRootIdOnNode(t, e)
                })
            }
            removeIframeById(t) {
                const e = this.attachedIframes.get(t),
                    n = (null == e ? void 0 : e.element) || this.iframeElementsById.get(t) || this.mirror.getNode(t);
                this.iframeElementsById.delete(t), n && this.releaseIframe(n), e && this.attachedIframes.delete(t)
            }
            isIframeBlocked(t) {
                let e = t;
                for (; e;) {
                    if (this.blockedDocuments.has(e.ownerDocument) || qe(e, this.blockClass, this.blockSelector)) return !0;
                    if (e.ownerDocument === document) break;
                    try {
                        var n, i;
                        e = null !== (n = null === (i = e.ownerDocument.defaultView) || void 0 === i ? void 0 : i.frameElement) && void 0 !== n ? n : null
                    } catch (t) {
                        e = null
                    }
                }
                return !1
            }
            releaseIfBlocked(t) {
                return !!this.isIframeBlocked(t) && (this.releaseBlockedIframe(t), !0)
            }
            releaseBlockedIframe(t) {
                var e, n;
                null === (e = this.attachedDocuments.get(t)) || void 0 === e || e.forEach(t => this.blockedDocuments.add(t)), Te(() => {
                    const e = I.iframeDocument(t);
                    e && this.blockedDocuments.add(e)
                }), null === (n = this.blockedListener) || void 0 === n || n.call(this, t), this.relayingIframes.delete(t) && t.contentWindow && this.blockedRelayWindows.add(t.contentWindow), this.releaseIframe(t), this.crossOriginIframeMirror.reset(t), this.crossOriginIframeStyleMirror.reset(t), this.crossOriginIframeRootIdMap.delete(t), this.attachedIframes.forEach(({
                    element: e
                }, n) => {
                    e === t && this.attachedIframes.delete(n)
                }), this.iframeElementsById.forEach((e, n) => {
                    e === t && this.iframeElementsById.delete(n)
                })
            }
            isBlockedDocument(t) {
                if (t === document) return !1;
                if (this.blockedDocuments.has(t)) return !0;
                let e = null;
                try {
                    var n, i;
                    e = null !== (n = null === (i = t.defaultView) || void 0 === i ? void 0 : i.frameElement) && void 0 !== n ? n : null
                } catch (t) {
                    return !1
                }
                return !(!e || "iframe" !== e.localName) && this.releaseIfBlocked(e)
            }
            trackedIframes() {
                const t = new Set;
                return this.attachedIframes.forEach(({
                    element: e
                }) => t.add(e)), this.iframeElementsById.forEach(e => t.add(e)), t
            }
            releaseBlockedIframes() {
                this.trackedIframes().forEach(t => this.releaseIfBlocked(t))
            }
            releaseIframe(t) {
                const e = t.contentWindow,
                    n = this.attachedWindows.get(t);
                n && (n.forEach(t => {
                    const e = this.nestedIframeListeners.get(t);
                    e && (Ae(t, "message", e), this.nestedIframeListeners.delete(t)), this.crossOriginIframeMap.delete(t)
                }), this.attachedWindows.delete(t)), e && this.nestedIframeListeners.has(e) && (Ae(e, "message", this.nestedIframeListeners.get(e)), this.nestedIframeListeners.delete(e)), e && this.crossOriginIframeMap.delete(e), this.iframes.delete(t), this.relayingIframes.delete(t), this.disposeLoadListeners(t), this.removePageHideListener(t);
                const i = this.attachedDocuments.get(t);
                i && (i.forEach(t => {
                    Te(() => this.mirror.removeNodeFromMap(t))
                }), Te(() => pn(t, i)), this.attachedDocuments.delete(t))
            }
            cleanupDetachedIframes() {
                if (0 === this.attachedIframes.size) return;
                const t = [];
                this.attachedIframes.forEach((e, n) => {
                    this.mirror.has(n) || t.push(n)
                }), t.forEach(t => this.removeIframeById(t))
            }
            reattachIframes() {
                this.releaseBlockedIframes(), this.attachedIframes.forEach(({
                    content: t
                }, e) => {
                    this.mirror.has(e) ? this.mutationCb({
                        adds: [{
                            parentId: e,
                            nextId: null,
                            node: t
                        }],
                        removes: [],
                        texts: [],
                        attributes: [],
                        isAttachIframe: !0
                    }) : this.attachedIframes.delete(e)
                })
            }
            destroy() {
                this.recordCrossOriginIframes && Ae(window, "message", this.messageHandler), this.nestedIframeListeners.forEach((t, e) => {
                    Ae(e, "message", t)
                }), this.nestedIframeListeners.clear();
                const t = new Set;
                this.iframeElementsById.forEach(e => t.add(e)), this.attachedIframes.forEach(({
                    element: e
                }) => t.add(e)), t.forEach(t => {
                    this.disposeLoadListeners(t), this.removePageHideListener(t)
                }), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.blockedDocuments = new WeakSet, this.relayingIframes.clear(), this.blockedRelayWindows = new WeakSet, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
            }
        },
        Fn = new Map,
        $n = new WeakMap;

    function Dn(t) {
        t.dispose(), Fn.get(t.win) === t && Fn.delete(t.win)
    }

    function Ln() {
        (null == Tn ? void 0 : Tn.valid) && (Tn.valid = !1, (null == An ? void 0 : An.stopped) ? z() : W())
    }
    var Nn = class {
            constructor(t, e) {
                gt(this, "win", void 0), gt(this, "owned", new Map), gt(this, "pending", new Set), gt(this, "stopped", !1), gt(this, "ready", !1), this.win = t;
                try {
                    const i = Tn;
                    if (e && (null == i ? void 0 : i.valid) && i.stopCompleted && !i.next && ["interactive", "complete"].includes(t.document.readyState)) {
                        i.next = this;
                        for (const e of i.retained) try {
                            var n;
                            e.win.CSSRule.prototype !== e.prototype || e.win !== t && !(null === (n = e.win.frameElement) || void 0 === n ? void 0 : n.isConnected) || (this.acquire(e.win), e.win !== t && this.pending.add(e.win))
                        } catch (t) {}
                    } else {
                        if (Ln(), i) {
                            for (const t of i.retained) 0 === t.owners && Dn(t);
                            i.retained.clear()
                        }
                        W(), O = new WeakSet, E = !1
                    }
                    An = this, e && this.acquire(t)
                } catch (t) {
                    throw this.stop(), t
                }
            }
            acquire(t) {
                if (!t.CSSRule) return z(), () => {};
                const e = this.owned.get(t);
                if (e) return e;
                let n = Fn.get(t);
                if (!n) {
                    const e = function(t) {
                        const e = {
                            active: !0
                        };
                        return R.set(t, e), () => {
                            e.active = !1, R.get(t) === e && R.delete(t)
                        }
                    }(t.CSSRule.prototype);
                    let r;
                    try {
                        r = function(t) {
                            const e = [],
                                n = (t, n) => {
                                    const r = "appendRule" === n || "deleteRule" === n || "insertRule" === n,
                                        s = Object.getOwnPropertyDescriptor(t, n);
                                    if (!s) return void(("style" === n || r) && z());
                                    const o = "style" === n || "styleMap" === n || "media" === n;
                                    if (!s.configurable || o && !s.get || r && "function" != typeof s.value) return void z();
                                    const a = i({}, s);
                                    if (r && (a.value = new Proxy(s.value, {
                                            apply(t, e, n) {
                                                const i = t.apply(e, n);
                                                return B(e), i
                                            }
                                        })), s.get && o) {
                                        const t = s.get;
                                        a.get = function() {
                                            const e = t.call(this);
                                            return B(this), e
                                        }
                                    }
                                    if (s.set) {
                                        const t = s.set;
                                        a.set = function(e) {
                                            const n = t.call(this, e);
                                            return B(this), n
                                        }
                                    }
                                    try {
                                        Object.defineProperty(t, n, a), e.push(() => {
                                            const e = Object.getOwnPropertyDescriptor(t, n);
                                            (null == e ? void 0 : e.get) === a.get && (null == e ? void 0 : e.set) === a.set && (null == e ? void 0 : e.value) === a.value && Object.defineProperty(t, n, s)
                                        })
                                    } catch (t) {
                                        z()
                                    }
                                };
                            try {
                                var r, s, o;
                                const i = t;
                                for (const e of [t.CSSStyleRule, t.CSSKeyframeRule, t.CSSPageRule, t.CSSFontFaceRule, i.CSSNestedDeclarations, i.CSSMarginRule, i.CSSPositionTryRule]) e && (n(e.prototype, "style"), n(e.prototype, "styleMap"));
                                for (const e of [t.CSSMediaRule, t.CSSImportRule]) e && n(e.prototype, "media");
                                t.CSSStyleRule && n(t.CSSStyleRule.prototype, "selectorText"), t.CSSKeyframeRule && n(t.CSSKeyframeRule.prototype, "keyText"), t.CSSKeyframesRule && (n(t.CSSKeyframesRule.prototype, "name"), n(t.CSSKeyframesRule.prototype, "appendRule"), n(t.CSSKeyframesRule.prototype, "deleteRule"));
                                const a = t.CSSGroupingRule ? [t.CSSGroupingRule] : [t.CSSMediaRule, t.CSSConditionRule, t.CSSSupportsRule];
                                for (const t of a) t && (n(t.prototype, "insertRule"), n(t.prototype, "deleteRule"));
                                const l = null === (r = t.CSSStyleRule) || void 0 === r ? void 0 : r.prototype;
                                for (const t of ["insertRule", "deleteRule"]) l && {}.hasOwnProperty.call(l, t) && n(l, t);
                                const u = null === (s = t.CSSRule) || void 0 === s ? void 0 : s.prototype;
                                return u && (null === (o = Object.getOwnPropertyDescriptor(u, "cssText")) || void 0 === o ? void 0 : o.set) && n(u, "cssText"), () => Oe(e)
                            } catch (t) {
                                throw Oe(e), z(), t
                            }
                        }(t)
                    } catch (t) {
                        throw e(), t
                    }
                    n = {
                        win: t,
                        prototype: t.CSSRule.prototype,
                        owners: 0,
                        dispose: () => Oe([e, r])
                    }, Fn.set(t, n)
                }
                const r = n;
                r.owners++;
                const s = () => {
                    this.owned.get(t) === s && (this.owned.delete(t), this.pending.delete(t), r.owners--, 0 === r.owners && ((null == Tn ? void 0 : Tn.valid) && Tn.previous === this && Tn.stopStarted ? Tn.retained.add(r) : Dn(r)))
                };
                return this.owned.set(t, s), s
            }
            observe(t) {
                return this.prune(), this.pending.delete(t), t === this.win ? () => {} : this.acquire(t)
            }
            prune() {
                for (const n of this.pending) {
                    var t;
                    try {
                        var e;
                        const t = Fn.get(n);
                        if ((null === (e = n.frameElement) || void 0 === e ? void 0 : e.isConnected) && n.CSSRule.prototype === (null == t ? void 0 : t.prototype)) continue
                    } catch (t) {}
                    null === (t = this.owned.get(n)) || void 0 === t || t()
                }
            }
            beforeStop() {
                (null == Tn ? void 0 : Tn.previous) === this && Tn.valid && !Tn.stopStarted ? Tn.stopStarted = !0 : Ln()
            }
            stop() {
                if (!this.stopped) {
                    for (const t of [...this.owned.values()]) t();
                    this.stopped = !0, (null == Tn ? void 0 : Tn.valid) && Tn.previous === this ? Tn.stopCompleted = !0 : An === this && (z(), An = void 0)
                }
            }
        },
        Pn = class {
            constructor(t) {
                gt(this, "shadowDoms", new Map), gt(this, "mutationCb", void 0), gt(this, "scrollCb", void 0), gt(this, "bypassOptions", void 0), gt(this, "mirror", void 0), gt(this, "restoreHandlers", []), this.mutationCb = t.mutationCb, this.scrollCb = t.scrollCb, this.bypassOptions = t.bypassOptions, this.mirror = t.mirror, this.init()
            }
            init() {
                this.reset(), this.patchAttachShadow(Element, document)
            }
            addShadowRoot(t, e) {
                var n, r;
                if (!wt(t)) return;
                if (this.shadowDoms.has(t)) return;
                const s = null !== (n = null === (r = I.host(t)) || void 0 === r ? void 0 : r.ownerDocument) && void 0 !== n ? n : e,
                    o = {
                        doc: s,
                        handlers: []
                    };
                this.shadowDoms.set(t, o);
                const {
                    observer: a,
                    buffer: l
                } = fn(i(i({}, this.bypassOptions), {}, {
                    doc: s,
                    mutationCb: this.mutationCb,
                    mirror: this.mirror,
                    shadowDomManager: this
                }), t);
                o.handlers.push(() => {
                    a.disconnect(), l.destroy(), l.releaseCanvasManager();
                    const t = hn.indexOf(l); - 1 !== t && hn.splice(t, 1)
                }), o.handlers.push(vn(i(i({}, this.bypassOptions), {}, {
                    scrollCb: this.scrollCb,
                    doc: t,
                    mirror: this.mirror
                }))), setTimeout(() => {
                    this.shadowDoms.get(t) === o && (t.adoptedStyleSheets && t.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(t.adoptedStyleSheets, this.mirror.getId(I.host(t))), o.handlers.push(Sn({
                        mirror: this.mirror,
                        stylesheetManager: this.bypassOptions.stylesheetManager
                    }, t)))
                }, 0)
            }
            removeShadowRootsIn(t) {
                if (0 === this.shadowDoms.size) return;
                const e = I.shadowRoot(t);
                e && (this.shadowDoms.has(e) && this.removeShadowRoot(e), this.removeShadowRootsIn(e)), I.childNodes(t).forEach(t => this.removeShadowRootsIn(t))
            }
            removeShadowRoot(t) {
                const e = this.shadowDoms.get(t);
                this.shadowDoms.delete(t), null == e || e.handlers.forEach(jn)
            }
            observeAttachShadow(t) {
                Te(() => {
                    const e = t.contentWindow,
                        n = I.iframeDocument(t);
                    e && n && this.patchAttachShadow(e.Element, n)
                })
            }
            patchAttachShadow(t, e) {
                const n = this;
                this.restoreHandlers.push({
                    doc: e,
                    handler: M(t.prototype, "attachShadow", function(t) {
                        return function(i) {
                            const r = t.call(this, i),
                                s = I.shadowRoot(this);
                            return s && Ye(this) && n.addShadowRoot(s, e), r
                        }
                    })
                })
            }
            reset() {
                this.restoreHandlers.forEach(({
                    handler: t
                }) => jn(t)), this.restoreHandlers = [];
                const t = this.shadowDoms;
                this.shadowDoms = new Map, t.forEach(({
                    handlers: t
                }) => t.forEach(jn))
            }
            resetForDoc(t) {
                const e = [];
                for (const n of this.restoreHandlers) n.doc === t ? jn(n.handler) : e.push(n);
                this.restoreHandlers = e, this.shadowDoms.forEach((e, n) => {
                    e.doc === t && this.removeShadowRoot(n)
                })
            }
        };

    function jn(t) {
        try {
            t()
        } catch (t) {}
    }
    var Bn = "skip-frame";

    function Wn(t) {
        if ("object" != typeof t || null === t) return !1;
        const {
            x: e,
            y: n,
            width: i,
            height: r
        } = t;
        return Number.isFinite(e) && Number.isFinite(n) && Number.isFinite(i) && Number.isFinite(r) && i >= 0 && r >= 0
    }
    for (var zn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Un = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), qn = 0; 64 > qn; qn++) Un[zn.charCodeAt(qn)] = qn;
    var Hn = function(t) {
            var e, n = new Uint8Array(t),
                i = n.length,
                r = "";
            for (e = 0; i > e; e += 3) r += zn[n[e] >> 2], r += zn[(3 & n[e]) << 4 | n[e + 1] >> 4], r += zn[(15 & n[e + 1]) << 2 | n[e + 2] >> 6], r += zn[63 & n[e + 2]];
            return i % 3 == 2 ? r = r.substring(0, r.length - 1) + "=" : i % 3 == 1 && (r = r.substring(0, r.length - 2) + "=="), r
        },
        Gn = !1,
        Vn = new Map,
        Jn = (t, e, n) => {
            if (!t || !Xn(t, e) && "object" != typeof t) return;
            const i = function(t, e) {
                let n = Vn.get(t);
                return n || (n = new Map, Vn.set(t, n)), n.has(e) || n.set(e, []), n.get(e)
            }(n, t.constructor.name);
            let r = i.indexOf(t);
            return -1 === r && (r = i.length, i.push(t)), r
        };

    function Zn(t, e, n, i) {
        if (t instanceof Array) return t.map(t => Zn(t, e, n, i));
        if (null === t) return t;
        if (t instanceof Float32Array || t instanceof Float64Array || t instanceof Int32Array || t instanceof Uint32Array || t instanceof Uint8Array || t instanceof Uint16Array || t instanceof Int16Array || t instanceof Int8Array || t instanceof Uint8ClampedArray) return {
            rr_type: t.constructor.name,
            args: [Object.values(t)]
        };
        if (t instanceof ArrayBuffer) return {
            rr_type: t.constructor.name,
            base64: Hn(t)
        };
        if (t instanceof DataView) return {
            rr_type: t.constructor.name,
            args: [Zn(t.buffer, e, n, i), t.byteOffset, t.byteLength]
        };
        if (t instanceof HTMLImageElement) {
            const e = t.constructor.name,
                {
                    src: n
                } = t;
            return {
                rr_type: e,
                src: n
            }
        }
        if (t instanceof HTMLCanvasElement) {
            const e = "HTMLImageElement";
            let n;
            try {
                n = t.toDataURL(i.type, i.quality)
            } catch (t) {
                throw function(t) {
                    "SecurityError" === (null == t ? void 0 : t.name) ? Gn || (Gn = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", t)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", t)
                }(t), t
            }
            return {
                rr_type: e,
                src: n
            }
        }
        return t instanceof ImageData ? {
            rr_type: t.constructor.name,
            args: [Zn(t.data, e, n, i), t.width, t.height]
        } : Xn(t, e) || "object" == typeof t ? {
            rr_type: t.constructor.name,
            index: Jn(t, e, n)
        } : t
    }
    var Qn = (t, e, n, i) => t.map(t => Zn(t, e, n, i)),
        Xn = (t, e) => {
            const n = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter(t => "function" == typeof e[t]);
            return Boolean(n.find(n => t instanceof e[n]))
        },
        Kn = ["webgl", "webgl2"];

    function Yn(t) {
        return "nodeType" in t
    }

    function ti(t, e, n, r) {
        const s = [];
        try {
            if (r) {
                const r = function(t, e, n) {
                    const r = t.GPUCanvasContext;
                    if ((null == r ? void 0 : r.prototype) && "function" == typeof r.prototype.configure) return M(r.prototype, "configure", function(r) {
                        return function(s) {
                            const o = function(t) {
                                const {
                                    canvas: e
                                } = t;
                                return e && "object" == typeof e ? e : null
                            }(this);
                            if (!o || Yn(o) && Ue(o, e, n, !0)) return r.call(this, s);
                            Yn(o) && !("__context" in o) && (o.__context = "webgpu");
                            const a = function(t) {
                                const e = t.GPUTextureUsage;
                                return e ? e.COPY_SRC | e.RENDER_ATTACHMENT : null
                            }(t);
                            return r.call(this, null !== a && s ? i(i({}, s), {}, {
                                usage: "number" == typeof s.usage ? s.usage | a : a
                            }) : s)
                        }
                    })
                }(t, e, n);
                r && s.push(r)
            }
            const o = M(t.HTMLCanvasElement.prototype, "getContext", function(t) {
                return function(i, ...s) {
                    const o = function(t) {
                        return "experimental-webgl" === t ? "webgl" : t
                    }(i);
                    if (!Ue(this, e, n, !0) && ("__context" in this || (this.__context = o), r && Kn.includes(o)))
                        if (s[0] && "object" == typeof s[0]) {
                            const t = s[0];
                            t.preserveDrawingBuffer || (t.preserveDrawingBuffer = !0)
                        } else s.splice(0, 1, {
                            preserveDrawingBuffer: !0
                        });
                    return t.apply(this, [i, ...s])
                }
            });
            s.push(o)
        } catch (t) {
            console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
            s.forEach(t => t())
        }
    }

    function ei(t, e, n, i, r, s, o) {
        const a = [],
            l = Object.getOwnPropertyNames(t);
        for (const u of l)
            if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(u)) try {
                if ("function" != typeof t[u]) continue;
                const l = M(t, u, function(t) {
                    return function(...a) {
                        const l = t.apply(this, a);
                        if (Jn(l, s, this), this.canvas && "tagName" in this.canvas && !Ue(this.canvas, i, r, !0)) {
                            let t;
                            try {
                                t = Qn(a, s, this, o)
                            } catch (t) {}
                            t && n(this.canvas, {
                                type: e,
                                property: u,
                                args: t
                            })
                        }
                        return l
                    }
                });
                a.push(l)
            } catch (s) {
                const o = Le(t, u, {
                    set(t) {
                        this.canvas && "tagName" in this.canvas && !Ue(this.canvas, i, r, !0) && n(this.canvas, {
                            type: e,
                            property: u,
                            args: [t],
                            setter: !0
                        })
                    }
                });
                a.push(o)
            }
        return a
    }
    var ni = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tlet webpProbeStarted = false;\n\tlet noWebpEncoder = false;\n\tfunction probeWebpEncoder() {\n\t\twebpProbeStarted = true;\n\t\tnew OffscreenCanvas(1, 1).convertToBlob({ type: "image/webp" }).then((blob) => {\n\t\t\tnoWebpEncoder = blob.type !== "image/webp";\n\t\t}).catch(() => void 0);\n\t}\n\tfunction isOpaque(pixels) {\n\t\tfor (let i = 3; i < pixels.length; i += 4) if (pixels[i] !== 255) return false;\n\t\treturn true;\n\t}\n\tfunction encodeOptions(options, pixels) {\n\t\tif (options.type !== "image/webp") return options;\n\t\tif (!webpProbeStarted) probeWebpEncoder();\n\t\treturn noWebpEncoder && isOpaque(pixels) ? {\n\t\t\t...options,\n\t\t\ttype: "image/jpeg"\n\t\t} : options;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst pixels = ctx.getImageData(0, 0, width, height).data;\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, pixels);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(encodeOptions(dataURLOptions, pixels));\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        ii = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", ni], {
            type: "text/javascript;charset=utf-8"
        });

    function ri(t) {
        let e;
        try {
            if (e = ii && (self.URL || self.webkitURL).createObjectURL(ii), !e) throw "";
            const n = new Worker(e, {
                name: null == t ? void 0 : t.name
            });
            return n.addEventListener("error", () => {
                (self.URL || self.webkitURL).revokeObjectURL(e)
            }), n
        } catch (e) {
            return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ni), {
                name: null == t ? void 0 : t.name
            })
        }
    }
    var si = "A page CSP that omits blob: from worker-src or script-src blocks it";

    function oi(t, ...e) {
        console.warn(`[replay] canvas capture: ${t}`, ...e)
    }
    var ai = class {
        onFullSnapshot() {
            var t;
            null === (t = this.resetFrameDedup) || void 0 === t || t.call(this)
        }
        acquire() {
            this.refCount += 1
        }
        reset() {
            this.refCount > 0 && (this.refCount -= 1), this.refCount > 0 || this.teardown()
        }
        teardown() {
            this.torndown || (this.torndown = !0, this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers(), this.resetTransferObserver && this.resetTransferObserver(), null !== this.rafIdTimestamp && (cancelAnimationFrame(this.rafIdTimestamp), this.rafIdTimestamp = null), null !== this.rafIdFlush && (cancelAnimationFrame(this.rafIdFlush), this.rafIdFlush = null))
        }
        freeze() {
            this.frozen = !0
        }
        unfreeze() {
            this.frozen = !1
        }
        lock() {
            this.locked = !0
        }
        unlock() {
            this.locked = !1
        }
        constructor(t) {
            gt(this, "pendingCanvasMutations", new Map), gt(this, "rafStamps", {
                latestId: 0,
                invokeId: null
            }), gt(this, "mirror", void 0), gt(this, "mutationCb", void 0), gt(this, "resetObservers", void 0), gt(this, "resetTransferObserver", void 0), gt(this, "frozen", !1), gt(this, "locked", !1), gt(this, "rafIdTimestamp", null), gt(this, "rafIdFlush", null), gt(this, "refCount", 0), gt(this, "torndown", !1), gt(this, "resetFrameDedup", null), gt(this, "processMutation", (t, e) => {
                (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(t) || this.pendingCanvasMutations.set(t, []), this.pendingCanvasMutations.get(t).push(e)
            });
            const {
                sampling: e = "all",
                win: n,
                blockClass: i,
                blockSelector: r,
                recordCanvas: s,
                dataURLOptions: o,
                resolutionScale: a,
                canvasMasking: l
            } = t;
            this.mutationCb = t.mutationCb, this.mirror = t.mirror, s && (this.resetTransferObserver = function(t) {
                if (! function(t) {
                        var e, n;
                        return /Firefox\//.test(null !== (e = null === (n = t.navigator) || void 0 === n ? void 0 : n.userAgent) && void 0 !== e ? e : "")
                    }(t)) return () => {};
                try {
                    return M(t.HTMLCanvasElement.prototype, "transferControlToOffscreen", function(t) {
                        return function() {
                            const e = t.call(this);
                            return this.__context = "offscreen", e
                        }
                    })
                } catch (t) {
                    return console.warn("failed to patch HTMLCanvasElement.prototype.transferControlToOffscreen"), () => {}
                }
            }(n)), s && "all" === e && this.initCanvasMutationObserver(n, i, r, o), s && "number" == typeof e && this.initCanvasFPSObserver(e, n, i, r, {
                dataURLOptions: o,
                resolutionScale: a,
                canvasMasking: l
            })
        }
        initCanvasFPSObserver(t, e, n, i, r) {
            var o = this;
            if (!("OffscreenCanvas" in e)) return void oi("disabled because this browser does not support OffscreenCanvas");
            const a = "number" == typeof r.resolutionScale && Number.isFinite(r.resolutionScale) ? Math.min(1, Math.max(.1, r.resolutionScale)) : 1,
                l = ti(e, n, i, !0),
                u = new Map;
            let c;
            try {
                c = new ri
            } catch (t) {
                return oi(`disabled because the encode worker did not start. ${si}`, t), void l()
            }
            let d = !1;
            c.onerror = t => {
                var e;
                d = !0, oi(`stopped because the encode worker failed. ${si}`, t), cancelAnimationFrame(m), null === (e = c.terminate) || void 0 === e || e.call(c), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
                c.postMessage({
                    resetFrameDedup: !0
                })
            }, c.onmessage = t => {
                const {
                    id: e
                } = t.data;
                if (u.set(e, !1), !("base64" in t.data)) return;
                const {
                    base64: n,
                    type: i,
                    displayWidth: r,
                    displayHeight: s
                } = t.data;
                this.mutationCb({
                    id: e,
                    type: h["2D"],
                    commands: [{
                        property: "clearRect",
                        args: [0, 0, r, s]
                    }, {
                        property: "drawImage",
                        args: [{
                            rr_type: "ImageBitmap",
                            args: [{
                                rr_type: "Blob",
                                data: [{
                                    rr_type: "ArrayBuffer",
                                    base64: n
                                }],
                                type: i
                            }]
                        }, 0, 0, r, s]
                    }],
                    displayWidth: r,
                    displayHeight: s
                })
            };
            let f = !1,
                v = !1;
            const p = 1e3 / t;
            let m, g = 0;
            const y = t => {
                var l;
                d || (g && p > t - g || (g = t, (() => {
                    const t = [],
                        r = e => {
                            try {
                                e.querySelectorAll("canvas").forEach(e => {
                                    Ue(e, n, i, !0) || t.push(e)
                                }), e.querySelectorAll("*").forEach(t => {
                                    t.shadowRoot && r(t.shadowRoot)
                                })
                            } catch (t) {}
                        };
                    return r(e.document), t
                })().forEach((l = s(function*(t) {
                    const e = o.mirror.getId(t);
                    if (-1 !== e && !u.get(e) && 0 !== t.width && 0 !== t.height && "offscreen" !== t.__context) {
                        u.set(e, !0);
                        try {
                            if (["webgl", "webgl2"].includes(t.__context)) {
                                var n, i;
                                const r = t.getContext(t.__context);
                                if (null == r || null === (n = r.isContextLost) || void 0 === n ? void 0 : n.call(r)) return void u.set(e, !1);
                                !1 === (null == r || null === (i = r.getContextAttributes()) || void 0 === i ? void 0 : i.preserveDrawingBuffer) && r.clear(r.COLOR_BUFFER_BIT)
                            }
                            const s = t.clientWidth || t.width,
                                o = t.clientHeight || t.height,
                                l = Math.max(1, Math.round(s * a)),
                                h = Math.max(1, Math.round(o * a)),
                                d = function(t, e, n, i, r, s) {
                                    if (!t || "function" != typeof t.regionsFn) return;
                                    let o;
                                    try {
                                        o = t.regionsFn(e)
                                    } catch (t) {
                                        return Bn
                                    }
                                    if (void 0 === o) return;
                                    if (!Array.isArray(o) || !o.every(Wn)) return Bn;
                                    const a = n / r,
                                        l = i / s;
                                    return o.filter(t => t.width > 0 && t.height > 0).map(t => {
                                        const e = Math.floor(t.x * a),
                                            n = Math.floor(t.y * l);
                                        return {
                                            x: e,
                                            y: n,
                                            width: Math.ceil((t.x + t.width) * a) - e,
                                            height: Math.ceil((t.y + t.height) * l) - n
                                        }
                                    })
                                }(r.canvasMasking, t, l, h, s, o);
                            if ("skip-frame" === d) return f || (f = !0, oi("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void u.set(e, !1);
                            const v = yield createImageBitmap(t, 1 > a ? {
                                resizeWidth: l,
                                resizeHeight: h,
                                resizeQuality: "medium"
                            } : {
                                resizeWidth: l,
                                resizeHeight: h
                            });
                            c.postMessage({
                                id: e,
                                bitmap: v,
                                width: l,
                                height: h,
                                displayWidth: s,
                                displayHeight: o,
                                dataURLOptions: r.dataURLOptions,
                                maskRegions: d
                            }, [v])
                        } catch (t) {
                            v || (v = !0, oi("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", t)), u.set(e, !1)
                        }
                    }
                }), function(t) {
                    return l.apply(this, arguments)
                }))), m = requestAnimationFrame(y))
            };
            m = requestAnimationFrame(y), this.resetObservers = () => {
                var t;
                l(), cancelAnimationFrame(m), null === (t = c.terminate) || void 0 === t || t.call(c), this.resetFrameDedup = null
            }
        }
        initCanvasMutationObserver(t, e, n, i) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const r = ti(t, e, n, !1),
                s = function(t, e, n, i, r) {
                    const s = [],
                        o = Object.getOwnPropertyNames(e.CanvasRenderingContext2D.prototype);
                    for (const a of o) try {
                        if ("function" != typeof e.CanvasRenderingContext2D.prototype[a]) continue;
                        const o = M(e.CanvasRenderingContext2D.prototype, a, function(s) {
                            return function(...o) {
                                return Ue(this.canvas, n, i, !0) || setTimeout(() => {
                                    let n;
                                    try {
                                        n = Qn(o, e, this, r)
                                    } catch (t) {
                                        return
                                    }
                                    t(this.canvas, {
                                        type: h["2D"],
                                        property: a,
                                        args: n
                                    })
                                }, 0), s.apply(this, o)
                            }
                        });
                        s.push(o)
                    } catch (r) {
                        const o = Le(e.CanvasRenderingContext2D.prototype, a, {
                            set(e) {
                                Ue(this.canvas, n, i, !0) || t(this.canvas, {
                                    type: h["2D"],
                                    property: a,
                                    args: [e],
                                    setter: !0
                                })
                            }
                        });
                        s.push(o)
                    }
                    return () => {
                        s.forEach(t => t())
                    }
                }(this.processMutation.bind(this), t, e, n, i),
                o = function(t, e, n, i, r) {
                    const s = [];
                    return void 0 !== e.WebGLRenderingContext && s.push(...ei(e.WebGLRenderingContext.prototype, h.WebGL, t, n, i, e, r)), void 0 !== e.WebGL2RenderingContext && s.push(...ei(e.WebGL2RenderingContext.prototype, h.WebGL2, t, n, i, e, r)), () => {
                        s.forEach(t => t())
                    }
                }(this.processMutation.bind(this), t, e, n, i);
            this.resetObservers = () => {
                r(), s(), o()
            }
        }
        startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame(() => this.flushPendingCanvasMutations())
        }
        startRAFTimestamping() {
            const t = e => {
                this.rafStamps.latestId = e, this.rafIdTimestamp = requestAnimationFrame(t)
            };
            this.rafIdTimestamp = requestAnimationFrame(t)
        }
        flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach((t, e) => {
                const n = this.mirror.getId(e);
                this.flushPendingCanvasMutationFor(e, n)
            }), this.rafIdFlush = requestAnimationFrame(() => this.flushPendingCanvasMutations())
        }
        flushPendingCanvasMutationFor(t, e) {
            if (this.frozen || this.locked) return;
            const n = this.pendingCanvasMutations.get(t);
            if (!n || -1 === e) return;
            const i = n.map(t => function(t, e) {
                    if (null == t) return {};
                    var n, i, r = function(t, e) {
                        if (null == t) return {};
                        var n = {};
                        for (var i in t)
                            if ({}.hasOwnProperty.call(t, i)) {
                                if (e.includes(i)) continue;
                                n[i] = t[i]
                            }
                        return n
                    }(t, e);
                    if (Object.getOwnPropertySymbols) {
                        var s = Object.getOwnPropertySymbols(t);
                        for (i = 0; s.length > i; i++) e.includes(n = s[i]) || {}.propertyIsEnumerable.call(t, n) && (r[n] = t[n])
                    }
                    return r
                }(t, o)),
                {
                    type: r
                } = n[0];
            this.mutationCb({
                id: e,
                type: r,
                commands: i
            }), this.pendingCanvasMutations.delete(t)
        }
    };

    function li(t) {
        var e, n, i;
        const r = {};
        for (const i of Object.keys(null !== (e = null === (n = t.previous) || void 0 === n ? void 0 : n.attributes) && void 0 !== e ? e : {})) r[i] = null;
        return Object.assign(r, null === (i = t.current) || void 0 === i ? void 0 : i.attributes), delete r.rel, delete r.href, r
    }
    var ui, ci, hi, di = class {
            constructor(t) {
                var e, n, i;
                gt(this, "trackedLinkElements", new WeakSet), gt(this, "pendingDeferredSheets", new Set), gt(this, "cssomRevisions", new WeakMap), gt(this, "stopped", !1), gt(this, "changedLinkJobs", new Map), gt(this, "linksInlinedSinceSnapshot", new WeakSet), gt(this, "mutationCb", void 0), gt(this, "adoptedStyleSheetCb", void 0), gt(this, "maskAllElementAttributes", void 0), gt(this, "maskAttributeFn", void 0), gt(this, "blockClass", void 0), gt(this, "blockSelector", void 0), gt(this, "isBlockedDocument", () => !1), gt(this, "getNode", () => null), gt(this, "styleMirror", new Xe), this.mutationCb = t.mutationCb, this.adoptedStyleSheetCb = t.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (e = t.maskAllElementAttributes) && void 0 !== e && e, this.maskAttributeFn = t.maskAttributeFn, this.blockClass = null !== (n = t.blockClass) && void 0 !== n ? n : "rr-block", this.blockSelector = null !== (i = t.blockSelector) && void 0 !== i ? i : null
            }
            setBlockedDocumentCheck(t, e) {
                this.isBlockedDocument = t, this.getNode = e
            }
            isLinkBlocked(t) {
                return qe(t, this.blockClass, this.blockSelector) || this.isBlockedDocument(t.ownerDocument)
            }
            attachLinkElement(t, e, n = null) {
                this.stopped || !("_cssText" in e.attributes) || this.isLinkBlocked(t) || (this.mutationCb({
                    adds: [],
                    removes: [],
                    texts: [],
                    attributes: [{
                        id: e.id,
                        attributes: li({
                            previous: n,
                            current: e
                        })
                    }]
                }), this.linksInlinedSinceSnapshot.add(t)), this.trackLinkElement(t)
            }
            beginDeferredLinkInlining(t, e, n = {}) {
                var i;
                const r = null !== (i = n.emitCssText) && void 0 !== i ? i : n => this.emitCssTextMutation(t, e, n);
                if (-1 === e || !t.isConnected) return null;
                let s = null,
                    o = null;
                try {
                    o = t.sheet, o && (s = function(t) {
                        const e = [];
                        let n = !1,
                            i = null;
                        const r = new Map;

                        function s(t) {
                            const r = e.pop();
                            if ("group" === r.kind) {
                                if (null === t) {
                                    for (; e.length > 0 && "group" === e[e.length - 1].kind;) e.pop();
                                    return void s(null)
                                }
                                const n = e[e.length - 1];
                                return n.parts.push(t), void(n.index += 1)
                            }
                            if (!r.importRule) return n = !0, void(i = t);
                            o(e[e.length - 1], r.importRule, t)
                        }

                        function o(t, e, n) {
                            try {
                                let r;
                                try {
                                    r = n || _t(e)
                                } catch (t) {
                                    r = e.cssText
                                }
                                try {
                                    var i;
                                    r && (null === (i = e.styleSheet) || void 0 === i ? void 0 : i.href) && (r = Ht(r, e.styleSheet.href))
                                } catch (t) {}
                                r && t.parts.push(r), t.index += 1
                            } catch (t) {
                                s(null)
                            }
                        }

                        function a(t) {
                            var n;
                            const i = t.rules[t.index];
                            if ("sheet" === t.kind && Rt(i)) {
                                const n = r.get(i);
                                return null === n ? (t.parts.push(i.cssText), void(t.index += 1)) : n ? void e.push({
                                    kind: "sheet",
                                    sheet: n.sheet,
                                    rules: n.rules,
                                    sheetHref: n.sheetHref,
                                    index: 0,
                                    parts: [],
                                    importRule: i
                                }) : void o(t, i, null)
                            }
                            if (function(t, n) {
                                    try {
                                        if (void 0 !== j(t)) return !1;
                                        const i = Ot(t);
                                        if (null === i) return !1;
                                        const r = n.sheetHref;
                                        return e.push({
                                            kind: "group",
                                            rules: Array.from(t.cssRules),
                                            sheetHref: r,
                                            index: 0,
                                            parts: [],
                                            prelude: r ? Ht(i, r) : i,
                                            fixColons: "sheet" === n.kind && xt(t) && t.selectorText.includes(":")
                                        }), !0
                                    } catch (t) {
                                        return !1
                                    }
                                }(i, t)) return;
                            let s = null !== (n = j(i)) && void 0 !== n ? n : i.cssText;
                            "sheet" === t.kind && xt(i) && i.selectorText.includes(":") && (s = It(s)), t.parts.push(t.sheetHref ? Ht(s, t.sheetHref) : s), t.index += 1
                        }
                        return function(t) {
                            try {
                                const n = t.rules || t.cssRules;
                                if (!n) return !1;
                                ut(n);
                                let i = t.href;
                                !i && t.ownerNode && (i = t.ownerNode.baseURI);
                                const s = Array.from(n);
                                return e.push({
                                        kind: "sheet",
                                        sheet: t,
                                        rules: s,
                                        sheetHref: i,
                                        index: 0,
                                        parts: [],
                                        importRule: null
                                    }),
                                    function(t, e) {
                                        const n = [{
                                            sheet: e,
                                            rules: t,
                                            index: 0
                                        }];
                                        for (; n.length > 0;) {
                                            const t = n[n.length - 1];
                                            if (t.index >= t.rules.length) {
                                                n.pop();
                                                continue
                                            }
                                            const e = t.rules[t.index];
                                            if (t.index += 1, !Rt(e) || r.has(e)) continue;
                                            let i = null;
                                            try {
                                                i = e.styleSheet
                                            } catch (t) {
                                                r.set(e, null);
                                                continue
                                            }
                                            if (i && !n.some(t => t.sheet === i)) try {
                                                const t = i.rules || i.cssRules;
                                                if (!t) continue;
                                                ut(t);
                                                let s = i.href;
                                                !s && i.ownerNode && (s = i.ownerNode.baseURI);
                                                const o = Array.from(t);
                                                r.set(e, {
                                                    sheet: i,
                                                    rules: o,
                                                    sheetHref: s
                                                }), n.push({
                                                    sheet: i,
                                                    rules: o,
                                                    index: 0
                                                })
                                            } catch (t) {}
                                        }
                                    }(s, t), !0
                            } catch (t) {
                                return !1
                            }
                        }(t) || (n = !0), {
                            advance(t) {
                                if (n) return !0;
                                const r = U();
                                let o = t > 0 ? t : 1;
                                try {
                                    for (; !n && o > 0;) {
                                        const t = e[e.length - 1];
                                        if (t.index >= t.rules.length) {
                                            let e = null;
                                            try {
                                                if ("group" === t.kind) {
                                                    const n = t.prelude + t.parts.join("") + "}";
                                                    e = t.fixColons ? It(n) : n
                                                } else e = kt(t.parts.join(""))
                                            } catch (t) {}
                                            s(e);
                                            continue
                                        }
                                        o -= 1;
                                        try {
                                            a(t)
                                        } catch (t) {
                                            s(null)
                                        }
                                    }
                                } catch (t) {
                                    n = !0, i = null
                                } finally {
                                    ht(U() - r)
                                }
                                return n
                            },
                            text() {
                                return n ? i : null
                            },
                            remainingRules() {
                                if (n) return 0;
                                let t = 0;
                                for (const n of e) t += n.rules.length - n.index;
                                return t
                            }
                        }
                    }(o))
                } catch (t) {}
                var a;
                if (!s || !o) return vt(), null === (a = n.onUninlinable) || void 0 === a || a.call(n), null;
                const l = s;
                let u = !1;
                const c = {
                    sheet: o,
                    invalidate() {
                        u = !0
                    }
                };
                this.pendingDeferredSheets.add(c);
                let h = !1;
                return {
                    advance: e => {
                        if (h) return !0;
                        const i = U(),
                            s = V();
                        let a = !0;
                        try {
                            if (u) return h = !0, n.onInvalidatedBySheetMutation ? n.onInvalidatedBySheetMutation() : vt(), !0;
                            if (!l.advance(e)) return a = !1, !1;
                            h = !0;
                            const i = l.text();
                            if (!t.isConnected) return !0;
                            let s = null;
                            try {
                                s = t.sheet
                            } catch (t) {}
                            return s !== o ? (vt(), !0) : i ? (this.isLinkBlocked(t) || r(i), !0) : (vt(), null === (d = n.onUninlinable) || void 0 === d || d.call(n), !0);
                            var d
                        } finally {
                            a && this.pendingDeferredSheets.delete(c), J(f = U() - i, null != (v = s) ? v : q) || (st.totalMs += f, f > st.slowestSliceMs && (st.slowestSliceMs = f))
                        }
                        var f, v
                    },
                    remainingRules: () => l.remainingRules(),
                    discard: () => {
                        this.pendingDeferredSheets.delete(c)
                    }
                }
            }
            onCssomSheetMutation(t) {
                var e;
                if (!t) return;
                const n = (null !== (e = this.cssomRevisions.get(t)) && void 0 !== e ? e : 0) + 1;
                this.cssomRevisions.set(t, n);
                for (const e of this.pendingDeferredSheets) e.sheet === t && (this.pendingDeferredSheets.delete(e), e.invalidate());
                return n
            }
            isCurrentCssomMutation(t, e) {
                return !this.stopped && this.cssomRevisions.get(t) === e
            }
            inlineLinkStylesheetAfterChange(t, e) {
                this.stopped || -1 === e.currentId() || function(t, e) {
                    const n = ye(t),
                        i = me.get(t);
                    if (i) return void(i.changedLinkBaseline && (i.changedLinkBaseline.sheetAtLatestChange = n));
                    const r = {
                            sheetAtLatestChange: n
                        },
                        s = () => {
                            const e = ye(t);
                            return Boolean(e && (e !== r.sheetAtLatestChange || e.href === t.href))
                        };
                    s() ? e() : be(t, e, s, we, r)
                }(t, () => this.inlineChangedLinkStylesheet(t, e, 3))
            }
            inlineChangedLinkStylesheet(t, e, n) {
                var i;
                const r = e.currentId();
                if (this.stopped || !t.isConnected || -1 === r || this.isLinkBlocked(t)) return;
                null === (i = this.changedLinkJobs.get(t)) || void 0 === i || i.drop();
                let s = !1;
                const o = this.beginDeferredLinkInlining(t, r, {
                    emitCssText: n => this.emitCssTextMutation(t, r, n, li(e.reserializeWithoutCss())),
                    onInvalidatedBySheetMutation() {
                        s = !0
                    },
                    onUninlinable: () => this.readdAsPlainLink(t, e)
                });
                if (!o) return;
                let a = null;
                const l = () => {
                        o.discard(), null == a || a.cancel(), a = null, this.changedLinkJobs.get(t) === u && this.changedLinkJobs.delete(t)
                    },
                    u = {
                        remainingRules: () => o.remainingRules(),
                        runSlice: () => {
                            try {
                                return this.stopped || this.changedLinkJobs.get(t) !== u || -1 === e.currentId() || this.isLinkBlocked(t) ? (l(), !0) : !!o.advance(200) && (l(), !s || (n > 0 ? this.inlineChangedLinkStylesheet(t, e, n - 1) : vt(), !0))
                            } catch (t) {
                                return l(), !0
                            }
                        },
                        drop: l
                    };
                this.changedLinkJobs.set(t, u);
                const c = t => {
                    a = null;
                    let e, n = 0;
                    do {
                        e = u.runSlice(), n += 1
                    } while (!e && (t ? !t.didTimeout && t.timeRemaining() > 5 : 10 > n));
                    e || (a = xn(c))
                };
                a = xn(c)
            }
            flushChangedLinkInlining(t) {
                let e = 0;
                for (const n of this.changedLinkJobs.values()) {
                    let i = !1;
                    for (; !i;) {
                        if (Math.floor(n.remainingRules() / 200) + 1 > t - e) {
                            n.drop(), pt(1);
                            break
                        }
                        i = n.runSlice(), e += 1
                    }
                }
                return e
            }
            inlineDeferredLinkElement(t, e) {
                var n;
                null === (n = this.beginDeferredLinkInlining(t, e)) || void 0 === n || n.advance(1 / 0)
            }
            emitCssTextMutation(t, e, n, r = {}) {
                this.stopped || (this.mutationCb({
                    adds: [],
                    removes: [],
                    texts: [],
                    attributes: [{
                        id: e,
                        attributes: i(i({}, r), {}, {
                            _cssText: Lt({
                                element: t,
                                name: "_cssText",
                                value: n,
                                maskAllElementAttributes: this.maskAllElementAttributes,
                                maskAttributeFn: this.maskAttributeFn
                            })
                        })
                    }]
                }), this.linksInlinedSinceSnapshot.add(t))
            }
            readdAsPlainLink(t, e) {
                try {
                    var n, i;
                    if (this.stopped || !t.isConnected || this.isLinkBlocked(t)) return;
                    if (!this.linksInlinedSinceSnapshot.has(t) && !("_cssText" in (null !== (n = null === (i = e.lastSerialization()) || void 0 === i ? void 0 : i.attributes) && void 0 !== n ? n : {}))) return;
                    this.linksInlinedSinceSnapshot.delete(t), e.readdAsMove()
                } catch (t) {}
            }
            trackLinkElement(t) {
                this.trackedLinkElements.has(t) || (this.trackedLinkElements.add(t), this.trackStylesheetInLinkElement(t))
            }
            adoptStyleSheets(t, e) {
                if (0 === t.length) return;
                const n = this.getNode(e),
                    i = n ? n.nodeType === n.DOCUMENT_NODE ? n : n.ownerDocument : null;
                if (i && this.isBlockedDocument(i)) return;
                const r = {
                        id: e,
                        styleIds: []
                    },
                    s = [];
                for (const e of t) {
                    let t;
                    if (this.styleMirror.has(e)) t = this.styleMirror.getId(e);
                    else {
                        const n = this.styleMirror.add(e);
                        t = n;
                        const i = U();
                        try {
                            ct(() => {
                                try {
                                    const t = e.rules || e.cssRules;
                                    t && ut(t)
                                } catch (t) {}
                                s.push({
                                    styleId: n,
                                    rules: Array.from(e.rules || CSSRule, (t, n) => ({
                                        rule: Mt(t, e.href),
                                        index: n
                                    }))
                                })
                            })
                        } finally {
                            ht(U() - i)
                        }
                    }
                    r.styleIds.push(t)
                }
                s.length > 0 && (r.styles = s), this.adoptedStyleSheetCb(r)
            }
            stop() {
                this.stopped = !0, this.dropChangedLinkJobs(), ge()
            }
            dropChangedLinkJobs() {
                Array.from(this.changedLinkJobs.values()).forEach(t => t.drop())
            }
            reset() {
                this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), this.dropChangedLinkJobs(), this.linksInlinedSinceSnapshot = new WeakSet, ge({
                    keepChangedLinks: !0
                })
            }
            trackStylesheetInLinkElement(t) {}
        },
        fi = class {
            constructor() {
                gt(this, "nodeMap", new WeakMap), gt(this, "active", !1)
            }
            inOtherBuffer(t, e) {
                const n = this.nodeMap.get(t);
                return n && Array.from(n).some(t => t !== e)
            }
            add(t, e) {
                this.active || (this.active = !0, requestAnimationFrame(() => {
                    this.nodeMap = new WeakMap, this.active = !1
                })), this.nodeMap.set(t, (this.nodeMap.get(t) || new Set).add(e))
            }
            destroy() {}
        },
        vi = !1;
    try {
        if (2 !== Array.from([1], t => 2 * t)[0]) {
            var pi;
            const t = document.createElement("iframe");
            document.body.appendChild(t), Array.from = (null === (pi = t.contentWindow) || void 0 === pi ? void 0 : pi.Array.from) || Array.from, document.body.removeChild(t)
        }
    } catch (t) {
        console.debug("Unable to override Array.from", t)
    }
    var mi = new Et,
        gi = new Set([l.Mutation, l.MediaInteraction, l.StyleSheetRule, l.CanvasMutation, l.Font, l.Log, l.StyleDeclaration, l.AdoptedStyleSheet]);

    function yi(t = {}) {
        let e, n = !1,
            r = !1;
        const {
            emit: s,
            checkoutEveryNms: o,
            checkoutEveryNth: u,
            blockClass: c = "rr-block",
            blockSelector: h = null,
            ignoreClass: d = "rr-ignore",
            ignoreSelector: f = null,
            maskTextClass: v = "rr-mask",
            maskTextSelector: p = null,
            inlineStylesheet: m = !0,
            inlineStylesheetBudgetRules: g,
            maskAllInputs: y,
            maskInputOptions: b,
            slimDOMOptions: w,
            maxDepth: k,
            maskInputFn: _,
            selectMaskingFn: S,
            maskTextFn: C,
            maskAllElementAttributes: M = !1,
            maskAttributeFn: R,
            hooks: x,
            packFn: A,
            sampling: T = {},
            dataURLOptions: O = {},
            canvasResolutionScale: E,
            canvasMasking: F,
            mousemoveWait: D,
            recordDOM: L = !0,
            recordCanvas: N = !1,
            recordCrossOriginIframes: P = !1,
            recordAfter: j = ("DOMContentLoaded" === t.recordAfter ? t.recordAfter : "load"),
            userTriggeredOnInput: B = !1,
            collectFonts: W = !1,
            inlineImages: z = !1,
            plugins: U,
            keepIframeSrcFn: q = () => !1,
            ignoreCSSAttributes: H = new Set([]),
            attributeFilter: V,
            errorHandler: J
        } = t;
        ln(J);
        const Z = i({
                type: "image/webp",
                quality: .4,
                maxBase64ImageLength: 1048576
            }, O),
            Q = !P || window.parent === window,
            X = P && !h;
        let K = !1;
        if (!Q) try {
            window.parent.document && (K = !1)
        } catch (t) {
            K = !0
        }
        if (Q && !s) throw new Error("emit function is required");
        const Y = {
            blockSelector: h,
            maskTextSelector: p
        };
        for (const [t, e] of Object.entries(Y))
            if (e) try {
                document.createDocumentFragment().querySelector(e)
            } catch (n) {
                return console.error(`rrweb: not recording because ${t} "${e}" is not a valid selector in this browser`, n), void un()
            }
        if (X !== P && console.warn("rrweb: cross-origin iframes are not recorded because a blockSelector is set"), !Q && !K) return () => {};
        void 0 !== D && void 0 === T.mousemove && (T.mousemove = D), mi.reset(), ge();
        const tt = !0 === y ? {
                color: !0,
                date: !0,
                "datetime-local": !0,
                email: !0,
                month: !0,
                number: !0,
                range: !0,
                search: !0,
                tel: !0,
                text: !0,
                time: !0,
                url: !0,
                week: !0,
                textarea: !0,
                select: !0,
                password: !0,
                hidden: !0
            } : void 0 !== b ? b : {
                password: !0
            },
            et = Ie(void 0 !== w && w);
        let nt;
        ! function(t = window) {
            "NodeList" in t && !t.NodeList.prototype.forEach && (t.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in t && !t.DOMTokenList.prototype.forEach && (t.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let it = 0;
        const rt = new Map;
        let st, lt;
        const ut = t => {
            for (const e of U || []) e.eventProcessor && (t = e.eventProcessor(t));
            return A && !K && (t = A(t)), t
        };
        ui = (t, e, n) => {
            var i;
            const r = t;
            if (r.timestamp = Ne(), !(null === (i = hn[0]) || void 0 === i ? void 0 : i.isFrozen()) || r.type === a.FullSnapshot || r.type === a.IncrementalSnapshot && gi.has(r.data.source) || [...hn].forEach(t => t.unfreeze()), Q) n ? null == s || s(ut(r), e, !0) : null == s || s(ut(r), e);
            else if (K) {
                const t = {
                    type: "rrweb",
                    event: ut(r),
                    origin: window.location.origin,
                    isCheckout: e
                };
                n && (t.nonInteractive = !0), window.parent.postMessage(t, "*")
            }
            if (r.type === a.FullSnapshot) nt = r, it = 0;
            else if (r.type === a.IncrementalSnapshot) {
                if (r.data.source === l.Mutation && r.data.isAttachIframe) return;
                it++, (u && it >= u || o && r.timestamp - nt.timestamp > o) && ci(!0)
            }
        };
        const ct = t => {
                if (t.removes && t.removes.length > 0) {
                    const e = t.adds.length > 0 ? new Set(t.adds.map(t => t.node.id)) : null,
                        n = new Set;
                    if (t.adds.length > 0)
                        for (const e of t.adds) {
                            const t = mi.getNode(e.node.id);
                            t && "IFRAME" === t.nodeName && n.add(t)
                        }
                    t.removes.forEach(({
                        id: t
                    }) => {
                        if (e && e.has(t)) return;
                        const i = yt.getIframeElementById(t);
                        i && n.has(i) ? yt.forgetIframeId(t) : (null == st || st(t), yt.removeIframeById(t))
                    }), null == lt || lt(), yt.cleanupDetachedIframes()
                }
                ui({
                    type: a.IncrementalSnapshot,
                    data: i({
                        source: l.Mutation
                    }, t)
                })
            },
            ht = t => ui({
                type: a.IncrementalSnapshot,
                data: i({
                    source: l.Scroll
                }, t)
            }),
            dt = t => ui({
                type: a.IncrementalSnapshot,
                data: i({
                    source: l.CanvasMutation
                }, t)
            }),
            vt = new di({
                mutationCb: ct,
                adoptedStyleSheetCb: t => ui({
                    type: a.IncrementalSnapshot,
                    data: i({
                        source: l.AdoptedStyleSheet
                    }, t)
                }),
                maskAllElementAttributes: M,
                maskAttributeFn: R,
                blockClass: c,
                blockSelector: h
            });
        let mt = !1;
        const gt = () => {
                if (!mt) {
                    mt = !0;
                    try {
                        var t;
                        const n = null !== (t = null == e ? void 0 : e.flush()) && void 0 !== t ? t : 0;
                        vt.flushChangedLinkInlining(50 - n)
                    } finally {
                        mt = !1
                    }
                }
            },
            yt = new En({
                mirror: mi,
                mutationCb: ct,
                stylesheetManager: vt,
                recordCrossOriginIframes: X,
                wrappedEmit: ui,
                blockClass: c,
                blockSelector: h
            });
        vt.setBlockedDocumentCheck(t => yt.isBlockedDocument(t), t => mi.getNode(t));
        for (const t of U || []) t.getMirror && t.getMirror({
            nodeMirror: mi,
            crossOriginIframeMirror: yt.crossOriginIframeMirror,
            crossOriginIframeStyleMirror: yt.crossOriginIframeStyleMirror
        });
        const bt = new fi,
            wt = null == F ? void 0 : F.configured;
        hi = new ai({
            recordCanvas: N,
            mutationCb: dt,
            win: window,
            blockClass: c,
            blockSelector: h,
            mirror: mi,
            sampling: T.canvas,
            dataURLOptions: Z,
            resolutionScale: E,
            canvasMasking: F
        });
        const kt = new Pn({
            mutationCb: ct,
            scrollCb: ht,
            bypassOptions: {
                blockClass: c,
                blockSelector: h,
                maskTextClass: v,
                maskTextSelector: p,
                inlineStylesheet: m,
                maskInputOptions: tt,
                dataURLOptions: Z,
                maskTextFn: C,
                maskInputFn: _,
                selectMaskingFn: S,
                maskAllElementAttributes: M,
                maskAttributeFn: R,
                recordCanvas: N,
                canvasMaskingConfigured: wt,
                inlineImages: z,
                sampling: T,
                slimDOMOptions: et,
                maxDepth: k,
                iframeManager: yt,
                stylesheetManager: vt,
                canvasManager: hi,
                keepIframeSrcFn: q,
                processedNodeManager: bt,
                attributeFilter: V
            },
            mirror: mi
        });
        ci = (t = !1) => {
            if (L) {
                ot(g);
                try {
                    if (ui({
                            type: a.Meta,
                            data: {
                                href: window.location.href,
                                width: We(),
                                height: Be()
                            }
                        }, t), n) return;
                    null == e || e.cancel(), e = void 0, vt.reset(), kt.init(), [...hn].forEach(t => t.lock());
                    let i = null,
                        r = [];
                    try {
                        i = function(t, e) {
                            const {
                                mirror: n = new Et,
                                blockClass: i = "rr-block",
                                blockSelector: r = null,
                                maskTextClass: s = "rr-mask",
                                maskTextSelector: o = null,
                                inlineStylesheet: a = !0,
                                inlineImages: l = !1,
                                recordCanvas: u = !1,
                                canvasMaskingConfigured: c,
                                maskAllInputs: h = !1,
                                maskTextFn: d,
                                maskInputFn: f,
                                selectMaskingFn: v,
                                maskAllElementAttributes: p = !1,
                                maskAttributeFn: m,
                                slimDOM: g = !1,
                                dataURLOptions: y,
                                preserveWhiteSpace: b,
                                onSerialize: w,
                                onIframeLoad: k,
                                iframeLoadTimeout: _,
                                onIframeListenerRegistered: S,
                                onStylesheetLoad: C,
                                stylesheetLoadTimeout: M,
                                keepIframeSrcFn: I = () => !1,
                                maxDepth: R,
                                inlineStylesheetBudgetRules: x
                            } = e || {}, A = !0 === h ? {
                                color: !0,
                                date: !0,
                                "datetime-local": !0,
                                email: !0,
                                month: !0,
                                number: !0,
                                range: !0,
                                search: !0,
                                tel: !0,
                                text: !0,
                                time: !0,
                                url: !0,
                                week: !0,
                                textarea: !0,
                                select: !0,
                                password: !0,
                                hidden: !0
                            } : !1 === h ? {
                                password: !0
                            } : h, T = Ie(g);
                            ot(x);
                            try {
                                return Me(t, {
                                    doc: t,
                                    mirror: n,
                                    blockClass: i,
                                    blockSelector: r,
                                    maskTextClass: s,
                                    maskTextSelector: o,
                                    skipChild: !1,
                                    inlineStylesheet: a,
                                    maskInputOptions: A,
                                    maskTextFn: d,
                                    maskInputFn: f,
                                    selectMaskingFn: v,
                                    maskAllElementAttributes: p,
                                    maskAttributeFn: m,
                                    slimDOMOptions: T,
                                    dataURLOptions: y,
                                    inlineImages: l,
                                    recordCanvas: u,
                                    canvasMaskingConfigured: c,
                                    preserveWhiteSpace: b,
                                    onSerialize: w,
                                    onIframeLoad: k,
                                    iframeLoadTimeout: _,
                                    onIframeListenerRegistered: S,
                                    onStylesheetLoad: C,
                                    stylesheetLoadTimeout: M,
                                    keepIframeSrcFn: I,
                                    newlyAddedElement: !1,
                                    maxDepth: R
                                })
                            } finally {
                                at()
                            }
                        }(document, {
                            mirror: mi,
                            blockClass: c,
                            blockSelector: h,
                            maskTextClass: v,
                            maskTextSelector: p,
                            inlineStylesheet: m,
                            maskAllInputs: tt,
                            inlineStylesheetBudgetRules: g,
                            maskTextFn: C,
                            maskInputFn: _,
                            selectMaskingFn: S,
                            maskAllElementAttributes: M,
                            maskAttributeFn: R,
                            slimDOM: et,
                            maxDepth: k,
                            dataURLOptions: Z,
                            recordCanvas: N,
                            canvasMaskingConfigured: wt,
                            inlineImages: z,
                            onSerialize(t) {
                                Je(t, mi) && yt.addIframe(t), Ze(t, mi) && vt.trackLinkElement(t), Qe(t) && kt.addShadowRoot(I.shadowRoot(t), document)
                            },
                            onIframeLoad(t, e) {
                                yt.attachIframe(t, e), kt.observeAttachShadow(t)
                            },
                            onIframeListenerRegistered(t, e) {
                                yt.registerLoadListenerDisposer(t, e)
                            },
                            onStylesheetLoad(t, e, n) {
                                vt.attachLinkElement(t, e, n)
                            },
                            keepIframeSrcFn: q
                        })
                    } finally {
                        r = ft()
                    }
                    if (n) return;
                    if (!i) return console.warn("Failed to snapshot the document");
                    if (yn = new WeakMap, ui({
                            type: a.FullSnapshot,
                            data: {
                                node: i,
                                initialOffset: Pe(window)
                            }
                        }, t), n) return;
                    if ([...hn].forEach(t => t.unlock()), hi.onFullSnapshot(), r.length) {
                        const t = function(t, e, n) {
                            let i = !1,
                                r = null,
                                s = 0,
                                o = null;
                            const a = () => null !== o || t.length > s,
                                l = () => {
                                    const n = t[s];
                                    t[s] = null, s += 1, n && Te(() => {
                                        o = e.beginDeferredLinkInlining(n, mi.getId(n))
                                    })
                                },
                                u = () => {
                                    if (!o) return;
                                    const t = o;
                                    let e = !0;
                                    Te(() => {
                                        e = t.advance(200)
                                    }), e && (o = null)
                                },
                                c = () => {
                                    o || l(), u()
                                },
                                h = t => {
                                    if (r = null, i) return;
                                    let e = 0;
                                    do {
                                        try {
                                            c()
                                        } catch (t) {
                                            null == o || o.discard(), o = null, pt(1)
                                        }
                                        e += 1
                                    } while (!i && a() && (t ? !t.didTimeout && t.timeRemaining() > 5 : 10 > e));
                                    i || (a() ? r = xn(h) : n())
                                };
                            return r = xn(h), {
                                cancel() {
                                    i = !0, null == o || o.discard(), o = null, null == r || r.cancel(), r = null
                                },
                                flush() {
                                    if (i) return 0;
                                    i = !0, null == r || r.cancel(), r = null;
                                    let e = 0,
                                        c = 0;
                                    for (; a() && 50 > e;) {
                                        o || l();
                                        const t = o;
                                        if (t)
                                            if (Math.floor(t.remainingRules() / 200) + 1 > 50 - e) t.discard(), o = null, c += 1;
                                            else {
                                                try {
                                                    u()
                                                } catch (t) {
                                                    null == o || o.discard(), o = null, c += 1
                                                }
                                                e += 1
                                            }
                                    }
                                    if (a() || c > 0) {
                                        let e = c + (null !== o ? 1 : 0);
                                        for (let n = s; t.length > n; n++) null !== t[n] && (e += 1);
                                        pt(e), null == o || o.discard(), o = null
                                    }
                                    return n(), e
                                }
                            }
                        }(r, vt, () => {
                            e === t && (e = void 0)
                        });
                        e = t
                    }
                    X && yt.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && vt.adoptStyleSheets(document.adoptedStyleSheets, mi.getId(document))
                } finally {
                    at()
                }
            }
        };
        const _t = [];
        let St;
        try {
            St = new Nn(window, L), _t.push(xe("pagehide", () => {
                try {
                    gt()
                } catch (t) {}
                e = void 0
            }, window));
            for (const t of ["visibilitychange", "freeze", "resume"]) _t.push(xe(t, G, document));
            st = t => {
                const e = rt.get(t);
                e && (e.forEach(t => {
                    Te(t);
                    const e = _t.indexOf(t); - 1 !== e && _t.splice(e, 1)
                }), rt.delete(t))
            }, lt = () => {
                null == St || St.prune();
                for (const [t] of rt) {
                    const e = mi.getNode(t);
                    if (e) try {
                        const n = I.iframeDocument(e);
                        n && n.defaultView || null == st || st(t)
                    } catch (e) {
                        null == st || st(t)
                    } else null == st || st(t)
                }
            };
            const t = t => {
                    var e;
                    const n = {
                        mutationCb: ct,
                        mousemoveCb: (t, e) => ui({
                            type: a.IncrementalSnapshot,
                            data: {
                                source: e,
                                positions: t
                            }
                        }),
                        mouseInteractionCb: t => ui({
                            type: a.IncrementalSnapshot,
                            data: i({
                                source: l.MouseInteraction
                            }, t)
                        }),
                        scrollCb: ht,
                        viewportResizeCb: t => ui({
                            type: a.IncrementalSnapshot,
                            data: i({
                                source: l.ViewportResize
                            }, t)
                        }),
                        inputCb(t, e) {
                            const n = mi.getNode(t.id);
                            (null == n ? void 0 : n.ownerDocument) && !yt.isBlockedDocument(n.ownerDocument) && ui({
                                type: a.IncrementalSnapshot,
                                data: i({
                                    source: l.Input
                                }, t)
                            }, void 0, e)
                        },
                        mediaInteractionCb: t => ui({
                            type: a.IncrementalSnapshot,
                            data: i({
                                source: l.MediaInteraction
                            }, t)
                        }),
                        styleSheetRuleCb: t => ui({
                            type: a.IncrementalSnapshot,
                            data: i({
                                source: l.StyleSheetRule
                            }, t)
                        }),
                        styleDeclarationCb: t => ui({
                            type: a.IncrementalSnapshot,
                            data: i({
                                source: l.StyleDeclaration
                            }, t)
                        }),
                        canvasMutationCb: dt,
                        fontCb: t => ui({
                            type: a.IncrementalSnapshot,
                            data: i({
                                source: l.Font
                            }, t)
                        }),
                        selectionCb(t) {
                            ui({
                                type: a.IncrementalSnapshot,
                                data: i({
                                    source: l.Selection
                                }, t)
                            })
                        },
                        customElementCb(t) {
                            ui({
                                type: a.IncrementalSnapshot,
                                data: i({
                                    source: l.CustomElement
                                }, t)
                            })
                        },
                        blockClass: c,
                        ignoreClass: d,
                        ignoreSelector: f,
                        maskTextClass: v,
                        maskTextSelector: p,
                        maskInputOptions: tt,
                        inlineStylesheet: m,
                        sampling: T,
                        recordDOM: L,
                        recordCanvas: N,
                        canvasMaskingConfigured: wt,
                        inlineImages: z,
                        userTriggeredOnInput: B,
                        collectFonts: W,
                        doc: t,
                        maskInputFn: _,
                        selectMaskingFn: S,
                        maskTextFn: C,
                        maskAllElementAttributes: M,
                        maskAttributeFn: R,
                        keepIframeSrcFn: q,
                        blockSelector: h,
                        slimDOMOptions: et,
                        maxDepth: k,
                        dataURLOptions: Z,
                        mirror: mi,
                        iframeManager: yt,
                        stylesheetManager: vt,
                        shadowDomManager: kt,
                        processedNodeManager: bt,
                        canvasManager: hi,
                        ignoreCSSAttributes: H,
                        attributeFilter: V,
                        plugins: (null == U || null === (e = U.filter(t => t.observer)) || void 0 === e ? void 0 : e.map(t => ({
                            name: t.name,
                            observer: t.observer,
                            options: t.options,
                            callback: e => ui({
                                type: a.Plugin,
                                data: {
                                    plugin: t.name,
                                    payload: e
                                }
                            })
                        }))) || []
                    };
                    if (t !== document) {
                        for (const e of Object.keys(n)) {
                            const i = n[e];
                            e.endsWith("Cb") && "function" == typeof i && (n[e] = (...e) => {
                                yt.isBlockedDocument(t) || i(...e)
                            })
                        }
                        n.plugins = n.plugins.map(e => i(i({}, e), {}, {
                            callback(...n) {
                                yt.isBlockedDocument(t) || e.callback(...n)
                            }
                        }))
                    }
                    return cn(Mn)(n, x)
                },
                s = e => {
                    const n = e.defaultView ? null == St ? void 0 : St.observe(e.defaultView) : void 0;
                    try {
                        const i = t(e);
                        return () => Oe([() => null == i ? void 0 : i(), () => null == n ? void 0 : n()])
                    } catch (t) {
                        throw null == n || n(), t
                    }
                },
                o = new WeakMap,
                u = new WeakMap;
            yt.addLoadListener(t => {
                null == St || St.prune();
                try {
                    const e = I.iframeDocument(t),
                        n = mi.getId(t);
                    if (!e) return;
                    const i = u.get(t);
                    if (i) {
                        u.delete(t), Te(i);
                        const e = _t.indexOf(i); - 1 !== e && _t.splice(e, 1)
                    }
                    const r = o.get(e);
                    if (-1 !== n && r) {
                        if (r()) return;
                        null == st || st(n)
                    }
                    const a = s(e);
                    if ("function" == typeof a) {
                        let i = !1;
                        const r = xe("rrweb-check-iframe-observers", () => {
                            i = !0
                        }, e); - 1 !== n && o.set(e, () => {
                            i = !1;
                            const t = e.createEvent("Event");
                            return t.initEvent("rrweb-check-iframe-observers", !1, !1), e.dispatchEvent(t), i
                        });
                        const s = () => {
                            o.delete(e), r(), a()
                        };
                        if (_t.push(s), -1 !== n) {
                            let t = rt.get(n);
                            t || (t = new Set, rt.set(n, t)), t.add(s)
                        } else u.set(t, s)
                    }
                } catch (t) {
                    console.warn(t)
                }
            }), yt.addBlockedListener(t => {
                const e = u.get(t);
                if (e) {
                    u.delete(t), Te(e);
                    const n = _t.indexOf(e); - 1 !== n && _t.splice(n, 1)
                }
                null == st || st(mi.getId(t))
            }), yt.addPageHideListener(t => {
                const e = mi.getId(t);
                null == st || st(e), pn(t)
            });
            let g = -1;
            const y = t => ui({
                    type: a.Custom,
                    data: {
                        tag: "rrweb/fullscreen",
                        payload: t
                    }
                }),
                b = () => {
                    var t, e, n, i;
                    const r = document,
                        s = null !== (t = null !== (e = null !== (n = null !== (i = r.fullscreenElement) && void 0 !== i ? i : r.webkitFullscreenElement) && void 0 !== n ? n : r.mozFullScreenElement) && void 0 !== e ? e : r.msFullscreenElement) && void 0 !== t ? t : null,
                        o = s ? mi.getId(s) : -1;
                    o !== g && (-1 !== g && y({
                        id: g,
                        enter: !1
                    }), g = o, -1 !== o && y({
                        id: o,
                        enter: !0
                    }))
                },
                w = () => {
                    if (n || r) return;
                    if (r = !0, ci(), n) return;
                    const t = s(document);
                    n ? "function" == typeof t && Oe([t]) : ("function" == typeof t && _t.push(t), _t.push(xe("fullscreenchange", b)), _t.push(xe("webkitfullscreenchange", b)), _t.push(xe("mozfullscreenchange", b)), _t.push(xe("MSFullscreenChange", b)), vi = !0, St && (St.ready = !0))
                };
            ["interactive", "complete"].includes(document.readyState) ? w() : (_t.push(xe("DOMContentLoaded", () => {
                ui({
                    type: a.DomContentLoaded,
                    data: {}
                }), "DOMContentLoaded" === j && setTimeout(w, 0)
            })), _t.push(xe("load", () => {
                ui({
                    type: a.Load,
                    data: {}
                }), "load" === j && w()
            }, window)));
            const A = () => {
                if (null == St || St.beforeStop(), !n) {
                    n = !0;
                    try {
                        gt()
                    } catch (t) {}
                    e = void 0, vt.stop(), Oe(_t), bt.destroy(), yt.removeLoadListener(), yt.destroy(), rt.clear(), kt.reset(), mi.reset(), vi = !1, un(), null == St || St.stop()
                }
            };
            return St && function(t, e) {
                $n.set(t, e)
            }(A, St), A
        } catch (t) {
            n = !0, Oe(_t), null == St || St.stop(), console.warn(t)
        }
    }
    yi.withStyleRuleSourceHandoff = function(t, e) {
        const n = $n.get(t);
        if (!n || n.stopped || An !== n || Tn) return Ln(), void e(() => {});
        const i = {
            previous: n,
            next: void 0,
            valid: !0,
            stopStarted: !1,
            stopCompleted: !1,
            retained: new Set
        };
        Tn = i;
        try {
            e(() => {
                Tn === i && Ln()
            })
        } finally {
            var r;
            (null === (r = i.next) || void 0 === r ? void 0 : r.ready) || Ln();
            for (const t of i.retained) 0 === t.owners && Dn(t);
            i.retained.clear(), Tn === i && (Tn = void 0)
        }
    }, yi.addCustomEvent = (t, e) => {
        if (!vi) throw new Error("please add custom event after start recording");
        ui({
            type: a.Custom,
            data: {
                tag: t,
                payload: e
            }
        })
    }, yi.freezePage = () => {
        [...hn].forEach(t => t.freeze())
    }, yi.takeFullSnapshot = t => {
        if (!vi) throw new Error("please take full snapshot after start recording");
        ci(t)
    }, yi.isRecording = () => vi, yi.supportsSelectMasking = !0, yi.mirror = mi, Date, Date, Object.values({
        process_person_profile: "$process_person_profile",
        cookieless_mode: "$cookieless_mode",
        disable_skew_correction: "$ignore_sent_at",
        product_tour_id: "$product_tour_id"
    });
    var bi = Object.create(null);

    function wi(t) {
        return wi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        } : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }, wi(t)
    }

    function ki(t, e, n) {
        return (e = function(t) {
            var e = function(t) {
                if ("object" != wi(t) || !t) return t;
                var e = t[Symbol.toPrimitive];
                if (void 0 !== e) {
                    var n = e.call(t, "string");
                    if ("object" != wi(n)) return n;
                    throw new TypeError("@@toPrimitive must return a primitive value.")
                }
                return String(t)
            }(t);
            return "symbol" == wi(e) ? e : e + ""
        }(e)) in t ? Object.defineProperty(t, e, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : t[e] = n, t
    }
    bi.Node = Object.create(null), bi.ShadowRoot = Object.create(null), bi.MutationObserver = Object.create(null), bi.Element = Object.create(null);
    var _i = class {
            constructor(t) {
                ki(this, "fileName", void 0), ki(this, "functionName", void 0), ki(this, "lineNumber", void 0), ki(this, "columnNumber", void 0), this.fileName = t.fileName || "", this.functionName = t.functionName || "", this.lineNumber = t.lineNumber, this.columnNumber = t.columnNumber
            }
            toString() {
                const t = this.lineNumber || "",
                    e = this.columnNumber || "";
                return this.functionName ? `${this.functionName} (${this.fileName}:${t}:${e})` : `${this.fileName}:${t}:${e}`
            }
        },
        Si = /(^|@)\S+:\d+/,
        Ci = /^\s*at .*(\S+:\d+|\(native\))/m,
        Mi = /^(eval@)?(\[native code])?$/,
        Ii = {
            parse(t) {
                return t ? void 0 !== t.stacktrace || void 0 !== t["opera#sourceloc"] ? this.parseOpera(t) : t.stack && t.stack.match(Ci) ? this.parseV8OrIE(t) : t.stack ? this.parseFFOrSafari(t) : [] : []
            },
            extractLocation(t) {
                if (-1 === t.indexOf(":")) return [t];
                const e = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(t.replace(/[()]/g, ""));
                if (!e) throw new Error(`Cannot parse given url: ${t}`);
                return [e[1], e[2] || void 0, e[3] || void 0]
            },
            parseV8OrIE(t) {
                return t.stack.split("\n").filter(function(t) {
                    return !!t.match(Ci)
                }, this).map(function(t) {
                    t.indexOf("(eval ") > -1 && (t = t.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
                    let e = t.replace(/^\s+/, "").replace(/\(eval code/g, "(");
                    const n = e.match(/ (\((.+):(\d+):(\d+)\)$)/);
                    e = n ? e.replace(n[0], "") : e;
                    const i = e.split(/\s+/).slice(1),
                        r = this.extractLocation(n ? n[1] : i.pop());
                    return new _i({
                        functionName: i.join(" ") || void 0,
                        fileName: ["eval", "<anonymous>"].indexOf(r[0]) > -1 ? void 0 : r[0],
                        lineNumber: r[1],
                        columnNumber: r[2]
                    })
                }, this)
            },
            parseFFOrSafari(t) {
                return t.stack.split("\n").filter(function(t) {
                    return !t.match(Mi)
                }, this).map(function(t) {
                    if (t.indexOf(" > eval") > -1 && (t = t.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === t.indexOf("@") && -1 === t.indexOf(":")) return new _i({
                        functionName: t
                    }); {
                        const e = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                            n = t.match(e),
                            i = n && n[1] ? n[1] : void 0,
                            r = this.extractLocation(t.replace(e, ""));
                        return new _i({
                            functionName: i,
                            fileName: r[0],
                            lineNumber: r[1],
                            columnNumber: r[2]
                        })
                    }
                }, this)
            },
            parseOpera(t) {
                return !t.stacktrace || t.message.indexOf("\n") > -1 && t.message.split("\n").length > t.stacktrace.split("\n").length ? this.parseOpera9(t) : t.stack ? this.parseOpera11(t) : this.parseOpera10(t)
            },
            parseOpera9(t) {
                const e = /Line (\d+).*script (?:in )?(\S+)/i,
                    n = t.message.split("\n"),
                    i = [];
                for (let t = 2, r = n.length; r > t; t += 2) {
                    const r = e.exec(n[t]);
                    r && i.push(new _i({
                        fileName: r[2],
                        lineNumber: parseFloat(r[1])
                    }))
                }
                return i
            },
            parseOpera10(t) {
                const e = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
                    n = t.stacktrace.split("\n"),
                    i = [];
                for (let t = 0, r = n.length; r > t; t += 2) {
                    const r = e.exec(n[t]);
                    r && i.push(new _i({
                        functionName: r[3] || void 0,
                        fileName: r[2],
                        lineNumber: parseFloat(r[1])
                    }))
                }
                return i
            },
            parseOpera11(t) {
                return t.stack.split("\n").filter(function(t) {
                    return !!t.match(Si) && !t.match(/^Error created at/)
                }, this).map(function(t) {
                    const e = t.split("@"),
                        n = this.extractLocation(e.pop());
                    return new _i({
                        functionName: (e.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                        fileName: n[0],
                        lineNumber: n[1],
                        columnNumber: n[2]
                    })
                }, this)
            }
        };

    function Ri(t) {
        if (!t || !t.outerHTML) return "";
        let e = "";
        for (; t.parentElement;) {
            let n = t.localName;
            if (!n) break;
            n = n.toLowerCase();
            const i = t.parentElement,
                r = [];
            if (i.children && i.children.length > 0)
                for (let t = 0; i.children.length > t; t++) {
                    const e = i.children[t];
                    e.localName && e.localName.toLowerCase && e.localName.toLowerCase() === n && r.push(e)
                }
            r.length > 1 && (n += `:eq(${r.indexOf(t)})`), e = n + (e ? ">" + e : ""), t = i
        }
        return e
    }

    function xi(t) {
        return Array.isArray(t)
    }

    function Ai(t) {
        return "object" == typeof t && null !== t && !xi(t)
    }

    function Ti(t, e) {
        if (0 === e) return !0;
        const n = Object.keys(t);
        for (const i of n)
            if (Ai(t[i]) && Ti(t[i], e - 1)) return !0;
        return !1
    }

    function Oi(t, e) {
        const n = {
            numOfKeysLimit: 50,
            depthOfLimit: 4
        };
        Object.assign(n, e);
        const i = [],
            r = [];
        return JSON.stringify(t, function(t, e) {
            if (i.length > 0) {
                const n = i.indexOf(this);
                ~n ? i.splice(n + 1) : i.push(this), ~n ? r.splice(n, 1 / 0, t) : r.push(t), ~i.indexOf(e) && (e = i[0] === e ? "[Circular ~]" : "[Circular ~." + r.slice(0, i.indexOf(e)).join(".") + "]")
            } else i.push(e);
            if (null === e) return e;
            if (void 0 === e) return "undefined";
            if (Ai(s = e) && Object.keys(s).length > n.numOfKeysLimit || "function" == typeof s || Ai(s) && Ti(s, n.depthOfLimit)) return function(t) {
                let e = t.toString();
                return n.stringLengthLimit && e.length > n.stringLengthLimit && (e = `${e.slice(0,n.stringLengthLimit)}...`), e
            }(e);
            var s;
            if ("bigint" == typeof e) return e.toString() + "n";
            if (e instanceof Event) {
                const t = {};
                for (const n in e) {
                    const i = e[n];
                    t[n] = xi(i) ? Ri(i.length ? i[0] : null) : i
                }
                return t
            }
            return e instanceof Node ? e instanceof HTMLElement ? e ? e.outerHTML : "" : e.nodeName : e instanceof Error ? e.stack ? e.stack + "\nEnd of stack for Error object" : e.name + ": " + e.message : e
        })
    }
    var Ei = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
    };

    function Fi(t, e, n) {
        const i = n ? Object.assign({}, Ei, n) : Ei,
            r = i.logger;
        if (!r) return () => {};
        let s;
        s = "string" == typeof r ? e[r] : r;
        let o = 0,
            a = !1,
            l = !0;
        const u = [];
        if (i.level.includes("error")) {
            const n = e => {
                const n = e.message;
                t({
                    level: "error",
                    trace: Ii.parse(e.error).map(t => t.toString()),
                    payload: [Oi(n, i.stringifyOptions)]
                })
            };
            e.addEventListener("error", n), u.push(() => {
                e.removeEventListener("error", n)
            });
            const r = e => {
                let n, r;
                e.reason instanceof Error ? (n = e.reason, r = [Oi(`Uncaught (in promise) ${n.name}: ${n.message}`, i.stringifyOptions)]) : (n = new Error, r = [Oi("Uncaught (in promise)", i.stringifyOptions), Oi(e.reason, i.stringifyOptions)]), t({
                    level: "error",
                    trace: Ii.parse(n).map(t => t.toString()),
                    payload: r
                })
            };
            e.addEventListener("unhandledrejection", r), u.push(() => {
                e.removeEventListener("unhandledrejection", r)
            })
        }
        for (const t of i.level) u.push(c(s, t));
        return () => {
            l = !1, u.forEach(t => t())
        };

        function c(e, n) {
            return e[n] ? function(r, s) {
                try {
                    if (!(s in r)) return () => {};
                    const u = r[s],
                        c = {
                            next: u
                        },
                        h = (r => (...s) => {
                            if (r.apply(e, s), l && !("assert" === n && s[0] || a)) {
                                a = !0;
                                try {
                                    const e = Ii.parse(new Error).map(t => t.toString()).splice(1),
                                        r = ("assert" === n ? s.slice(1) : s).map(t => Oi(t, i.stringifyOptions));
                                    o++, i.lengthThreshold > o ? t({
                                        level: n,
                                        trace: e,
                                        payload: r
                                    }) : o === i.lengthThreshold && t({
                                        level: "warn",
                                        trace: [],
                                        payload: [Oi("The number of log records reached the threshold.")]
                                    })
                                } catch (t) {
                                    r.apply(e, ["rrweb logger error:", t, ...s])
                                } finally {
                                    a = !1
                                }
                            }
                        })(function(...t) {
                            return c.next.apply(this, t)
                        });
                    return "function" == typeof h && (h.prototype = h.prototype || {}, Object.defineProperties(h, {
                        __rrweb_original__: {
                            enumerable: !1,
                            value: u
                        },
                        __rrweb_layer__: {
                            enumerable: !1,
                            value: c
                        }
                    })), r[s] = h, () => {
                        if (r[s] === h) return void(r[s] = c.next);
                        const t = t => {
                            var e;
                            return "function" == typeof t ? null !== (e = t.__rrweb_layer__) && void 0 !== e ? e : t.__posthog_layer__ : void 0
                        };
                        let e = r[s],
                            n = t(e);
                        for (; n;) {
                            if (n.next === h) return void(n.next = c.next);
                            e = n.next, n = t(e)
                        }
                    }
                } catch (t) {
                    return () => {}
                }
            }(e, n) : () => {}
        }
    }
    const $i = "u" > typeof window ? window : void 0,
        Di = "u" > typeof globalThis ? globalThis : $i,
        Li = null == Di ? void 0 : Di.document,
        Ni = null == Di ? void 0 : Di.location;
    null != Di && Di.XMLHttpRequest && new Di.XMLHttpRequest;
    const Pi = "undefined" != typeof globalThis ? globalThis : $i;
    Pi && "undefined" == typeof self && (Pi.self = Pi), Pi && "undefined" == typeof File && (Pi.File = function() {});
    const ji = null != $i ? $i : {},
        Bi = Object.prototype,
        Wi = Bi.hasOwnProperty,
        zi = Bi.toString,
        Ui = Array.isArray || function(t) {
            return "[object Array]" === zi.call(t)
        },
        qi = t => "function" == typeof t,
        Hi = t => t === Object(t) && !Ui(t),
        Gi = t => void 0 === t,
        Vi = t => "[object String]" == zi.call(t),
        Ji = t => null === t,
        Zi = t => Gi(t) || Ji(t),
        Qi = t => "[object Number]" == zi.call(t) && t == t,
        Xi = t => "[object Boolean]" === zi.call(t),
        Ki = t => t instanceof FormData;

    function Yi(t, e, n, i, r) {
        return e > n && (i.warn("min cannot be greater than max."), e = n), Qi(t) ? t > n ? (i.warn(" cannot be  greater than max: " + n + ". Using max value instead."), n) : e > t ? (i.warn(" cannot be less than min: " + e + ". Using min value instead."), e) : t : (i.warn(" must be a number. using max or fallback. max: " + n + ", fallback: " + r), Yi(null != r ? r : n, e, n, i))
    }
    var tr = class {
        constructor(t) {
            this.C = {}, this.I = t.I, this.A = Yi(t.bucketSize, 0, 100, t.R), this.O = Yi(t.refillRate, 0, this.A, t.R), this.$ = Yi(t.refillInterval, 0, 864e5, t.R)
        }
        F(t, e) {
            const n = Math.floor((e - t.lastAccess) / this.$);
            n > 0 && (t.tokens = Math.min(t.tokens + n * this.O, this.A), t.lastAccess = t.lastAccess + n * this.$)
        }
        consumeRateLimit(t) {
            var e;
            const n = Date.now(),
                i = String(t);
            let r = this.C[i];
            return r ? this.F(r, n) : (r = {
                tokens: this.A,
                lastAccess: n
            }, this.C[i] = r), 0 === r.tokens || (r.tokens--, 0 === r.tokens && (null === (e = this.I) || void 0 === e || e.call(this, t)), 0 === r.tokens)
        }
        stop() {
            this.C = {}
        }
    };

    function er(t) {
        return t ? t.split("#")[0] : t
    }
    const nr = "NativeGzipValidationError";
    let ir;
    const rr = t => {
        throw function(t, e) {
            const n = new Error(e);
            try {
                Object.defineProperty(n, "name", {
                    value: t,
                    writable: !0,
                    enumerable: !0,
                    configurable: !0
                })
            } catch (t) {}
            return n
        }(nr, `Native gzip produced invalid output: ${t}`)
    };
    let sr = 0,
        or = !1;
    const ar = (lr = s(function*(t, e) {
        18 > t.size && rr("too-short");
        const n = new Uint8Array(yield t.slice(0, 10).arrayBuffer());
        var i;
        (2 > (i = n).length || 31 !== i[0] || 139 !== i[1] || 8 !== n[2]) && rr("invalid-header");
        const r = new DataView(yield t.slice(t.size - 8).arrayBuffer()),
            s = e.length >>> 0;
        r.getUint32(4, !0) !== s && rr("invalid-size"), (or || 3 > sr) && (r.getUint32(0, !0) !== (t => {
            const e = (() => {
                if (ir) return ir;
                ir = [];
                for (let t = 0; 256 > t; t++) {
                    let e = t;
                    for (let t = 0; 8 > t; t++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
                    ir[t] = e >>> 0
                }
                return ir
            })();
            let n = 4294967295;
            for (let i = 0; t.length > i; i++) n = e[255 & (n ^ t[i])] ^ n >>> 8;
            return (4294967295 ^ n) >>> 0
        })(e) && (or = !0, rr("invalid-crc")), sr++)
    }), function(t, e) {
        return lr.apply(this, arguments)
    });
    var lr;

    function ur() {
        return ur = s(function*(t, e = !0, n) {
            try {
                const e = (new TextEncoder).encode(t),
                    n = new globalThis.CompressionStream("gzip"),
                    r = n.writable.getWriter(),
                    o = r.write(e).then(() => r.close()).catch((i = s(function*(t) {
                        try {
                            yield r.abort(t)
                        } catch (t) {}
                        throw t
                    }), function(t) {
                        return i.apply(this, arguments)
                    })),
                    a = new Response(n.readable).blob(),
                    [l] = yield Promise.all([a, o]);
                return yield ar(l, e), l
            } catch (t) {
                if (null == n ? void 0 : n.rethrow) throw t;
                return e && console.error("Failed to gzip compress data", t), null
            }
            var i
        }), ur.apply(this, arguments)
    }
    const cr = "0.16.0",
        hr = {
            DEBUG: !1,
            LIB_VERSION: cr,
            LIB_NAME: "browser-common",
            JS_SDK_VERSION: cr
        },
        dr = (t, {
            debugEnabled: e
        } = {}) => {
            const n = {
                N(n, ...i) {
                    let r;
                    try {
                        r = typeof window > "u" ? void 0 : window
                    } catch (t) {
                        return
                    }
                    r && (hr.DEBUG || r.POSTHOG_DEBUG || e) && !Gi(r.console) && r.console && ("__rrweb_original__" in r.console[n] ? r.console[n].__rrweb_original__ : r.console[n])(t, ...i)
                },
                debug(...t) {
                    n.N("debug", ...t)
                },
                info(...t) {
                    n.N("log", ...t)
                },
                warn(...t) {
                    n.N("warn", ...t)
                },
                error(...t) {
                    n.N("error", ...t)
                },
                critical(...e) {
                    console.error(t, ...e)
                },
                uninitializedWarning(t) {
                    n.error(`You must initialize PostHog before calling ${t}`)
                },
                createLogger: (e, n) => dr(`${t} ${e}`, n)
            };
            return n
        },
        fr = dr("[PostHog.js]"),
        vr = (t, e) => fr.createLogger(t, e);

    function pr(t, e) {
        if (!Zi(t))
            if (Ui(t)) t.forEach(e);
            else if (Ki(t)) t.forEach((t, n) => e(t, n));
        else
            for (const n in t) Wi.call(t, n) && e(t[n], n)
    }

    function mr(t, e, n, i) {
        const {
            capture: r = !1,
            passive: s = !0
        } = null != i ? i : {};
        null == t || t.addEventListener(e, n, {
            capture: r,
            passive: s
        })
    }
    const gr = t => {
            const e = typeof document > "u" ? void 0 : document,
                n = null == e ? void 0 : e.createElement("a");
            return Gi(n) ? null : (n.href = t, n)
        },
        yr = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx"],
        br = ["ScCid", "SsCid"],
        wr = (() => [...yr, ...br, "sscid"])(),
        kr = ["localhost", "127.0.0.1"],
        _r = () => {},
        Sr = t => {
            var e;
            if ("function" == typeof t) return null !== (e = t.__posthog_layer__) && void 0 !== e ? e : t.__rrweb_layer__
        };

    function Cr(t, e, n) {
        try {
            if (!(e in t)) return _r;
            const i = {
                    next: t[e]
                },
                r = n(function(...t) {
                    return i.next.apply(this, t)
                });
            return "function" == typeof r && (r.prototype = r.prototype || {}, Object.defineProperties(r, {
                __posthog_wrapped__: {
                    enumerable: !1,
                    value: !0
                },
                __posthog_layer__: {
                    enumerable: !1,
                    value: i
                }
            })), t[e] = r, () => {
                if (t[e] === r) return void(t[e] = i.next);
                let n = t[e],
                    s = Sr(n);
                for (; s;) {
                    if (s.next === r) return void(s.next = i.next);
                    n = s.next, s = Sr(n)
                }
            }
        } catch (t) {
            return _r
        }
    }

    function Mr(t, e) {
        var n;
        const i = function(t) {
                try {
                    return "string" == typeof t ? new URL(t).hostname : "url" in t ? new URL(t.url).hostname : t.hostname
                } catch (t) {
                    return null
                }
            }(t),
            r = {
                hostname: i,
                isHostDenied: !1
            };
        if (!(null === (n = e.payloadHostDenyList) || void 0 === n ? void 0 : n.length) || !(null == i ? void 0 : i.trim().length)) return r;
        for (const t of e.payloadHostDenyList)
            if (i.endsWith(t)) return {
                hostname: i,
                isHostDenied: !0
            };
        return r
    }

    function Ir(t) {
        var e;
        const n = typeof window > "u" ? void 0 : window,
            i = null == n || null === (e = n.location) || void 0 === e ? void 0 : e.href;
        return Gi(i) ? void 0 : function(t, e) {
            var n;
            const i = null == t || null === (n = t.config) || void 0 === n ? void 0 : n.get_current_url;
            if (!qi(i)) return e;
            try {
                const t = i(e);
                return Vi(t) && t ? t : e
            } catch (t) {
                return fr.error("Error in get_current_url, falling back to window.location.href", t), e
            }
        }(t, i)
    }
    const Rr = "$stored_person_properties",
        xr = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Ar = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Tr = [16, 15, 14, 13],
        Or = /[0-9][0-9\s-]*[0-9]/g,
        Er = /([\s-]+)/,
        Fr = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        $r = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Dr = /[0-9A-Za-z_]/;

    function Lr(t) {
        let e = 0,
            n = !1;
        for (let i = t.length - 1; i >= 0; i--) {
            let r = t.charCodeAt(i) - 48;
            n && (r *= 2, r > 9 && (r -= 9)), e += r, n = !n
        }
        return e % 10 == 0
    }

    function Nr(t, e, n) {
        if (n - e > 36) return !1;
        const i = Math.max(0, e - 36),
            r = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
            s = t.slice(i, n + 36);
        let o;
        for (; o = r.exec(s);) {
            const t = i + o.index;
            if (e >= t && t + 36 >= n) return !0;
            r.lastIndex = o.index + 1
        }
        return !1
    }

    function Pr(t) {
        return /[%+]/.test(t) ? Wr(t.replace(/\+/g, " ")) : t
    }
    const jr = "(?:%[89ab][0-9a-f])",
        Br = new RegExp(["%[0-7][0-9a-f]", `%c[2-9a-f]${jr}`, `%d[0-9a-f]${jr}`, `%e0%[ab][0-9a-f]${jr}`, `%e[1-9a-cef]${jr}{2}`, `%ed%[89][0-9a-f]${jr}`, `%f0%[9ab][0-9a-f]${jr}{2}`, `%f[1-3]${jr}{3}`, `%f4%8[0-9a-f]${jr}{2}`].join("|"), "gi");

    function Wr(t) {
        return t.replace(Br, decodeURIComponent)
    }
    const zr = t => {
        return xr.test(t.replace(/[- ]/g, "")) || function(t) {
            return t.replace(Or, (e, n) => {
                const i = n + e.length,
                    r = e.split(Er);
                let s = -1,
                    o = "";
                for (let e = 0; r.length > e; e++) {
                    if (e % 2 == 0) {
                        let o = "";
                        const a = Math.min(r.length, e + 10);
                        for (let l = e; a > l && 16 > o.length; l += 2) o += r[l], xr.test(o) && Lr(o) && !Nr(t, n, i) && (s = Math.max(s, l))
                    }
                    e > s && (o += r[e])
                }
                return o
            })
        }(e = t) !== e;
        var e
    };
    const Ur = 1e6;

    function qr(t) {
        var e;
        return Math.min(Ur, null !== (e = t.payloadSizeLimitBytes) && void 0 !== e ? e : Ur)
    }
    const Hr = {
            initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
            maskRequestFn: t => t,
            recordHeaders: !1,
            recordBody: !1,
            recordInitialRequests: !1,
            recordPerformance: !1,
            performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
            payloadSizeLimitBytes: Ur,
            payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
            streamNetworkBody: !1
        },
        Gr = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Vr = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Jr = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Zr = t => {
            Zi(t) || pr(Object.keys(t), e => {
                (t => {
                    const e = t.toLowerCase();
                    return Gr.includes(e) || Jr.some(t => e.includes(t))
                })(e) && (t[e] = "redacted")
            })
        },
        Qr = ["/s/", "/e/", "/i/"];

    function Xr(t, e, n, i) {
        if (Zi(t)) return t;
        let r = (null == e ? void 0 : e["content-length"]) || function(t) {
            return new Blob([t]).size
        }(t);
        return Vi(r) && (r = parseInt(r)), r > n ? `[SessionRecording] ${i} body too large to record (${r} bytes)` : t
    }

    function Kr(t, e) {
        if (Zi(t)) return t;
        let n = t;
        return function(t, e = !0) {
            if (Zi(t)) return !1;
            if (Vi(t)) {
                if (e && t.length > 1e5) return !1;
                let n;
                if (t = t.trim(), n = e ? zr(t) || function(t) {
                        let e = t;
                        for (let n = 0;; n++) {
                            const i = Pr(e);
                            if (i === e) return !1;
                            if (n > 0 && Wr(e) !== e && (n >= 4 || t.length > 4096)) return !0;
                            if (zr(i)) return !0;
                            e = i
                        }
                    }(t) : function(t) {
                        let e;
                        for (Ar.lastIndex = 0; e = Ar.exec(t);) {
                            const t = e[2];
                            if (!t) continue;
                            const n = t.replace(/[- ]/g, "");
                            for (let t = 0; n.length > t; t++)
                                for (const e of Tr) {
                                    const i = t + e;
                                    if (n.length >= i) {
                                        const e = n.slice(t, i);
                                        if (xr.test(e) && Lr(e)) return !0
                                    }
                                }
                        }
                        return !1
                    }(t), n) return !1;
                if (e ? Fr.test(t) : function(t) {
                        let e;
                        for ($r.lastIndex = 0; e = $r.exec(t);) {
                            const t = e[1],
                                n = e[3];
                            if (!(t && n && Dr.test(t) && Dr.test(n))) return !0
                        }
                        return !1
                    }(t)) return !1
            }
            return !0
        }(n, !1) || (n = "[SessionRecording] " + e + " body redacted"), pr(Vr, t => {
            (null == n ? void 0 : n.length) && -1 !== (null == n ? void 0 : n.indexOf(t)) && (n = "[SessionRecording] " + e + " body redacted as might contain: " + t)
        }), n
    }
    const Yr = new WeakSet,
        ts = vr("[Recorder]"),
        es = t => "navigation" === t.entryType,
        ns = t => "resource" === t.entryType,
        is = () => {};

    function rs(t, e) {
        var n;
        return es(e) && "complete" === (null === (n = t.document) || void 0 === n ? void 0 : n.readyState) && e.loadEventEnd > 0
    }

    function ss(t, e) {
        return e.recordInitialRequests ? t.performance.getEntries().filter(n => rs(t, n) || ns(n) && e.initiatorTypes.includes(n.initiatorType)) : e.performanceEntryTypeToObserve.includes("navigation") ? function(t) {
            var e;
            return "complete" !== (null === (e = t.document) || void 0 === e ? void 0 : e.readyState) ? [] : t.performance.getEntriesByType("navigation").filter(e => rs(t, e))
        }(t) : []
    }

    function os(t, e) {
        return !!e && (Xi(e) || e[t])
    }

    function as(t) {
        if (typeof Request > "u") return !1;
        if (t instanceof Request) return !0;
        try {
            return "[object Request]" === {}.toString.call(t)
        } catch (t) {
            return !1
        }
    }
    const ls = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

    function us({
        type: t,
        recordBody: e,
        headers: n,
        url: i
    }) {
        function r(t) {
            const e = Object.keys(n).find(t => "content-type" === t.toLowerCase()),
                i = e && n[e];
            return t.some(t => null == i ? void 0 : i.toLowerCase().includes(t))
        }
        if (!e) return !1;
        if (function t(e) {
                try {
                    return "string" == typeof e ? e.startsWith("blob:") : e instanceof URL ? "blob:" === e.protocol : !!as(e) && t(e.url)
                } catch (t) {
                    return !1
                }
            }(i)) return !1;
        if (r(ls)) return !1;
        if (Xi(e)) return !0;
        if (Ui(e)) return r(e);
        const s = e[t];
        return Xi(s) ? s : r(s)
    }

    function cs(t, e, n, i, r) {
        return hs.apply(this, arguments)
    }

    function hs() {
        return hs = s(function*(t, e, n, i, r, s = 0) {
            if (s > 10) return ts.warn("Failed to get performance entry for request", {
                url: n,
                initiatorType: e
            }), null;
            const o = function(t, e) {
                for (let n = t.length - 1; n >= 0; n -= 1)
                    if (e(t[n])) return t[n]
            }(t.performance.getEntriesByName(n), t => ns(t) && t.initiatorType === e && (Gi(i) || t.startTime >= i) && (Gi(r) || r >= t.startTime));
            return o || (yield new Promise(t => setTimeout(t, 50 * s)), cs(t, e, n, i, r, s + 1))
        }), hs.apply(this, arguments)
    }

    function ds({
        body: t,
        options: e,
        url: n
    }) {
        if (Zi(t)) return null;
        const {
            hostname: i,
            isHostDenied: r
        } = Mr(n, e);
        if (r) return i + " is in deny list";
        if (Vi(t)) return t;
        if ((t => "u" > typeof Document && t instanceof Document)(t)) return t.textContent;
        if (Ki(t)) return function(t, e = "&") {
            let n, i;
            const r = [];
            return pr(t, function(t, e) {
                Gi(t) || Gi(e) || "undefined" === e || (n = encodeURIComponent((t => t instanceof File)(t) ? t.name : t.toString()), i = encodeURIComponent(e), r[r.length] = i + "=" + n)
            }), r.join(e)
        }(t);
        if (Hi(t)) try {
            return JSON.stringify(t)
        } catch (t) {
            return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(t)
    }
    const fs = t => !Ji(t) && ("navigation" === t.entryType || "resource" === t.entryType);

    function vs(t, {
        entry: e,
        method: n,
        status: r,
        networkRequest: s,
        isInitial: o,
        start: a,
        end: l,
        url: u,
        initiatorType: c
    }) {
        a = e ? e.startTime : a, l = e ? e.responseEnd : l;
        const h = Math.floor(Date.now() - t.performance.now()),
            d = Math.floor(h + (a || 0)),
            f = [i(i({}, e ? JSON.parse(JSON.stringify(e.toJSON())) : {
                name: u
            }), {}, {
                startTime: Gi(a) ? void 0 : Math.round(a),
                endTime: Gi(l) ? void 0 : Math.round(l),
                timeOrigin: h,
                timestamp: d,
                method: n,
                initiatorType: c || (e ? e.initiatorType : void 0),
                status: r,
                requestHeaders: s.requestHeaders,
                requestBody: s.requestBody,
                responseHeaders: s.responseHeaders,
                responseBody: s.responseBody,
                isInitial: o
            })];
        if (fs(e))
            for (const t of e.serverTiming || []) f.push({
                timeOrigin: h,
                timestamp: d,
                startTime: Math.round(e.startTime),
                name: t.name,
                duration: t.duration,
                entryType: "serverTiming"
            });
        return f
    }
    const ps = ["video/", "audio/"];

    function ms(t) {
        return Hi(t) && qi(t.getReader) && qi(t.tee)
    }
    const gs = "[SessionReplay] Timeout while trying to read body",
        ys = "[SessionReplay] Failed to read body";

    function bs(t) {
        return `${ys}: ${t}`
    }

    function ws(t) {
        return `[SessionReplay] Body too large to record (> ${t} bytes)`
    }

    function ks(t, e) {
        if (!e.streamNetworkBody) return function(t) {
            return new Promise(e => {
                const n = setTimeout(() => e(gs), 500);
                try {
                    t.clone().text().then(t => e(t), t => e(bs(t))).finally(() => clearTimeout(n))
                } catch (t) {
                    clearTimeout(n), e(ys)
                }
            })
        }(t);
        const n = qr(e);
        return function(t, e) {
            try {
                var n, i;
                const r = null === (n = t.headers) || void 0 === n || null === (i = n.get) || void 0 === i ? void 0 : i.call(n, "content-length");
                if (!r) return !1;
                const s = parseInt(r, 10);
                return Number.isFinite(s) && s > e
            } catch (t) {
                return !1
            }
        }(t, n) ? Promise.resolve(ws(n)) : function(t, e) {
            return new Promise(n => {
                let i, r = !1;

                function s() {
                    try {
                        null == i || i.cancel().catch(() => {})
                    } catch (t) {}
                }

                function o(t) {
                    r || (r = !0, clearTimeout(a), s(), n(t))
                }
                const a = setTimeout(() => o(gs), 500);
                let l;
                try {
                    l = t.clone()
                } catch (t) {
                    return void o(ys)
                }
                const u = l.body;
                if (!ms(u) || typeof TextDecoder > "u") {
                    try {
                        l.text().then(t => o(t), t => o(bs(t)))
                    } catch (t) {
                        o(ys)
                    }
                    return
                }
                try {
                    i = u.getReader()
                } catch (t) {
                    return void o(ys)
                }
                const c = [];
                let h = 0;
                ! function t() {
                    i.read().then(({
                        done: n,
                        value: i
                    }) => {
                        if (r) s();
                        else if (n) o((new TextDecoder).decode(function(t, e) {
                            const n = new Uint8Array(e);
                            let i = 0;
                            for (const e of t) n.set(e, i), i += e.byteLength;
                            return n
                        }(c, h)));
                        else {
                            if (i) {
                                if (h + i.byteLength > e) return void o(ws(e));
                                h += i.byteLength, c.push(i)
                            }
                            t()
                        }
                    }, t => o(bs(t)))
                }()
            })
        }(t, n)
    }

    function _s(t) {
        return Ss.apply(this, arguments)
    }

    function Ss() {
        return (Ss = s(function*({
            r: t,
            options: e,
            url: n
        }) {
            const {
                hostname: i,
                isHostDenied: r
            } = Mr(n, e);
            return r ? Promise.resolve(i + " is in deny list") : ks(t, e)
        })).apply(this, arguments)
    }

    function Cs(t) {
        return Ms.apply(this, arguments)
    }

    function Ms() {
        return (Ms = s(function*({
            r: t,
            options: e,
            url: n
        }) {
            const i = function({
                r: t,
                options: e,
                url: n
            }) {
                var i;
                if ("chunked" === t.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
                const r = null === (i = t.headers.get("Content-Type")) || void 0 === i ? void 0 : i.toLowerCase(),
                    s = ps.some(t => null == r ? void 0 : r.startsWith(t));
                if (r && s) return `Content-Type ${r} is not supported`;
                const {
                    hostname: o,
                    isHostDenied: a
                } = Mr(n, e);
                return a ? o + " is in deny list" : null
            }({
                r: t,
                options: e,
                url: n
            });
            return Ji(i) ? ks(t, e) : Promise.resolve(i)
        })).apply(this, arguments)
    }
    let Is = null;

    function Rs(t, e, n) {
        if (!("performance" in e)) return () => {};
        if (Is) return ts.warn("Network observer already initialised, doing nothing"), () => {};
        const r = n ? Object.assign({}, Hr, n) : Hr;
        let o = !0,
            a = !1;
        const l = e => {
                if (!o) return;
                const n = [];
                let s = !1;
                e.requests.forEach(t => {
                    const e = "serverTiming" === t.entryType;
                    if (e && s) return;
                    let i;
                    try {
                        i = r.maskRequestFn(t)
                    } catch (t) {
                        return a || (a = !0, ts.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(e || (s = !0))
                    }
                    e || (s = !i || (t => !!t && Yr.has(t))(i)), i && n.push(i)
                }), n.length > 0 && t(i(i({}, e), {}, {
                    requests: n
                }))
            },
            u = function(t, e, n) {
                try {
                    t({
                        requests: ss(e, n).flatMap(t => vs(e, {
                            entry: t,
                            method: void 0,
                            status: void 0,
                            networkRequest: {},
                            isInitial: !0
                        })),
                        isInitial: !0
                    })
                } catch (t) {
                    ts.error("Failed to capture initial performance entries for network capture", t)
                }
                const i = e.PerformanceObserver,
                    r = null == i ? void 0 : i.supportedEntryTypes;
                if (!i || !Ui(r)) return;
                const s = r.filter(t => n.performanceEntryTypeToObserve.includes(t));
                if (!s.length) return;
                const o = new i(i => {
                    t({
                        requests: i.getEntries().filter(t => es(t) || ns(t) && n.initiatorTypes.includes(t.initiatorType) && (t => !n.recordBody && !n.recordHeaders || "xmlhttprequest" !== t.initiatorType && "fetch" !== t.initiatorType)(t)).flatMap(t => vs(e, {
                            entry: t,
                            method: void 0,
                            status: void 0,
                            networkRequest: {}
                        }))
                    })
                });
                return o.observe({
                    entryTypes: s
                }), () => {
                    o.disconnect()
                }
            }(l, e, r),
            c = r.recordHeaders || r.recordBody;
        if (!u && !c) return o = !1, is;
        let h = () => {},
            d = () => {};
        return c && (h = function(t, e, n) {
            if (!n.initiatorTypes.includes("xmlhttprequest")) return () => {};
            const i = os("request", n.recordHeaders),
                r = os("response", n.recordHeaders),
                s = Cr(e.XMLHttpRequest.prototype, "open", s => function(o, a, l = !0, u, c) {
                    const h = this;
                    try {
                        const s = new Request(a),
                            l = {};
                        let u, c;
                        const d = {},
                            f = h.setRequestHeader.bind(h);
                        h.setRequestHeader = (t, e) => (d[t] = e, f(t, e)), i && (l.requestHeaders = d);
                        const v = h.send.bind(h);
                        h.send = t => (us({
                            type: "request",
                            headers: d,
                            url: a,
                            recordBody: n.recordBody
                        }) && (l.requestBody = ds({
                            body: t,
                            options: n,
                            url: a
                        })), u = e.performance.now(), v(t));
                        const p = () => {
                                h.removeEventListener("readystatechange", m), h.removeEventListener("error", p), h.removeEventListener("abort", p), h.removeEventListener("timeout", p)
                            },
                            m = () => {
                                if (h.readyState !== h.DONE) return;
                                p(), c = e.performance.now();
                                const i = {};
                                h.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach(t => {
                                    const e = t.split(": "),
                                        n = e.shift(),
                                        r = e.join(": ");
                                    n && (i[n] = r)
                                }), r && (l.responseHeaders = i), us({
                                    type: "response",
                                    headers: i,
                                    url: a,
                                    recordBody: n.recordBody
                                }) && (l.responseBody = ds({
                                    body: h.response,
                                    options: n,
                                    url: a
                                })), cs(e, "xmlhttprequest", s.url, u, c).then(n => {
                                    t({
                                        requests: vs(e, {
                                            entry: n,
                                            method: o,
                                            status: null == h ? void 0 : h.status,
                                            networkRequest: l,
                                            start: u,
                                            end: c,
                                            url: a.toString(),
                                            initiatorType: "xmlhttprequest"
                                        })
                                    })
                                }).catch(() => {})
                            };
                        h.addEventListener("readystatechange", m), h.addEventListener("error", p), h.addEventListener("abort", p), h.addEventListener("timeout", p)
                    } catch (t) {
                        ts.error("Failed to instrument XHR for network capture", t)
                    }
                    s.call(h, o, a.toString(), l, u, c)
                });
            return () => {
                s()
            }
        }(l, e, r), d = !0 === r.captureFetchSynchronously ? function(t, e, n) {
            if (!n.initiatorTypes.includes("fetch")) return () => {};
            const i = os("request", n.recordHeaders),
                r = os("response", n.recordHeaders),
                o = Cr(e, "fetch", o => function(a, l) {
                    let u;
                    try {
                        u = new Request(a, l)
                    } catch (t) {
                        ts.error("Failed to instrument fetch for network capture", t);
                        try {
                            return Promise.resolve(o(a, l))
                        } catch (t) {
                            return new Promise((e, n) => n(t))
                        }
                    }
                    const c = {};
                    let h, d;
                    const f = s(function*() {
                            try {
                                const t = {};
                                u.headers.forEach((e, n) => {
                                    t[n] = e
                                }), i && (c.requestHeaders = t), !ms(null == l ? void 0 : l.body) && us({
                                    type: "request",
                                    headers: t,
                                    url: a,
                                    recordBody: n.recordBody
                                }) && (c.requestBody = yield _s({
                                    r: u,
                                    options: n,
                                    url: a
                                }))
                            } catch (t) {
                                ts.error("Failed to record fetch request for network capture", t)
                            }
                        })(),
                        v = (p = s(function*(t) {
                            try {
                                const e = {};
                                t.headers.forEach((t, n) => {
                                    e[n] = t
                                }), r && (c.responseHeaders = e), us({
                                    type: "response",
                                    headers: e,
                                    url: a,
                                    recordBody: n.recordBody
                                }) && (c.responseBody = yield Cs({
                                    r: t,
                                    options: n,
                                    url: a
                                }))
                            } catch (t) {
                                ts.error("Failed to record fetch response for network capture", t)
                            }
                        }), function(t) {
                            return p.apply(this, arguments)
                        });
                    var p;
                    try {
                        h = e.performance.now()
                    } catch (t) {}
                    let m;
                    try {
                        m = as(a) ? o(u) : o(a, l)
                    } catch (t) {
                        m = new Promise((e, n) => n(t))
                    }
                    const g = Promise.resolve(m).then(t => {
                            try {
                                d = e.performance.now()
                            } catch (t) {}
                            return {
                                status: "fulfilled",
                                response: t
                            }
                        }, t => ({
                            status: "rejected",
                            error: t
                        })),
                        y = n => {
                            (n => cs(e, "fetch", u.url, h, d).then(i => {
                                t({
                                    requests: vs(e, {
                                        entry: i,
                                        method: u.method,
                                        status: null == n ? void 0 : n.status,
                                        networkRequest: c,
                                        start: h,
                                        end: d,
                                        url: u.url,
                                        initiatorType: "fetch"
                                    })
                                })
                            }))(n).catch(() => {})
                        };
                    return s(function*() {
                        let t, e = !1;
                        try {
                            yield f;
                            const i = yield g;
                            if ("rejected" === i.status) throw i.error;
                            if (t = i.response, !0 === n.returnFetchResponseEarly) {
                                const n = t;
                                e = !0;
                                const i = () => y(n);
                                return v(n).then(i, i), n
                            }
                            return yield v(t), t
                        } finally {
                            e || y(t)
                        }
                    })()
                });
            return () => {
                o()
            }
        }(l, e, r) : function(t, e, n) {
            if (!n.initiatorTypes.includes("fetch")) return () => {};
            const i = os("request", n.recordHeaders),
                r = os("response", n.recordHeaders),
                o = Cr(e, "fetch", o => function() {
                    var a = s(function*(s, a) {
                        let l, u;
                        try {
                            l = new Request(s, a)
                        } catch (t) {
                            return ts.error("Failed to instrument fetch for network capture", t), o(s, a)
                        }
                        const c = {};
                        let h, d;
                        try {
                            try {
                                const t = {};
                                l.headers.forEach((e, n) => {
                                    t[n] = e
                                }), i && (c.requestHeaders = t), !ms(null == a ? void 0 : a.body) && us({
                                    type: "request",
                                    headers: t,
                                    url: s,
                                    recordBody: n.recordBody
                                }) && (c.requestBody = yield _s({
                                    r: l,
                                    options: n,
                                    url: s
                                }))
                            } catch (t) {
                                ts.error("Failed to record fetch request for network capture", t)
                            }
                            h = e.performance.now(), u = as(s) ? yield o(l): yield o(s, a), d = e.performance.now();
                            try {
                                const t = {};
                                u.headers.forEach((e, n) => {
                                    t[n] = e
                                }), r && (c.responseHeaders = t), us({
                                    type: "response",
                                    headers: t,
                                    url: s,
                                    recordBody: n.recordBody
                                }) && (c.responseBody = yield Cs({
                                    r: u,
                                    options: n,
                                    url: s
                                }))
                            } catch (t) {
                                ts.error("Failed to record fetch response for network capture", t)
                            }
                            return u
                        } finally {
                            cs(e, "fetch", l.url, h, d).then(n => {
                                t({
                                    requests: vs(e, {
                                        entry: n,
                                        method: l.method,
                                        status: null == u ? void 0 : u.status,
                                        networkRequest: c,
                                        start: h,
                                        end: d,
                                        url: l.url,
                                        initiatorType: "fetch"
                                    })
                                })
                            }).catch(() => {})
                        }
                    });
                    return function(t, e) {
                        return a.apply(this, arguments)
                    }
                }());
            return () => {
                o()
            }
        }(l, e, r)), Is = () => {
            o = !1, null == u || u(), h(), d(), Is = null
        }, Is
    }
    const xs = (t, e) => {
            const n = t[e];
            if ("*" === n) return {
                length: 1,
                min: 0,
                max: 1 / 0
            };
            if ("+" === n) return {
                length: 1,
                min: 1,
                max: 1 / 0
            };
            if ("?" === n) return {
                length: 1,
                min: 0,
                max: 1
            };
            if ("{" !== n) return null;
            const i = /^\{(\d+)(,(\d*))?\}/.exec(t.slice(e));
            if (!i) return null;
            const r = Number(i[1]),
                s = i[2] ? "" === i[3] ? 1 / 0 : Number(i[3]) : r;
            return {
                length: i[0].length,
                min: r,
                max: s
            }
        },
        As = t => ({
            atoms: [],
            variable: !1,
            complex: !1,
            flags: t
        }),
        Ts = /^\(\?([ims]*)(?:-([ims]*))?:/,
        Os = (t, e, n) => ["i", "s"].filter(i => 0 > n.indexOf(i) && (t + e).indexOf(i) >= 0).join(""),
        Es = {
            n: "\n",
            r: "\r",
            t: "\t",
            f: "\f",
            v: "\v"
        },
        Fs = (t, e) => e ? [t, t.toUpperCase()] : [t],
        $s = t => {
            if (t.complex) return !1;
            const e = t.flags.indexOf("i") >= 0,
                n = ((t, e) => {
                    const n = {
                            delimiterPositions: Object.create(null),
                            optionalLiterals: Object.create(null),
                            literalsBySpelling: Object.create(null),
                            nonLiteralSources: [],
                            variableTermsBefore: [],
                            variableTerms: 0
                        },
                        i = Object.create(null);
                    return t.atoms.forEach((t, r) => {
                        var s;
                        n.variableTermsBefore.push(n.variableTerms), t.max > t.min && n.variableTerms++;
                        const o = t.literal;
                        void 0 !== o ? ((t => void 0 !== t.literal && t.min === t.max && t.min > 0)(t) ? ((s = n.delimiterPositions)[o] || (s[o] = [])).push(r) : n.optionalLiterals[o] = !0, Fs(o, e).forEach(t => {
                            const e = n.literalsBySpelling[t];
                            n.literalsBySpelling[t] = void 0 === e || e === o ? o : null
                        })) : t.zeroWidth || i[t.source] || (i[t.source] = !0, n.nonLiteralSources.push(t.source))
                    }), n
                })(t, e),
                i = Object.keys(n.delimiterPositions);
            if (0 === i.length || n.nonLiteralSources.length * i.length > 1e4) return !1;
            const r = ((t, e) => t.map(t => {
                try {
                    return new RegExp(`^(?:${t})$`, e)
                } catch (t) {
                    return /[^]/
                }
            }))(n.nonLiteralSources, t.flags);
            return i.some(t => ((t, e, n, i) => !e.optionalLiterals[t] && Fs(t, n).every(n => e.literalsBySpelling[n] === t) && !i.some(e => e.test(t)))(t, n, e, r) && ((t, e) => {
                const n = e.variableTermsBefore;
                for (let i = 0; t.length > i; i++)
                    if ((t.length > i + 1 ? n[t[i + 1]] : e.variableTerms + n[t[0]]) - n[t[i]] > 1) return !1;
                return !0
            })(n.delimiterPositions[t], n))
        },
        Ds = "invalid",
        Ls = "unsafe",
        Ns = new Map,
        Ps = new Set,
        js = t => {
            if ("string" != typeof t) return Ds;
            const e = Ns.get(t);
            if (void 0 !== e) return e;
            let n;
            try {
                n = new RegExp(t)
            } catch (t) {
                n = Ds
            }
            return n !== Ds && (t => {
                const e = [As("")];
                let n, i, r = !1;
                for (let l = 0; t.length > l; l++) {
                    const u = t[l],
                        c = n,
                        h = i,
                        d = r && "?" === u;
                    n = void 0, i = void 0, r = !1;
                    const f = e[e.length - 1];
                    if (d) continue;
                    const v = c || h ? xs(t, l) : null;
                    if (v) {
                        if (c && v.max > 1 && c.variable && !$s(c)) return !0;
                        h && (h.min *= v.min, h.max *= v.max), f.variable || (f.variable = v.max > v.min), l += v.length - 1, r = !0;
                        continue
                    }
                    let p;
                    if ("\\" === u) {
                        var s, o;
                        const e = null !== (s = t[l + 1]) && void 0 !== s ? s : "";
                        l++, /[uxckpP0-9]/.test(e) ? (f.complex = !0, p = {
                            source: "[^]",
                            min: 1,
                            max: 1
                        }) : p = "b" === e || "B" === e ? {
                            source: "",
                            zeroWidth: !0,
                            min: 1,
                            max: 1
                        } : /[dDwWsS]/.test(e) ? {
                            source: `\\${e}`,
                            min: 1,
                            max: 1
                        } : {
                            source: `\\${e}`,
                            literal: null !== (o = Es[e]) && void 0 !== o ? o : e,
                            min: 1,
                            max: 1
                        }
                    } else if ("[" === u) {
                        const e = l;
                        for (l++; t.length > l && "]" !== t[l]; l++) "\\" === t[l] && l++;
                        p = {
                            source: t.slice(e, l + 1),
                            min: 1,
                            max: 1
                        }
                    } else if ("(" === u) {
                        const n = As(f.flags);
                        if ("?" === t[l + 1]) {
                            const e = t.slice(l),
                                i = /^\(\?(?::|=|!|<=|<!|<[^>]*>)/.exec(e),
                                r = i ? null : Ts.exec(e);
                            if (i) l += i[0].length - 1, n.complex = /^\(\?<?[=!]/.test(i[0]);
                            else if (r) {
                                var a;
                                l += r[0].length - 1, n.complex = !0, n.flags = Os(f.flags, r[1], null !== (a = r[2]) && void 0 !== a ? a : "")
                            } else l++, n.complex = !0
                        }
                        e.push(n)
                    } else if (")" === u) {
                        if (e.length > 1) {
                            const t = e.pop(),
                                i = e[e.length - 1];
                            i.variable || (i.variable = t.variable), i.complex = !0, n = t
                        }
                    } else "|" === u ? f.complex = !0 : p = "^" === u || "$" === u ? {
                        source: "",
                        zeroWidth: !0,
                        min: 1,
                        max: 1
                    } : "." === u ? {
                        source: ".",
                        min: 1,
                        max: 1
                    } : {
                        source: u,
                        literal: u,
                        min: 1,
                        max: 1
                    };
                    p && (f.atoms.push(p), i = p)
                }
                return !1
            })(t) && (n = Ls, !Ps.has(t) && 100 > Ps.size && (Ps.add(t), (t => {
                try {
                    let e = "u" > typeof console ? console.warn : void 0;
                    for (;
                        "function" == typeof e && "__rrweb_original__" in e;) e = e.__rrweb_original__;
                    "function" == typeof e && e.call(console, "[PostHog]", `Ignoring regex "${t}": a repeated group containing repetition can stall matching, so filters using it never match.`)
                } catch (t) {}
            })(t))), 100 > Ns.size || Ns.clear(), Ns.set(t, n), n
        },
        Bs = t => js(t) === Ls,
        Ws = (t, e) => {
            const n = js(e);
            if (n === Ds || n === Ls) return !1;
            try {
                return n.test(t)
            } catch (t) {
                return !1
            }
        },
        zs = t => t.toLowerCase(),
        Us = {
            exact: (t, e) => e.some(e => t.some(t => e === t)),
            is_not: (t, e) => e.every(e => t.every(t => e !== t)),
            regex: (t, e) => e.some(e => t.some(t => Ws(e, t))),
            not_regex: (t, e) => !t.some(Bs) && e.every(e => t.every(t => !Ws(e, t))),
            icontains: (t, e) => e.map(zs).some(e => t.map(zs).some(t => e.includes(t))),
            not_icontains: (t, e) => e.map(zs).every(e => t.map(zs).every(t => !e.includes(t))),
            gt: (t, e) => e.some(e => {
                const n = parseFloat(e);
                return !isNaN(n) && t.some(t => n > parseFloat(t))
            }),
            lt: (t, e) => e.some(e => {
                const n = parseFloat(e);
                return !isNaN(n) && t.some(t => n < parseFloat(t))
            })
        },
        qs = "$session_recording_remote_config",
        Hs = "$replay_override_sampling",
        Gs = "$replay_override_linked_flag",
        Vs = "$replay_override_url_trigger",
        Js = "$replay_override_event_trigger",
        Zs = "$session_is_sampled",
        Qs = "$session_recording_url_trigger_activated_session",
        Xs = "$session_recording_event_trigger_activated_session",
        Ks = "$posthog_sr_group_event_trigger_",
        Ys = "$posthog_sr_group_url_trigger_",
        to = "$sdk_debug_replay_event_trigger_status",
        eo = "$sdk_debug_replay_linked_flag_trigger_status",
        no = "$sdk_debug_replay_matched_recording_trigger_groups",
        io = "$sdk_debug_replay_pending_trigger_conditions",
        ro = "$sdk_debug_replay_remote_trigger_matching_config",
        so = "$sdk_debug_replay_trigger_groups_count",
        oo = "$sdk_debug_replay_url_trigger_status",
        ao = "$session_recording_start_reason",
        lo = "disabled",
        uo = "sampled",
        co = "active",
        ho = "buffering",
        fo = "paused",
        vo = "rrweb_error",
        po = "$sess_rec_flush_size",
        mo = "$sdk_debug_rrweb_attached",
        go = "$sdk_debug_rrweb_start_attempted",
        yo = "trigger_activated",
        bo = "trigger_pending",
        wo = "trigger_disabled";

    function ko(t, e, n, i, r, s) {
        return 0 === e ? wo : (null == t ? void 0 : t.get_property(n ? i + n : r)) === s ? yo : bo
    }

    function _o(t, e, n) {
        return e.some(e => {
            var i;
            return "regex" === e.matching && (null !== (i = null == n ? void 0 : n.get(e.url)) && void 0 !== i ? i : new RegExp(e.url)).test(t)
        })
    }

    function So(t) {
        return t.includes("trigger_activated") ? yo : t.includes("trigger_pending") ? bo : wo
    }

    function Co(t) {
        const e = new Set(t);
        switch (e.delete(wo), e.size) {
            case 0:
                return wo;
            case 1:
                return Array.from(e)[0];
            default:
                return bo
        }
    }
    var Mo = class {
            constructor(t) {
                this.j = t
            }
            triggerStatus(t) {
                return So(this.j.map(e => e.triggerStatus(t)))
            }
            triggerStatusNoSideEffects(t) {
                return So(this.j.map(e => e.triggerStatusNoSideEffects(t)))
            }
            stop() {
                this.j.forEach(t => t.stop())
            }
        },
        Io = class {
            constructor(t) {
                this.j = t
            }
            triggerStatus(t) {
                return Co(this.j.map(e => e.triggerStatus(t)))
            }
            triggerStatusNoSideEffects(t) {
                return Co(this.j.map(e => e.triggerStatusNoSideEffects(t)))
            }
            stop() {
                this.j.forEach(t => t.stop())
            }
        },
        Ro = class {
            triggerStatus() {
                return this.triggerStatusNoSideEffects()
            }
            triggerStatusNoSideEffects() {
                return yo
            }
            stop() {}
        };
    const xo = t => "sessionRecording" in t;
    var Ao = class {
            constructor(t, e) {
                this._instance = t, this.B = [], this.U = [], this.W = new Map, this.H = new Map, this.G = "", this.urlBlocked = !1, this.V = e
            }
            onConfig(t) {
                var e, n;
                this.B = (xo(t) ? Hi(t.sessionRecording) ? null === (e = t.sessionRecording) || void 0 === e ? void 0 : e.urlTriggers : [] : null == t ? void 0 : t.urlTriggers) || [], this.U = (xo(t) ? Hi(t.sessionRecording) ? null === (n = t.sessionRecording) || void 0 === n ? void 0 : n.urlBlocklist : [] : null == t ? void 0 : t.urlBlocklist) || [], this.Z()
            }
            Z() {
                this.W.clear(), this.H.clear();
                for (const t of this.B)
                    if ("regex" === t.matching && !this.W.has(t.url)) try {
                        this.W.set(t.url, new RegExp(t.url))
                    } catch (e) {
                        fr.error("Invalid URL trigger regex pattern:", t.url, e)
                    }
                for (const t of this.U)
                    if ("regex" === t.matching && !this.H.has(t.url)) try {
                        this.H.set(t.url, new RegExp(t.url))
                    } catch (e) {
                        fr.error("Invalid URL blocklist regex pattern:", t.url, e)
                    }
            }
            onRemoteConfig(t) {
                this.onConfig(t)
            }
            J(t) {
                return ko(this._instance, this.B.length, this.V, Ys, Qs, t)
            }
            triggerStatus(t) {
                const e = this.triggerStatusNoSideEffects(t);
                return this._instance.register_for_session({
                    [oo]: e
                }), e
            }
            triggerStatusNoSideEffects(t) {
                return this.J(t)
            }
            isCurrentUrlBlocked() {
                const t = Ir(this._instance);
                if (!t) return !1;
                try {
                    return _o(t, this.U, this.H)
                } catch (t) {
                    return !0
                }
            }
            checkUrlBlocklist(t, e) {
                const n = Ir(this._instance);
                if (!n) return;
                if (n === this.G) return;
                this.G = n;
                const i = this.urlBlocked,
                    r = _o(n, this.U, this.H);
                i && r || (r && !i ? t() : !r && i && e())
            }
            checkUrlTriggerConditions(t, e, n, i) {
                const r = Ir(this._instance);
                if (!r) return;
                if (r === this.G) return;
                this.G = r;
                const s = this.urlBlocked,
                    o = _o(r, this.U, this.H);
                o && !s ? t() : !o && s && e();
                const a = this.J(i) === yo,
                    l = _o(r, this.B, this.W);
                !a && l && n("url", r)
            }
            stop() {
                this.G = ""
            }
        },
        To = class {
            constructor(t) {
                this._instance = t, this.linkedFlag = null, this.linkedFlagSeen = !1, this.Y = () => {}, this.K = !1, this.X = null, this.tt = 0, this.et = () => {}
            }
            triggerStatus() {
                const t = this.triggerStatusNoSideEffects();
                return this._instance.register_for_session({
                    [eo]: t
                }), t
            }
            triggerStatusNoSideEffects() {
                let t = bo;
                return Zi(this.linkedFlag) && (t = wo), this.linkedFlagSeen && (t = yo), t
            }
            onConfig(t, e) {
                var n, i, r;
                this.linkedFlag = (xo(t) ? Hi(t.sessionRecording) ? null === (n = t.sessionRecording) || void 0 === n ? void 0 : n.linkedFlag : null : null == t ? void 0 : t.linkedFlag) || null, this.et = e;
                const s = Zi(this.linkedFlag) ? null : Vi(this.linkedFlag) ? {
                    flag: this.linkedFlag,
                    variant: null
                } : {
                    flag: this.linkedFlag.flag,
                    variant: this.linkedFlag.variant || null
                };
                if (this.K && s && (null === (i = this.X) || void 0 === i ? void 0 : i.flag) === s.flag && (null === (r = this.X) || void 0 === r ? void 0 : r.variant) === s.variant) return;
                const o = this.K;
                if (this.stop(), s) {
                    const {
                        flag: t,
                        variant: e
                    } = s, n = o || !this.linkedFlagSeen;
                    this.K = n, this.X = s;
                    const i = this.tt,
                        r = () => i !== this.tt,
                        a = this._instance.onFeatureFlags((i, s, o) => {
                            r() || (n && this.nt(t, e, s, (...t) => this.et(...t)), r() || (null == o ? void 0 : o.errorsLoading) || this.it(t))
                        });
                    r() ? a() : this.Y = a
                }
            }
            nt(t, e, n, i) {
                let r = !1;
                if (Hi(n) && Wi.call(n, t)) {
                    const i = n[t];
                    r = Xi(i) ? !0 === i : e ? i === e : !!i
                }
                const s = r && !this.linkedFlagSeen;
                this.linkedFlagSeen = r, s && i(t, e)
            }
            it(t) {
                var e, n;
                if (!1 === (null === (e = (n = this._instance).is_capturing) || void 0 === e ? void 0 : e.call(n))) return;
                if (this.rt()) return;
                const i = this._instance.featureFlags;
                i && Wi.call(i.getFlagVariants(), t) && i.getFeatureFlag(t)
            }
            rt() {
                var t;
                const e = null === (t = this._instance.config) || void 0 === t ? void 0 : t.feature_flag_cache_ttl_ms;
                if (!e || 0 >= e) return !1;
                const n = this._instance.get_property("$feature_flag_evaluated_at");
                return !Qi(n) || Date.now() - n > e
            }
            onRemoteConfig(t, e) {
                this.onConfig(t, e)
            }
            stop() {
                this.tt++, this.Y(), this.Y = () => {}, this.K = !1, this.X = null
            }
        },
        Oo = class {
            constructor(t, e) {
                this._instance = t, this.ot = [], this.V = e
            }
            onConfig(t) {
                var e;
                this.ot = (xo(t) ? Hi(t.sessionRecording) ? null === (e = t.sessionRecording) || void 0 === e ? void 0 : e.eventTriggers : [] : null == t ? void 0 : t.eventTriggers) || []
            }
            onRemoteConfig(t) {
                this.onConfig(t)
            }
            st(t) {
                return ko(this._instance, this.ot.length, this.V, Ks, Xs, t)
            }
            triggerStatus(t) {
                const e = this.triggerStatusNoSideEffects(t);
                return this._instance.register_for_session({
                    [to]: e
                }), e
            }
            triggerStatusNoSideEffects(t) {
                return this.st(t)
            }
            checkEventTriggerConditions(t, e, n) {
                if (0 === this.ot.length) return;
                const i = this.st(n) === yo,
                    r = this.ot.includes(t);
                !i && r && e("event", t)
            }
            stop() {}
        },
        Eo = class {
            constructor(t, e, n) {
                if (this._instance = t, this.group = e, this.ut = new Ao(t, e.id), this.ct = new Oo(t, e.id), this.dt = new To(t), e.conditions.events && e.conditions.events.length > 0 || e.conditions.urls && e.conditions.urls.length > 0 || e.conditions.flag) {
                    const t = (e.conditions.events || []).map(t => t.name),
                        i = {
                            urlTriggers: e.conditions.urls || [],
                            eventTriggers: t,
                            linkedFlag: e.conditions.flag || null,
                            urlBlocklist: []
                        };
                    this.ut.onConfig(i), this.ct.onConfig(i), this.dt.onConfig(i, n);
                    const r = [this.ct, this.ut, this.dt];
                    this.ht = "any" === e.conditions.matchType ? new Mo(r) : new Io(r)
                } else this.ht = new Ro
            }
            triggerStatus(t) {
                return this.ht.triggerStatus(t)
            }
            triggerStatusNoSideEffects(t) {
                return this.ht.triggerStatusNoSideEffects(t)
            }
            getPendingTriggerConditions(t) {
                return "trigger_pending" !== this.triggerStatusNoSideEffects(t) ? [] : [{
                    label: "URL condition not matched",
                    status: this.ut.triggerStatusNoSideEffects(t)
                }, {
                    label: "event condition not matched",
                    status: this.ct.triggerStatusNoSideEffects(t)
                }, {
                    label: "linked flag condition not matched",
                    status: this.dt.triggerStatusNoSideEffects()
                }].filter(({
                    status: t
                }) => t === bo).map(({
                    label: t
                }) => t)
            }
            checkEventTriggerConditions(t, e, n) {
                this.ct.checkEventTriggerConditions(t, e, n)
            }
            checkUrlTriggerConditions(t, e, n, i) {
                this.ut.checkUrlTriggerConditions(t, e, n, i)
            }
            activateTrigger(t, e) {
                var n;
                const i = "url" === t ? Ys + this.group.id : Ks + this.group.id;
                null === (n = this._instance.persistence) || void 0 === n || n.register({
                    [i]: e
                })
            }
            stop() {
                this.ut.stop(), this.ct.stop(), this.dt.stop()
            }
        };

    function Fo(t) {
        if (t.rrwebError) return vo;
        if (!t.receivedFlags) return ho;
        if (!t.isRecordingEnabled) return lo;
        if (t.urlTriggerMatching.urlBlocked) return fo;
        const e = !0 === t.isSampled,
            n = new Mo([t.eventTriggerMatching, t.urlTriggerMatching, t.linkedFlagMatching]).triggerStatus(t.sessionId);
        return e ? uo : "trigger_activated" === n ? co : "trigger_pending" === n ? ho : !1 === t.isSampled ? lo : co
    }

    function $o(t) {
        if (t.rrwebError) return vo;
        if (!t.receivedFlags) return ho;
        if (!t.isRecordingEnabled) return lo;
        if (t.urlTriggerMatching.urlBlocked) return fo;
        const e = new Io([t.eventTriggerMatching, t.urlTriggerMatching, t.linkedFlagMatching]).triggerStatus(t.sessionId),
            n = e !== wo,
            i = Xi(t.isSampled);
        return n && "trigger_pending" === e ? ho : n && e === wo || i && !t.isSampled ? lo : !0 === t.isSampled ? uo : co
    }

    function Do() {
        const t = [];
        return function(e, n) {
            if (!Hi(n) && !Ui(n)) return n;
            for (; t.length > 0 && t[t.length - 1] !== this;) t.pop();
            return t.includes(n) ? "[Circular]" : (t.push(n), n)
        }
    }

    function Lo(t) {
        try {
            const e = JSON.stringify(t, Do());
            return e ? new Blob([e]).size : 0
        } catch (t) {
            return -1
        }
    }

    function No(t) {
        if (Ji(t)) return 4;
        if (Gi(t)) return 0;
        switch (typeof t) {
            case "string":
                return t.length + 2;
            case "number":
                return String(t).length;
            case "boolean":
                return t ? 4 : 5;
            case "object":
                {
                    if (Ui(t)) {
                        let e = 2;
                        for (let n = 0; t.length > n; n++) {
                            n > 0 && (e += 1);
                            const i = t[n];
                            e += Gi(i) || Ji(i) ? 4 : No(i)
                        }
                        return e
                    }
                    const e = t;
                    let n = 2,
                        i = !0;
                    for (const t in e) {
                        if (!{}.hasOwnProperty.call(e, t)) continue;
                        const r = e[t];
                        Gi(r) || (i || (n += 1), i = !1, n += t.length + 3 + No(r))
                    }
                    return n
                }
            default:
                return 0
        }
    }

    function Po(t, e = 6606028.8) {
        if (e > t.size || 1 >= t.data.length) return [t]; {
            const e = Math.floor(t.data.length / 2),
                n = t.sizes.slice(0, e),
                i = t.sizes.slice(e);
            return [Po({
                size: n.reduce((t, e) => t + e, 0),
                data: t.data.slice(0, e),
                sizes: n,
                sessionId: t.sessionId,
                windowId: t.windowId
            }), Po({
                size: i.reduce((t, e) => t + e, 0),
                data: t.data.slice(e),
                sizes: i,
                sessionId: t.sessionId,
                windowId: t.windowId
            })].flatMap(t => t)
        }
    }
    var jo = Uint8Array,
        Bo = Uint16Array,
        Wo = Uint32Array,
        zo = new jo([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Uo = new jo([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        qo = new jo([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Ho = function(t, e) {
            for (var n = new Bo(31), i = 0; 31 > i; ++i) n[i] = e += 1 << t[i - 1];
            var r = new Wo(n[30]);
            for (i = 1; 30 > i; ++i)
                for (var s = n[i]; n[i + 1] > s; ++s) r[s] = s - n[i] << 5 | i;
            return [n, r]
        },
        Go = Ho(zo, 2),
        Vo = Go[1];
    Go[0][28] = 258, Vo[258] = 28;
    for (var Jo = Ho(Uo, 0)[1], Zo = new Bo(32768), Qo = 0; 32768 > Qo; ++Qo) {
        var Xo = (43690 & Qo) >>> 1 | (21845 & Qo) << 1;
        Zo[Qo] = ((65280 & (Xo = (61680 & (Xo = (52428 & Xo) >>> 2 | (13107 & Xo) << 2)) >>> 4 | (3855 & Xo) << 4)) >>> 8 | (255 & Xo) << 8) >>> 1
    }
    var Ko = function(t, e, n) {
            for (var i = t.length, r = 0, s = new Bo(e); i > r; ++r) ++s[t[r] - 1];
            var o, a = new Bo(e);
            for (r = 0; e > r; ++r) a[r] = a[r - 1] + s[r - 1] << 1;
            if (n) {
                o = new Bo(1 << e);
                var l = 15 - e;
                for (r = 0; i > r; ++r)
                    if (t[r])
                        for (var u = r << 4 | t[r], c = e - t[r], h = a[t[r] - 1]++ << c, d = h | (1 << c) - 1; d >= h; ++h) o[Zo[h] >>> l] = u
            } else
                for (o = new Bo(i), r = 0; i > r; ++r) o[r] = Zo[a[t[r] - 1]++] >>> 15 - t[r];
            return o
        },
        Yo = new jo(288);
    for (Qo = 0; 144 > Qo; ++Qo) Yo[Qo] = 8;
    for (Qo = 144; 256 > Qo; ++Qo) Yo[Qo] = 9;
    for (Qo = 256; 280 > Qo; ++Qo) Yo[Qo] = 7;
    for (Qo = 280; 288 > Qo; ++Qo) Yo[Qo] = 8;
    var ta = new jo(32);
    for (Qo = 0; 32 > Qo; ++Qo) ta[Qo] = 5;
    var ea = Ko(Yo, 9, 0),
        na = Ko(ta, 5, 0),
        ia = function(t) {
            return (t / 8 | 0) + (7 & t && 1)
        },
        ra = function(t, e, n) {
            (null == e || 0 > e) && (e = 0), (null == n || n > t.length) && (n = t.length);
            var i = new(t instanceof Bo ? Bo : t instanceof Wo ? Wo : jo)(n - e);
            return i.set(t.subarray(e, n)), i
        },
        sa = function(t, e, n) {
            var i = e / 8 | 0;
            t[i] |= n <<= 7 & e, t[i + 1] |= n >>> 8
        },
        oa = function(t, e, n) {
            var i = e / 8 | 0;
            t[i] |= n <<= 7 & e, t[i + 1] |= n >>> 8, t[i + 2] |= n >>> 16
        },
        aa = function(t, e) {
            for (var n = [], i = 0; t.length > i; ++i) t[i] && n.push({
                s: i,
                f: t[i]
            });
            var r = n.length,
                s = n.slice();
            if (!r) return [new jo(0), 0];
            if (1 == r) {
                var o = new jo(n[0].s + 1);
                return o[n[0].s] = 1, [o, 1]
            }
            n.sort(function(t, e) {
                return t.f - e.f
            }), n.push({
                s: -1,
                f: 25001
            });
            var a = n[0],
                l = n[1],
                u = 0,
                c = 1,
                h = 2;
            for (n[0] = {
                    s: -1,
                    f: a.f + l.f,
                    l: a,
                    r: l
                }; c != r - 1;) a = n[n[h].f > n[u].f ? u++ : h++], l = n[u != c && n[h].f > n[u].f ? u++ : h++], n[c++] = {
                s: -1,
                f: a.f + l.f,
                l: a,
                r: l
            };
            var d = s[0].s;
            for (i = 1; r > i; ++i) s[i].s > d && (d = s[i].s);
            var f = new Bo(d + 1),
                v = la(n[c - 1], f, 0);
            if (v > e) {
                i = 0;
                var p = 0,
                    m = v - e,
                    g = 1 << m;
                for (s.sort(function(t, e) {
                        return f[e.s] - f[t.s] || t.f - e.f
                    }); r > i; ++i) {
                    var y = s[i].s;
                    if (e >= f[y]) break;
                    p += g - (1 << v - f[y]), f[y] = e
                }
                for (p >>>= m; p > 0;) {
                    var b = s[i].s;
                    e > f[b] ? p -= 1 << e - f[b]++ - 1 : ++i
                }
                for (; i >= 0 && p; --i) {
                    var w = s[i].s;
                    f[w] == e && (--f[w], ++p)
                }
                v = e
            }
            return [new jo(f), v]
        },
        la = function(t, e, n) {
            return -1 == t.s ? Math.max(la(t.l, e, n + 1), la(t.r, e, n + 1)) : e[t.s] = n
        },
        ua = function(t) {
            for (var e = t.length; e && !t[--e];);
            for (var n = new Bo(++e), i = 0, r = t[0], s = 1, o = function(t) {
                    n[i++] = t
                }, a = 1; e >= a; ++a)
                if (t[a] == r && a != e) ++s;
                else {
                    if (!r && s > 2) {
                        for (; s > 138; s -= 138) o(32754);
                        s > 2 && (o(s > 10 ? s - 11 << 5 | 28690 : s - 3 << 5 | 12305), s = 0)
                    } else if (s > 3) {
                        for (o(r), --s; s > 6; s -= 6) o(8304);
                        s > 2 && (o(s - 3 << 5 | 8208), s = 0)
                    }
                    for (; s--;) o(r);
                    s = 1, r = t[a]
                }
            return [n.subarray(0, i), e]
        },
        ca = function(t, e) {
            for (var n = 0, i = 0; e.length > i; ++i) n += t[i] * e[i];
            return n
        },
        ha = function(t, e, n) {
            var i = n.length,
                r = ia(e + 2);
            t[r] = 255 & i, t[r + 1] = i >>> 8, t[r + 2] = 255 ^ t[r], t[r + 3] = 255 ^ t[r + 1];
            for (var s = 0; i > s; ++s) t[r + s + 4] = n[s];
            return 8 * (r + 4 + i)
        },
        da = function(t, e, n, i, r, s, o, a, l, u, c) {
            sa(e, c++, n), ++r[256];
            for (var h = aa(r, 15), d = h[0], f = h[1], v = aa(s, 15), p = v[0], m = v[1], g = ua(d), y = g[0], b = g[1], w = ua(p), k = w[0], _ = w[1], S = new Bo(19), C = 0; y.length > C; ++C) S[31 & y[C]]++;
            for (C = 0; k.length > C; ++C) S[31 & k[C]]++;
            for (var M = aa(S, 7), I = M[0], R = M[1], x = 19; x > 4 && !I[qo[x - 1]]; --x);
            var A, T, O, E, F = u + 5 << 3,
                D = ca(r, Yo) + ca(s, ta) + o,
                L = ca(r, d) + ca(s, p) + o + 14 + 3 * x + ca(S, I) + (2 * S[16] + 3 * S[17] + 7 * S[18]);
            if (D >= F && L >= F) return ha(e, c, t.subarray(l, l + u));
            if (sa(e, c, 1 + (D > L)), c += 2, D > L) {
                A = Ko(d, f, 0), T = d, O = Ko(p, m, 0), E = p;
                var N = Ko(I, R, 0);
                for (sa(e, c, b - 257), sa(e, c + 5, _ - 1), sa(e, c + 10, x - 4), c += 14, C = 0; x > C; ++C) sa(e, c + 3 * C, I[qo[C]]);
                c += 3 * x;
                for (var P = [y, k], j = 0; 2 > j; ++j) {
                    var B = P[j];
                    for (C = 0; B.length > C; ++C) sa(e, c, N[W = 31 & B[C]]), c += I[W], W > 15 && (sa(e, c, B[C] >>> 5 & 127), c += B[C] >>> 12)
                }
            } else A = ea, T = Yo, O = na, E = ta;
            for (C = 0; a > C; ++C)
                if (i[C] > 255) {
                    var W;
                    oa(e, c, A[257 + (W = i[C] >>> 18 & 31)]), c += T[W + 257], W > 7 && (sa(e, c, i[C] >>> 23 & 31), c += zo[W]);
                    var z = 31 & i[C];
                    oa(e, c, O[z]), c += E[z], z > 3 && (oa(e, c, i[C] >>> 5 & 8191), c += Uo[z])
                } else oa(e, c, A[i[C]]), c += T[i[C]];
            return oa(e, c, A[256]), c + T[256]
        },
        fa = new Wo([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        va = new jo(0),
        pa = function() {
            for (var t = new Wo(256), e = 0; 256 > e; ++e) {
                for (var n = e, i = 9; --i;) n = (1 & n && 3988292384) ^ n >>> 1;
                t[e] = n
            }
            return t
        }(),
        ma = function(t, e, n) {
            for (; n; ++e) t[e] = n, n >>>= 8
        };

    function ga(t, e) {
        void 0 === e && (e = {});
        var n = function() {
                var t = 4294967295;
                return {
                    p(e) {
                        for (var n = t, i = 0; e.length > i; ++i) n = pa[255 & n ^ e[i]] ^ n >>> 8;
                        t = n
                    },
                    d() {
                        return 4294967295 ^ t
                    }
                }
            }(),
            i = t.length;
        n.p(t);
        var r, s, o, a, l, u, c = (a = 10 + ((r = e).filename && r.filename.length + 1 || 0), l = 8, function(t, e, n, i, r, s) {
                var o = t.length,
                    a = new jo(i + o + 5 * (1 + Math.floor(o / 7e3)) + r),
                    l = a.subarray(i, a.length - r),
                    u = 0;
                if (!e || 8 > o)
                    for (var c = 0; o >= c; c += 65535) {
                        var h = c + 65535;
                        o > h ? u = ha(l, u, t.subarray(c, h)) : (l[c] = s, u = ha(l, u, t.subarray(c, o)))
                    } else {
                        for (var d = fa[e - 1], f = d >>> 13, v = 8191 & d, p = (1 << n) - 1, m = new Bo(32768), g = new Bo(p + 1), y = Math.ceil(n / 3), b = 2 * y, w = function(e) {
                                return (t[e] ^ t[e + 1] << y ^ t[e + 2] << b) & p
                            }, k = new Wo(25e3), _ = new Bo(288), S = new Bo(32), C = 0, M = 0, I = (c = 0, 0), R = 0, x = 0; o > c; ++c) {
                            var A = w(c),
                                T = 32767 & c,
                                O = g[A];
                            if (m[T] = O, g[A] = T, c >= R) {
                                var E = o - c;
                                if ((C > 7e3 || I > 24576) && E > 423) {
                                    u = da(t, l, 0, k, _, S, M, I, x, c - x, u), I = C = M = 0, x = c;
                                    for (var F = 0; 286 > F; ++F) _[F] = 0;
                                    for (F = 0; 30 > F; ++F) S[F] = 0
                                }
                                var D = 2,
                                    L = 0,
                                    N = v,
                                    P = T - O & 32767;
                                if (E > 2 && A == w(c - P))
                                    for (var j = Math.min(f, E) - 1, B = Math.min(32767, c), W = Math.min(258, E); B >= P && --N && T != O;) {
                                        if (t[c + D] == t[c + D - P]) {
                                            for (var z = 0; W > z && t[c + z] == t[c + z - P]; ++z);
                                            if (z > D) {
                                                if (D = z, L = P, z > j) break;
                                                var U = Math.min(P, z - 2),
                                                    q = 0;
                                                for (F = 0; U > F; ++F) {
                                                    var H = c - P + F + 32768 & 32767,
                                                        G = H - m[H] + 32768 & 32767;
                                                    G > q && (q = G, O = H)
                                                }
                                            }
                                        }
                                        P += (T = O) - (O = m[T]) + 32768 & 32767
                                    }
                                if (L) {
                                    k[I++] = 268435456 | Vo[D] << 18 | Jo[L];
                                    var V = 31 & Vo[D],
                                        J = 31 & Jo[L];
                                    M += zo[V] + Uo[J], ++_[257 + V], ++S[J], R = c + D, ++C
                                } else k[I++] = t[c], ++_[t[c]]
                            }
                        }
                        u = da(t, l, s, k, _, S, M, I, x, c - x, u), s || (u = ha(l, u, va))
                    }
                return ra(a, 0, i + ia(u) + r)
            }(s = t, null == (o = e).level ? 6 : o.level, null == o.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(s.length)))) : 12 + o.mem, a, l, !u)),
            h = c.length;
        return function(t, e) {
            var n = e.filename;
            if (t[0] = 31, t[1] = 139, t[2] = 8, t[8] = 2 > e.level ? 4 : 9 == e.level ? 2 : 0, t[9] = 3, 0 != e.mtime && ma(t, 4, Math.floor(new Date(e.mtime || Date.now()) / 1e3)), n) {
                t[3] = 8;
                for (var i = 0; n.length >= i; ++i) t[i + 10] = n.charCodeAt(i)
            }
        }(c, e), ma(c, h - 8, n.d()), ma(c, h - 4, i), c
    }

    function ya(t, e) {
        var n = "";
        if (!e && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(t);
        for (var i = 0; t.length > i;) {
            var r = t[i++];
            128 > r || e ? n += String.fromCharCode(r) : 224 > r ? n += String.fromCharCode((31 & r) << 6 | 63 & t[i++]) : 240 > r ? n += String.fromCharCode((15 & r) << 12 | (63 & t[i++]) << 6 | 63 & t[i++]) : (r = ((15 & r) << 18 | (63 & t[i++]) << 12 | (63 & t[i++]) << 6 | 63 & t[i++]) - 65536, n += String.fromCharCode(55296 | r >> 10, 56320 | 1023 & r))
        }
        return n
    }
    const ba = vr("[SessionRecording]");

    function wa(t) {
        try {
            return JSON.stringify(t)
        } catch (e) {
            if (e instanceof RangeError) throw e;
            return JSON.stringify(t, Do())
        }
    }

    function ka(t) {
        return ya(ga(function(t) {
            var e = t.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(t);
            for (var n = new jo(t.length + (t.length >>> 1)), i = 0, r = function(t) {
                    n[i++] = t
                }, s = 0; e > s; ++s) {
                if (i + 5 > n.length) {
                    var o = new jo(i + 8 + (e - s << 1));
                    o.set(n), n = o
                }
                var a = t.charCodeAt(s);
                128 > a ? r(a) : 2048 > a ? (r(192 | a >>> 6), r(128 | 63 & a)) : a > 55295 && 57344 > a ? (r(240 | (a = 65536 + (1047552 & a) | 1023 & t.charCodeAt(++s)) >>> 18), r(128 | a >>> 12 & 63), r(128 | a >>> 6 & 63), r(128 | 63 & a)) : (r(224 | a >>> 12), r(128 | a >>> 6 & 63), r(128 | 63 & a))
            }
            return ra(n, 0, i)
        }(wa(t))), !0)
    }
    let _a;

    function Sa(t) {
        var e;
        return Ui(t) && 0 === t.length ? (_a = null !== (e = _a) && void 0 !== e ? e : ka([]), _a) : ka(t)
    }

    function Ca(t, e) {
        var n;
        let i;
        return t.forEach((n, r) => {
            const s = e(n);
            s === n || i || (i = t.slice(0, r)), null == i || i.push(s)
        }), null !== (n = i) && void 0 !== n ? n : t
    }

    function Ma(t, e) {
        if (!t || !("childNodes" in t) || !Ui(t.childNodes) || 0 === t.childNodes.length) return t;
        if (1 >= e) return i(i({}, t), {}, {
            childNodes: []
        });
        const n = Ca(t.childNodes, t => Ma(t, e - 1));
        return n === t.childNodes ? t : i(i({}, t), {}, {
            childNodes: n
        })
    }

    function Ia(t) {
        return {
            event: t,
            size: No(t)
        }
    }

    function Ra(t, e) {
        return i(i({}, t), {}, {
            data: e,
            cv: "2024-10"
        })
    }

    function xa(t, e) {
        return i(i({}, t), {}, {
            cv: "2024-10",
            data: i(i({}, t.data), e)
        })
    }

    function Aa(t) {
        try {
            if (2 === t.type) return Ia(Ra(t, ka(t.data)));
            if (3 === t.type && 0 === t.data.source) return Ia(xa(t, {
                texts: Sa(t.data.texts),
                attributes: Sa(t.data.attributes),
                removes: Sa(t.data.removes),
                adds: Sa(t.data.adds)
            }));
            if (3 === t.type && 8 === t.data.source) return Ia(xa(t, {
                adds: t.data.adds ? ka(t.data.adds) : void 0,
                removes: t.data.removes ? ka(t.data.removes) : void 0
            }))
        } catch (t) {
            ba.warn("could not compress event - will use uncompressed event", t)
        }
        return {
            event: t,
            size: Lo(t)
        }
    }
    var Ta = class {
        constructor(t, e = {}) {
            var n, i, r, s;
            this._rrweb = t, this.ft = e, this.vt = {}, this.yt = Date.now(), this.bt = -1 / 0, this.wt = () => {
                const t = Date.now(),
                    e = t - this.yt;
                e > 0 ? (this.kt = Math.min(this.St, this.kt + e / 1e3 * this._t), this.yt = t) : this.yt = t
            }, this.xt = t => {
                if (!this.vt[t]) {
                    var e, n;
                    this.vt[t] = !0;
                    const i = this.Ct(t);
                    null === (e = (n = this.ft).onBlockedNode) || void 0 === e || e.call(n, t, i)
                }
            }, this.Mt = t => {
                const e = this.Ct(t);
                if ("svg" !== (null == e ? void 0 : e.nodeName) && e instanceof Element) {
                    const t = e.closest("svg");
                    if (t) return [this._rrweb.mirror.getId(t), t]
                }
                return [t, e]
            }, this.Ct = t => this._rrweb.mirror.getNode(t), this.Tt = t => {
                var e, n, i, r, s, o, a, l;
                return (null !== (e = null === (n = t.removes) || void 0 === n ? void 0 : n.length) && void 0 !== e ? e : 0) + (null !== (i = null === (r = t.attributes) || void 0 === r ? void 0 : r.length) && void 0 !== i ? i : 0) + (null !== (s = null === (o = t.texts) || void 0 === o ? void 0 : o.length) && void 0 !== s ? s : 0) + (null !== (a = null === (l = t.adds) || void 0 === l ? void 0 : l.length) && void 0 !== a ? a : 0)
            }, this.throttleMutations = t => {
                if (3 !== t.type || 0 !== t.data.source) return t;
                const e = t.data,
                    n = this.Tt(e);
                if (e.attributes) {
                    var i, r;
                    const t = e.attributes.length;
                    e.attributes = e.attributes.filter(t => {
                        const [e] = this.Mt(t.id);
                        return !this.It.consumeRateLimit(e) && t
                    });
                    const n = t - e.attributes.length;
                    n > 0 && (null === (i = (r = this.ft).onDroppedAttributeMutations) || void 0 === i || i.call(r, n))
                }
                const s = this.Tt(e);
                if (0 === s && n !== s) return;
                if (this.At) return t;
                this.wt();
                const o = No(t);
                var a, l;
                return o > this.kt ? (null === (a = (l = this.ft).onDroppedOversizedMutation) || void 0 === a || a.call(l, o), void this.Rt()) : (this.kt -= o, t)
            }, this.Rt = () => {
                if (this.Ot) return;
                const t = Math.max(0, this.Et - (Date.now() - this.bt));
                this.Ot = setTimeout(() => {
                    var t, e;
                    this.Ot = void 0, this.bt = Date.now(), null === (t = (e = this.ft).requestFullSnapshot) || void 0 === t || t.call(e)
                }, t)
            }, this.It = new tr({
                bucketSize: null !== (n = this.ft.bucketSize) && void 0 !== n ? n : 100,
                refillRate: null !== (i = this.ft.refillRate) && void 0 !== i ? i : 10,
                refillInterval: 1e3,
                I: this.xt,
                R: fr
            }), this.St = null !== (r = this.ft.bytesBucketSize) && void 0 !== r ? r : 0, this._t = null !== (s = this.ft.bytesRefillRate) && void 0 !== s ? s : 25600, this.At = !Number.isFinite(this.St) || 0 >= this.St, this.kt = this.St;
            const o = this.ft.resyncIntervalMs;
            this.Et = Qi(o) && Number.isFinite(o) && o > 0 ? o : 3e5
        }
        reset() {
            this.vt = {}, this.Ot && (clearTimeout(this.Ot), this.Ot = void 0), this.bt = Date.now()
        }
        stop() {
            this.It.stop(), this.reset(), this.kt = this.St, this.yt = Date.now(), this.bt = -1 / 0
        }
    };
    let Oa = null;
    const Ea = {
        qt() {
            if (!Ji(Oa)) return Oa;
            if (Oa = !0, Gi($i)) Oa = !1;
            else try {
                const t = "__support__";
                Ea.jt(t, "xyz"), '"xyz"' !== Ea.Bt(t) && (Oa = !1), Ea.zt(t)
            } catch (t) {
                Oa = !1
            }
            return Oa
        },
        Ut(t) {
            fr.error("sessionStorage error: ", t)
        },
        Bt(t) {
            try {
                return null == $i ? void 0 : $i.sessionStorage.getItem(t)
            } catch (t) {
                Ea.Ut(t)
            }
            return null
        },
        Wt(t) {
            try {
                return JSON.parse(Ea.Bt(t)) || null
            } catch (t) {}
            return null
        },
        jt(t, e) {
            try {
                return null == $i || $i.sessionStorage.setItem(t, JSON.stringify(e)), !0
            } catch (t) {
                Ea.Ut(t)
            }
            return !1
        },
        zt(t) {
            try {
                null == $i || $i.sessionStorage.removeItem(t)
            } catch (t) {
                Ea.Ut(t)
            }
        }
    };
    hr.DEBUG = !1, hr.LIB_VERSION = "1.458.1", hr.LIB_NAME = "web";
    var Fa = hr,
        $a = class {
            constructor(t) {
                if (!t.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
                this.Ht = t.get_property.bind(t), this.Gt = t.persistence.set_property.bind(t.persistence)
            }
            trackSize(t, e) {
                this.Gt(po, {
                    sessionId: t,
                    size: this.currentTrackedSize(t) + e
                })
            }
            currentTrackedSize(t) {
                const e = this.Ht(po);
                return Hi(n = e) && Vi(n.sessionId) && Qi(n.size) && e.sessionId === t ? e.size : 0;
                var n
            }
        };

    function Da(t, e) {
        return function(t) {
            let e = 0;
            for (let n = 0; t.length > n; n++) e = (e << 5) - e + t.charCodeAt(n), e |= 0;
            return Math.abs(e)
        }(t) % 100 < Yi(100 * e, 0, 100, fr)
    }
    const La = new Set(["is_not", "not_icontains", "not_regex"]);

    function Na(t, e, n) {
        return !t || 0 === t.length || t.every(t => {
            const i = "person" === t.type ? n : e,
                r = null == i ? void 0 : i[t.key],
                s = t.operator || "exact";
            if (Gi(r) || Ji(r)) return La.has(s);
            const o = Us[s];
            return !!o && !Gi(t.value) && !Ji(t.value) && o(Ui(t.value) ? t.value.map(String) : [String(t.value)], Ui(r) ? r.map(String) : [String(r)])
        })
    }
    const Pa = vr("[SessionRecording]");

    function ja(t, e) {
        return e ? t : "x" + t
    }

    function Ba(t, e) {
        return t === e || t !== "x" + e && null
    }
    var Wa = class {
            constructor(t, e, n, i, r, s, o) {
                this._instance = t, this.ut = e, this.ct = n, this.dt = i, this.Vt = r, this.Qt = s, this.Zt = o, this.Jt = null, this.Yt = $o
            }
            onRemoteConfig(t) {
                this.Jt = Qi(t.sampleRate) ? t.sampleRate : null, "any" === t.triggerMatchType ? (this.Kt = new Mo([this.ct, this.ut]), this.Yt = Fo) : (this.Kt = new Io([this.ct, this.ut]), this.Yt = $o), this._instance.register_for_session({
                    [ro]: t.triggerMatchType
                }), this.ut.onConfig(t), this.ct.onConfig(t), this.dt.onConfig(t, (t, e) => {
                    this.Vt("linked_flag_matched", {
                        flag: t,
                        variant: e
                    }), this.Zt()
                })
            }
            getStatus(t) {
                return this.Yt({
                    receivedFlags: !0,
                    isRecordingEnabled: !0,
                    isSampled: t.isSampled,
                    rrwebError: t.rrwebError,
                    urlTriggerMatching: t.urlTriggerMatching,
                    eventTriggerMatching: t.eventTriggerMatching,
                    linkedFlagMatching: t.linkedFlagMatching,
                    sessionId: t.sessionId
                })
            }
            getMinimumDuration(t) {
                const e = this._instance.get_property(qs),
                    n = null == e ? void 0 : e.minimumDurationMilliseconds;
                return Qi(n) ? n : null
            }
            checkUrlTriggers(t, e, n, i) {
                this.ut.checkUrlTriggerConditions(e, n, i, t)
            }
            setupEventTriggerListeners(t, e, n) {
                if (0 !== this.ct.ot.length && Zi(this.Xt)) return this.Xt = t(t => {
                    try {
                        this.ct.checkEventTriggerConditions(t.event, n, e)
                    } catch (t) {
                        Pa.error("Could not activate event trigger", t)
                    }
                }), this.Xt
            }
            makeSamplingDecisions(t) {
                var e;
                const n = this.Jt;
                var i, r;
                if (!Qi(n)) return null === (i = this._instance.persistence) || void 0 === i || i.unregister("$session_is_sampled"), void(null === (r = this._instance.persistence) || void 0 === r || r.unregister("$replay_sample_rate"));
                const s = this._instance.get_property(Zs),
                    o = this._instance.get_property("$replay_sample_rate"),
                    a = Ba(s, t),
                    l = Qi(o) && o !== n,
                    u = Gi(o) && s === t,
                    c = l || u || !Xi(a),
                    h = c ? Da(t, n) : a;
                c && (h ? this.Vt("sampled") : Pa.warn(`Sample rate (${n}) has determined that this sessionId (${t}) will not be sent to the server.`)), null === (e = this._instance.persistence) || void 0 === e || e.register({
                    $session_is_sampled: ja(t, h),
                    $replay_sample_rate: Ji(o) && s === t ? null : n
                })
            }
            ensureSamplingDecision(t) {
                if (!Qi(this.Jt)) return;
                const e = this._instance.get_property(Zs);
                Xi(Ba(e, t)) || this.makeSamplingDecisions(t)
            }
            onFlushComplete() {}
            clearConditionalRecordingPersistence() {
                var t, e, n, i, r;
                null === (t = this._instance.persistence) || void 0 === t || t.unregister("$session_recording_event_trigger_activated_session"), null === (e = this._instance.persistence) || void 0 === e || e.unregister("$session_recording_url_trigger_activated_session"), null === (n = this._instance.persistence) || void 0 === n || n.unregister("$session_is_sampled"), null === (i = this._instance.persistence) || void 0 === i || i.unregister("$replay_sample_rate"), null === (r = this._instance.persistence) || void 0 === r || r.unregister("$session_past_minimum_duration")
            }
            updateActiveTriggers(t) {}
            hasPendingTriggers(t) {
                var e;
                return (null === (e = this.Kt) || void 0 === e ? void 0 : e.triggerStatus(t)) === bo
            }
            getPendingTriggerConditions(t) {
                return [{
                    label: "URL condition not matched",
                    status: this.ut.triggerStatusNoSideEffects(t)
                }, {
                    label: "event condition not matched",
                    status: this.ct.triggerStatusNoSideEffects(t)
                }, {
                    label: "linked flag condition not matched",
                    status: this.dt.triggerStatusNoSideEffects()
                }].filter(({
                    status: t
                }) => t === bo).map(({
                    label: t
                }) => t)
            }
            stop() {
                var t;
                null === (t = this.Xt) || void 0 === t || t.call(this), this.Xt = void 0, this.ct.stop(), this.ut.stop(), this.dt.stop()
            }
        },
        za = class {
            constructor(t, e, n, i, r) {
                this._instance = t, this.ut = e, this.Vt = n, this.te = i, this.Zt = r, this.ee = [], this.ne = new Map, this.ie = !1
            }
            onRemoteConfig(t) {
                t.triggerGroups && 0 !== t.triggerGroups.length ? (this.re(t.triggerGroups), this._instance.register_for_session({
                    [ro]: "v2_trigger_groups",
                    [so]: t.triggerGroups.length
                }), this.ut.onConfig(t)) : Pa.warn("[V2Strategy] No trigger groups configured")
            }
            getStatus(t) {
                return function(t) {
                    if (t.rrwebError) return vo;
                    if (!t.receivedFlags) return ho;
                    if (!t.isRecordingEnabled) return lo;
                    if (t.urlTriggerMatching.urlBlocked) return fo;
                    const e = t.triggerGroupMatchers,
                        n = t.triggerGroupSamplingResults;
                    if (0 === e.length) return lo;
                    let i = !1,
                        r = !1;
                    for (const s of e) {
                        const e = s.triggerStatus(t.sessionId);
                        if ("trigger_activated" === e) {
                            const t = s.group.id,
                                e = n.get(t);
                            Gi(e) ? fr.warn("[V2 Triggers] Group activated but no sampling decision found", {
                                groupId: t
                            }) : !0 === e && (r = !0)
                        } else "trigger_pending" === e && (i = !0)
                    }
                    return r ? uo : i ? ho : lo
                }({
                    receivedFlags: !0,
                    isRecordingEnabled: !0,
                    isSampled: t.isSampled,
                    rrwebError: t.rrwebError,
                    urlTriggerMatching: t.urlTriggerMatching,
                    eventTriggerMatching: t.eventTriggerMatching,
                    linkedFlagMatching: t.linkedFlagMatching,
                    sessionId: t.sessionId,
                    triggerGroupMatchers: this.ee,
                    triggerGroupSamplingResults: this.ne,
                    minimumDuration: this.getMinimumDuration(t.sessionId)
                })
            }
            getMinimumDuration(t) {
                let e = null;
                for (const n of this.ee)
                    if ("trigger_activated" === n.triggerStatus(t)) {
                        const t = n.group.minDurationMs;
                        Qi(t) && (Ji(e) || e > t) && (e = t)
                    }
                return e
            }
            checkUrlTriggers(t, e, n, i) {
                this.ut.checkUrlBlocklist(e, n);
                for (const i of this.ee) i.checkUrlTriggerConditions(e, n, e => {
                    this.oe(i, void 0) && (i.activateTrigger(e, t), this.updateActiveTriggers(t), this.Zt(e))
                }, t)
            }
            setupEventTriggerListeners(t, e, n) {
                return this.Xt = t(t => {
                    var n;
                    if (this.ie) return Pa.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (n = this.Xt) || void 0 === n || n.call(this), void(this.Xt = void 0);
                    try {
                        for (const n of this.ee) n.checkEventTriggerConditions(t.event, i => {
                            if (!this.oe(n, t.properties)) return;
                            const r = (n.group.conditions.events || []).filter(e => e.name === t.event),
                                s = this._instance.get_property(Rr);
                            r.some(e => !e.properties || 0 === e.properties.length || Na(e.properties, t.properties, s)) && (n.activateTrigger(i, e), this.updateActiveTriggers(e), this.Zt(i))
                        }, e)
                    } catch (t) {
                        Pa.error("Could not activate event trigger for trigger groups", t)
                    }
                }), this.Xt
            }
            makeSamplingDecisions(t) {
                for (const n of this.ee) {
                    var e;
                    const i = n.group,
                        r = i.id,
                        s = i.sampleRate,
                        o = "$posthog_sr_group_sampling_" + r,
                        a = this._instance.get_property(o);
                    let l = null,
                        u = !1,
                        c = !1,
                        h = !1;
                    if (Hi(a)) {
                        const e = a.sessionId,
                            n = a.sampleRate,
                            i = a.sampled;
                        u = "string" == typeof e && e !== t, c = Qi(n) && n !== s, l = e === t && Qi(n) && n === s && Xi(i) ? i : null
                    } else l = a === t || null, u = "string" == typeof a && a !== t, h = a === t;
                    const d = u || c || h || !Xi(l),
                        f = d ? Da(t + r, s) : l;
                    d && this.te("triggerGroupSamplingDecisionMade", {
                        group_id: r,
                        group_name: i.name,
                        sampleRate: s,
                        isSampled: f
                    }), this.ne.set(r, f), null === (e = this._instance.persistence) || void 0 === e || e.register({
                        [o]: {
                            sessionId: t,
                            sampleRate: s,
                            sampled: f
                        }
                    })
                }
                this.updateActiveTriggers(t)
            }
            ensureSamplingDecision(t) {}
            onFlushComplete() {
                this.ie = !0
            }
            clearConditionalRecordingPersistence() {
                var t, e, n;
                null === (t = this._instance.persistence) || void 0 === t || t.unregister("$session_is_sampled"), null === (e = this._instance.persistence) || void 0 === e || e.unregister("$replay_sample_rate"), null === (n = this._instance.persistence) || void 0 === n || n.unregister("$session_past_minimum_duration");
                for (const t of this.ee) {
                    var i, r, s;
                    const e = t.group.id;
                    null === (i = this._instance.persistence) || void 0 === i || i.unregister("$posthog_sr_group_event_trigger_" + e), null === (r = this._instance.persistence) || void 0 === r || r.unregister("$posthog_sr_group_url_trigger_" + e), null === (s = this._instance.persistence) || void 0 === s || s.unregister("$posthog_sr_group_sampling_" + e)
                }
            }
            updateActiveTriggers(t) {
                const e = [];
                for (const n of this.ee) {
                    const i = n.group,
                        r = i.id,
                        s = "trigger_activated" === n.triggerStatus(t),
                        o = !0 === this.ne.get(r);
                    s && e.push({
                        id: r,
                        name: i.name,
                        matched: !0,
                        sampled: o
                    })
                }
                this._instance.register_for_session({
                    [no]: e
                })
            }
            hasPendingTriggers(t) {
                for (const e of this.ee)
                    if ("trigger_pending" === e.triggerStatus(t)) return !0;
                return !1
            }
            getPendingTriggerConditions(t) {
                return this.ee.flatMap(e => "trigger_pending" !== e.triggerStatusNoSideEffects(t) ? [] : e.getPendingTriggerConditions(t).map(t => `trigger group "${e.group.name}": ${t}`))
            }
            stop() {
                var t;
                null === (t = this.Xt) || void 0 === t || t.call(this), this.Xt = void 0, this.ee.forEach(t => t.stop()), this.ee = [], this.ne.clear(), this.ut.stop()
            }
            oe(t, e) {
                const n = t.group.conditions.properties;
                return !n || 0 === n.length || Na(n, e, this._instance.get_property(Rr))
            }
            re(t) {
                this.ee.forEach(t => t.stop()), this.ee = [], this.ne.clear();
                for (const e of t) {
                    const t = new Eo(this._instance, e, (t, n) => {
                        this.Vt("linked_flag_matched", {
                            flag: t,
                            variant: n,
                            group_id: e.id,
                            group_name: e.name
                        }), this.Zt()
                    });
                    this.ee.push(t)
                }
            }
        };
    const Ua = 1e5,
        qa = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Ha = [],
        Ga = () => !1,
        Va = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Ja = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Za = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Qa = "Accommodation AdministrativeArea Country Place State".split(" "),
        Xa = {
            AggregateOffer: {
                offers: ["Offer"]
            },
            Brand: {
                name: !0
            },
            BreadcrumbList: {
                itemListElement: ["ListItem"]
            },
            CreativeWork: {
                genre: !0,
                dateCreated: !0,
                dateModified: !0,
                datePublished: !0,
                expires: !0,
                learningResourceType: !0,
                educationalLevel: !0,
                educationalUse: !0,
                interactivityType: !0,
                aggregateRating: ["AggregateRating"],
                potentialAction: Ja,
                publisher: Za
            },
            Event: {
                startDate: !0,
                endDate: !0,
                previousStartDate: !0,
                aggregateRating: ["AggregateRating"],
                offers: ["AggregateOffer", "Offer"]
            },
            ItemList: {
                itemListElement: ["ListItem"]
            },
            ListItem: {
                item: Ha
            },
            Offer: {
                seller: Za
            },
            Organization: {
                name: !0,
                legalName: !0,
                foundingDate: !0,
                dissolutionDate: !0,
                aggregateRating: ["AggregateRating"],
                brand: ["Brand"]
            },
            Place: {
                aggregateRating: ["AggregateRating"]
            },
            Product: {
                name: !0,
                sku: !0,
                mpn: !0,
                gtin: !0,
                gtin8: !0,
                gtin12: !0,
                gtin13: !0,
                gtin14: !0,
                productID: !0,
                productGroupID: !0,
                asin: !0,
                model: !0,
                category: !0,
                color: !0,
                material: !0,
                pattern: !0,
                size: !0,
                productionDate: !0,
                releaseDate: !0,
                brand: ["Brand", "Organization"],
                manufacturer: Za,
                offers: ["Offer", "AggregateOffer"],
                aggregateRating: ["AggregateRating"]
            },
            Service: {
                name: !0,
                serviceType: !0,
                category: !0,
                provider: Za,
                areaServed: Qa,
                offers: ["AggregateOffer", "Offer"],
                aggregateRating: ["AggregateRating"]
            },
            OfferCatalog: {
                name: !0,
                itemListElement: Ha
            }
        },
        Ka = [
            ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Xa.CreativeWork],
            ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Xa.Event],
            [Za, Xa.Organization],
            [Qa, Xa.Place],
            ["Car IndividualProduct ProductGroup ProductModel".split(" "), Xa.Product]
        ];

    function Ya(t, e) {
        return Wi.call(t, e) ? t[e] : void 0
    }

    function tl(t) {
        const e = typeof t;
        return Ji(t) || "string" === e || "number" === e || "boolean" === e
    }

    function el(t, e) {
        return e && function(t) {
            return Vi(t) && /^(https?:\/\/|\/|\.\.?\/)/i.test(t.trim())
        }(t) ? e(t.trim()) || void 0 : t
    }

    function nl(t, e) {
        return Ui(t) && t.every(tl) ? t.map(t => el(t, e)).filter(t => !Gi(t)) : tl(t) ? el(t, e) : void 0
    }

    function il(t, e) {
        if ("string" != typeof t) return;
        const n = t.trim(),
            i = n.indexOf("#"),
            r = 0 > i ? n : n.slice(i + 1);
        if (!(!r || 0 > i && (/^[a-z][a-z\d+.-]*:/i.test(n) || n.includes("/") || n.includes("?")))) try {
            return e(r) ? r : void 0
        } catch (t) {
            return
        }
    }

    function rl(t) {
        if (Wi.call(Xa, t)) return Xa[t];
        for (const [e, n] of Ka)
            if (e.includes(t)) return n
    }

    function sl(t, e, n) {
        Object.defineProperty(t, e, {
            configurable: !0,
            enumerable: !0,
            value: n,
            writable: !0
        })
    }

    function ol(t, e, n, i) {
        if (Ui(t)) {
            const r = t.map(t => ol(t, e, n, i)).filter(t => !Gi(t));
            return r.length ? r : void 0
        }
        return al(t, e, n, i) || void 0
    }

    function al(t, e, n, i) {
        if (!Hi(t) || ! function(t) {
                return t.remainingNodes ? (t.remainingNodes--, !0) : (t.exceeded = !0, !1)
            }(n)) return null;
        const r = Ya(t, "@type"),
            s = function(t) {
                const e = new Set,
                    n = "string" == typeof t ? [t] : Ui(t) ? t : [],
                    i = [];
                for (const t of n) {
                    if ("string" != typeof t) continue;
                    const n = t.replace(/^https?:\/\/schema\.org\//, "");
                    if (100 >= n.length && qa.test(n) && !e.has(n) && (e.add(n), i.push(n), 20 === i.length)) break
                }
                return i
            }(r),
            o = s.filter(t => !!rl(t) && (!i || !i.length || i.includes(t))),
            a = {};
        for (const i of Va) {
            const o = "@type" === i ? s.length ? "string" == typeof r ? s[0] : s : void 0 : "@id" === i ? il(Ya(t, i), e) : nl(Ya(t, i), n.maskUrl);
            Gi(o) || sl(a, i, o)
        }
        for (const i of o) {
            const r = rl(i);
            for (const i of Object.keys(r)) {
                const s = Ya(t, i),
                    o = r[i];
                if (!0 === o) {
                    const t = nl(s, n.maskUrl);
                    Gi(t) || sl(a, i, t)
                } else {
                    const t = ol(s, e, n, o);
                    Gi(t) || sl(a, i, t)
                }
            }
        }
        const l = ol(Ya(t, "@graph"), e, n);
        return Gi(l) || sl(a, "@graph", l), Object.keys(a).length ? a : null
    }

    function ll(t, e, n) {
        if (!Hi(t)) return null;
        const r = Ya(t, "@context");
        if ("string" != typeof r || !/^https?:\/\/schema\.org\/?$/.test(r)) return null;
        const s = al(t, e, n);
        return s ? i({
            "@context": "https://schema.org"
        }, s) : null
    }

    function ul(t) {
        var e;
        return "SCRIPT" === t.nodeName && "application/ld+json" === (null === (e = t.getAttribute("type")) || void 0 === e ? void 0 : e.trim().toLowerCase())
    }

    function cl(t, e, n) {
        if ("string" == typeof e ? t.classList.contains(e) : e && Array.from(t.classList).some(t => (e.lastIndex = 0, e.test(t)))) return !0;
        try {
            return !!n && t.matches(n)
        } catch (t) {
            return !1
        }
    }

    function hl(t, e, n) {
        for (let i = t; i;) {
            if (cl(i, e, n)) return !0;
            const t = i.parentNode;
            i = i.parentElement || (t && t.nodeType === t.DOCUMENT_FRAGMENT_NODE ? t.host : null)
        }
        return !1
    }

    function dl(t) {
        return ul(t) ? [t] : t.nodeType !== t.ELEMENT_NODE ? [] : Array.from(t.querySelectorAll("script")).filter(ul)
    }
    const fl = 3e5,
        vl = ["blockClass", "blockSelector", "ignoreClass", "maskTextClass", "maskTextSelector", "maskTextFn", "maskAllInputs", "maskInputOptions", "maskInputFn", "selectMaskingFn", "maskAllElementAttributes", "maskAttributeFn", "maskCapturedNetworkRequestFn", "maskNetworkRequestFn", "recordHeaders", "recordBody", "captureCanvas"];

    function pl(t) {
        return Hi(t) ? t.network_timing : t
    }
    const ml = /^please (take full snapshot|add custom event) after start recording$/,
        gl = vr("[SessionRecording]"),
        yl = [1, 2, 3, 4, 5, 6, 7, 12],
        bl = t => ({
            rrwebMethod: t,
            enqueuedAt: Date.now(),
            attempt: 1
        });

    function wl() {
        var t;
        return null == ji || null === (t = ji.__PosthogExtensions__) || void 0 === t ? void 0 : t.rrweb
    }

    function kl() {
        var t;
        return null === (t = wl()) || void 0 === t ? void 0 : t.record
    }

    function _l(t) {
        return Sl.apply(this, arguments)
    }

    function Sl() {
        return Sl = s(function*(t) {
            const e = yield function(t) {
                return ur.apply(this, arguments)
            }(wa(t), Fa.DEBUG, {
                rethrow: !0
            });
            return ya(new Uint8Array(yield e.arrayBuffer()), !0)
        }), Sl.apply(this, arguments)
    }
    let Cl, Ml;
    const Il = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
    let Rl = !1;

    function xl(t) {
        return Al.apply(this, arguments)
    }

    function Al() {
        return (Al = s(function*(t) {
            var e;
            return Ui(t) && 0 === t.length ? Cl || (Ml = null !== (e = Ml) && void 0 !== e ? e : _l([]).then(t => (Cl = t, t)).catch(t => {
                throw Cl = void 0, Ml = void 0, t
            }), Ml) : _l(t)
        })).apply(this, arguments)
    }

    function Tl(t) {
        return Il && !Rl && function(t) {
            return 2 === t.type || 3 === t.type && (0 === t.data.source || 8 === t.data.source)
        }(t)
    }

    function Ol() {
        return (Ol = s(function*(t) {
            try {
                if (2 === t.type) return Ia(Ra(t, yield _l(t.data)));
                if (3 === t.type && 0 === t.data.source) {
                    const [e, n, i, r] = yield Promise.all([xl(t.data.texts), xl(t.data.attributes), xl(t.data.removes), xl(t.data.adds)]);
                    return Ia(xa(t, {
                        texts: e,
                        attributes: n,
                        removes: i,
                        adds: r
                    }))
                }
                if (3 === t.type && 8 === t.data.source) {
                    const [e, n] = yield Promise.all([t.data.adds ? _l(t.data.adds) : void 0, t.data.removes ? _l(t.data.removes) : void 0]);
                    return Ia(xa(t, {
                        adds: e,
                        removes: n
                    }))
                }
            } catch (e) {
                return (t => {
                    if (!t || "object" != typeof t) return !1;
                    const e = "name" in t ? String(t.name) : "";
                    return (t => !(!t || "object" != typeof t) && "NotReadableError" === ("name" in t ? String(t.name) : ""))(t) || e === nr
                })(e) && (Rl = !0), gl.warn("could not compress event asynchronously - trying synchronous compression", e), Aa(t)
            }
            return {
                event: t,
                size: Lo(t)
            }
        })).apply(this, arguments)
    }

    function El(t, e) {
        return 5 === t.type && t.data.tag === e
    }

    function Fl(t) {
        return El(t, "sessionIdle")
    }

    function $l(t) {
        return El(t, "$session_ending")
    }

    function Dl(t) {
        return El(t, "$session_starting")
    }
    var Ll = class {
        get sessionId() {
            return this.se
        }
        get ae() {
            if (!this._instance.sessionManager) throw new Error("[SessionRecording] must be started with a valid sessionManager.");
            return this._instance.sessionManager
        }
        get le() {
            return this._instance.config.session_recording.session_idle_threshold_ms || 3e5
        }
        get ue() {
            return Ba(this._instance.get_property(Zs), this.sessionId)
        }
        get Jt() {
            var t;
            const e = null === (t = this.ce) || void 0 === t ? void 0 : t.sampleRate;
            return Qi(e) ? e : null
        }
        get de() {
            var t, e;
            return null !== (t = null === (e = this.he) || void 0 === e ? void 0 : e.getMinimumDuration(this.sessionId)) && void 0 !== t ? t : null
        }
        constructor(t, e) {
            this._instance = t, this.supportsSelectMasking = !0, this.fe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.ve = void 0, this.pe = void 0, this.me = !1, this.ge = Date.now(), this.ye = !1, this.be = [], this.we = "unknown", this.ke = 0, this.Se = 0, this._e = 0, this.xe = 0, this.Ce = 0, this.Me = !1, this.Te = !1, this.Ie = !1, this.Ae = !1, this.Re = !1, this.Oe = !1, this.Ee = !1, this.$e = 0, this.Le = void 0, this.De = void 0, this.Fe = 0, this.Pe = void 0, this.Ne = void 0, this.qe = 0, this.je = !1, this.Be = !1, this.ze = !1, this.Ue = !1, this.We = !1, this.He = !1, this.Ge = !1, this.Ve = !1, this.Qe = !1, this.Ze = void 0, this.Je = void 0, this.Ye = !1, this.Ke = [], this.Xe = 0, this.tn = 0, this.en = 0, this.nn = !1, this.rn = void 0, this.Xt = void 0, this.sn = void 0, this.an = void 0, this.ln = void 0, this.un = (t, e, n) => {
                var i, r, s, o;
                if (!n) return;
                if (t === this.se && e === this.cn) return;
                const a = !n.noSessionId && (n.activityTimeout || n.sessionPastMaximumLength),
                    l = this.se,
                    u = this.cn;
                var c;
                if (a && this.te("$session_ending", {
                        currentSessionId: l,
                        currentWindowId: u,
                        nextSessionId: t,
                        nextWindowId: e,
                        changeReason: n,
                        lastActivityTimestamp: this.ge,
                        flushed_size: null === (c = this.dn) || void 0 === c ? void 0 : c.currentTrackedSize(l)
                    }), null === (i = this._instance.persistence) || void 0 === i || i.unregister("$debug_first_full_snapshot_timestamp"), null === (r = wl()) || void 0 === r || null === (s = r.resetMaxDepthState) || void 0 === s || s.call(r), this.te("$session_id_change", {
                        sessionId: t,
                        windowId: e,
                        changeReason: n
                    }), this.hn(), !(!1 === this.we && this.isStarted || this.se === t && this.cn === e)) {
                    const e = this.se !== t && !1 !== this.we;
                    this.we = "unknown", this.fn(e)
                }
                a && this.te("$session_starting", {
                    previousSessionId: l,
                    previousWindowId: u,
                    nextSessionId: t,
                    nextWindowId: e,
                    changeReason: n,
                    lastActivityTimestamp: this.ge
                }), null === (o = this.he) || void 0 === o || o.makeSamplingDecisions(t)
            }, this.vn = !1, this.pn = () => {
                var t;
                return (null === (t = this._instance.persistence) || void 0 === t ? void 0 : t.props.$session_past_minimum_duration) === this.se
            }, this.mn = () => {
                var t, e;
                if (0 === this.Pt.data.length) return null;
                const n = null === (t = this.Pt.data[0]) || void 0 === t ? void 0 : t.timestamp,
                    i = null === (e = this.Pt.data[this.Pt.data.length - 1]) || void 0 === e ? void 0 : e.timestamp;
                return Qi(n) && Qi(i) ? i - n : null
            }, this.gn = () => {
                var t, e;
                const n = this.de;
                if (!Qi(n)) return !1;
                if (null === (t = null === (e = this._instance.config.session_recording) || void 0 === e ? void 0 : e.strictMinimumDuration) || void 0 === t || !t) {
                    const t = this.yn;
                    return Qi(t) && t >= 0 && n > t
                }
                if (this.pn()) return !1;
                const i = this.mn();
                return !!Ji(i) || n > i || (null === (r = this._instance.persistence) || void 0 === r || r.register({
                    $session_past_minimum_duration: this.se
                }), !1);
                var r
            }, this.bn = () => {
                "buffering" !== this.status ? (this.Me && this.Te && this.wn && (this.kn(void 0), this.Ie && (this.Ie = !1, this.Qt())), this.Sn(), this._n(!0)) : this.xn()
            }, this.Cn = () => {
                this.bn()
            }, this.Mn = () => {
                this.te("browser offline", {})
            }, this.Tn = () => {
                this.te("browser online", {})
            }, this.In = () => {
                (null == Li ? void 0 : Li.visibilityState) && ("visible" === Li.visibilityState && (this.wn = !0), this.te("window " + Li.visibilityState, {}))
            }, this.wn = null == e || e;
            const {
                sessionId: n,
                windowId: i,
                sessionStartTimestamp: r
            } = this.ae.checkAndGetSessionAndWindowId();
            this.se = n, this.cn = i, this._sessionStartTimestamp = r, this.dt = new To(this._instance), this.ut = new Ao(this._instance), this.ct = new Oo(this._instance), this.Pt = this.xn(), this.An = function(t) {
                return "ph_replay_pending_buffer_" + JSON.stringify([t.persistence_name || t.token, t.token])
            }(this._instance.config), this.ae.sessionTimeoutMs > this.le || gl.warn(`session_idle_threshold_ms (${this.le}) is greater than the session timeout (${this.ae.sessionTimeoutMs}). Session will never be detected as idle`), this.dn = new $a(this._instance)
        }
        setDocumentWasEverVisible(t) {
            t && (this.wn = !0)
        }
        get Rn() {
            var t, e, n, i, r, s, o, a, l;
            const u = null === (t = this.ce) || void 0 === t ? void 0 : t.masking,
                c = {
                    maskAllInputs: null === (e = this._instance.config.session_recording) || void 0 === e ? void 0 : e.maskAllInputs,
                    maskTextSelector: null === (n = this._instance.config.session_recording) || void 0 === n ? void 0 : n.maskTextSelector,
                    blockSelector: null === (i = this._instance.config.session_recording) || void 0 === i ? void 0 : i.blockSelector,
                    maskAllElementAttributes: null === (r = this._instance.config.session_recording) || void 0 === r ? void 0 : r.maskAllElementAttributes
                },
                h = null !== (s = null == c ? void 0 : c.maskAllInputs) && void 0 !== s ? s : null == u ? void 0 : u.maskAllInputs,
                d = null !== (o = null == c ? void 0 : c.maskTextSelector) && void 0 !== o ? o : null == u ? void 0 : u.maskTextSelector,
                f = null !== (a = null == c ? void 0 : c.blockSelector) && void 0 !== a ? a : null == u ? void 0 : u.blockSelector,
                v = null !== (l = null == c ? void 0 : c.maskAllElementAttributes) && void 0 !== l ? l : null == u ? void 0 : u.maskAllElementAttributes;
            return Gi(h) && Gi(d) && Gi(f) && Gi(v) ? void 0 : {
                maskAllInputs: null == h || h,
                maskTextSelector: d,
                blockSelector: f,
                maskAllElementAttributes: v
            }
        }
        On() {
            var t;
            if (this.We) return;
            const e = null === (t = this.ce) || void 0 === t ? void 0 : t.masking;
            if (Zi(e)) return;
            const n = this._instance.config.session_recording,
                i = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter(t => {
                    const i = null == n ? void 0 : n[t],
                        r = e[t];
                    return !Gi(i) && i !== r
                });
            0 !== i.length && (this.We = !0, gl.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + i.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
                client: {
                    maskAllInputs: null == n ? void 0 : n.maskAllInputs,
                    maskTextSelector: null == n ? void 0 : n.maskTextSelector,
                    blockSelector: null == n ? void 0 : n.blockSelector,
                    maskAllElementAttributes: null == n ? void 0 : n.maskAllElementAttributes
                },
                project: e
            }))
        }
        get En() {
            var t;
            return Yi(null === (t = this._instance.config.session_recording.canvasCapture) || void 0 === t ? void 0 : t.resolutionScale, .1, 1, vr("canvas recording resolution scale"), 1)
        }
        get $n() {
            var t, e, n, i, r, s, o;
            const a = this._instance.config.session_recording.captureCanvas,
                l = null === (t = this.ce) || void 0 === t ? void 0 : t.canvasRecording,
                u = null !== (e = null !== (n = null == a ? void 0 : a.recordCanvas) && void 0 !== n ? n : null == l ? void 0 : l.enabled) && void 0 !== e && e,
                c = null !== (i = null !== (r = null == a ? void 0 : a.canvasFps) && void 0 !== r ? r : null == l ? void 0 : l.fps) && void 0 !== i ? i : 4;
            let h = null !== (s = null !== (o = null == a ? void 0 : a.canvasQuality) && void 0 !== o ? o : null == l ? void 0 : l.quality) && void 0 !== s ? s : .4;
            if ("string" == typeof h) {
                const t = parseFloat(h);
                h = isNaN(t) ? .4 : t
            }
            return {
                enabled: u,
                fps: Yi(c, 0, 12, vr("canvas recording fps"), 4),
                quality: Yi(h, 0, 1, vr("canvas recording quality"), .4)
            }
        }
        get Ln() {
            var t;
            const e = !!(null === (t = this.ce) || void 0 === t ? void 0 : t.consoleLogRecordingEnabled),
                n = this._instance.config.enable_recording_console_log;
            return null != n ? n : e
        }
        get Dn() {
            var t, e, n;
            const i = null === (t = this.ce) || void 0 === t ? void 0 : t.networkPayloadCapture,
                r = {
                    recordHeaders: null === (e = this._instance.config.session_recording) || void 0 === e ? void 0 : e.recordHeaders,
                    recordBody: null === (n = this._instance.config.session_recording) || void 0 === n ? void 0 : n.recordBody
                },
                s = !1 !== r.recordHeaders && (r.recordHeaders || (null == i ? void 0 : i.recordHeaders)),
                o = !1 !== r.recordBody && (r.recordBody || (null == i ? void 0 : i.recordBody)),
                a = pl(this._instance.config.capture_performance),
                l = pl(null == i ? void 0 : i.capturePerformance),
                u = !!(Xi(a) ? a : l);
            return s || o || u ? {
                recordHeaders: s,
                recordBody: o,
                recordPerformance: u
            } : void 0
        }
        Fn() {
            var t, e;
            const n = [],
                r = null === (t = ji.__PosthogExtensions__) || void 0 === t || null === (t = t.rrwebPlugins) || void 0 === t ? void 0 : t.getRecordConsolePlugin;
            r && this.Ln && n.push(r());
            const s = null === (e = ji.__PosthogExtensions__) || void 0 === e || null === (e = e.rrwebPlugins) || void 0 === e ? void 0 : e.getRecordNetworkPlugin;
            if (this.Dn && qi(s))
                if (!kr.includes(Ni.hostname) || this._forceAllowLocalhostNetworkCapture) {
                    const t = qi(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
                    n.push(s(i(i({}, ((t, e, n) => {
                        const r = {
                                payloadSizeLimitBytes: Hr.payloadSizeLimitBytes,
                                performanceEntryTypeToObserve: [...Hr.performanceEntryTypeToObserve],
                                payloadHostDenyList: [...e.payloadHostDenyList || [], ...Hr.payloadHostDenyList]
                            },
                            s = !1 !== t.session_recording.recordHeaders && e.recordHeaders,
                            o = !1 !== t.session_recording.recordBody && e.recordBody,
                            a = !1 !== t.capture_performance && e.recordPerformance,
                            l = (t => {
                                const e = qr(t);
                                return t => ((null == t ? void 0 : t.requestBody) && (t.requestBody = Xr(t.requestBody, t.requestHeaders, e, "Request")), (null == t ? void 0 : t.responseBody) && (t.responseBody = Xr(t.responseBody, t.responseHeaders, e, "Response")), t)
                            })(r),
                            u = e => {
                                return l(((t, e, n) => {
                                    var i;
                                    if (null == n ? void 0 : n(t.name)) return;
                                    const r = gr(t.name);
                                    let s = 0 === e.indexOf("http") ? null === (i = gr(e)) || void 0 === i ? void 0 : i.pathname : e;
                                    "/" === s && (s = "");
                                    const o = null == r ? void 0 : r.pathname.replace(s || "", "");
                                    return r && o && Qr.some(t => 0 === o.indexOf(t)) ? void 0 : t
                                })((Zr((i = e).requestHeaders), Zr(i.responseHeaders), i), t.api_host, n));
                                var i
                            },
                            c = qi(t.session_recording.maskNetworkRequestFn);
                        return c && qi(t.session_recording.maskCapturedNetworkRequestFn) ? fr.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : c && (t.session_recording.maskCapturedNetworkRequestFn = e => {
                            const n = t.session_recording.maskNetworkRequestFn({
                                url: e.name
                            });
                            if (n || !e.isInitial) return i(i({}, e), {}, {
                                name: null == n ? void 0 : n.url
                            })
                        }), r.maskRequestFn = qi(t.session_recording.maskCapturedNetworkRequestFn) ? e => {
                            var n, i;
                            const r = u(e);
                            if (!r) return;
                            const s = r.isInitial ? {
                                    name: "",
                                    entryType: r.entryType,
                                    startTime: r.startTime,
                                    duration: r.duration,
                                    endTime: r.endTime,
                                    timeOrigin: r.timeOrigin,
                                    timestamp: r.timestamp,
                                    isInitial: !0
                                } : void 0,
                                o = null === (n = (i = t.session_recording).maskCapturedNetworkRequestFn) || void 0 === n ? void 0 : n.call(i, r);
                            return Zi(o) && s ? (Yr.add(s), s) : null != o ? o : void 0
                        } : t => function(t) {
                            if (!Gi(t)) return t.requestBody = Kr(t.requestBody, "Request"), t.responseBody = Kr(t.responseBody, "Response"), t
                        }(u(t)), i(i(i({}, Hr), r), {}, {
                            recordHeaders: s,
                            recordBody: o,
                            recordPerformance: a,
                            recordInitialRequests: a,
                            streamNetworkBody: !0 === t.session_recording.streamNetworkBody
                        })
                    })(this._instance.config, this.Dn, t)), {}, {
                        captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch,
                        returnFetchResponseEarly: !0 === this._instance.config.__preview_replay_early_fetch_response
                    })))
                } else gl.info("NetworkCapture not started because we are on localhost.");
            return n
        }
        Pn(t) {
            return this._instance.config.disable_capture_url_hashes ? er(t) : t
        }
        Nn(t, e = !1) {
            const n = e ? er(t) : this.Pn(t),
                i = this._instance.config.mask_personal_data_properties ? [...wr, ...this._instance.config.custom_personal_data_properties || []] : [];
            return this.qn(function(t, e, n) {
                if (!(t && e && e.length && t.includes("?"))) return t;
                const i = t.split(/#(.*)/),
                    r = i[1],
                    s = (i[0] || "").split(/\?(.*)/),
                    o = s[1];
                if (null == o) return t;
                const a = new Set(e),
                    l = t => !!a.has(t) || (t.includes("%") || t.includes("+")) && a.has((t => {
                        const e = t.replace(/\+/g, " ");
                        try {
                            return decodeURIComponent(e)
                        } catch (t) {
                            return e.replace(/(?:%[0-9a-fA-F]{2})+/g, t => {
                                try {
                                    return decodeURIComponent(t)
                                } catch (e) {
                                    return t.replace(/%[0-7][0-9a-fA-F]/g, t => decodeURIComponent(t))
                                }
                            })
                        }
                    })(t)),
                    u = s[0],
                    c = o.split("&"),
                    h = [];
                for (let t = 0; c.length > t; t++) {
                    const e = c[t].split("?");
                    let i = 0;
                    for (; e.length > i && !l(e[i].split("=")[0]);) i++;
                    h.push(e.length > i ? e.slice(0, i).concat(e[i].split("=")[0] + "=" + n).join("?") : c[t])
                }
                let d = u + "?" + h.join("&");
                return null != r && (d += "#" + r), d
            }(n, i, "<masked>"))
        }
        qn(t) {
            const e = this._instance.config.session_recording;
            if (e.maskCapturedNetworkRequestFn) {
                var n;
                const i = e.maskCapturedNetworkRequestFn({
                    name: t
                });
                return null !== (n = null == i ? void 0 : i.name) && void 0 !== n ? n : null == i ? void 0 : i.url
            }
            if (e.maskNetworkRequestFn) {
                const n = e.maskNetworkRequestFn({
                    url: t
                });
                return null == n ? void 0 : n.url
            }
            return t
        }
        jn(t) {
            try {
                return t.rrwebMethod(), !0
            } catch (r) {
                var e, n, i;
                this.$e += 1;
                const s = String(null !== (e = null == r ? void 0 : r.message) && void 0 !== e ? e : r);
                return this.Le = ml.test(s) ? s : "other", this.De = null === (n = kl()) || void 0 === n || null === (i = n.isRecording) || void 0 === i ? void 0 : i.call(n), 10 > this.be.length ? this.be.push({
                    enqueuedAt: t.enqueuedAt || Date.now(),
                    attempt: t.attempt + 1,
                    rrwebMethod: t.rrwebMethod
                }) : gl.warn("could not emit queued rrweb event.", r, t), !1
            }
        }
        te(t, e) {
            const n = this.jn(bl(() => kl().addCustomEvent(t, e)));
            return n || this.Bn(), n
        }
        zn() {
            var t;
            return this.me && !0 === (null === (t = this._instance.config.session_recording) || void 0 === t ? void 0 : t.captureJsonLd) && !this.ut.urlBlocked && !0 !== this.we
        }
        Un(t) {
            if (!this.zn()) return !1;
            try {
                const e = kl();
                return !!e && (e.addCustomEvent("$json_ld", t), this.zn())
            } catch (t) {
                return !1
            }
        }
        Wn(t = !1) {
            Promise.resolve().then(() => {
                var e;
                return null === (e = this.Hn) || void 0 === e ? void 0 : e.scan(t)
            })
        }
        Gn() {
            try {
                if (this._instance.config.capture_pageview || !$i) return;
                const t = new URL($i.location.href),
                    e = this.Nn(t.origin + t.pathname + t.search);
                this.Vn !== e && (this.Vn = e, this.te("$url_changed", {
                    href: e
                }))
            } catch (t) {}
        }
        Qn() {
            if (this.be.length) {
                const t = [...this.be];
                this.be = [], t.forEach(t => {
                    Date.now() - t.enqueuedAt > 2e3 || this.jn(t)
                })
            }
        }
        Qt() {
            const t = this.jn(bl(() => kl().takeFullSnapshot()));
            return t || this.Bn(), t
        }
        Bn() {
            const t = this.ve;
            t && !this.je && (this.je = !0, setTimeout(() => {
                this.je = !1, this.Zn(t)
            }, 0))
        }
        Zn(t) {
            var e, n;
            const i = Date.now();
            if (this.ve !== t || this.Pe || !this.Be || this.Jn || !["interactive", "complete"].includes(null !== (e = null == Li ? void 0 : Li.readyState) && void 0 !== e ? e : "") || !Gi(this.Ne) && fl > i - this.Ne) return;
            this.Ne = i, this.qe += 1, gl.warn("rrweb stopped recording while replay was started, restarting it");
            const r = () => {
                    this.ve = void 0;
                    const e = {
                        stopRequested: !1,
                        startRequested: !1
                    };
                    this.Pe = e;
                    try {
                        this.Yn(t)
                    } finally {
                        this.Pe = void 0
                    }
                    this.be = [], e.stopRequested && !e.startRequested || this._instance.config.disable_session_recording || this._instance.has_opted_out_capturing() || this.Kn()
                },
                s = null === (n = kl()) || void 0 === n ? void 0 : n.withStyleRuleSourceHandoff;
            this.ze = !0;
            try {
                s ? s(t, r) : r()
            } finally {
                this.ze = !1
            }
            this.isStarted && this.te("$replay_recorder_restarted", {
                reason: "rrweb_not_recording"
            })
        }
        get Xn() {
            var t, e, n;
            if ((null === (t = this.he) || void 0 === t ? void 0 : t.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
                var i;
                const t = null === (i = this._instance.config.session_recording) || void 0 === i ? void 0 : i.trigger_pending_buffer_interval_millis;
                return Qi(t) && Number.isFinite(t) && t >= 1e3 && 36e5 >= t ? t : 6e4
            }
            return null !== (e = null === (n = this._instance.config.session_recording) || void 0 === n ? void 0 : n.full_snapshot_interval_millis) && void 0 !== e ? e : fl
        }
        ti() {
            if (this.ei && clearInterval(this.ei), !0 === this.we) return;
            const t = this.Xn;
            t && (this.ei = setInterval(() => {
                this.Qt()
            }, t))
        }
        Zt(t) {
            "event" === t && this.ni(), !this.ut.urlBlocked && ["sampled", "active"].includes(this.status) && this.ti()
        }
        ii() {
            var t;
            this.ut.urlBlocked || (this.ut.urlBlocked = !0, null === (t = this.Hn) || void 0 === t || t.scan(), clearInterval(this.ei), gl.info("recording paused due to URL blocker"), this.te("recording paused", {
                reason: "url blocker"
            }))
        }
        ri() {
            var t;
            this.ut.urlBlocked && (null === (t = this.Hn) || void 0 === t || t.scan(), this.ut.urlBlocked = !1, this.Qt(), this.Wn(), this.ti(), this.te("recording resumed", {
                reason: "left blocked url"
            }), gl.info("recording resumed"))
        }
        oi(t, e) {
            var n;
            if ("event" === t && this.ni(), !this.ye && (null === (n = this.he) || void 0 === n ? void 0 : n.hasPendingTriggers(this.sessionId))) {
                this.ye = !0;
                try {
                    var i, r;
                    const n = "url" === t ? Qs : Xs;
                    null === (i = this._instance.persistence) || void 0 === i || i.register({
                        [n]: this.sessionId
                    }), null === (r = this.he) || void 0 === r || r.updateActiveTriggers(this.sessionId), this.Zt(), this._n(), this.Vt(t + "_trigger_matched", {
                        ["url" === t ? "matchedUrl" : "matchedEvent"]: e
                    })
                } finally {
                    this.ye = !1
                }
            }
        }
        get isStarted() {
            return !!this.ve
        }
        get ce() {
            const t = this._instance.get_property(qs);
            if (!t) return;
            let e;
            try {
                e = Hi(t) ? t : JSON.parse(t)
            } catch (t) {
                return void gl.warn("persisted remote config for session recording is invalid and will be ignored", t)
            }
            if (!this.isStarted && !this.vn && !this.ze) {
                var n;
                const i = null !== (n = e.cache_timestamp) && void 0 !== n ? n : Date.now();
                if (Date.now() - i > 36e5) return void gl.info("persisted remote config for session recording is stale and will be ignored", {
                    cacheTimestamp: i,
                    persistedConfig: t
                })
            }
            return e
        }
        si(t, e, n) {
            this._instance.get_property(t) && (e(), n())
        }
        start(t) {
            var e, n;
            const i = this.ce;
            if (!i) return void gl.info("remote config must be stored in persistence before recording can start");
            if (this.nn) {
                if (!Gi(this.ai) && !this.Ae && !this.Ie) {
                    const t = this.Me;
                    this.Me = !0, this.Sn(), this.Me = t
                }
                this.li(), this.ui()
            }
            if (!this.isStarted) {
                const t = !1 !== this.we && !this.Re;
                this.kn(t ? "no_interaction_since_recording_started" : void 0), this.Re = !1, this.Te = t, this.Ie = !1, this.Ae = !1
            }
            const {
                sessionId: r,
                windowId: s,
                sessionStartTimestamp: o
            } = this.ae.checkAndGetSessionAndWindowId();
            this.se = r, this.cn = s, this._sessionStartTimestamp = o, this.isStarted || (this.ci = this.di()), this.hi(), this.fi(), null === (e = this._instance.persistence) || void 0 === e || e.unregister("$debug_first_full_snapshot_timestamp"), (null == i ? void 0 : i.endpoint) && (this.fe = null == i ? void 0 : i.endpoint);
            const a = 2 === (null == i ? void 0 : i.version) && (null == i ? void 0 : i.triggerGroups) && i.triggerGroups.length > 0,
                l = this.en;
            this.he instanceof za && this.he.stop(), a ? (this.dt.stop(), this.he = new za(this._instance, this.ut, this.Vt.bind(this), this.te.bind(this), this.Zt.bind(this))) : this.he = new Wa(this._instance, this.ut, this.ct, this.dt, this.Vt.bind(this), this.Qt.bind(this), this.Zt.bind(this));
            const u = this.he;
            u.onRemoteConfig(i), l === this.en && this._instance.has_opted_out_capturing() && this.stop(), l === this.en ? (null === (n = this.Xt) || void 0 === n || n.call(this), this.Xt = this.he.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, (t, e) => this.oi(t, e)), this.si(Hs, () => {
                this.overrideSampling()
            }, () => {
                var t;
                return null === (t = this._instance.persistence) || void 0 === t ? void 0 : t.unregister(Hs)
            }), this.si(Gs, () => {
                this.overrideLinkedFlag()
            }, () => {
                var t;
                return null === (t = this._instance.persistence) || void 0 === t ? void 0 : t.unregister(Gs)
            }), this.si(Js, () => {
                this.overrideTrigger("event")
            }, () => {
                var t;
                return null === (t = this._instance.persistence) || void 0 === t ? void 0 : t.unregister(Js)
            }), this.si(Vs, () => {
                this.overrideTrigger("url")
            }, () => {
                var t;
                return null === (t = this._instance.persistence) || void 0 === t ? void 0 : t.unregister(Vs)
            }), this.he.makeSamplingDecisions(this.sessionId), l === this.en && this._instance.has_opted_out_capturing() && this.stop(), l === this.en && (this.Kn(), !this.Oe && this.isStarted && (mr($i, "beforeunload", this.bn), mr($i, "pagehide", this.Cn), mr($i, "offline", this.Mn), mr($i, "online", this.Tn), mr(Li, "visibilitychange", this.In), !this.sn && qi(this.ae.onSessionId) && (this.sn = this.ae.onSessionId(this.un)), !this.an && qi(this.ae.on) ? this.an = this.ae.on("forcedIdleReset", () => {
                this.hn(), this.we = "unknown", this.stop(), this.ln = this.ae.onSessionId((t, e, n) => {
                    var i;
                    null === (i = this.ln) || void 0 === i || i.call(this), this.ln = void 0, this.un(t, e, n)
                })
            }) : qi(this.ae.on) || gl.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Zi(this.rn) && (this.rn = this._instance.on("eventCaptured", t => {
                try {
                    if ("$pageview" === t.event) {
                        const e = (null == t ? void 0 : t.properties.$current_url) ? this.Nn(t.properties.$current_url) : "";
                        if (!e) return;
                        this.te("$pageview", {
                            href: e
                        })
                    }
                } catch (t) {
                    gl.error("Could not add $pageview to rrweb session", t)
                }
            })), "active" === this.status && this.Vt(t || "recording_initialized")))) : this.he === u && u.stop()
        }
        pi(t = !1) {
            var e, n, i, r, s, o;
            null == $i || $i.removeEventListener("beforeunload", this.bn), null == $i || $i.removeEventListener("pagehide", this.Cn), null == $i || $i.removeEventListener("offline", this.Mn), null == $i || $i.removeEventListener("online", this.Tn), null == Li || Li.removeEventListener("visibilitychange", this.In), clearInterval(this.ei), this.mi(), null === (e = this.rn) || void 0 === e || e.call(this), this.rn = void 0, null === (n = this.Xt) || void 0 === n || n.call(this), this.Xt = void 0, null === (i = this.sn) || void 0 === i || i.call(this), this.sn = void 0, null === (r = this.an) || void 0 === r || r.call(this), this.an = void 0, null === (s = this.ln) || void 0 === s || s.call(this), this.ln = void 0, null === (o = this.he) || void 0 === o || o.stop(), this.gi(t), this.ui()
        }
        ui() {
            this.tn += 1, this.Ke = [], this.Xe = 0, this.yi = void 0, this.nn = !1, this.ai = void 0
        }
        gi(t = !1) {
            var e, n, i;
            t || null === (i = this.pe) || void 0 === i || i.cancel(), null === (e = this.bi) || void 0 === e || e.stop(), this.be = [], null === (n = this.Hn) || void 0 === n || n.stop(), this.Hn = void 0, this.me = !1, this.Pe && (this.Pe.stopRequested = !0, this.Pe.startRequested = !1), this.ve && this.Yn(this.ve), this.ve = void 0
        }
        Yn(t) {
            this.Fe -= 1;
            try {
                t()
            } catch (t) {
                gl.warn("could not stop rrweb", t)
            }
        }
        wi() {
            if (!this.yi || 0 === this.Xe) return !1;
            if (this.nn) return !0;
            this.nn = !0, this.Me && (this.ai = {
                reason: this.ki,
                shipsOnUnload: this.Te
            }), this.ki = void 0;
            const t = this.tn;
            return this.mi(), this.gi(), this.yi.catch(() => {}).then(() => {
                t === this.tn && (this.nn = !1, this._n(), this.li(), this.Si(), this.pi(), gl.info("stopped"))
            }).catch(() => {
                this.nn = !1, this.Si(), this.pi(), gl.info("stopped")
            }), !0
        }
        stop(t = !1) {
            if (this.en += 1, this._instance.has_opted_out_capturing() && this.discardHeldDataOnStop(), this.gi(t), this.vn) this.Sn();
            else if (this.wi()) return;
            this._n(), this.li(), this.Si(), this.pi(t), gl.info("stopped")
        }
        Si() {
            this.kn(void 0, {
                preserveLogDedup: this.vn
            }), this.Te = !1
        }
        li() {
            var t;
            const e = this.vn || this.Ae || this._instance.has_opted_out_capturing() || !qi(null === (t = this._instance.sessionRecording) || void 0 === t ? void 0 : t.discardHeldDataOnStop),
                n = this.ai;
            if (this.ai = void 0, e) this.xi = void 0;
            else if ((this.Me || n) && this.Pt.data.length > 0) {
                var i;
                this.xi = {
                    buffer: this.Pt,
                    overflowed: this.Ie,
                    reason: null !== (i = this.ki) && void 0 !== i ? i : null == n ? void 0 : n.reason,
                    shipsOnUnload: n ? n.shipsOnUnload : this.Te,
                    context: this.Ci()
                }
            }
            this.xn()
        }
        hi() {
            const t = this.xi;
            t && (t.buffer.sessionId === this.se && t.buffer.windowId === this.cn && 0 >= this.Pt.data.length && this.Mi(t.context) ? (this.xi = void 0, this.Pt = t.buffer, this.ci = t.context, this.Me && (t.reason && this.kn(t.reason), this.Te = this.Te && t.shipsOnUnload, this.Ie = t.overflowed)) : this.xi = void 0)
        }
        di() {
            var t, e, n, i;
            const r = this._instance.config.session_recording || {};
            return {
                masking: [null === (t = this.ce) || void 0 === t ? void 0 : t.masking, null === (e = this.ce) || void 0 === e ? void 0 : e.networkPayloadCapture, null === (n = this.ce) || void 0 === n ? void 0 : n.canvasRecording, null === (i = r.canvasCapture) || void 0 === i ? void 0 : i.maskRegionsFn, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties, ...vl.map(t => r[t])].map(t => qi(t) ? t : JSON.stringify(null != t ? t : null, (t, e) => e instanceof RegExp ? {
                    regexp: String(e)
                } : e)),
                identifiedDistinctId: "identified" === this._instance.get_property("$user_state") ? this._instance.get_distinct_id() : void 0
            }
        }
        Ci() {
            var t, e;
            const n = this.di(),
                i = null !== (t = this.ci) && void 0 !== t ? t : n;
            return {
                masking: i.masking,
                identifiedDistinctId: null !== (e = i.identifiedDistinctId) && void 0 !== e ? e : n.identifiedDistinctId
            }
        }
        Mi(t) {
            const e = this.di();
            return t.masking.every((t, n) => t === e.masking[n]) && (Gi(t.identifiedDistinctId) || t.identifiedDistinctId === e.identifiedDistinctId)
        }
        discardHeldDataOnStop() {
            this.xi = void 0, this.Ae = !0
        }
        flushBeforeIdentityReset() {
            (this.isStarted || this.nn) && (this.Sn(), this._n())
        }
        fn(t) {
            const e = this.pe,
                n = this.vn;
            let i;
            this.vn = !0, this.ge = Date.now();
            const r = {
                cancelled: !1,
                cancel() {
                    r.cancelled = !0, null == e || e.cancel(), null == i || i()
                }
            };
            this.pe = r;
            const s = () => {
                var t, e;
                this.stop(!0), r.cancelled || this._instance.config.disable_session_recording || this._instance.has_opted_out_capturing() ? r.cancel() : (this.Ti = void 0, this.Ce = 0, this.Se = 0, this._e = 0, this.xe = 0, this.$e = 0, this.Le = void 0, this.De = void 0, null === (t = wl()) || void 0 === t || null === (e = t.resetSnapshotCostState) || void 0 === e || e.call(t), this.start("session_id_changed"), (r.cancelled && !this.isStarted || this._instance.config.disable_session_recording || this._instance.has_opted_out_capturing()) && (r.cancel(), this.discard({
                    discardProducerEvents: !0
                })))
            };
            try {
                var o;
                const t = null === (o = kl()) || void 0 === o ? void 0 : o.withStyleRuleSourceHandoff;
                t && this.ve ? t(this.ve, t => {
                    i = t, s()
                }) : s()
            } finally {
                this.pe = e, this.vn = n
            }
            r.cancelled || (this.kn(t ? "no_interaction_since_session_rotated" : void 0), this.Te = !1)
        }
        kn(t, {
            preserveLogDedup: e = !1
        } = {}) {
            if (this.Me = !Gi(t), this.ki = t, Gi(t)) return void(e || (this.Ii = void 0));
            if (this.vn) return;
            const n = `${this.sessionId}:${t}`;
            n !== this.Ii && (this.Ii = n, gl.info(`holding buffer: ${t}. nothing is uploaded until the user interacts with the page`))
        }
        ni() {
            this.isStarted || (this.Re = !0), this.Me && (this.kn(void 0), this.Te = !1, this.Ie && (this.Ie = !1, this.Qt()), this.Ai())
        }
        discard({
            discardProducerEvents: t = !1
        } = {}) {
            this.en += 1, this.xi = void 0, t && (this.Ri || this._instance.config.session_recording.selectMaskingFn) && Ea.zt(this.An), this.Me = !0, t && (this.xn(), this.gi()), this.xn(), this.pi(), this.xn(), this.Si(), gl.info("discarded")
        }
        Oi(t, e, n, r, s) {
            if (-1 === n) return this.Ce += 1, void gl.warn("could not stringify event - dropping it to keep the rest of the recording");
            if (!("cv" in e)) {
                const t = function(t) {
                    if (2 === t.type && t.data) {
                        const e = Ma(t.data.node, 50);
                        return e === t.data.node ? t : i(i({}, t), {}, {
                            data: i(i({}, t.data), {}, {
                                node: e
                            })
                        })
                    }
                    if (3 === t.type && 0 === t.data.source && Ui(t.data.adds)) {
                        const e = Ca(t.data.adds, t => {
                            const e = Ma(t.node, 50);
                            return e === t.node ? t : i(i({}, t), {}, {
                                node: e
                            })
                        });
                        return e === t.data.adds ? t : i(i({}, t), {}, {
                            data: i(i({}, t.data), {}, {
                                adds: e
                            })
                        })
                    }
                    return t
                }(e);
                t !== e && (e = t, n = Lo(t))
            }
            const o = {
                $snapshot_bytes: n,
                $snapshot_data: e,
                $session_id: r,
                $window_id: s
            };
            "disabled" !== this.status ? (this.Ei(t, r), this.$i(o)) : this.xn()
        }
        Li() {
            try {
                this.Di()
            } catch (t) {
                this.Ue || (this.Ue = !0, gl.error("could not track full snapshot cost", t))
            }
        }
        Di() {
            var t, e;
            const n = null === (t = wl()) || void 0 === t || null === (e = t.getLastSnapshotCost) || void 0 === e ? void 0 : e.call(t);
            n && n !== this.Ti && (this.Ti = n, 500 > n.durationMs || gl.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
                durationMs: Math.round(n.durationMs),
                stylesheetMs: Math.round(n.stylesheetMs),
                nodeCount: n.nodeCount,
                cssRuleCount: n.cssRuleCount,
                nonDeferrableCssRuleCount: n.nonDeferrableCssRuleCount,
                deferredStylesheetCount: n.deferredStylesheetCount
            }))
        }
        Ei(t, e) {
            2 !== t.type ? 3 === t.type && (Gi(this.Ze) && !this.Jn && this.Bn(), Gi(this.Ze) || this.Ze === e || this.Je === e || (this.Je = e, gl.info("incremental snapshot for a session with no full snapshot - requesting one", {
                sessionId: e
            }), this.Qt())) : this.Ze = e
        }
        Fi(t) {
            t.counted && t.generation === this.tn && (this.Xe = Math.max(0, this.Xe - 1)), t.counted = !1, this.Ke = this.Ke.filter(e => e !== t)
        }
        Pi(t, e, n) {
            t.processed || t.generation !== this.tn || (t.processed = !0, this.Oi(t.event, e, n, t.targetSessionId, t.targetWindowId))
        }
        Ni(t) {
            try {
                if (this.Me && this.Ie) return;
                let e, n = t.event;
                if (t.compressionEnabled) try {
                    ({
                        event: n,
                        size: e
                    } = Aa(t.event))
                } catch (t) {
                    gl.warn("could not process queued compression event - will use uncompressed event", t)
                }
                Gi(e) && (e = Lo(t.event));
                try {
                    this.Pi(t, n, e)
                } catch (t) {
                    gl.warn("could not capture queued compression event", t)
                }
            } finally {
                this.Fi(t)
            }
        }
        Sn() {
            [...this.Ke].forEach(t => {
                try {
                    this.Ni(t)
                } catch (t) {
                    gl.warn("could not drain queued compression event", t)
                }
            })
        }
        qi(t, e, n, i) {
            var r = this;
            const o = {
                event: t,
                compressionEnabled: e,
                targetSessionId: n,
                targetWindowId: i,
                generation: this.tn,
                processed: !1,
                counted: !0
            };
            this.Ke.push(o), this.Xe += 1;
            const a = (l = s(function*() {
                try {
                    if (o.processed) return;
                    let n, i;
                    try {
                        const r = e ? Tl(t) ? yield function(t) {
                            return Ol.apply(this, arguments)
                        }(t): Aa(t): {
                            event: t,
                            size: Lo(t)
                        };
                        n = r.event, i = r.size
                    } catch (e) {
                        gl.warn("could not process queued compression event - will use uncompressed event", e), n = t, i = Lo(t)
                    }
                    r.Pi(o, n, i)
                } finally {
                    r.Fi(o)
                }
            }), function() {
                return l.apply(this, arguments)
            });
            var l;
            this.yi = this.yi ? this.yi.catch(() => {}).then(a) : a()
        }
        onRRwebEmit(t, e) {
            var n, i, r, s, o, a, l, u, c, h, d, f;
            if (!this._instance.sessionManager) return;
            if (this.Qn(), !t || !Hi(t)) return;
            if (4 === t.type) {
                const e = this.Nn(t.data.href);
                if (this.Vn = e, !e) return;
                t.data.href = e
            } else this.Gn();
            if (null === (n = this.he) || void 0 === n || n.checkUrlTriggers(this.sessionId, () => this.ii(), () => this.ri(), (t, e) => this.oi(t, e)), this.ut.urlBlocked && (5 !== (h = t).type || "recording paused" !== h.data.tag)) return;
            2 === t.type && (this.Li(), Promise.resolve().then(() => this.Li()), this.ti(), null === (d = this.bi) || void 0 === d || d.reset(), null === (f = this._instance.persistence) || void 0 === f || f.register_once({
                $debug_first_full_snapshot_timestamp: t.timestamp
            }, void 0));
            const v = 2 === t.type && (null === (i = this.he) || void 0 === i ? void 0 : i.hasPendingTriggers(this.sessionId));
            v && this.ji();
            const p = this.bi ? this.bi.throttleMutations(t) : t;
            if (!p) return void(!0 === this.we && this.ke++);
            const m = function(t) {
                    const e = t;
                    if (e && Hi(e) && 6 === e.type && Hi(e.data) && "rrweb/console@1" === e.data.plugin) {
                        e.data.payload.payload.length > 10 && (e.data.payload.payload = e.data.payload.payload.slice(0, 10), e.data.payload.payload.push("...[truncated]"));
                        const t = [];
                        for (let n = 0; e.data.payload.payload.length > n; n++) t.push(e.data.payload.payload[n] && e.data.payload.payload[n].length > 2e3 ? e.data.payload.payload[n].slice(0, 2e3) + "...[truncated]" : e.data.payload.payload[n]);
                        e.data.payload.payload = t
                    }
                    return t
                }(p),
                g = function(t) {
                    return $l(t) ? t.data.payload : null
                }(m),
                y = function(t) {
                    return Dl(t) ? t.data.payload : null
                }(m),
                b = function(t) {
                    return Fl(t) ? t.data.payload : null
                }(m);
            g || y ? (null == g ? void 0 : g.lastActivityTimestamp) && (m.timestamp = g.lastActivityTimestamp) : (null == b ? void 0 : b.sessionId) || this.Bi(m, e);
            const w = null !== (r = null !== (s = null !== (o = null == g ? void 0 : g.currentSessionId) && void 0 !== o ? o : null == y ? void 0 : y.nextSessionId) && void 0 !== s ? s : null == b ? void 0 : b.sessionId) && void 0 !== r ? r : this.se,
                k = null !== (a = null !== (l = null !== (u = null == g ? void 0 : g.currentWindowId) && void 0 !== u ? u : null == y ? void 0 : y.nextWindowId) && void 0 !== l ? l : null == b ? void 0 : b.windowId) && void 0 !== a ? a : this.cn;
            if (!0 === this.we && ! function(t) {
                    return Fl(t) || $l(t) || Dl(t)
                }(m)) return void(function(t) {
                return 2 === t.type || 4 === t.type || 3 === t.type && 9 !== t.data.source
            }(m) && this.ke++);
            2 === m.type && (this.ke = 0), b && (m.timestamp = b.lastActivityTimestamp + b.threshold);
            const _ = this.me;
            this.me = !0, v ? this.Wn(!0) : _ || this.Wn();
            const S = null === (c = this._instance.config.session_recording.compress_events) || void 0 === c || c;
            if (5 === m.type && "$json_ld" === m.data.tag) {
                let t;
                try {
                    t = $i ? this.Nn($i.location.href) : void 0
                } catch (t) {}
                m.data.href = t
            }
            if (this.Xe > 0 || S && Tl(m)) return void this.qi(m, S, w, k);
            const {
                event: C,
                size: M
            } = S ? Aa(m) : {
                event: m,
                size: Lo(m)
            };
            this.Oi(m, C, M, w, k)
        }
        get status() {
            return this.he ? this.he.getStatus({
                instance: this._instance,
                sessionId: this.sessionId,
                isSampled: this.ue,
                rrwebError: this.Oe,
                urlTriggerMatching: this.ut,
                eventTriggerMatching: this.ct,
                linkedFlagMatching: this.dt,
                remoteConfig: this.ce
            }) : lo
        }
        log(t, e = "log") {
            var n;
            null === (n = this._instance.sessionRecording) || void 0 === n || n.onRRwebEmit({
                type: 6,
                data: {
                    plugin: "rrweb/console@1",
                    payload: {
                        level: e,
                        trace: [],
                        payload: [JSON.stringify(t)]
                    }
                },
                timestamp: Date.now()
            })
        }
        overrideLinkedFlag() {
            this.dt.linkedFlagSeen = !0, this.Qt(), this.ni(), this.Vt("linked_flag_overridden")
        }
        overrideSampling() {
            var t;
            null === (t = this._instance.persistence) || void 0 === t || t.register({
                $session_is_sampled: this.sessionId,
                $replay_sample_rate: null
            }), this.Qt(), this.ni(), this.Vt("sampling_overridden")
        }
        overrideTrigger(t) {
            this.oi(t), this.ni()
        }
        zi() {
            try {
                var t;
                const e = null == $i || null === (t = $i.location) || void 0 === t ? void 0 : t.href;
                if (!e) return;
                const n = this.Nn(e);
                if (!n) return;
                return new URL(n).hostname || void 0
            } catch (t) {
                return
            }
        }
        mi() {
            this.Ui && (clearTimeout(this.Ui), this.Ui = void 0)
        }
        Ai() {
            this.Ui || (this.Ui = setTimeout(() => {
                this._n()
            }, 2e3))
        }
        Wi() {
            return this.Ze !== this.Pt.sessionId && 0 !== this.Pt.data.length && this.Pt.data.every(t => 5 === (null == t ? void 0 : t.type) && !$l(t) && !Dl(t))
        }
        Hi() {
            var t, e;
            return null !== (t = null === (e = this.he) || void 0 === e ? void 0 : e.getPendingTriggerConditions(this.sessionId)) && void 0 !== t ? t : []
        }
        Gi(t) {
            if ("buffering" !== t) return Gi(this.Vi) || this._instance.register_for_session({
                [io]: []
            }), void(this.Vi = void 0);
            const e = this.Hi();
            if (0 === e.length) return Gi(this.Vi) || this._instance.register_for_session({
                [io]: []
            }), void(this.Vi = void 0);
            const n = e.join(", "),
                i = `${this.sessionId}:${n}`;
            i !== this.Vi && (this.Vi = i, this._instance.register_for_session({
                [io]: e
            }), gl.info(`buffering: ${n}`))
        }
        Qi() {
            var t;
            return "memory" !== this._instance.config.persistence && !0 !== (null === (t = this._instance.persistence) || void 0 === t ? void 0 : t.Zi) && Ea.qt()
        }
        Ji() {
            this.Ri || this._instance.config.session_recording.selectMaskingFn || 0 !== this.Pt.data.length && this.Pt.size !== this.Yi && 943718.4 >= this.Pt.size && this.Qi() && (this.Yi = this.Pt.size, Ea.jt(this.An, this.Pt))
        }
        fi() {
            if (this.Ye || !this.Qi()) return;
            this.Ye = !0;
            const t = Ea.Wt(this.An);
            Ea.zt(this.An), !this._instance.config.session_recording.selectMaskingFn && Hi(t) && Ui(t.data) && 0 !== t.data.length && Ui(t.sizes) && t.sizes.length === t.data.length && Qi(t.size) && t.sessionId === this.se && t.windowId === this.cn && (this.Pt.data.length > 0 || (this.Pt = t))
        }
        _n(t = !1) {
            var e;
            if (this.mi(), this.Me) return this.Pt;
            if (this.Wi()) return this.Pt.size > 943718.4 ? this.xn() : (t && this.Ji(), this.Pt);
            const n = this.Pt;
            null === (e = this.he) || void 0 === e || e.ensureSamplingDecision(this.sessionId);
            const r = this.gn(),
                s = this.status;
            if (this.Gi(s), "buffering" === s || "paused" === s || "disabled" === s || r) return !t || "active" !== s && "sampled" !== s || this.Ji(), this.Ai(), this.Pt;
            if (this.Pt !== n) return this.Pt;
            if (n.data.length > 0) {
                var o;
                const t = this.zi();
                Po(n).forEach(e => {
                    try {
                        var n;
                        null === (n = this.dn) || void 0 === n || n.trackSize(e.sessionId, e.size), this.Ki(i(i(i(i({
                            $snapshot_bytes: e.size,
                            $snapshot_data: e.data,
                            $session_id: e.sessionId,
                            $window_id: e.windowId,
                            $lib: Fa.LIB_NAME,
                            $lib_version: Fa.LIB_VERSION,
                            $snapshot_host: t
                        }, this.Se > 0 ? {
                            $sdk_debug_replay_throttled_mutations_dropped: this.Se
                        } : {}), this._e > 0 ? {
                            $sdk_debug_replay_oversized_mutations_dropped: this._e
                        } : {}), this.xe > 0 ? {
                            $sdk_debug_replay_oversized_mutation_bytes_dropped: this.xe
                        } : {}), this.Ce > 0 ? {
                            $sdk_debug_replay_unstringifiable_events_dropped: this.Ce
                        } : {}))
                    } catch (t) {
                        gl.warn("could not capture snapshot chunk - skipping it", t)
                    }
                }), Gi(this.Yi) || (Ea.zt(this.An), this.Yi = void 0), null === (o = this.he) || void 0 === o || o.onFlushComplete()
            }
            return this.xn()
        }
        $i(t) {
            var e;
            const n = 2 + ((null === (e = this.Pt) || void 0 === e ? void 0 : e.data.length) || 0),
                i = t.$session_id,
                r = this.Pt.sessionId !== i;
            if (r || !0 !== this.we && !this.Me && this.Pt.size + t.$snapshot_bytes + n > 943718.4) {
                const e = this.se;
                if (this.Pt = this._n(), this.se !== e) return;
                r && this.Pt.data.length > 0 && (this.Pt = this.xn()), this.Pt.sessionId = i, this.Pt.windowId = t.$window_id
            }
            this.Me && (this.Ie || this.Pt.size + t.$snapshot_bytes + n > 943718.4) ? this.Ie = !0 : (this.Pt.size += t.$snapshot_bytes, this.Pt.data.push(t.$snapshot_data), this.Pt.sizes.push(t.$snapshot_bytes), !0 === this.we || this.Me || this.Ai())
        }
        Ki(t) {
            this._instance.capture("$snapshot", t, {
                _url: this._instance.requestRouter.endpointFor("api", this.fe),
                _noTruncate: !0,
                _batchKey: "recordings",
                skip_client_rate_limiting: !0
            })
        }
        get yn() {
            var t, e;
            const n = null === (t = this.Pt) || void 0 === t ? void 0 : t.data[(null === (e = this.Pt) || void 0 === e ? void 0 : e.data.length) - 1];
            return n ? n.timestamp - this._sessionStartTimestamp : null
        }
        ji() {
            if (!this.Pt || 0 === this.Pt.data.length) return this.xn();
            let t = -1;
            for (let e = this.Pt.data.length - 1; e >= 0; e--)
                if (4 === this.Pt.data[e].type) {
                    t = e;
                    break
                }
            return 0 > t ? this.xn() : (this.Pt.data = this.Pt.data.slice(t), this.Pt.sizes = this.Pt.sizes.slice(t), this.Pt.size = this.Pt.sizes.reduce((t, e) => t + e, 0), this.Pt)
        }
        xn() {
            return this.Pt = {
                size: 0,
                data: [],
                sizes: [],
                sessionId: this.se,
                windowId: this.cn
            }, this.Pt
        }
        Vt(t, e) {
            this._instance.register_for_session({
                [ao]: t
            }), gl.info(t.replace("_", " "), e), "session_id_changed" !== t && this.te("$recording_started", i({
                reason: t
            }, e))
        }
        Xi(t, e) {
            var n;
            return !e && 3 === t.type && -1 !== yl.indexOf(null === (n = t.data) || void 0 === n ? void 0 : n.source)
        }
        Bi(t, e) {
            const n = this.Xi(t, e);
            n || !0 === this.we || t.timestamp - this.ge > this.le && (this.we = !0, clearInterval(this.ei), this.te("sessionIdle", {
                eventTimestamp: t.timestamp,
                lastActivityTimestamp: this.ge,
                threshold: this.le,
                bufferLength: this.Pt.data.length,
                bufferSize: this.Pt.size,
                sessionId: this.se,
                windowId: this.cn
            }), this._n());
            const {
                windowId: i,
                sessionId: r
            } = this.ae.checkAndGetSessionAndWindowId(!n, t.timestamp);
            let s = !1;
            if (n && (this.ge = t.timestamp, this.we)) {
                const e = "unknown" === this.we;
                this.we = !1, e || (this.te("sessionNoLongerIdle", {
                    reason: "user activity",
                    type: t.type
                }), s = !0)
            }
            const o = this.se !== r,
                a = this.cn !== i;
            if (this.cn = i, this.se = r, o || a) {
                const t = o && !1 !== this.we;
                t && (this.we = "unknown"), this.fn(t)
            } else if (n && this.ni(), s) {
                var l;
                const t = ["sampled", "active"].includes(this.status) || (null === (l = this.he) || void 0 === l ? void 0 : l.hasPendingTriggers(this.sessionId));
                this.ke > 0 && t && this.Qt(), this.Wn(), this.ti()
            }
        }
        hn() {
            var t;
            null === (t = this.he) || void 0 === t || t.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
            var t;
            return i(i({
                $recording_status: this.status,
                $sdk_debug_replay_flush_hold_reason: this.ki,
                $sdk_debug_replay_internal_buffer_length: this.Pt.data.length,
                $sdk_debug_replay_internal_buffer_size: this.Pt.size,
                $sdk_debug_session_start: this._sessionStartTimestamp,
                $sdk_debug_replay_flushed_size: null === (t = this.dn) || void 0 === t ? void 0 : t.currentTrackedSize(this.sessionId),
                $sdk_debug_replay_rrweb_error: this.Oe,
                [mo]: this.Jn,
                [go]: this.Ee
            }, this.$e > 0 ? {
                $sdk_debug_replay_rrweb_method_failures: this.$e,
                $sdk_debug_replay_rrweb_last_method_error: this.Le,
                $sdk_debug_replay_rrweb_recording_at_failure: this.De,
                $sdk_debug_replay_rrweb_live_recorders: this.Fe
            } : {}), this.qe > 0 ? {
                $sdk_debug_replay_rrweb_restarts: this.qe
            } : {})
        }
        get Jn() {
            var t, e, n;
            return !!this.ve && (null === (t = null === (e = kl()) || void 0 === e || null === (n = e.isRecording) || void 0 === n ? void 0 : n.call(e)) || void 0 === t || t)
        }
        Kn() {
            var t, e;
            if (this.ve) return;
            if (this.Pe) return void(this.Pe.startRequested = this.Pe.stopRequested);
            this.Ee = !0;
            const n = {
                    blockClass: "ph-no-capture",
                    blockSelector: void 0,
                    ignoreClass: "ph-ignore-input",
                    maskTextClass: "ph-mask",
                    maskTextSelector: void 0,
                    maskTextFn: void 0,
                    maskAllInputs: !0,
                    maskInputOptions: {
                        password: !0
                    },
                    maskInputFn: void 0,
                    selectMaskingFn: void 0,
                    maskAllElementAttributes: !1,
                    maskAttributeFn: void 0,
                    slimDOMOptions: {},
                    collectFonts: !1,
                    inlineStylesheet: !0,
                    inlineStylesheetBudgetRules: 1e4,
                    recordCrossOriginIframes: !1,
                    sampling: void 0,
                    attributeFilter: void 0
                },
                r = this._instance.config.session_recording;
            for (const [t, e] of Object.entries(r || {}))
                if (t in n)
                    if ("maskInputOptions" === t) n.maskInputOptions = i({
                        password: !0
                    }, e);
                    else if ("sampling" === t) {
                const t = null != e ? e : {},
                    i = {};
                Gi(t.mousemove) || (i.mousemove = t.mousemove), Gi(t.mouseInteraction) || (i.mouseInteraction = t.mouseInteraction), n.sampling = i
            } else n[t] = e;
            var s, o, a, l;
            !0 === (null == r ? void 0 : r.captureJsonLd) && !0 !== n.slimDOMOptions && "all" !== n.slimDOMOptions && (n.slimDOMOptions = i(i({}, n.slimDOMOptions), {}, {
                script: !0
            })), (null === (t = this._instance.config.session_recording.compress_events) || void 0 === t || t) && (n.maxDepth = 100), this.$n && this.$n.enabled && (n.recordCanvas = !0, n.sampling = i(i({}, n.sampling), {}, {
                canvas: this.$n.fps
            }), n.dataURLOptions = {
                type: "image/webp",
                quality: this.$n.quality
            }, n.canvasResolutionScale = this.En, n.canvasMasking = {
                configured: () => {
                    var t;
                    return qi(null === (t = this._instance.config.session_recording) || void 0 === t || null === (t = t.canvasCapture) || void 0 === t ? void 0 : t.maskRegionsFn)
                },
                regionsFn: t => {
                    var e;
                    const n = null === (e = this._instance.config.session_recording) || void 0 === e || null === (e = e.canvasCapture) || void 0 === e ? void 0 : e.maskRegionsFn;
                    if (qi(n)) try {
                        var i;
                        return null !== (i = n(t)) && void 0 !== i ? i : null
                    } catch (t) {
                        return this.Ge || (this.Ge = !0, gl.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", t)), null
                    }
                }
            }), this.Rn && (n.maskAllInputs = null === (s = this.Rn.maskAllInputs) || void 0 === s || s, n.maskTextSelector = null !== (o = this.Rn.maskTextSelector) && void 0 !== o ? o : void 0, n.blockSelector = null !== (a = this.Rn.blockSelector) && void 0 !== a ? a : void 0, n.maskAllElementAttributes = null !== (l = this.Rn.maskAllElementAttributes) && void 0 !== l && l), n.maskAllElementAttributes && n.maskAttributeFn && (n.maskAttributeFn = void 0, this.He || (this.He = !0, gl.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.On();
            const u = kl();
            if (!u) return void gl.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
            if (n.selectMaskingFn && !0 !== u.supportsSelectMasking) return void gl.error("Session recording has not started: the recorder does not support selectMaskingFn.");
            this.bi = null !== (e = this.bi) && void 0 !== e ? e : new Ta(u, {
                refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
                bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
                onBlockedNode: (t, e) => {
                    const n = `Too many mutations on node '${t}'. Rate limiting. This could be due to SVG animations or something similar`;
                    gl.info(n, {
                        node: e
                    }), this.log("[SessionRecording] " + n, "warn")
                },
                onDroppedAttributeMutations: t => this.Se += t,
                bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
                bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
                resyncIntervalMs: this.Xn,
                onDroppedOversizedMutation: t => {
                    0 === this._e && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this._e += 1, this.xe += t
                },
                requestFullSnapshot: () => this.Qt()
            });
            const c = n.selectMaskingFn;
            this.Ri = c, c && (n.selectMaskingFn = t => {
                try {
                    return c(t)
                } catch (t) {
                    throw this.Qe || (this.Qe = !0, gl.warn("selectMaskingFn threw; affected selects are recorded as masked.", t)), t
                }
            });
            const h = this.Fn(),
                d = this.pe,
                f = {
                    stopRequested: !1,
                    startRequested: !1
                };
            let v;
            this.Pe = f, this.Be = !1;
            try {
                v = u(i(i({
                    emit: (t, e, n) => {
                        (null == d ? void 0 : d.cancelled) || f.stopRequested || (d && this.pe === d && (this._instance.config.disable_session_recording || this._instance.has_opted_out_capturing()) ? d.cancel() : (4 === t.type && (this.Be = !0), this.onRRwebEmit(t, n)))
                    },
                    plugins: h,
                    errorHandler: (t, e) => "rrweb" === e && (this.Ve || (this.Ve = !0, gl.error("rrweb internal error - recording will continue but may be incomplete", t)), !0)
                }, n), {}, {
                    recordAfter: "DOMContentLoaded"
                }))
            } finally {
                this.Pe = void 0
            }
            if (v && (this.Fe += 1), f.stopRequested) {
                if (v && this.Yn(v), f.startRequested) {
                    const t = this.pe;
                    (null == t ? void 0 : t.cancelled) && (this.pe = void 0), this.Kn(), this.pe = t
                }
            } else {
                if (this.ve = v, !this.ve) return this.Oe = !0, void gl.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
                this.Oe = !1, !0 === (null == r ? void 0 : r.captureJsonLd) && Li && (null == $i ? void 0 : $i.MutationObserver) && !this.Hn && (this.Hn = function(t, e, n) {
                    const i = new WeakMap,
                        r = n.getCaptureState || (() => !0);
                    let s = Ua;
                    const o = function(t, e) {
                            const n = e.attributeFilter;
                            return e.maskAllElementAttributes || e.maskAttributeFn || (null == n ? void 0 : n.length) && !n.includes("id") ? Ga : n => {
                                const i = t.getElementById(n);
                                return !!i && "SCRIPT" !== i.nodeName && (!e.isRecordedElement || e.isRecordedElement(i)) && !hl(i, e.blockClass, e.blockSelector)
                            }
                        }(t, n),
                        a = e => {
                            try {
                                const a = r();
                                if (!s || !1 === a || !e.isConnected || e.ownerDocument !== t || function(t, e) {
                                        return hl(t, e.blockClass, e.blockSelector) || hl(t, e.maskTextClass, e.maskTextSelector)
                                    }(e, n)) return;
                                const l = function(t, e = Ga, n) {
                                    if (!t || t.length > Ua) return null;
                                    try {
                                        const i = JSON.parse(t),
                                            r = {
                                                maskUrl: n,
                                                remainingNodes: 2048,
                                                exceeded: !1
                                            },
                                            s = Ui(i) ? i.map(t => ll(t, e, r)) : ll(i, e, r);
                                        if (r.exceeded || Ji(s) || Ui(s) && (!s.length || s.some(Ji))) return null;
                                        const o = JSON.stringify(s);
                                        return o.length > 2e4 ? null : [s, o]
                                    } catch (t) {
                                        return null
                                    }
                                }(e.text, o, n.maskUrl);
                                if (!l) return void i.delete(e);
                                const [u, c] = l;
                                if (Ji(a)) return void i.set(e, c);
                                if (i.get(e) !== c) {
                                    if (c.length > s) return void(s = 0);
                                    n.emit(u) && (i.set(e, c), s -= c.length)
                                }
                            } catch (t) {
                                return
                            }
                        };
                    try {
                        const n = new e(t => {
                            try {
                                if (!s || !1 === r()) return;
                                const e = t => {
                                    for (const e of dl(t)) a(e)
                                };
                                for (const n of t)
                                    if ("childList" === n.type) ul(n.target) && a(n.target), n.addedNodes.forEach(e);
                                    else if ("characterData" === n.type) {
                                    const t = n.target.parentNode;
                                    t && ul(t) && a(t)
                                } else "attributes" === n.type && ul(n.target) && a(n.target)
                            } catch (t) {
                                return
                            }
                        });
                        return n.observe(t, {
                            attributes: !0,
                            attributeFilter: ["type"],
                            characterData: !0,
                            childList: !0,
                            subtree: !0
                        }), {
                            scan(e = !1) {
                                s && !1 !== r() && dl(t.documentElement).forEach(t => {
                                    e && i.delete(t), a(t)
                                })
                            },
                            stop() {
                                return n.disconnect()
                            }
                        }
                    } catch (t) {
                        return {
                            scan() {},
                            stop() {}
                        }
                    }
                }(Li, $i.MutationObserver, {
                    maskUrl: t => this.Nn(t),
                    attributeFilter: n.attributeFilter,
                    blockClass: n.blockClass,
                    blockSelector: n.blockSelector,
                    isRecordedElement: t => u.mirror.getId(t) > 0,
                    maskAllElementAttributes: n.maskAllElementAttributes,
                    maskAttributeFn: n.maskAttributeFn,
                    maskTextClass: n.maskTextClass,
                    maskTextSelector: n.maskTextSelector,
                    getCaptureState: () => {
                        var t;
                        return !0 !== (null === (t = this._instance.config.session_recording) || void 0 === t ? void 0 : t.captureJsonLd) || this.ut.urlBlocked || this.ut.isCurrentUrlBlocked() ? null : this.zn()
                    },
                    emit: t => this.Un(t)
                }), this.ut.isCurrentUrlBlocked() && this.Hn.scan()), this.ge = Date.now(), this.we = Xi(this.we) ? this.we : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ce), this.te("$session_options", {
                    sessionRecordingOptions: n,
                    activePlugins: h.map(t => null == t ? void 0 : t.name)
                }), this.te("$posthog_config", {
                    config: this._instance.config
                })
            }
        }
        tryAddCustomEvent(t, e) {
            return this.te(t, e)
        }
    };
    ji.__PosthogExtensions__ = ji.__PosthogExtensions__ || {}, ji.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: t => ({
            name: "rrweb/console@1",
            observer: Fi,
            options: t
        }),
        getRecordNetworkPlugin: t => ({
            name: "rrweb/network@1",
            observer: Rs,
            options: t
        })
    }, ji.__PosthogExtensions__.rrweb = {
        record: yi,
        version: "v2",
        wasMaxDepthReached: () => Ce,
        resetMaxDepthState() {
            Ce = !1, Se = !1
        },
        getLastSnapshotCost: () => Y,
        getMutationCost: () => i({}, rt),
        getDeferredStylesheetStats: () => i({}, st),
        getDiscardedDurationSamples: () => H,
        getObserverInitFailures: () => Cn.size ? Array.from(Cn) : void 0,
        resetSnapshotCostState() {
            Z = 0, Q = 0, X = 0, q = 0, H = 0, K = {
                durationMs: 0,
                stylesheetMs: 0,
                nodeCount: 0,
                cssRuleCount: 0,
                nonDeferrableCssRuleCount: 0,
                deferredStylesheetCount: 0
            }, Y = null, tt = null, et = [], nt = 0, it = 0, rt = {
                slowestBatchMs: 0
            }, st = {
                deferredCount: 0,
                failedCount: 0,
                abandonedCount: 0,
                totalMs: 0,
                slowestSliceMs: 0
            }
        }
    }, ji.__PosthogExtensions__.initSessionRecording = (t, e) => new Ll(t, e), ji.__PosthogExtensions__.initSessionRecording.supportsSelectMasking = !0
}();
//# sourceMappingURL=posthog-recorder.js.map