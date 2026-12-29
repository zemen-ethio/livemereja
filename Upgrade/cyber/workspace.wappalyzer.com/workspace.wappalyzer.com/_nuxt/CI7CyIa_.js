//# allFunctionsCalledOnLoad
import {
    $t as e,
    Aa as t,
    At as n,
    Bi as r,
    Bn as ee,
    Bt as te,
    Ft as i,
    Gi as a,
    Gn as ne,
    Hi as o,
    Ht as re,
    Ji as s,
    Ki as c,
    M as ie,
    Mi as ae,
    Sa as l,
    Ta as u,
    Ui as d,
    Ut as f,
    Vn as p,
    Vt as oe,
    Wi as m,
    Wt as h,
    Xi as se,
    Yi as g,
    Zt as ce,
    _a as _,
    aa as v,
    bn as y,
    en as le,
    gn as ue,
    i as de,
    in as b,
    j as x,
    jt as fe,
    ki as pe,
    ma as S,
    n as me,
    ni as he,
    pn as C,
    r as w,
    s as T,
    sa as E,
    u as D,
    vn as O,
    wa as k,
    ya as A,
    zn as j,
    zt as M
} from "#entry";
import {
    n as N,
    t as P
} from "./BIj2409K.js";
import {
    t as F
} from "./C1McaDda.js";
var I = {
        id: `research`,
        class: `ui-technology-sections`
    },
    L = {
        class: `ui-category-scope`
    },
    R = {
        key: 0,
        class: `ui-type-section`
    },
    ge = {
        class: `ui-category-total`
    },
    _e = {
        key: 0,
        class: `ui-category-layout`
    },
    z = 25,
    B = se({
        __name: `[slug]`,
        setup(se) {
            let {
                screenPath: B,
                api: ve,
                session: ye
            } = he(), V = me.get(String(pe().params.slug));
            if (!V) throw ae({
                statusCode: 404,
                statusMessage: `Category not found`
            });
            ne({
                title: V
            });
            let H = l(``),
                U = l(1);
            S(H, () => {
                U.value = 1
            });
            let {
                data: be,
                status: W,
                refresh: xe
            } = N(), G = o(() => JSON.stringify([ve.value, ye.value ? .context.workspace.id])), K = k();
            S([G, W, be], ([e, t, n]) => {
                t === `success` && n && (K.value = {
                    scope: e,
                    data: n
                })
            }, {
                immediate: !0
            });
            let q = o(() => K.value ? .scope === G.value ? K.value.data : void 0),
                J = o(() => !q.value && W.value !== `error`),
                Y = o(() => q.value ? q.value.categories[V] ? ? 0 : void 0),
                X = o(() => q.value ? .memberships[V] ? ? {}),
                Se = o(() => D(V, X.value)),
                Z = o(() => H.value.trim() ? T(H.value, V) : Se.value),
                Q = w.find(e => e.categories.includes(V)),
                $ = o(() => (Q ? .categories ? ? []).filter(e => e !== V).map(e => ({
                    name: e,
                    count: q.value ? .categories[e]
                })).sort((e, t) => (t.count ? ? 0) - (e.count ? ? 0) || e.name.localeCompare(t.name)).slice(0, 8)),
                Ce = o(() => ({
                    path: B(`/lead-lists`),
                    query: {
                        audience: JSON.stringify({
                            field: `Technology category`,
                            mode: `any`,
                            values: [V]
                        }),
                        snapshot: q.value ? .snapshot
                    }
                })),
                we = o(() => Z.value.slice((U.value - 1) * z, U.value * z).map(e => {
                    let t = X.value[e.name] ? ? 0;
                    return {
                        id: e.slug,
                        cells: {
                            name: e.name,
                            count: q.value ? t : null,
                            share: Y.value ? t / Y.value : null
                        }
                    }
                }));
            return (ne, o) => (v(), c(`div`, null, [g(x, null, {
                default: _(() => [g(ie, {
                    title: u(V)
                }, null, 8, [`title`]), g(fe, null, {
                    default: _(() => [p(j, {
                        to: u(B)(`/technologies`),
                        custom: ``
                    }, {
                        default: _(({
                            href: e,
                            navigate: t
                        }) => [g(b, {
                            variant: `secondary`,
                            href: e,
                            onClick: t
                        }, {
                            default: _(() => [g(y, {
                                name: `search`
                            }), o[4] || = s(` Browse all categories`, -1)]),
                            _: 1
                        }, 8, [`href`, `onClick`])]),
                        _: 1
                    }, 8, [`to`]), u(q) ? (v(), ee(j, {
                        key: 0,
                        to: u(Ce),
                        custom: ``
                    }, {
                        default: _(({
                            href: e,
                            navigate: t
                        }) => [g(b, {
                            href: e,
                            onClick: t
                        }, {
                            default: _(() => [g(y, {
                                name: `plus`
                            }), o[5] || = s(` Build a lead list`, -1)]),
                            _: 1
                        }, 8, [`href`, `onClick`])]),
                        _: 1
                    }, 8, [`to`])) : u(J) ? (v(), m(O, {
                        key: 1,
                        disabled: ``
                    }, {
                        default: _(() => [g(y, {
                            name: `plus`
                        }), o[6] || = s(` Build a lead list`, -1)]),
                        _: 1
                    })) : a(``, !0)]),
                    _: 1
                })]),
                _: 1
            }), d(`div`, I, [d(`div`, L, [u(q) || u(J) ? (v(), c(`h2`, R, [o[7] || = s(`Technology usage across `, -1), d(`span`, ge, [u(J) ? (v(), m(oe, {
                key: 0,
                width: `7ch`
            })) : u(Y) === void 0 ? a(``, !0) : (v(), m(P, {
                key: 1,
                count: u(Y),
                headline: ``
            }, null, 8, [`count`])), s(` ` + t(u(Y) === 1 ? `website` : `websites`), 1)])])) : a(``, !0), g(f, {
                active: u(W) === `pending`,
                visual: !!u(q),
                "reserve-label": `Updating category…`,
                label: u(q) ? `Updating category…` : `Loading category…`
            }, null, 8, [`active`, `visual`, `label`]), u(W) === `error` ? (v(), m(ue, {
                key: 1,
                presentation: `inline`,
                variant: `error`,
                role: `alert`,
                message: u(q) ? `Could not update this category. Showing the previous results.` : `Could not load this category.`
            }, {
                action: _(() => [g(O, {
                    variant: `secondary`,
                    onClick: o[0] || = e => u(xe)()
                }, {
                    default: _(() => [...o[8] || = [s(`Retry`, -1)]]),
                    _: 1
                })]),
                _: 1
            }, 8, [`message`])) : a(``, !0)]), u(q) || u(J) ? (v(), c(`div`, _e, [d(`div`, null, [g(te, {
                label: `Technologies in this category`,
                columns: [{
                    key: `name`,
                    label: `Technology`,
                    width: `auto`
                }, {
                    key: `count`,
                    label: `Websites`,
                    width: `8rem`
                }, {
                    key: `share`,
                    label: `Share of category`,
                    width: `13rem`
                }],
                rows: u(q) ? u(we) : [],
                loading: u(J),
                "announce-loading": !1,
                "hide-status": ``,
                "loading-rows": 10
            }, {
                header: _(({
                    column: e
                }) => [e.key === `name` ? (v(), m(M, {
                    key: 0,
                    label: `Technology`,
                    selection: u(H),
                    onClear: o[2] || = e => H.value = ``
                }, {
                    default: _(() => [g(i, {
                        id: `category-technology-search`,
                        modelValue: u(H),
                        "onUpdate:modelValue": o[1] || = e => A(H) ? H.value = e : null,
                        type: `search`,
                        label: `Search technologies`
                    }, null, 8, [`modelValue`])]),
                    _: 1
                }, 8, [`selection`])) : e.key === `share` ? (v(), m(C, {
                    key: 1,
                    text: `Share of websites using any ` + u(V) + ` technology that use this one. A website using several counts toward each.`
                }, {
                    default: _(() => [s(t(e.label), 1)]),
                    _: 2
                }, 1032, [`text`])) : (v(), c(r, {
                    key: 2
                }, [s(t(e.label), 1)], 64))]),
                cell: _(({
                    row: e,
                    column: t
                }) => [t.key === `name` ? (v(), m(le, {
                    key: 0,
                    name: String(e.cells.name),
                    category: u(V)
                }, null, 8, [`name`, `category`])) : t.key === `count` && typeof e.cells.count == `number` ? (v(), m(P, {
                    key: 1,
                    count: e.cells.count
                }, null, 8, [`count`])) : t.key === `share` ? (v(), c(r, {
                    key: 2
                }, [typeof e.cells.share == `number` ? (v(), m(F, {
                    key: 0,
                    fraction: e.cells.share
                }, null, 8, [`fraction`])) : (v(), m(ce, {
                    key: 1
                }))], 64)) : a(``, !0)]),
                empty: _(() => [g(e, {
                    compact: ``,
                    title: u(H).trim() ? `No matching technologies.` : `No technologies in this category yet.`
                }, null, 8, [`title`])]),
                _: 1
            }, 8, [`rows`, `loading`]), u(q) ? (v(), m(n, {
                key: 0,
                "item-label": `technologies`,
                page: u(U),
                range: {
                    total: u(Z).length,
                    pageSize: z
                },
                onChange: o[3] || = e => U.value = e
            }, null, 8, [`page`, `range`])) : a(``, !0)]), u(Q) && u($).length ? (v(), m(re, {
                key: 0,
                title: `More in ` + u(Q).name
            }, {
                default: _(() => [g(h, null, {
                    default: _(() => [(v(!0), c(r, null, E(u($), e => (v(), c(`li`, {
                        key: e.name
                    }, [p(j, {
                        class: `ui-split-link`,
                        to: u(B)(u(de)(e.name))
                    }, {
                        default: _(() => [d(`span`, null, t(e.name), 1), e.count === void 0 ? a(``, !0) : (v(), m(P, {
                            key: 0,
                            count: e.count
                        }, null, 8, [`count`]))]),
                        _: 2
                    }, 1032, [`to`])]))), 128))]),
                    _: 1
                })]),
                _: 1
            }, 8, [`title`])) : a(``, !0)])) : a(``, !0)])]))
        }
    });
export {
    B as
    default
};