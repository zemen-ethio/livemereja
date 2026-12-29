(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 978056, e => {
    "use strict";
    var t = e.i(722219);
    e.s(["z", 0, t])
}, 54105, e => {
    "use strict";
    var t = e.i(722219);
    e.s(["z", 0, t])
}, 139787, e => {
    "use strict";
    var t = e.i(54105),
        r = e.i(411382),
        n = e.i(722219),
        n = n,
        a = e.i(978056),
        s = n,
        i = e.i(675834),
        o = e.i(409724);
    let l = t.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        c = r.z.object({
            found: n.literal(!0),
            domainCount: a.z.number().int().positive(),
            firstSeen: l,
            lastSeen: l
        }),
        d = s.discriminatedUnion("found", [r.z.object({
            found: n.literal(!1)
        }), s.discriminatedUnion("isSupernode", [c.extend({
            isSupernode: n.literal(!0)
        }), c.extend({
            isSupernode: n.literal(!1),
            registrantDomainCount: a.z.number().int().min(0)
        })])]);

    function u({
        field: e,
        value: t
    }) {
        return `#${e}=${encodeURIComponent(t)}`
    }
    let m = /^[^\s@/]+@[^\s@/]+\.[^\s@/.]+$/;
    e.s(["y", 0, function(e) {
        return m.test(e)
    }, "x", 0, function(e) {
        let t, r = e.startsWith("#") ? e.slice(1) : e,
            n = r.indexOf("=");
        if (n < 1) return null;
        let a = r.slice(0, n);
        if (!(0, i.I)(a)) return null;
        try {
            t = decodeURIComponent(r.slice(n + 1)).trim()
        } catch (e) {
            if (e instanceof URIError) return null;
            throw e
        }
        return t ? {
            field: a,
            value: t
        } : null
    }, "z", 0, d, "Y", 0, u, "T", 0, function(e) {
        return `${o.f}${u(e)}`
    }], 139787)
}, 764995, e => {
    "use strict";
    var t = e.i(843476),
        r = e.i(271645),
        n = e.i(618566);

    function a({
        adSlot: e,
        format: t = "auto",
        responsive: s = !1,
        className: i = ""
    }) {
        let o = (0, n.usePathname)(),
            l = (0, r.useRef)(null);
        return (0, r.useEffect)(() => {
            try {
                if (l.current) {
                    window.adsbygoogle = window.adsbygoogle || [];
                    let e = l.current.getAttribute("data-adsbygoogle-status");
                    e && "" !== e || window.adsbygoogle.push({})
                }
            } catch (e) {
                console.error("AdSense error:", e)
            }
        }, [o]), null
    }
    let s = {
        "top-banner": {
            id: "7664626111",
            format: "auto",
            responsive: !0,
            description: "Responsive banner at the top of content - adapts to all screen sizes"
        },
        "top-banner-horizontal": {
            id: "6652256330",
            format: "horizontal",
            responsive: !0,
            description: "Horizontal banner at the top of content - enforces horizontal layout"
        },
        "top-banner-horizontal-2": {
            id: "4844350649",
            format: "horizontal",
            responsive: !0,
            description: "Secondary top banner - auto format with full width responsive"
        },
        "bottom-banner": {
            id: "8386503230",
            format: "auto",
            responsive: !0,
            description: "Responsive banner at the bottom of content - adapts to all screen sizes"
        }
    };
    e.s(["AdPlacement", 0, function({
        slot: e,
        className: r = ""
    }) {
        let n = s[e];
        return (0, t.jsx)("div", {
            className: `ad-placement ${r}`,
            children: (0, t.jsx)(a, {
                adSlot: n.id,
                format: n.format,
                responsive: n.responsive
            })
        })
    }], 764995)
}, 16700, e => {
    "use strict";
    var t = e.i(843476),
        r = e.i(271645),
        n = e.i(618566);
    e.s(["RefreshButton", 0, function({
        domain: e,
        type: a,
        token: s
    }) {
        let [i, o] = (0, r.useState)(!1), [l, c] = (0, r.useState)(null), d = (0, n.useRouter)(), u = async () => {
            o(!0), c(null);
            try {
                let t = await fetch(`/api/refresh/${encodeURIComponent(e)}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        token: s,
                        type: a
                    })
                });
                t.ok ? d.refresh() : 403 === t.status ? c("Session expired — please reload the page.") : c("Refresh failed. Please try again.")
            } catch {
                c("Refresh failed. Please try again.")
            } finally {
                o(!1)
            }
        };
        return (0, t.jsxs)("div", {
            className: "flex flex-col gap-1 max-sm:flex-auto sm:items-end",
            children: [(0, t.jsx)("button", {
                onClick: u,
                disabled: i,
                className: "btn btn-secondary disabled:opacity-50 max-sm:min-h-11 max-sm:px-2 max-sm:text-sm max-sm:whitespace-nowrap",
                children: i ? "Refreshing..." : "Refresh Data"
            }), l && (0, t.jsx)("p", {
                className: "text-xs text-red-500",
                children: l
            })]
        })
    }])
}, 148824, 283418, 290952, 322566, e => {
    "use strict";
    var t = e.i(843476),
        r = e.i(618566),
        n = e.i(271645),
        a = e.i(325164);

    function s(e) {
        var t;
        let r = i(e);
        if (!r || (r = r.replace(/[\x00-\x2c\x2f\x3a-\x60\x7b-\x7f]+/g, ""), /[^\x00-\x7f]/.test(r) && !(r = function(e) {
                let t;
                try {
                    t = new URL(`http://${e}`).hostname
                } catch {
                    return ""
                }
                return /^[0-9.]*$/.test(t) || /[^0-9a-z.-]/.test(t) ? "" : t
            }(r)))) return "";
        return (t = r = c(r.replace(/[^0-9a-z.-]+/g, ""))).length <= 253 && t.split(".").every(e => e.length <= 63) ? r : ""
    }

    function i(e) {
        if (!e || e.length > l) return "";
        let t = (function(e) {
            if (!e.includes("%")) return e;
            try {
                return decodeURIComponent(e)
            } catch {
                return e
            }
        })(e.trim()).trim().toLowerCase();
        return 2 === (t = (t = (t = t.replace(/^[a-z][a-z0-9+.-]*:\/+/, "")).split(/[/?#\\]/)[0]).slice(t.lastIndexOf("@") + 1)).split(":").length && (t = t.replace(/:\d*$/, "")), c(t)
    }

    function o(e) {
        var t;
        let r = i(e),
            n = /^\[([0-9a-f:.]+)\](?::\d*)?$/.exec(r),
            a = n ? n[1] : r;
        return (t = a, /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(t)) ? a : ! function(e) {
            if (!e.includes(":") || !/^[0-9a-fA-F:.]+$/.test(e)) return !1;
            try {
                return new URL(`http://[${e}]`), !0
            } catch {
                return !1
            }
        }(a) ? "" : new URL(`http://[${a}]`).hostname.slice(1, -1)
    }
    let l = 1024;

    function c(e) {
        let t = e.length;
        for (; t > 0 && 46 === e.charCodeAt(t - 1);) t--;
        return e.slice(0, t)
    }
    e.s(["o", 0, o, "_", 0, s], 283418);
    let d = e => {
        let t = s(e).replace(/^www\./, "");
        return t ? t.includes(".") ? t : `${t}.com` : ""
    };
    e.s(["f", 0, d], 290952);
    var u = e.i(139787);
    let m = new Set([".info", ".pro", ".live", ".dev", ".app", ".shop", ".ms", ".ng", ".cx", ".gs", ".hn", ".ht", ".sd", ".zm", ".nf", ...Object.values({
        "rdap.identitydigital.services": "academy accountants actor agency airforce apartments archi army associates attorney auction band bargains bet bike bingo bio black blue boutique broker builders business cab cafe camera camp capital cards care careers cash casino catering center chat cheap church city claims cleaning clinic clothing coach codes coffee community company computer condos construction consulting contact contractors cool coupons credit creditcard cruises dance dating deals degree delivery democrat dental dentist diamonds digital direct directory discount doctor dog domains education email energy engineer engineering enterprises equipment estate events exchange expert exposed express fail family fan farm finance financial fish fitness flights florist football forex forsale fund furniture futbol fyi gallery games gifts glass global gmbh gold golf graphics gratis green gripe group guide guru haus healthcare hockey holdings holiday hospital house immo immobilien industries institute insure international investments irish jetzt jewelry kaufen kim kitchen land lawyer lease legal lgbt life lighting limited limo llc loans ltd maison management market marketing markets mba media mobi moda money mortgage movie navy network news ninja onl partners parts pet photography photos pictures pink pizza place plumbing plus poker productions promo properties pub recipes red rehab reise reisen rentals repair report republican restaurant reviews rip rocks run sale salon sarl school schule services shoes shopping show singles ski soccer social software solar solutions studio style supplies supply support surgery systems tax taxi team technology tennis theater tienda tips tires today tools tours town toys trading training travel university vacations ventures vet video villas vin vision vote voyage watch watches wine works world wtf xn--5tzm5g xn--6frz82g xn--czrs0t xn--unup4y xn--vhquv zone",
        "pubapi.registry.google": "boo channel dad day eat fly foo gle google here how ing meme mov new nexus page phd rsvp soy zip",
        "rdap.nominet.uk": "amazon bot cymru deal desi fast free jobs med moi now pay pharmacy realestate realtor safe spot talk wales",
        "rdap.gmoregistry.net": "canon nagoya okinawa tokyo",
        "rdap.nic.brussels": "brussels",
        "rdap.zdnsgtld.com": "xn--6qq986b3xl xn--ses554g",
        "rdap.nic.vlaanderen": "vlaanderen",
        "rdap.gtlds.nic.br": "rio",
        "rdap.nic.gdn": "gdn"
    }).flatMap(e => e.split(" ").map(e => `.${e}`))]);

    function p(e) {
        return m.has("." + e.split(".").slice(-1)[0].toLowerCase()) ? `/rdap/${e}` : `/whois/${e}`
    }
    e.s(["f", 0, p], 322566), e.s(["default", 0, function({
        type: e,
        title: s,
        description: i,
        placeholder: l,
        showLogo: c = !1,
        asHeading: m = !0,
        onSubmit: h
    }) {
        let g = (0, r.useRouter)(),
            [f, x] = (0, n.useState)("");
        return (0, t.jsx)("div", {
            className: "bg-background",
            children: (0, t.jsx)("div", {
                className: "mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-4 lg:px-8",
                children: (0, t.jsxs)("div", {
                    className: "text-center",
                    children: [c && (0, t.jsx)("div", {
                        className: "flex justify-center my-3",
                        children: (0, t.jsx)(a.default, {
                            src: "/whois-logo-new.svg",
                            alt: "WHOIS Logo",
                            width: 262,
                            height: 108,
                            priority: !0
                        })
                    }), m ? (0, t.jsxs)(t.Fragment, {
                        children: [(0, t.jsx)("h1", {
                            className: "text-4xl font-bold tracking-tight text-foreground sm:text-5xl",
                            children: s
                        }), (0, t.jsx)("p", {
                            className: "mx-auto mt-3 max-w-md text-base text-gray-600 sm:text-lg md:mt-5 md:max-w-3xl md:text-xl",
                            children: i
                        })]
                    }) : (0, t.jsxs)(t.Fragment, {
                        children: [(0, t.jsx)("p", {
                            className: "text-2xl font-bold tracking-tight text-foreground",
                            children: s
                        }), (0, t.jsx)("p", {
                            className: "mx-auto mt-2 max-w-3xl text-base text-gray-600",
                            children: i
                        })]
                    }), (0, t.jsx)("form", {
                        onSubmit: t => {
                            t.preventDefault();
                            let r = f.trim();
                            if (r)
                                if ((0, u.y)(r)) g.push((0, u.T)({
                                    field: "email",
                                    value: r
                                }));
                                else if (h) h(r);
                            else if (("whois" === e || "rdap" === e) && o(r)) g.push(`/whois-ip/ip-address/${o(r)}`);
                            else {
                                let t = d(r);
                                t && g.push("whois" === e ? p(t) : `/${e}/${t}`)
                            }
                        },
                        className: `${m?"mt-8":"mt-5"} sm:mx-auto sm:max-w-lg`,
                        children: (0, t.jsxs)("div", {
                            className: "flex flex-col sm:flex-row gap-3",
                            children: [(0, t.jsxs)("div", {
                                className: "flex-1",
                                children: [(0, t.jsx)("label", {
                                    htmlFor: "search",
                                    className: "sr-only",
                                    children: l || "Enter a domain name"
                                }), (0, t.jsx)("input", {
                                    id: "search",
                                    type: "text",
                                    value: f,
                                    onChange: e => x(e.target.value),
                                    className: "block w-full rounded-md border border-gray-300 px-4 py-3 text-base placeholder-gray-500 focus:border-blue-600 focus:ring-blue-600 h-12",
                                    placeholder: l || "Enter a domain name..."
                                })]
                            }), (0, t.jsx)("button", {
                                type: "submit",
                                className: "btn btn-primary h-12 px-8 whitespace-nowrap",
                                children: "Search"
                            })]
                        })
                    })]
                })
            })
        })
    }], 148824)
}, 820656, e => {
    "use strict";
    var t = e.i(843476),
        r = e.i(895200);

    function n(e) {
        let t;
        if (!navigator.sendBeacon("/api/partner-click", (t = new URLSearchParams({
                p: e.placement,
                d: e.domain,
                src: e.source
            }), null !== e.intent && t.set("i", e.intent), t))) throw Error(`The browser refused the ${e.placement} click beacon`);
        if (!window.gtag) throw Error("gtag is not initialized: GoogleAnalytics must render in the root layout");
        window.gtag("event", "partner_click", {
            placement: e.placement,
            src: e.source
        }), (0, r.p)({
            cta: e.placement,
            placement: e.source
        })
    }
    e.s(["PartnerLink", 0, function({
        href: e,
        click: r,
        className: a,
        children: s
    }) {
        return (0, t.jsx)("a", {
            href: e,
            className: a,
            target: "_blank",
            rel: "noopener",
            onClick: () => n(r),
            onAuxClick: e => {
                1 === e.button && n(r)
            },
            children: s
        })
    }], 820656)
}, 993406, e => {
    "use strict";
    var t = e.i(843476),
        r = e.i(522016),
        n = e.i(895200);
    e.s(["PromoLink", 0, function({
        href: e,
        className: a,
        children: s,
        product: i,
        placement: o
    }) {
        return (0, t.jsx)(r.default, {
            href: e,
            prefetch: !1,
            className: a,
            onClick: () => {
                if (!window.gtag) throw Error("gtag is not initialized: GoogleAnalytics must render in the root layout");
                window.gtag("event", "promo_click", {
                    product: i,
                    placement: o
                }), (0, n.p)({
                    cta: i,
                    placement: o
                })
            },
            children: s
        })
    }], 993406)
}, 761939, e => {
    "use strict";
    var t = e.i(843476),
        r = e.i(271645);
    e.s(["default", 0, function({
        code: e,
        copyable: n = !1,
        copyLabel: a = "Copy",
        className: s = ""
    }) {
        let [i, o] = (0, r.useState)(!1);
        async function l() {
            navigator.clipboard && (await navigator.clipboard.writeText(e), o(!0), setTimeout(() => o(!1), 2e3))
        }
        return (0, t.jsxs)("div", {
            className: ["relative", s].filter(Boolean).join(" "),
            children: [(0, t.jsx)("pre", {
                className: "whitespace-pre-wrap break-words text-sm font-mono bg-white p-3 pr-20 rounded border border-gray-200 overflow-x-auto",
                children: (0, t.jsx)("code", {
                    children: e
                })
            }), n && (0, t.jsx)("button", {
                type: "button",
                onClick: l,
                "aria-label": a,
                className: "absolute top-2 right-2 text-xs font-medium text-blue-600 hover:underline",
                children: i ? "Copied" : a
            })]
        })
    }])
}, 441303, e => {
    "use strict";
    var t = e.i(843476),
        r = e.i(271645),
        n = e.i(914984);

    function a({
        title: e,
        children: s,
        defaultExpanded: i = !1,
        className: o = ""
    }) {
        let [l, c] = (0, r.useState)(i);
        return (0, t.jsxs)("div", {
            className: `border border-gray-200 rounded-lg ${o}`,
            children: [(0, t.jsxs)("button", {
                onClick: () => c(!l),
                className: "w-full px-4 py-3 flex justify-between items-center bg-gray-50 hover:bg-gray-100 rounded-t-lg transition-colors",
                children: [(0, t.jsx)("span", {
                    className: "font-medium text-gray-900",
                    children: e
                }), l ? (0, t.jsx)(n.Y, {
                    className: "h-5 w-5 text-gray-500"
                }) : (0, t.jsx)(n.Z, {
                    className: "h-5 w-5 text-gray-500"
                })]
            }), l && (0, t.jsx)("div", {
                className: "p-4 bg-white rounded-b-lg",
                children: s
            })]
        })
    }
    e.s(["Collapsible", 0, a, "JsonCollapsible", 0, function({
        title: e,
        data: r,
        defaultExpanded: n = !1,
        className: s = ""
    }) {
        return (0, t.jsx)(a, {
            title: e,
            defaultExpanded: n,
            className: s,
            children: (0, t.jsx)("pre", {
                className: "overflow-x-auto text-sm bg-gray-50 p-4 rounded",
                children: (0, t.jsx)("code", {
                    children: JSON.stringify(r, null, 2)
                })
            })
        })
    }])
}, 675834, e => {
    "use strict";
    let t = ["email", "name", "org", "phone", "address", "handle", "registrar", "nameserver", "nameserver_set", "created", "expires", "updated"],
        r = ["email", "name", "org", "phone", "address", "handle"],
        n = ["created", "expires", "updated"];
    t.filter(e => !n.includes(e));
    let a = ["email", "name", "org", "phone", "nameserver"],
        s = {
            email: 1,
            name: 2,
            org: 3,
            phone: 4,
            address: 5,
            handle: 6,
            registrar: 7,
            nameserver: 8,
            nameserver_set: 9,
            created: 10,
            expires: 11,
            updated: 12
        };
    new Map(t.map(e => [s[e], e])), e.s(["Z", 0, a, "s", 0, function(e) {
        return r.includes(e)
    }, "I", 0, function(e) {
        return a.includes(e)
    }])
}]);