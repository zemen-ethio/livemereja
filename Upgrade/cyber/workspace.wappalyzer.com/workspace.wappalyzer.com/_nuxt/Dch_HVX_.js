//# allFunctionsCalledOnLoad
import {
    $i as e,
    $t as t,
    Aa as n,
    Bi as r,
    C as i,
    D as a,
    Dt as o,
    Ft as s,
    Gi as c,
    Hi as l,
    Ji as u,
    Ki as d,
    Lt as f,
    Ri as p,
    Sa as m,
    Ta as h,
    Tr as g,
    Ui as _,
    Wi as v,
    Xi as y,
    Yi as b,
    _a as x,
    _n as S,
    _r as C,
    aa as w,
    bn as T,
    ca as E,
    da as D,
    dr as O,
    jt as k,
    lt as A,
    ma as j,
    na as M,
    nn as N,
    pn as P,
    pt as F,
    qi as I,
    ra as L,
    sa as R,
    ua as z,
    vn as B,
    xn as V,
    ya as H,
    yr as U,
    zi as W
} from "#entry";
import {
    t as G
} from "./Bfe0eB6R.js";
var ee = {
        class: `ui-table-column-tools`
    },
    K = V(y({
        __name: `UiTableColumnTools`,
        emits: [`target`],
        setup(e, {
            emit: t
        }) {
            let n = m(),
                r = t;
            return L(() => r(`target`, n.value)), M(() => r(`target`, void 0)), (e, t) => (w(), d(`div`, ee, [_(`div`, {
                ref_key: `target`,
                ref: n
            }, null, 512), E(e.$slots, `default`, {}, void 0, !0)]))
        }
    }), [
        [`__scopeId`, `data-v-7fa6a1b1`]
    ]),
    q = y({
        __name: `LeadTechnologyColumns`,
        props: e({
            lookup: {
                type: Function
            },
            maximum: {},
            shopifyAudience: {
                type: Boolean
            }
        }, {
            modelValue: {
                required: !0
            },
            modelModifiers: {}
        }),
        emits: [`update:modelValue`],
        setup(e) {
            let t = e,
                n = D(e, `modelValue`),
                r = m(!1),
                a = m([]);
            j(() => r.value && t.shopifyAudience, async (e, n, r) => {
                if (!e) return;
                let i = new AbortController;
                r(() => i.abort());
                let o = await Promise.all([{
                    field: `Technology category`,
                    group: `Category`,
                    value: `Analytics`
                }, {
                    field: `Technology`,
                    group: `Technology`,
                    value: `Klaviyo`
                }].map(async ({
                    field: e,
                    group: n,
                    value: r
                }) => {
                    let a = (await t.lookup(e, r, 5, i.signal)).items.find(e => e.value === r);
                    return a ? [{ ...a,
                        group: n,
                        detail: n
                    }] : []
                })).catch(() => []);
                i.signal.aborted || (a.value = o.flat())
            }, {
                immediate: !0
            });

            function o(e) {
                let t = e.currentTarget;
                t.isConnected && (r.value = t.open)
            }
            return (t, s) => (w(), v(G, {
                label: `Technologies & categories`,
                value: n.value.length ? n.value.length + ` selected` : void 0,
                divider: !1,
                onToggle: o
            }, {
                default: x(() => [r.value ? (w(), v(i, {
                    key: 0,
                    modelValue: n.value,
                    "onUpdate:modelValue": s[0] || = e => n.value = e,
                    label: `Search technologies or categories`,
                    placeholder: `Klaviyo, Analytics…`,
                    "search-first": ``,
                    "selections-first": ``,
                    "page-size": 5,
                    maximum: e.maximum,
                    "recent-values": e.shopifyAudience ? a.value : void 0,
                    "suggestions-label": `Suggested`,
                    load: (t, n, r) => h(A)(e.lookup, t, n, r)
                }, {
                    icon: x(({
                        item: e
                    }) => [e.group === `Technology` ? (w(), v(N, {
                        key: 0,
                        icon: e.icon
                    }, null, 8, [`icon`])) : (w(), v(T, {
                        key: 1,
                        name: `list`
                    }))]),
                    _: 1
                }, 8, [`modelValue`, `maximum`, `recent-values`, `load`])) : c(``, !0)]),
                _: 1
            }, 8, [`value`]))
        }
    }),
    J = {
        locale: {
            ipCountry: `Country`,
            ipRegion: `Region`,
            language: `Language`
        },
        email: {
            email: `Email address`,
            verifiedEmail: `Email address (verified)`,
            safeEmail: `Email address (safe)`
        },
        phone: {
            phone: `Phone number`,
            whatsapp: `WhatsApp`
        },
        contact: {
            phone: `Phone number`,
            whatsapp: `WhatsApp`,
            email: `Email address`,
            verifiedEmail: `Email address (verified)`,
            safeEmail: `Email address (safe)`,
            locations: `Locations`
        },
        social: {
            x: `X`,
            facebook: `Facebook`,
            instagram: `Instagram`,
            github: `GitHub`,
            tiktok: `TikTok`,
            youtube: `YouTube`,
            pinterest: `Pinterest`,
            linkedin: `LinkedIn`
        },
        meta: {
            title: `Title`,
            description: `Description`,
            copyright: `Copyright`,
            copyrightYear: `Copyright year`,
            schemaOrgTypes: `schema.org types`
        },
        security: {
            "certInfo.subjectOrg": `Cert organisation`,
            "certInfo.subjectCountry": `Cert country`,
            "certInfo.subjectState": `Cert state`,
            "certInfo.subjectLocality": `Cert locality`,
            "certInfo.issuer": `Cert issuer`,
            "certInfo.protocol": `Cert protocol`,
            "certInfo.validTo": `Cert expiry`,
            "dns.spf": `SPF record`,
            "dns.dmarc": `DMARC record`
        },
        company: {
            companyName: `Company name`,
            inferredCompanyName: `Inferred company name`,
            industry: `Industry`,
            about: `About`,
            locations: `Locations`,
            companySize: `Company size`,
            companyType: `Company type`,
            companyFounded: `Company founded`,
            employees: `People`
        },
        keywords: {
            keywords: `Keywords`
        },
        signals: {
            technologySpend: `Technology spend`,
            cruxRank: `CrUX popularity`
        },
        createdAt: {
            createdAt: `Created at`
        },
        events: {
            createdAt: `Created at`,
            crawlAttemptedAt: `Crawl attempted at`
        },
        all: {
            ipCountry: `Country`,
            ipRegion: `Region`,
            language: `Language`,
            email: `Email address`,
            verifiedEmail: `Email address (verified)`,
            safeEmail: `Email address (safe)`,
            phone: `Phone number`,
            whatsapp: `WhatsApp`,
            locations: `Locations`,
            x: `X`,
            facebook: `Facebook`,
            instagram: `Instagram`,
            github: `GitHub`,
            tiktok: `TikTok`,
            youtube: `YouTube`,
            pinterest: `Pinterest`,
            linkedin: `LinkedIn`,
            title: `Title`,
            description: `Description`,
            copyright: `Copyright`,
            copyrightYear: `Copyright year`,
            schemaOrgTypes: `schema.org types`,
            "certInfo.subjectOrg": `Cert organisation`,
            "certInfo.subjectCountry": `Cert country`,
            "certInfo.subjectState": `Cert state`,
            "certInfo.subjectLocality": `Cert locality`,
            "certInfo.issuer": `Cert issuer`,
            "certInfo.protocol": `Cert protocol`,
            "certInfo.validTo": `Cert expiry`,
            "dns.spf": `SPF record`,
            "dns.dmarc": `DMARC record`,
            companyName: `Company name`,
            inferredCompanyName: `Inferred company name`,
            industry: `Industry`,
            about: `About`,
            companySize: `Company size`,
            companyType: `Company type`,
            companyFounded: `Company founded`,
            employees: `People`,
            keywords: `Keywords`,
            technologySpend: `Technology spend`,
            cruxRank: `CrUX popularity`,
            crawlAttemptedAt: `Crawl attempted at`
        }
    },
    Y = {
        "base-list": [`Website`, `Last observed`],
        company: [`Company`, `Employees`, `Revenue`],
        contact: [`People`, `Emails`, `Verified emails`, `Safe emails`],
        locale: [`Currency`],
        meta: [`Page title`],
        signals: [`Estimated technology spend`, `Estimated revenue`]
    },
    X = new Map;
for (let e of Object.keys(U)) {
    let t = e === `base-list` ? {} : J[e];
    for (let n of [...Object.keys(t), ...Object.values(t), ...Y[e] ? ? []]) X.has(n) || X.set(n, new Set), X.get(n).add(U[e])
}

function Z(e) {
    return [`Technologies`, `Technology categories`, `Specific technologies`].includes(e.group) ? [e.group] : X.get(e.key) ? ? [e.group]
}
var Q = [`role`, `aria-label`],
    te = {
        key: 0,
        class: `ui-type-detail`
    },
    ne = {
        class: `ui-sr-only`
    },
    re = [`aria-label`],
    ie = {
        class: `ui-sr-only`
    },
    $ = V(y({
        __name: `LeadColumnPicker`,
        props: e({
            fields: {},
            search: {},
            pinned: {},
            labels: {},
            standardFields: {
                type: Boolean
            }
        }, {
            modelValue: {
                required: !0
            },
            modelModifiers: {}
        }),
        emits: [`update:modelValue`],
        setup(e) {
            let t = e,
                i = D(e, `modelValue`),
                a = m({}),
                s = l(() => t.search.trim().toLowerCase()),
                u = l(() => t.pinned ? ? `Website`);

            function f(e) {
                return t.labels ? .[e] ? ? C(e)
            }

            function p(e) {
                let t = [...new Set(e.filter(e => e.key !== u.value).map(e => e.key))],
                    n = t.filter(e => i.value.includes(e)).length;
                return {
                    keys: t,
                    count: n,
                    checked: n > 0 && n === t.length,
                    mixed: n > 0 && n < t.length
                }
            }
            let g = l(() => {
                    let e = new Map;
                    for (let n of t.fields) {
                        let r = t.labels ? [n.group] : Z(n);
                        for (let t of r) e.has(t) || e.set(t, []), e.get(t).push(n)
                    }
                    return Array.from(e, ([e, t]) => {
                        let n = t.filter(t => (f(t.key) + ` ` + e).toLowerCase().includes(s.value)),
                            r = p(n),
                            i = n.length - r.keys.length + r.count;
                        return {
                            name: e,
                            matches: n,
                            value: r.keys.length ? i + ` of ` + n.length + ` selected` : `Always shown`,
                            selection: r
                        }
                    }).filter(e => e.matches.length)
                }),
                y = l(() => [...new Map(g.value.flatMap(e => e.matches).map(e => [e.key, e])).values()]),
                S = l(() => t.standardFields && !!s.value),
                O = l(() => t.standardFields ? s.value ? `Select all matching standard fields` : `Select all standard fields` : s.value ? `Select all matching columns` : `Select all columns`),
                k = l(() => p(y.value));

            function A(e, t) {
                let n = t.currentTarget;
                !s.value && n.isConnected && (a.value[e] = n.open)
            }

            function j(e, t) {
                i.value = t ? [...new Set([...i.value, ...e])] : i.value.filter(t => !e.includes(t))
            }
            return (e, t) => (w(), d(r, null, [g.value.length ? (w(), d(`div`, {
                key: 0,
                class: `column-picker`,
                role: S.value ? `region` : void 0,
                "aria-label": S.value ? `Fields` : void 0
            }, [S.value ? (w(), d(`h3`, te, `Fields`)) : c(``, !0), b(F, {
                label: O.value,
                checked: k.value.checked,
                indeterminate: k.value.mixed,
                disabled: !k.value.keys.length,
                onChange: t[0] || = e => j(k.value.keys, e)
            }, null, 8, [`label`, `checked`, `indeterminate`, `disabled`]), S.value ? (w(!0), d(r, {
                key: 1
            }, R(y.value, e => (w(), v(F, {
                key: e.key,
                label: f(e.key),
                "aria-label": h(o)[e.key] ? f(e.key) : void 0,
                checked: e.key === u.value || i.value.includes(e.key),
                disabled: e.key === u.value,
                onChange: t => j([e.key], t)
            }, I({
                _: 2
            }, [h(o)[e.key] ? {
                name: `detail`,
                fn: x(() => [b(P, {
                    text: h(o)[e.key]
                }, {
                    default: x(() => [b(T, {
                        name: `info`
                    }), _(`span`, ne, `About ` + n(f(e.key)), 1)]),
                    _: 2
                }, 1032, [`text`])]),
                key: `0`
            } : void 0]), 1032, [`label`, `aria-label`, `checked`, `disabled`, `onChange`]))), 128)) : (w(!0), d(r, {
                key: 2
            }, R(g.value, e => (w(), d(`section`, {
                key: e.name,
                "aria-label": e.name,
                class: `column-group`
            }, [(w(), v(G, {
                key: s.value,
                label: e.name,
                value: e.value,
                divider: !1,
                open: !!s.value || a.value[e.name] === !0,
                onToggle: t => A(e.name, t)
            }, {
                default: x(() => [(w(!0), d(r, null, R(e.matches, e => (w(), v(F, {
                    key: e.key,
                    label: f(e.key),
                    "aria-label": h(o)[e.key] ? f(e.key) : void 0,
                    checked: e.key === u.value || i.value.includes(e.key),
                    disabled: e.key === u.value,
                    onChange: t => j([e.key], t)
                }, I({
                    _: 2
                }, [h(o)[e.key] ? {
                    name: `detail`,
                    fn: x(() => [b(P, {
                        text: h(o)[e.key]
                    }, {
                        default: x(() => [b(T, {
                            name: `info`
                        }), _(`span`, ie, `About ` + n(f(e.key)), 1)]),
                        _: 2
                    }, 1032, [`text`])]),
                    key: `0`
                } : void 0]), 1032, [`label`, `aria-label`, `checked`, `disabled`, `onChange`]))), 128))]),
                _: 2
            }, 1032, [`label`, `value`, `open`, `onToggle`])), e.selection.keys.length ? (w(), v(F, {
                key: 0,
                label: `Select all ` + e.name + ` columns`,
                "hide-label": ``,
                checked: e.selection.checked,
                indeterminate: e.selection.mixed,
                onChange: t => j(e.selection.keys, t)
            }, null, 8, [`label`, `checked`, `indeterminate`, `onChange`])) : c(``, !0)], 8, re))), 128))], 8, Q)) : c(``, !0), g.value.length ? c(``, !0) : E(e.$slots, `empty`, {}, void 0, !0, 1)], 64))
        }
    }), [
        [`__scopeId`, `data-v-f2e850b1`]
    ]),
    ae = {
        key: 0
    },
    oe = Object.assign(y({
        __name: `LeadColumns`,
        props: {
            fields: {},
            columns: {},
            pinned: {},
            labels: {},
            shopifyAudience: {
                type: Boolean
            },
            searchCatalogue: {
                type: Function
            }
        },
        emits: [`apply`],
        setup(e, {
            emit: n
        }) {
            let i = e,
                a = n,
                o = m(!1),
                _ = m(``),
                y = m([]),
                C = l(() => i.fields.filter(e => !i.searchCatalogue || !O(e.key) && !g(e))),
                E = l(() => {
                    let e = new Map;
                    for (let t of i.fields) {
                        if (O(t.key)) continue;
                        let n = g(t);
                        n && e.set(t.key, n)
                    }
                    return e
                });

            function D(e) {
                return O(e) ? e : E.value.get(e)
            }
            let A = l({
                get() {
                    let e = new Map;
                    for (let t of y.value) {
                        let n = D(t);
                        if (!n) continue;
                        let r = n.indexOf(`: `),
                            i = n.slice(0, r);
                        e.set(n, {
                            group: i,
                            value: n.slice(r + 2),
                            detail: i
                        })
                    }
                    return [...e.values()]
                },
                set(e) {
                    let t = new Set(e.map(e => e.group + `: ` + e.value)),
                        n = y.value.filter(e => {
                            let n = D(e);
                            return !n || t.delete(n)
                        }),
                        r = new Map([...E.value].map(([e, t]) => [t, e]));
                    y.value = [...n, ...Array.from(t, e => r.get(e) ? ? e)]
                }
            });
            j(o, e => {
                e && (y.value = [...new Set([i.pinned ? ? `Website`, ...i.columns])], _.value = ``)
            });
            let M = z();

            function N(e) {
                if (!i.searchCatalogue || !_.value.trim()) return;
                let t = e.target.closest(`[role="dialog"]`) ? .querySelector(`.column-picker input[type="checkbox"]:enabled`);
                t && (e.preventDefault(), t.focus())
            }

            function P() {
                _.value = ``, document.getElementById(M) ? .focus()
            }
            return (n, i) => (w(), v(S, {
                open: h(o),
                "onUpdate:open": i[6] || = e => H(o) ? o.value = e : null,
                title: `Columns`,
                "fixed-height": !!e.searchCatalogue,
                "title-meta": e.searchCatalogue ? h(y).length + ` selected` : void 0
            }, I({
                trigger: x(() => [b(B, {
                    variant: `secondary`,
                    "aria-label": `Columns, ${e.columns.length} of ${e.fields.length}${e.searchCatalogue?` or more`:``} shown`
                }, {
                    default: x(() => [b(T, {
                        name: `table`
                    }), i[7] || = u(` Columns `, -1), b(f, {
                        count: e.columns.length,
                        total: e.fields.length,
                        "open-ended": !!e.searchCatalogue
                    }, null, 8, [`count`, `total`, `open-ended`])]),
                    _: 1
                }, 8, [`aria-label`])]),
                actions: x(() => [b(k, null, {
                    default: x(() => [e.searchCatalogue && h(y).length > 100 ? (w(), d(`p`, ae, `Choose up to 100 columns.`)) : c(``, !0), b(B, {
                        disabled: !!e.searchCatalogue && h(y).length > 100,
                        onClick: i[4] || = e => {
                            a(`apply`, h(y)), o.value = !1
                        }
                    }, {
                        default: x(() => [...i[8] || = [u(`Apply columns`, -1)]]),
                        _: 1
                    }, 8, [`disabled`]), b(B, {
                        variant: `secondary`,
                        onClick: i[5] || = e => o.value = !1
                    }, {
                        default: x(() => [...i[9] || = [u(`Cancel`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })]),
                default: x(() => [e.searchCatalogue ? (w(), d(r, {
                    key: 0
                }, [b(q, {
                    modelValue: h(A),
                    "onUpdate:modelValue": i[1] || = e => H(A) ? A.value = e : null,
                    lookup: e.searchCatalogue,
                    "shopify-audience": e.shopifyAudience,
                    maximum: 100 - h(y).length + h(A).length
                }, null, 8, [`modelValue`, `lookup`, `shopify-audience`, `maximum`]), b(s, {
                    id: h(M),
                    modelValue: h(_),
                    "onUpdate:modelValue": i[2] || = e => H(_) ? _.value = e : null,
                    label: `Search standard fields`,
                    placeholder: `Country, company name, language…`,
                    type: `search`,
                    onKeydown: p(N, [`down`])
                }, null, 8, [`id`, `modelValue`])], 64)) : c(``, !0), b($, {
                    modelValue: h(y),
                    "onUpdate:modelValue": i[3] || = e => H(y) ? y.value = e : null,
                    fields: h(C),
                    "standard-fields": !!e.searchCatalogue,
                    search: h(_),
                    pinned: e.pinned,
                    labels: e.labels
                }, {
                    empty: x(() => [b(t, {
                        compact: ``,
                        title: e.searchCatalogue ? `No matching standard fields.` : `No matching columns.`,
                        "action-label": h(_) ? `Clear search` : void 0,
                        onAction: P
                    }, null, 8, [`title`, `action-label`])]),
                    _: 1
                }, 8, [`modelValue`, `fields`, `standard-fields`, `search`, `pinned`, `labels`])]),
                _: 2
            }, [e.searchCatalogue ? void 0 : {
                name: `tools`,
                fn: x(() => [b(s, {
                    id: h(M),
                    modelValue: h(_),
                    "onUpdate:modelValue": i[0] || = e => H(_) ? _.value = e : null,
                    label: `Search columns`,
                    type: `search`
                }, null, 8, [`id`, `modelValue`])]),
                key: `0`
            }]), 1032, [`open`, `fixed-height`, `title-meta`]))
        }
    }), {
        __name: `LeadsLeadColumns`
    }),
    se = {
        key: 0,
        class: `ui-library-search`
    },
    ce = y({
        __name: `UiLibrarySearch`,
        props: e({
            label: {},
            placeholder: {},
            count: {},
            hasMore: {
                type: Boolean
            },
            debounce: {},
            maxlength: {}
        }, {
            modelValue: {
                required: !0
            },
            modelModifiers: {}
        }),
        emits: e([`search`], [`update:modelValue`]),
        setup(e, {
            expose: t,
            emit: n
        }) {
            let r = e,
                i = D(e, `modelValue`),
                o = n,
                l = z(),
                u;

            function f(e) {
                clearTimeout(u), u = void 0, o(`search`, e.trim())
            }

            function m(e) {
                i.value = e, clearTimeout(u), r.debounce && e.trim() ? u = setTimeout(() => f(e), r.debounce) : f(e)
            }

            function g() {
                m(``), document.getElementById(l) ? .focus()
            }
            return M(() => clearTimeout(u)), t({
                clear: g
            }), (t, n) => (w(), v(a, null, {
                default: x(() => [e.count >= 5 || e.hasMore || i.value ? (w(), d(`div`, se, [b(s, {
                    id: h(l),
                    "model-value": i.value,
                    type: `search`,
                    label: e.label,
                    "hide-label": ``,
                    placeholder: e.placeholder || e.label,
                    maxlength: e.maxlength,
                    "onUpdate:modelValue": m,
                    onKeydown: n[0] || = p(W(e => h(u) && f(i.value), [`prevent`]), [`enter`])
                }, null, 8, [`id`, `model-value`, `label`, `placeholder`, `maxlength`])])) : c(``, !0)]),
                _: 1
            }))
        }
    });
export {
    K as i, oe as n, J as r, ce as t
};