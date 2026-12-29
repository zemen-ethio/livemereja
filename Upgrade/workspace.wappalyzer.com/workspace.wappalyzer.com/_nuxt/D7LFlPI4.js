//# allFunctionsCalledOnLoad
import {
    $ as e,
    $t as t,
    Aa as n,
    Ai as r,
    At as i,
    Bi as a,
    Bn as o,
    Bt as s,
    Ca as c,
    Da as l,
    Dt as u,
    Ei as d,
    Er as f,
    Et as ee,
    Gi as p,
    Gn as te,
    Hi as m,
    Ht as h,
    Ji as g,
    Ki as _,
    Li as v,
    M as ne,
    Mi as re,
    Mt as y,
    Oi as ie,
    Ot as b,
    Qi as ae,
    Qn as oe,
    Sa as x,
    Ta as S,
    Ui as C,
    Ut as se,
    Vn as w,
    Vt as ce,
    Wi as T,
    Wt as le,
    X as ue,
    Xi as E,
    Xt as de,
    Yi as D,
    Z as fe,
    Zn as pe,
    Zt as me,
    _a as O,
    _n as he,
    _t as ge,
    aa as k,
    an as _e,
    ba as ve,
    bn as ye,
    bt as be,
    ca as A,
    ci as xe,
    di as Se,
    dn as j,
    en as Ce,
    et as M,
    f as we,
    fi as N,
    gi as Te,
    gn as P,
    gt as Ee,
    h as De,
    ha as Oe,
    hi as F,
    i as ke,
    in as Ae,
    j as je,
    jt as Me,
    ki as Ne,
    kn as Pe,
    li as I,
    ln as L,
    ma as Fe,
    mi as R,
    ni as Ie,
    nn as Le,
    oa as z,
    on as Re,
    pa as ze,
    pi as B,
    pn as Be,
    qi as V,
    qt as Ve,
    sa as H,
    sn as He,
    u as Ue,
    ui as U,
    un as We,
    va as W,
    vn as G,
    vt as Ge,
    wa as Ke,
    xn as K,
    ya as qe,
    yt as Je,
    zn as q
} from "#entry";
import {
    t as Ye
} from "./ZP3SuHm_.js";
import {
    n as Xe,
    t as Ze
} from "./BIj2409K.js";
import {
    t as Qe
} from "./UGDozEtD.js";
import {
    t as $e
} from "./jT0bAJJd.js";
import {
    t as et
} from "./UUdVvsW5.js";
import {
    t as tt
} from "./Ct9MmbFI.js";
import {
    t as nt
} from "./FSCl9KhT.js";
import {
    t as rt
} from "./C4bXMlmv.js";
import {
    t as it
} from "./D0BOxULW.js";
import {
    n as at
} from "./DNwBTX46.js";
var ot = {
    "Adoption by company size": `Company size`,
    "Adoption by popularity": `CrUX popularity`,
    "Adoption by revenue": `Estimated revenue`,
    "Observed major version": `Version`,
    "Stack spend excluding this technology": `Spend band`,
    "New adopter spend": `Spend band`,
    "Ecosystem overlap": `Technology`,
    "Penetration of ecosystem": `Technology`
};

function J(e) {
    return ot[e.split(` · `)[0]]
}
var st = [`countries`, `languages`, `industries`, `companySizes`],
    Y = N().int().nonnegative(),
    ct = B({
        known: Y,
        matches: Y,
        values: I(B({
            value: F(),
            count: Y
        }))
    }),
    lt = B({
        examples: I(B({
            website: F(),
            countries: I(F()),
            observed: F().nullable(),
            cruxRank: N().int().positive().nullable().optional(),
            techSpend: F().nullable().optional()
        })).max(5),
        breakdowns: R(xe(st), ct)
    });
B({
    revision: F(),
    coverage: R(F(), I(F())),
    publications: R(F(), B({
        revision: F(),
        sources: I(F()),
        coverage: xe([`verified`, `unknown`, `partial`, `unavailable`]).optional(),
        method: F().nullish()
    })).optional(),
    rankings: I(B({
        population: F(),
        revision: F(),
        shares: I(Te([F(), F(), N(), Y, Y])),
        switches: I(Te([F(), F(), F(), Y, Y]))
    })).optional(),
    points: I(B({
        method: F().optional(),
        sampleSize: Y.optional(),
        sampleMask: F().regex(/^0x[0-9a-f]+$/).optional(),
        cohort: f.optional(),
        population: F(),
        metric: F(),
        detail: F(),
        period: F(),
        count: N(),
        denominator: N().nullable(),
        months: N(),
        unit: xe([`percent`, `average`, `days`, `events`, `websites`])
    }))
});
var ut = B({
        fullHistory: U(),
        revision: F(),
        series: I(B({
            id: F(),
            label: F(),
            points: I(B({
                period: F(),
                value: N().finite().nonnegative(),
                baseline: F().nullable(),
                label: F(),
                change: F().optional(),
                note: F().optional()
            }).strict())
        }).strict())
    }).strict(),
    dt = Se(oe),
    ft = B({
        fullHistory: U(),
        revision: F(),
        defaultCutoff: dt.nullable(),
        series: I(B({
            cutoff: dt,
            points: I(B({
                period: F(),
                value: N().finite().min(0).max(1),
                change: F().optional(),
                note: F().optional()
            }).strict())
        }).strict())
    }).strict(),
    pt = B({
        paid: U(),
        total: Y,
        countries: I(F()),
        sizes: I(F()),
        rows: I(B({
            name: F(),
            count: Y
        })).max(10)
    });

function mt(e) {
    let {
        api: t,
        session: n,
        request: r
    } = Ie(), i = m(() => t.value + `/workspaces/` + n.value ? .context.workspace.id + `/leads`);
    return d(() => [i.value, n.value ? .localPlan, e, `adoption`].join(`/`), async (t, {
        signal: n
    }) => ut.parse(await r(i.value, {
        signal: n,
        query: {
            directory: `adoption`,
            kind: `technology`,
            name: e
        }
    })), `$wr2g04gzDc`)
}

function ht(e) {
    let {
        api: t,
        session: n,
        request: r
    } = Ie(), i = m(() => t.value + `/workspaces/` + n.value ? .context.workspace.id + `/leads`);
    return d(() => [i.value, n.value ? .localPlan, e, `popularity`].join(`/`), async (t, {
        signal: n
    }) => ft.parse(await r(i.value, {
        signal: n,
        query: {
            directory: `popularity`,
            kind: `technology`,
            name: e
        }
    })), `$tl8IBF1rF2`)
}

function gt() {
    let e = Ne(),
        t = r(),
        n = Ke(),
        i = m(() => n.value ? ? e.query),
        a = e => typeof i.value[e] == `string` ? i.value[e] : ``,
        o = m(() => ({
            population: a(`population`),
            measure: a(`measure`),
            period: a(`period`),
            segment: a(`segment`)
        }));

    function s(r, i = e.hash) {
        n.value = r, t.push({
            query: r,
            hash: i
        }).finally(() => {
            n.value === r && (n.value = void 0)
        })
    }

    function c(e, t) {
        let n = { ...i.value,
            [e]: t || void 0
        };
        (e === `measure` || e === `category` || e === `population`) && (n.segment = void 0), e === `measure` && !!J(a(`measure`)) != !!J(t) && (n.period = void 0), e === `population` && (n.period = void 0, n.measure = void 0), s(n)
    }

    function l(e, t) {
        let {
            technology: n,
            ...r
        } = e;
        s({ ...i.value,
            ...r,
            ...t && {
                category: t
            },
            compare: n ? [n] : void 0
        }, `#research`)
    }
    return {
        filters: o,
        select: c,
        finding: l,
        queryState: i,
        navigate: s
    }
}
var X = {
        class: `overlap-name`
    },
    Z = [`href`],
    _t = 5,
    vt = K(E({
        __name: `TechnologyOverlapPanel`,
        props: {
            name: {},
            pricingUrl: {},
            busy: {
                type: Boolean
            },
            error: {
                type: Boolean
            },
            data: {}
        },
        emits: [`retry`, `list`],
        setup(e, {
            emit: t
        }) {
            let r = e,
                i = t,
                o = m(() => `Commonly used with ` + r.name),
                s = m(() => (r.data ? .rows ? ? []).map(({
                    name: e,
                    count: t
                }) => ({
                    name: e,
                    share: j(t / r.data.total),
                    count: t.toLocaleString(`en-US`) + ` of ` + r.data.total.toLocaleString(`en-US`) + ` websites`,
                    actions: [{
                        value: `both`,
                        label: `Websites using both`
                    }, {
                        value: `without`,
                        label: `Websites using ` + r.name + ` without ` + e
                    }]
                }))),
                c = x(!1);
            Fe(() => r.name, () => {
                c.value = !1
            });
            let l = m(() => c.value ? s.value : s.value.slice(0, _t));
            return (t, r) => e.busy || e.error || s.value.length ? (k(), T(h, {
                key: 0,
                title: o.value
            }, {
                default: O(() => [e.busy ? (k(), T(se, {
                    key: 0,
                    active: ``,
                    label: `Loading technology overlap`
                })) : e.error ? (k(), T(P, {
                    key: 1,
                    variant: `error`,
                    message: `Could not load technology overlap.`
                }, {
                    action: O(() => [D(G, {
                        variant: `secondary`,
                        onClick: r[0] || = e => i(`retry`)
                    }, {
                        default: O(() => [...r[2] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : e.data ? (k(), T(le, {
                    key: 2
                }, V({
                    default: O(() => [(k(!0), _(a, null, H(l.value, t => (k(), _(`li`, {
                        key: t.name,
                        class: `overlap-row`
                    }, [C(`span`, X, [D(Ce, {
                        name: t.name
                    }, null, 8, [`name`])]), D(Be, {
                        text: t.count
                    }, {
                        default: O(() => [g(n(t.share), 1)]),
                        _: 2
                    }, 1032, [`text`]), D(y, {
                        label: `Lead lists for ` + e.name + ` and ` + t.name,
                        items: t.actions,
                        onSelect: e => i(`list`, t.name, e === `without`)
                    }, {
                        trigger: O(() => [D(G, {
                            variant: `secondary`,
                            size: `compact`
                        }, {
                            default: O(() => [D(ye, {
                                name: `more`
                            })]),
                            _: 1
                        })]),
                        _: 1
                    }, 8, [`label`, `items`, `onSelect`])]))), 128))]),
                    _: 2
                }, [s.value.length > _t || !e.data.paid ? {
                    name: `footer`,
                    fn: O(() => [s.value.length > _t ? (k(), T(G, {
                        key: 0,
                        variant: `secondary`,
                        size: `compact`,
                        "aria-expanded": c.value,
                        onClick: r[1] || = e => c.value = !c.value
                    }, {
                        default: O(() => [g(n(c.value ? `Show fewer` : `Show all ` + s.value.length), 1)]),
                        _: 1
                    }, 8, [`aria-expanded`])) : p(``, !0), e.data.paid ? p(``, !0) : (k(), _(a, {
                        key: 1
                    }, [C(`a`, {
                        class: `ui-link`,
                        href: e.pricingUrl
                    }, `Upgrade to Pro or Business`, 8, Z), r[3] || = g(` to see up to 10 technologies.`, -1)], 64))]),
                    key: `0`
                } : void 0]), 1024)) : p(``, !0)]),
                _: 1
            }, 8, [`title`])) : p(``, !0)
        }
    }), [
        [`__scopeId`, `data-v-ffff7c43`]
    ]),
    yt = {
        key: 0,
        class: `ui-type-detail`
    },
    bt = {
        class: `releases`
    },
    xt = {
        key: 0
    },
    St = {
        class: `ui-type-detail`
    },
    Q = {
        key: 0
    },
    Ct = {
        class: `ui-type-detail`
    },
    wt = [`href`],
    Tt = K(E({
        __name: `TechnologyLifecycle`,
        props: {
            product: {}
        },
        setup(e) {
            let t = x(!1);
            return (r, i) => (k(), T(h, {
                title: `Release lifecycle`,
                "aria-label": `Release lifecycle`
            }, {
                default: O(() => [e.product.note ? (k(), _(`p`, yt, n(e.product.note), 1)) : p(``, !0), C(`ul`, bt, [(k(!0), _(a, null, H(e.product.releases.slice(0, t.value ? void 0 : 5), e => (k(), T(et, {
                    key: e.cycle
                }, V({
                    metadata: O(() => [e.latest ? (k(), _(`span`, xt, `Latest ` + n(e.latest), 1)) : p(``, !0)]),
                    default: O(() => [g(n(e.label || e.cycle) + ` `, 1)]),
                    _: 2
                }, [e.status ? {
                    name: `updated`,
                    fn: O(() => [D(_e, {
                        status: e.status
                    }, null, 8, [`status`])]),
                    key: `0`
                } : void 0, e.released || S(Re)(e) ? {
                    name: `details`,
                    fn: O(() => [C(`div`, St, [e.released ? (k(), _(`div`, Q, `Released ` + n(S(L)(e.released)), 1)) : p(``, !0), g(` ` + n(S(Re)(e)), 1)])]),
                    key: `1`
                } : void 0]), 1024))), 128))]), e.product.releases.length > 5 ? (k(), T(G, {
                    key: 1,
                    variant: `secondary`,
                    size: `compact`,
                    "aria-expanded": t.value,
                    onClick: i[0] || = e => t.value = !t.value
                }, {
                    default: O(() => [g(n(t.value ? `Show fewer releases` : `Show all ` + e.product.releases.length + ` releases`), 1)]),
                    _: 1
                }, 8, [`aria-expanded`])) : p(``, !0), C(`p`, Ct, [C(`a`, {
                    class: `ui-external-link`,
                    href: e.product.source
                }, `endoflife.date`, 8, wt), e.product.updated ? (k(), _(a, {
                    key: 0
                }, [g(` · Updated ` + n(S(L)(e.product.updated)), 1)], 64)) : p(``, !0)])]),
                _: 1
            }))
        }
    }), [
        [`__scopeId`, `data-v-6f7678ca`]
    ]),
    Et = {
        key: 0
    },
    Dt = {
        key: 1,
        class: `advisories`
    },
    $ = [`href`],
    Ot = [`datetime`],
    kt = {
        key: 0,
        class: `advisory-description ui-type-detail`
    },
    At = {
        key: 1,
        class: `advisory-description`
    },
    jt = {
        class: `ui-type-detail`
    },
    Mt = K(E({
        __name: `TechnologyAdvisories`,
        props: {
            data: {},
            error: {
                type: Boolean
            },
            loading: {
                type: Boolean
            }
        },
        emits: [`retry`],
        setup(e, {
            emit: t
        }) {
            let r = t;
            return (t, i) => (k(), T(h, {
                title: `Recent security advisories`
            }, {
                default: O(() => [e.error ? (k(), T(P, {
                    key: 0,
                    variant: `error`,
                    message: `Could not load security advisories.`
                }, {
                    action: O(() => [D(G, {
                        variant: `secondary`,
                        onClick: i[0] || = e => r(`retry`)
                    }, {
                        default: O(() => [...i[1] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : e.loading ? (k(), T(ee, {
                    key: 1,
                    label: `Loading security advisories…`
                })) : e.data ? (k(), _(a, {
                    key: 2
                }, [e.data.rows.length ? (k(), _(`ul`, Dt, [(k(!0), _(a, null, H(e.data.rows, e => (k(), T(et, {
                    key: e.cve,
                    "disclosure-label": `Details for ` + e.cve
                }, V({
                    metadata: O(() => [e.severity || e.score != null ? (k(), T(Be, {
                        key: 0,
                        text: e.cvssVersion ? `CVSS ` + e.cvssVersion + ` severity and base score` : `Reported vulnerability severity`
                    }, {
                        default: O(() => [e.severity ? (k(), _(a, {
                            key: 0
                        }, [g(n(e.severity.charAt(0).toUpperCase() + e.severity.slice(1).toLowerCase()), 1)], 64)) : p(``, !0), e.severity && e.score != null ? (k(), _(a, {
                            key: 1
                        }, [g(` · `)], 64)) : p(``, !0), e.score == null ? p(``, !0) : (k(), _(a, {
                            key: 2
                        }, [g(n(e.score.toFixed(1)), 1)], 64))]),
                        _: 2
                    }, 1032, [`text`])) : p(``, !0), e.kev ? (k(), T(Be, {
                        key: 1,
                        text: `Listed in CISA’s Known Exploited Vulnerabilities catalog.`
                    }, {
                        default: O(() => [...i[2] || = [g(`Known exploited`, -1)]]),
                        _: 1
                    })) : p(``, !0)]),
                    default: O(() => [C(`a`, {
                        class: `ui-external-link`,
                        href: `https://nvd.nist.gov/vuln/detail/` + e.cve
                    }, n(e.cve), 9, $)]),
                    _: 2
                }, [e.published ? {
                    name: `updated`,
                    fn: O(() => [C(`time`, {
                        datetime: e.published
                    }, n(S(L)(e.published.slice(0, 10))), 9, Ot)]),
                    key: `0`
                } : void 0, e.description || e.affectedProducts ? .length ? {
                    name: `details`,
                    fn: O(() => [e.affectedProducts ? .length ? (k(), _(`p`, kt, `Affected products · ` + n(e.affectedProducts.join(`, `)), 1)) : p(``, !0), e.description ? (k(), _(`p`, At, n(e.description), 1)) : p(``, !0)]),
                    key: `1`
                } : void 0]), 1032, [`disclosure-label`]))), 128))])) : (k(), _(`p`, Et, `No published advisories available.`)), C(`p`, jt, `NIST NVD · Updated ` + n(S(L)(e.data.updated.slice(0, 10))), 1)], 64)) : p(``, !0)]),
                _: 1
            }))
        }
    }), [
        [`__scopeId`, `data-v-99aeeca6`]
    ]),
    Nt = {
        class: `charts`
    },
    Pt = K(E({
        __name: `TechnologyChartGroup`,
        setup(e) {
            let t = c(new Map),
                n = x(`3`),
                r = m(() => [...t.values()].some(e => e.selectable)),
                i = m(() => {
                    let e = [...t.values()].flatMap(({
                        points: e
                    }) => e.length ? [e[0], e.at(-1)] : []).sort((e, t) => be(e.period) - be(t.period));
                    if (e.length) return {
                        first: Ge(e, r.value ? n.value : `All`),
                        last: be(e.at(-1).period)
                    }
                });
            return z(ge, {
                charts: t,
                range: n,
                bounds: i,
                active: x()
            }), (e, i) => W((k(), T(h, {
                title: `Trends`,
                "aria-label": `Trends`
            }, V({
                default: O(() => [C(`div`, Nt, [A(e.$slots, `default`, {}, void 0, !0)])]),
                _: 2
            }, [r.value ? {
                name: `actions`,
                fn: O(() => [D(b, {
                    modelValue: n.value,
                    "onUpdate:modelValue": i[0] || = e => n.value = e
                }, null, 8, [`modelValue`])]),
                key: `0`
            } : void 0]), 1536)), [
                [v, S(t).size > 0]
            ])
        }
    }), [
        [`__scopeId`, `data-v-b1da0e3a`]
    ]),
    Ft = E({
        __name: `TechnologyChartDownload`,
        props: {
            measure: {},
            fullHistory: {
                type: Boolean
            },
            disabled: {
                type: Boolean
            },
            authorize: {
                type: Function
            }
        },
        emits: [`download`],
        setup(e, {
            emit: t
        }) {
            let n = e,
                r = t,
                i = x(!1);
            async function o(e = `csv`) {
                if (!i.value) {
                    i.value = !0;
                    try {
                        (n.authorize ? await n.authorize(!!n.fullHistory) : n.fullHistory) && n.fullHistory && r(`download`, e)
                    } finally {
                        i.value = !1
                    }
                }
            }
            return (t, n) => (k(), _(a, null, [D(G, {
                variant: `secondary`,
                disabled: e.disabled,
                pending: i.value,
                "aria-haspopup": e.fullHistory ? void 0 : `dialog`,
                "aria-label": `Download CSV for ` + e.measure,
                title: e.fullHistory ? `Download CSV for ` + e.measure : `CSV downloads require a paid plan`,
                onClick: n[0] || = e => o(`csv`)
            }, {
                default: O(() => [D(ye, {
                    name: e.fullHistory === !1 ? `lock` : `export`
                }, null, 8, [`name`])]),
                _: 1
            }, 8, [`disabled`, `pending`, `aria-haspopup`, `aria-label`, `title`]), e.fullHistory ? (k(), T(y, {
                key: 0,
                label: `More download options for ` + e.measure,
                disabled: e.disabled || i.value,
                items: [{
                    value: `xlsx`,
                    label: `Download Excel (.xlsx)`
                }],
                onSelect: n[1] || = e => o(`xlsx`)
            }, {
                trigger: O(() => [D(G, {
                    variant: `secondary`,
                    size: `compact`
                }, {
                    default: O(() => [D(ye, {
                        name: `more`
                    })]),
                    _: 1
                })]),
                _: 1
            }, 8, [`label`, `disabled`])) : p(``, !0)], 64))
        }
    }),
    It = {
        key: 1,
        class: `ui-type-detail`
    },
    Lt = E({
        __name: `TechnologyChartHistory`,
        props: {
            empty: {
                type: Boolean
            },
            hasOlder: {
                type: Boolean
            },
            measure: {},
            hideNote: {
                type: Boolean
            }
        },
        emits: [`history`],
        setup(e) {
            return (n, r) => e.hasOlder ? (k(), T(Me, {
                key: 0
            }, {
                default: O(() => [e.empty ? (k(), T(t, {
                    key: 0,
                    compact: ``,
                    title: `No ` + e.measure + ` in the last 12 months.`
                }, null, 8, [`title`])) : e.hideNote ? p(``, !0) : (k(), _(`span`, It, `Free includes the last 12 months.`)), D(G, {
                    variant: `secondary`,
                    size: `compact`,
                    "aria-haspopup": `dialog`,
                    onClick: r[0] || = e => n.$emit(`history`)
                }, {
                    default: O(() => [...r[1] || = [g(`View full history`, -1)]]),
                    _: 1
                })]),
                _: 1
            })) : e.empty ? (k(), T(t, {
                key: 1,
                compact: ``,
                title: `No ` + e.measure + ` available.`
            }, null, 8, [`title`])) : p(``, !0)
        }
    }),
    Rt = [`aria-label`],
    zt = {
        class: `ui-type-section`
    },
    Bt = {
        key: 0,
        class: `chart-actions`
    },
    Vt = K(E({
        __name: `TechnologyChartPanel`,
        props: {
            fullHistory: {
                type: Boolean
            },
            points: {},
            title: {},
            help: {},
            explanation: {},
            loading: {
                type: Boolean
            },
            ready: {
                type: Boolean
            },
            failed: {
                type: Boolean
            },
            loadingLabel: {}
        },
        setup(e) {
            let t = e,
                r = m(() => t.loading || t.points.length > 0),
                i = x(),
                o = ae(ge, null),
                s = o ? .range ? ? x(`3`);
            if (o) {
                let e = Symbol();
                Oe(() => o.charts.set(e, {
                    points: t.points,
                    selectable: r.value && (!!t.fullHistory || !t.ready)
                })), ve(() => o.charts.delete(e))
            }
            let c = m(() => t.explanation + ` The line shows a three-month average when available and the monthly value otherwise. Dotted lines span up to four missing months. Longer gaps stay open.`);
            return (t, u) => (k(), T(h, {
                unwrapped: !!S(o)
            }, {
                default: O(() => [C(`section`, {
                    class: l({
                        grouped: S(o)
                    }),
                    "aria-label": e.title
                }, [C(`header`, null, [C(`h3`, zt, [r.value ? (k(), T(Be, {
                    key: 0,
                    text: c.value
                }, {
                    default: O(() => [g(n(e.help), 1)]),
                    _: 1
                }, 8, [`text`])) : (k(), _(a, {
                    key: 1
                }, [g(n(e.help), 1)], 64))]), C(`span`, {
                    ref_key: `statusTarget`,
                    ref: i,
                    class: `chart-status`
                }, null, 512), r.value ? (k(), _(`div`, Bt, [!S(o) && (e.fullHistory || !e.ready) ? (k(), T(b, {
                    key: 0,
                    modelValue: S(s),
                    "onUpdate:modelValue": u[0] || = e => qe(s) ? s.value = e : null,
                    disabled: e.loading
                }, null, 8, [`modelValue`, `disabled`])) : p(``, !0), D(Me, null, {
                    default: O(() => [A(t.$slots, `actions`, {}, void 0, !0)]),
                    _: 3
                })])) : p(``, !0)]), C(`div`, null, [r.value ? (k(), T(nt, {
                    key: 0,
                    "status-target": i.value,
                    loading: !!e.loading,
                    ready: e.ready,
                    failed: e.failed,
                    layout: `chart`,
                    label: e.loadingLabel
                }, {
                    loading: O(() => [A(t.$slots, `loading`, {}, void 0, !0)]),
                    default: O(() => [A(t.$slots, `default`, {
                        range: S(s)
                    }, void 0, !0)]),
                    _: 3
                }, 8, [`status-target`, `loading`, `ready`, `failed`, `label`])) : A(t.$slots, `default`, {
                    range: S(s)
                }, void 0, !0, 1)])], 10, Rt)]),
                _: 3
            }, 8, [`unwrapped`]))
        }
    }), [
        [`__scopeId`, `data-v-68c03134`]
    ]),
    Ht = `The index starts at 100 in the first nonzero month. It shows direction rather than exact growth. The mix of websites we observe can also affect it.`,
    Ut = E({
        __name: `TechnologyTrends`,
        props: {
            hasOlder: {
                type: Boolean
            },
            authorizeDownload: {
                type: Function
            },
            name: {},
            data: {},
            population: {},
            loading: {
                type: Boolean
            },
            error: {
                type: Boolean
            }
        },
        emits: [`history`, `retry`, `population`],
        setup(t) {
            let r = t,
                i = m(() => r.data ? .series.filter(e => e.points.length) ? ? []),
                a = m(() => i.value.find(e => e.id === r.population) ? ? i.value[0]),
                o = {
                    "Observed websites": `Every website we observed that month`,
                    "CrUX Top 100K": `The 100,000 most visited websites in Google’s Chrome UX Report`
                },
                s = m(() => i.value.map(e => ({
                    value: e.id,
                    label: e.label,
                    detail: o[e.label],
                    current: e.id === a.value ? .id
                }))),
                c = m(() => a.value ? .points ? ? []);

            function l(t = `csv`) {
                let n = [`Technology`, `Month`, `Population`, `Adoption index`, `Baseline month`, `Plotted index`],
                    i = Je(c.value).map(e => [r.name, e.period, e.label, e.value, e.baseline, e.average === void 0 ? e.value : Number(e.average.toFixed(1))]);
                t === `xlsx` ? e(M([{
                    name: `Adoption`,
                    headers: n,
                    rows: i
                }]), r.name + `-adoption.xlsx`) : fe(async () => ({
                    csv: ue([n, ...i])
                }), r.name + `-adoption.csv`)
            }
            return (e, r) => t.loading || t.error || c.value.length || t.hasOlder ? (k(), T(Vt, {
                key: 0,
                "full-history": t.data ? .fullHistory,
                points: c.value,
                title: `Adoption over time`,
                help: `Relative adoption`,
                explanation: Ht,
                loading: t.loading,
                ready: !!t.data,
                failed: t.error,
                "loading-label": `Loading adoption data…`
            }, {
                actions: O(() => [s.value.length > 1 ? (k(), T(y, {
                    key: 0,
                    "trigger-variant": `regular`,
                    label: `Website population, ` + a.value ? .label,
                    items: s.value,
                    onSelect: r[0] || = t => e.$emit(`population`, t)
                }, {
                    default: O(() => [g(n(a.value ? .label), 1)]),
                    _: 1
                }, 8, [`label`, `items`])) : p(``, !0), D(Ft, {
                    measure: `relative adoption`,
                    "full-history": t.data ? .fullHistory,
                    authorize: t.authorizeDownload,
                    disabled: t.loading || t.error || !c.value.length,
                    onDownload: l
                }, null, 8, [`full-history`, `authorize`, `disabled`])]),
                loading: O(() => [D(Ee, {
                    loading: ``,
                    points: [],
                    percent: !1,
                    label: t.name + ` adoption`
                }, null, 8, [`label`])]),
                default: O(({
                    range: n
                }) => [t.error ? (k(), T(P, {
                    key: 0,
                    variant: `error`,
                    message: `Could not load adoption data.`
                }, {
                    action: O(() => [D(G, {
                        onClick: r[1] || = t => e.$emit(`retry`)
                    }, {
                        default: O(() => [...r[3] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : p(``, !0), c.value.length ? (k(), T(Ee, {
                    key: 1,
                    points: c.value,
                    range: n,
                    label: t.name + ` adoption by month`
                }, null, 8, [`points`, `range`, `label`])) : p(``, !0), !t.error && t.data ? (k(), T(Lt, {
                    key: 2,
                    empty: !c.value.length,
                    measure: `adoption data`,
                    "has-older": !t.data.fullHistory && t.hasOlder,
                    onHistory: r[2] || = t => e.$emit(`history`)
                }, null, 8, [`empty`, `has-older`])) : p(``, !0)]),
                _: 1
            }, 8, [`full-history`, `points`, `loading`, `ready`, `failed`])) : p(``, !0)
        }
    }),
    Wt = E({
        __name: `TechnologyPopularity`,
        props: {
            hasOlder: {
                type: Boolean
            },
            hideHistoryNote: {
                type: Boolean
            },
            authorizeDownload: {
                type: Function
            },
            name: {},
            data: {},
            cutoff: {},
            loading: {
                type: Boolean
            },
            error: {
                type: Boolean
            }
        },
        emits: [`history`, `retry`, `cutoff`],
        setup(t) {
            let r = t,
                i = m(() => r.data ? .series.find(e => String(e.cutoff) === r.cutoff)),
                a = m(() => i.value ? ? r.data ? .series.find(e => e.cutoff === r.data ? .defaultCutoff)),
                o = m(() => `Share of top websites using ` + r.name),
                s = m(() => pe(a.value ? .cutoff) ? ? ``),
                c = m(() => [{
                    value: ``,
                    label: `Default band`,
                    detail: pe(r.data ? .defaultCutoff) ? ? void 0,
                    current: !i.value
                }, ...(r.data ? .series ? ? []).map((e, t) => ({
                    value: String(e.cutoff),
                    label: pe(e.cutoff),
                    current: i.value ? .cutoff === e.cutoff,
                    separatorBefore: t === 0
                }))]),
                l = m(() => a.value ? .points ? ? []),
                u = m(() => `Of the websites we observed in the selected CrUX band or higher, the percentage using ` + r.name + `. The mix of websites we observe can also affect the share.`);

            function d(t = `csv`) {
                let n = [`Technology`, `Month`, `Share of observed websites in CrUX ` + s.value + ` (%)`];
                if (t === `xlsx`) {
                    let t = l.value.map(e => [r.name, e.period, Number(He(e.value))]);
                    e(M([{
                        name: `Top websites`,
                        headers: n,
                        rows: t
                    }]), r.name + `-top-websites.xlsx`)
                } else fe(async () => ({
                    csv: ue([n, ...l.value.map(e => [r.name, e.period, He(e.value)])])
                }), r.name + `-top-websites.csv`)
            }
            return (e, r) => t.loading || t.error || l.value.length || t.hasOlder ? (k(), T(Vt, {
                key: 0,
                "full-history": t.data ? .fullHistory,
                points: l.value,
                title: o.value,
                help: `Share of top websites`,
                explanation: u.value,
                loading: t.loading,
                ready: !!t.data,
                failed: t.error,
                "loading-label": `Loading share of top websites…`
            }, {
                actions: O(() => [D(y, {
                    disabled: t.loading || t.error || !t.data ? .series.length,
                    "trigger-variant": `regular`,
                    label: `CrUX cutoff, ` + s.value,
                    items: c.value,
                    onSelect: r[0] || = t => e.$emit(`cutoff`, t)
                }, {
                    default: O(() => [g(n(s.value ? `CrUX ` + s.value : `CrUX band`), 1)]),
                    _: 1
                }, 8, [`disabled`, `label`, `items`]), D(Ft, {
                    measure: `share of top websites`,
                    "full-history": t.data ? .fullHistory,
                    authorize: t.authorizeDownload,
                    disabled: t.loading || t.error || !l.value.length,
                    onDownload: d
                }, null, 8, [`full-history`, `authorize`, `disabled`])]),
                loading: O(() => [D(Ee, {
                    loading: ``,
                    points: [],
                    percent: !0,
                    label: t.name + ` share of top websites`
                }, null, 8, [`label`])]),
                default: O(({
                    range: n
                }) => [t.error ? (k(), T(P, {
                    key: 0,
                    variant: `error`,
                    message: `Could not load the share of top websites.`
                }, {
                    action: O(() => [D(G, {
                        onClick: r[1] || = t => e.$emit(`retry`)
                    }, {
                        default: O(() => [...r[3] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : p(``, !0), l.value.length ? (k(), T(Ee, {
                    key: 1,
                    points: l.value,
                    percent: ``,
                    range: n,
                    label: t.name + ` share of observed websites in CrUX ` + s.value + ` by month`
                }, null, 8, [`points`, `range`, `label`])) : p(``, !0), !t.error && t.data ? (k(), T(Lt, {
                    key: 2,
                    empty: !l.value.length,
                    measure: `data for top websites`,
                    "has-older": !t.data.fullHistory && t.hasOlder,
                    "hide-note": t.hideHistoryNote,
                    onHistory: r[2] || = t => e.$emit(`history`)
                }, null, 8, [`empty`, `has-older`, `hide-note`])) : p(``, !0)]),
                _: 1
            }, 8, [`full-history`, `points`, `title`, `explanation`, `loading`, `ready`, `failed`])) : p(``, !0)
        }
    });

function Gt(e) {
    let t = [{
        key: `website`,
        label: `Website`
    }];
    return e.some(e => e.countries.length) && t.push({
        key: `countries`,
        label: `Country`
    }), e.some(e => e.observed) && t.push({
        key: `observed`,
        label: `Last observed`
    }), t.push({
        key: `popularity`,
        label: `CrUX popularity`,
        help: u[`CrUX popularity`]
    }), e.some(e => e.techSpend) && t.push({
        key: `spend`,
        label: `Tech spend`
    }), {
        columns: t,
        rows: e.map(e => ({
            id: e.website,
            cells: {
                website: e.website,
                countries: e.countries.length ? e.countries : null,
                observed: e.observed ? L(e.observed) : null,
                popularity: pe(e.cruxRank) ? ? null,
                spend: e.techSpend || null
            }
        }))
    }
}
var Kt = {
    countries: [`Countries`, `Country`, `country`],
    languages: [`Languages`, `Language`, `language`],
    industries: [`Industries`, `Industry`, `industry`],
    companySizes: [`Company sizes`, `Employees`, `companySize`]
};

function qt(e) {
    return st.map(t => {
        let {
            matches: n,
            values: r
        } = e[t], [i, a, o] = Kt[t];
        return {
            key: t,
            heading: i,
            column: a,
            filter: o,
            matches: n,
            items: r.map(({
                value: e,
                count: t
            }) => ({
                value: e,
                count: t,
                label: We(a, e)
            }))
        }
    }).filter(e => e.matches > 0)
}
var Jt = [`href`],
    Yt = {
        class: `ui-profile-layout`
    },
    Xt = {
        key: 0
    },
    Zt = {
        class: `ui-profile-facts`
    },
    Qt = {
        key: 0
    },
    $t = {
        key: 0,
        class: `ui-type-detail`
    },
    en = {
        key: 1
    },
    tn = {
        key: 2
    },
    nn = {
        key: 3
    },
    rn = {
        key: 4
    },
    an = {
        key: 5
    },
    on = {
        key: 6
    },
    sn = [`href`],
    cn = [`href`],
    ln = {
        class: `ui-technology-sections ui-profile-usage`
    },
    un = {
        key: 1,
        class: `ui-technology-sections`,
        "aria-label": `Website breakdowns`
    },
    dn = {
        class: `ui-profile-breakdowns`
    },
    fn = {
        class: `ui-technology-sections ui-profile-secondary`
    },
    pn = {
        class: `ui-type-sidebar-heading`
    },
    mn = {
        class: `ui-type-sidebar-heading`
    },
    hn = {
        class: `ui-library-list`,
        "aria-busy": `true`
    },
    gn = {
        key: 4,
        class: `ui-library-list`
    },
    _n = [`datetime`],
    vn = {
        class: `ui-type-detail`
    },
    yn = E({
        __name: `[slug]`,
        setup(e) {
            let r = Ne(),
                {
                    api: c,
                    session: l,
                    request: u,
                    screenPath: f
                } = Ie(),
                v = we.get(String(r.params.slug));
            if (!v) throw re({
                statusCode: 404,
                statusMessage: `Technology not found`
            });
            let {
                name: y,
                categories: b
            } = v, ae = Ye(() => [y]), oe = `https://www.wappalyzer.com/technologies/suggest-an-edit?technology=` + ke(b[0] ? ? ``).split(`/`).pop() + `/` + v.slug, ue = m(() => ae.value ? .[y]);
            te({
                title: y
            });
            let {
                data: E,
                error: fe,
                refresh: ge
            } = d(`technology-profile-` + v.slug, () => De(y), `$i6ClcbNm6b`), {
                data: _e,
                error: ve,
                status: be,
                refresh: A
            } = d(() => [c.value, l.value ? .context.workspace.id, `technology-advisories`, v.slug, E.value ? .cpe].join(`/`), (e, {
                signal: t
            }) => l.value && E.value ? .cpe ? u(c.value + `/workspaces/` + l.value.context.workspace.id + `/watchlist/advisories`, {
                query: {
                    mode: `technology`,
                    technology: v.slug
                },
                signal: t
            }) : Promise.resolve(null), `$t2OUXvaaB4`), {
                filters: xe,
                select: Se
            } = gt(), j = mt(y), M = ht(y), {
                data: N,
                error: Te,
                status: Ee,
                refresh: Oe
            } = Xe(), F = m(() => N.value ? .counts[y] ? ? 0), I = m(() => ({
                path: f(`/lead-lists`),
                query: {
                    audience: JSON.stringify({
                        field: `Technology`,
                        mode: `any`,
                        values: [y]
                    }),
                    snapshot: N.value ? .snapshot
                }
            })), R = ze(`examplesPanel`), z = x(!1);
            Fe(R, (e, t, n) => {
                if (!e || z.value) return;
                if (typeof IntersectionObserver > `u`) {
                    z.value = !0;
                    return
                }
                let r = new IntersectionObserver(e => {
                    e.some(e => e.isIntersecting) && (r.disconnect(), z.value = !0)
                }, {
                    rootMargin: `240px 0px`
                });
                r.observe(e.$el), n(() => r.disconnect())
            }, {
                flush: `post`
            });
            let Re = at(),
                B = m(() => c.value + `/workspaces/` + l.value ? .context.workspace.id + `/leads`),
                He = m(() => [j, M].some(e => e.data.value ? .fullHistory === !1)),
                {
                    data: U
                } = d(() => [B.value, y, `chart-history`, He.value].join(`/`), (e, {
                    signal: t
                }) => He.value ? u(B.value, {
                    signal: t,
                    query: {
                        directory: `chart-history`,
                        kind: `technology`,
                        name: y
                    }
                }) : Promise.resolve(null), `$3gWxG6JbgQ`),
                We = m(() => U.value ? .adoption || U.value ? .popularity),
                W = x(!1),
                Ge = x(!1);
            async function Ke(e) {
                if (Ge.value = !1, !e) return W.value = !0, !1;
                let t = B.value;
                try {
                    let {
                        plan: e
                    } = await u(t + `/usage`);
                    if (t !== B.value) return !1;
                    if (e === `Pro` || e === `Business`) return !0;
                    W.value = !0, Promise.all([j.refresh(), M.refresh()])
                } catch {
                    Ge.value = !0
                }
                return !1
            }
            let {
                data: K,
                error: Je,
                refresh: et
            } = d(() => JSON.stringify([B.value, `technology-profile`, y, N.value ? .snapshot, F.value, l.value ? .localPlan, z.value]), async (e, {
                signal: t
            }) => {
                if (!N.value || !F.value || !z.value) return null;
                let n = await Re(B.value, {
                    query: {
                        directory: `technology-profile`,
                        technology: y,
                        snapshot: N.value.snapshot
                    },
                    signal: t
                });
                return lt.parse(n)
            }, `$IR0ife-456`), nt = d(() => JSON.stringify([B.value, `technology-overlap`, y, N.value ? .snapshot, l.value ? .localPlan, z.value]), async (e, {
                signal: t
            }) => !N.value || !F.value || !z.value ? null : pt.parse(await Re(B.value, {
                signal: t,
                query: {
                    directory: `technology-overlap`,
                    technology: y,
                    snapshot: N.value.snapshot
                }
            })), `$2zT6bqZmld`);

            function ot(e, t = !1) {
                return {
                    path: f(`/lead-lists`),
                    query: {
                        snapshot: N.value ? .snapshot,
                        audience: JSON.stringify({
                            field: `Technology`,
                            mode: t ? `any` : `all`,
                            values: t ? [y] : [y, e]
                        }),
                        excludeTechnology: t ? e : void 0
                    }
                }
            }
            let J = m(() => Gt(K.value ? .examples ? ? [])),
                st = m(() => K.value ? qt(K.value.breakdowns) : []),
                Y = m(() => b.map(e => {
                    let t = N.value ? .memberships[e] ? ? {},
                        n = Ue(e, t),
                        r = t[y] ? ? 0;
                    return {
                        category: e,
                        rank: r > 0 && n.some(e => e.name === y) ? n.findIndex(e => t[e.name] === r) + 1 : void 0,
                        technologies: n.filter(e => e.name !== y).slice(0, 5)
                    }
                })),
                ct = m(() => Y.value.filter(e => e.technologies.length));

            function ut(e, t) {
                return { ...I.value,
                    query: { ...I.value.query,
                        [e]: t
                    }
                }
            }
            let dt = {
                    path: f(`/watchlist`),
                    query: {
                        technology: y
                    }
                },
                ft = x(1),
                X = m(() => c.value + `/workspaces/` + l.value ? .context.workspace.id + `/watchlist`),
                {
                    data: Z,
                    error: _t,
                    refresh: yt
                } = d(() => X.value + `/technology-summary:` + l.value ? .localPlan, (e, {
                    signal: t
                }) => u(X.value, {
                    query: {
                        directory: `1`,
                        summary: `1`
                    },
                    signal: t
                }), `$7FHymYCgcd`),
                bt = Pe(`alerts`),
                xt = m(() => Z.value ? Z.value.limit === 0 : bt.value),
                St = m(() => !!Z.value ? .limit && !!Z.value.watched),
                {
                    data: Q,
                    status: Ct,
                    error: wt,
                    refresh: Et
                } = d(() => JSON.stringify([X.value, `technology-sites`, y, St.value, ft.value]), (e, {
                    signal: t
                }) => St.value ? u(X.value + `/activity`, {
                    query: {
                        view: `sites`,
                        currentTechnologies: JSON.stringify([y]),
                        stacks: `0`,
                        popularity: `1`,
                        page: ft.value - 1
                    },
                    signal: t
                }) : Promise.resolve(null), `$uYH_1Gkl-k`),
                Dt = m(() => (Q.value ? .sites ? ? []).map(e => ({
                    id: e.website,
                    cells: {
                        website: e.website,
                        popularity: pe(e.cruxRank) ? ? null
                    }
                }))),
                {
                    data: $,
                    error: Ot,
                    refresh: kt
                } = d(() => JSON.stringify([X.value, `technology-changes`, y, St.value]), (e, {
                    signal: t
                }) => St.value ? u(X.value + `/activity`, {
                    query: {
                        view: `changes`,
                        technology: y,
                        changesOnly: `1`
                    },
                    signal: t
                }) : Promise.resolve(null), `$EaxJoHezwx`);

            function At() {
                _t.value && yt(), wt.value && Et(), Ot.value && kt()
            }
            let jt = e => ({
                    path: f(`/lookup`),
                    query: {
                        website: e
                    }
                }),
                Nt = e => e.replace(/^https?:\/\/(?:github\.com\/)?/, ``);
            return (e, c) => (k(), _(`div`, null, [D(je, null, {
                default: O(() => [D(ne, {
                    title: S(y)
                }, V({
                    _: 2
                }, [S(v).icon ? {
                    name: `icon`,
                    fn: O(() => [D(Le, {
                        class: `ui-profile-logo`,
                        icon: S(v).icon
                    }, null, 8, [`icon`])]),
                    key: `0`
                } : void 0, S(E) ? .website ? {
                    name: `link`,
                    fn: O(() => [C(`a`, {
                        class: `ui-external-link`,
                        href: S(E).website
                    }, `Official website`, 8, Jt)]),
                    key: `1`
                } : void 0]), 1032, [`title`]), D(Me, null, {
                    default: O(() => [w(q, {
                        to: S(f)(`/technologies`),
                        custom: ``
                    }, {
                        default: O(({
                            href: e,
                            navigate: t
                        }) => [D(Ae, {
                            variant: `secondary`,
                            href: e,
                            onClick: t
                        }, {
                            default: O(() => [D(ye, {
                                name: `search`
                            }), c[14] || = g(` Browse all technologies`, -1)]),
                            _: 1
                        }, 8, [`href`, `onClick`])]),
                        _: 1
                    }, 8, [`to`]), w(q, {
                        to: S(I),
                        custom: ``
                    }, {
                        default: O(({
                            href: e,
                            navigate: t
                        }) => [D(Ae, {
                            href: e,
                            onClick: t
                        }, {
                            default: O(() => [D(ye, {
                                name: `plus`
                            }), c[15] || = g(` Build a lead list`, -1)]),
                            _: 1
                        }, 8, [`href`, `onClick`])]),
                        _: 1
                    }, 8, [`to`])]),
                    _: 1
                })]),
                _: 1
            }), C(`div`, Yt, [D(h, {
                class: `ui-profile-overview`
            }, {
                default: O(() => [S(E) ? .description ? (k(), _(`p`, Xt, n(S(E).description), 1)) : p(``, !0), C(`dl`, Zt, [S(b).length ? (k(), _(`div`, Qt, [C(`dt`, null, n(S(b).length === 1 ? `Category` : `Categories`), 1), (k(!0), _(a, null, H(S(Y), e => (k(), _(`dd`, {
                    key: e.category
                }, [w(q, {
                    class: `ui-link`,
                    to: S(f)(S(ke)(e.category))
                }, {
                    default: O(() => [g(n(e.category), 1)]),
                    _: 2
                }, 1032, [`to`]), e.rank ? (k(), _(`span`, $t, [c[16] || = g(` · `, -1), D(Be, {
                    text: `Ranked by observed websites`
                }, {
                    default: O(() => [g(`#` + n(e.rank), 1)]),
                    _: 2
                }, 1024)])) : p(``, !0)]))), 128))])) : p(``, !0), S(E) ? .vendor ? (k(), _(`div`, en, [c[17] || = C(`dt`, null, `Developer`, -1), C(`dd`, null, n(S(E).vendor), 1)])) : p(``, !0), S(E) ? .pricing ? .length ? (k(), _(`div`, tn, [c[18] || = C(`dt`, null, `Pricing`, -1), C(`dd`, null, n(S(E).pricing.join(`, `)), 1)])) : p(``, !0), S(E) ? .saas ? (k(), _(`div`, nn, [...c[19] || = [C(`dt`, null, `Delivery`, -1), C(`dd`, null, `SaaS`, -1)]])) : p(``, !0), S(E) ? .license ? (k(), _(`div`, rn, [c[20] || = C(`dt`, null, `License`, -1), C(`dd`, null, n(S(E).license), 1)])) : S(E) ? .oss ? (k(), _(`div`, an, [...c[21] || = [C(`dt`, null, `License`, -1), C(`dd`, null, `Open source`, -1)]])) : p(``, !0), S(E) ? .repo ? (k(), _(`div`, on, [c[22] || = C(`dt`, null, `Source code`, -1), C(`dd`, null, [C(`a`, {
                    class: `ui-external-link`,
                    href: S(E).repo,
                    target: `_blank`,
                    rel: `noopener noreferrer`
                }, n(Nt(S(E).repo)), 9, sn)])])) : p(``, !0)]), S(E) ? .cpe ? (k(), T(tt, {
                    key: 1,
                    label: `CPE`,
                    code: S(E).cpe,
                    "copy-label": `Copy`,
                    collapsible: ``,
                    wrap: ``
                }, {
                    actions: O(() => [C(`a`, {
                        class: `ui-external-link ui-type-detail`,
                        href: `https://nvd.nist.gov/products/cpe/search/results?keyword=` + encodeURIComponent(S(E).cpe.split(/(?<!\\):/).slice(0, 5).join(`:`) + `:`) + `&status=FINAL`
                    }, `View on NIST`, 8, cn)]),
                    _: 1
                }, 8, [`code`])) : p(``, !0), S(fe) ? (k(), T(P, {
                    key: 2,
                    variant: `error`,
                    message: `Could not load technology details.`
                }, {
                    action: O(() => [D(G, {
                        variant: `secondary`,
                        onClick: c[0] || = e => S(ge)()
                    }, {
                        default: O(() => [...c[23] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : p(``, !0), C(`p`, {
                    class: `ui-type-detail`
                }, [c[24] || = g(`Something wrong or out of date? `, -1), C(`a`, {
                    class: `ui-external-link`,
                    href: oe
                }, `Suggest an edit`)])]),
                _: 1
            }), C(`div`, ln, [D(he, {
                open: S(W),
                "onUpdate:open": c[1] || = e => qe(W) ? W.value = e : null,
                title: S(We) ? `Full chart history and CSV downloads` : `Download chart data`,
                description: S(We) ? `Free includes the last 12 months of technology charts. Upgrade to Pro or Business to see all available months and download chart data as CSV.` : `Upgrade to Pro or Business to download chart data as CSV.`
            }, {
                default: O(() => [D($e, {
                    surface: `technology_charts`
                })]),
                _: 1
            }, 8, [`open`, `title`, `description`]), S(Ge) ? (k(), T(P, {
                key: 0,
                variant: `error`,
                message: `Could not check your plan. Try downloading the CSV again.`
            })) : p(``, !0), D(Pt, {
                id: `research`
            }, {
                default: O(() => [D(Ut, {
                    "authorize-download": Ke,
                    name: S(y),
                    data: S(j).data.value,
                    loading: S(j).status.value === `pending`,
                    error: !!S(j).error.value,
                    population: S(xe).population,
                    "has-older": S(U) ? .adoption,
                    onHistory: c[2] || = e => W.value = !0,
                    onRetry: c[3] || = e => S(j).refresh(),
                    onPopulation: c[4] || = e => S(Se)(`population`, e)
                }, null, 8, [`name`, `data`, `loading`, `error`, `population`, `has-older`]), D(Wt, {
                    "authorize-download": Ke,
                    name: S(y),
                    data: S(M).data.value,
                    loading: S(M).status.value === `pending`,
                    "has-older": S(U) ? .popularity,
                    "hide-history-note": !!S(U) ? .adoption && !!S(j).data.value ? .series.some(e => e.points.length),
                    onHistory: c[5] || = e => W.value = !0,
                    cutoff: typeof S(r).query.popularity == `string` ? S(r).query.popularity : ``,
                    error: !!S(M).error.value,
                    onRetry: c[6] || = e => S(M).refresh(),
                    onCutoff: c[7] || = e => S(Se)(`popularity`, e)
                }, null, 8, [`name`, `data`, `loading`, `has-older`, `hide-history-note`, `cutoff`, `error`])]),
                _: 1
            }), D(h, {
                ref_key: `examplesPanel`,
                ref: R,
                title: `Example websites using ` + S(y)
            }, V({
                default: O(() => [S(Te) ? (k(), T(P, {
                    key: 0,
                    variant: `error`,
                    message: `Could not load the website count.`
                }, {
                    action: O(() => [D(G, {
                        variant: `secondary`,
                        onClick: c[8] || = e => S(Oe)()
                    }, {
                        default: O(() => [...c[25] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : S(N) ? (k(), _(a, {
                    key: 1
                }, [S(Je) ? (k(), T(P, {
                    key: 0,
                    variant: `error`,
                    message: `Could not load website examples and breakdowns.`
                }, {
                    action: O(() => [D(G, {
                        variant: `secondary`,
                        onClick: c[9] || = e => S(et)()
                    }, {
                        default: O(() => [...c[26] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : S(J).rows.length ? (k(), T(s, {
                    key: 1,
                    label: `Example websites using ` + S(y),
                    columns: S(J).columns,
                    rows: S(J).rows
                }, {
                    cell: O(({
                        row: e,
                        column: t
                    }) => [t.key === `website` ? (k(), o(q, {
                        key: 0,
                        class: `ui-data-link`,
                        to: jt(e.id),
                        "aria-label": e.id
                    }, {
                        default: O(() => [D(Ve, {
                            value: e.id
                        }, null, 8, [`value`])]),
                        _: 2
                    }, 1032, [`to`, `aria-label`])) : t.key === `countries` && Array.isArray(e.cells.countries) ? (k(), T(de, {
                        key: 1,
                        value: e.cells.countries
                    }, null, 8, [`value`])) : p(``, !0)]),
                    _: 1
                }, 8, [`label`, `columns`, `rows`])) : S(K) && S(F) ? (k(), T(t, {
                    key: 2,
                    compact: ``,
                    title: `No example websites available.`
                })) : S(F) ? (k(), T(s, {
                    key: 3,
                    label: `Example websites using ` + S(y),
                    columns: S(J).columns,
                    rows: [],
                    loading: ``,
                    "loading-rows": 5
                }, null, 8, [`label`, `columns`])) : (k(), T(t, {
                    key: 4,
                    compact: ``,
                    title: `No websites found using ` + S(y) + `.`
                }, null, 8, [`title`]))], 64)) : S(Ee) === `pending` ? (k(), T(s, {
                    key: 2,
                    label: `Example websites using ` + S(y),
                    columns: S(J).columns,
                    rows: [],
                    loading: ``,
                    "loading-rows": 5
                }, null, 8, [`label`, `columns`])) : p(``, !0)]),
                _: 2
            }, [S(N) && !S(Te) && S(F) ? {
                name: `footer`,
                fn: O(() => [w(q, {
                    class: `ui-link`,
                    to: S(I)
                }, {
                    default: O(() => [c[27] || = g(`View `, -1), D(Ze, {
                        count: S(F),
                        headline: ``
                    }, null, 8, [`count`]), g(` ` + n(S(F) === 1 ? `website` : `websites`), 1)]),
                    _: 1
                }, 8, [`to`])]),
                key: `0`
            } : void 0]), 1032, [`title`]), S(st).length ? (k(), _(`section`, un, [c[28] || = C(`h2`, {
                class: `ui-type-section`
            }, `Website breakdowns`, -1), C(`div`, dn, [(k(!0), _(a, null, H(S(st), e => (k(), T(h, {
                key: e.key,
                title: e.heading
            }, {
                default: O(() => [D(it, {
                    label: e.heading,
                    "category-label": e.column,
                    total: e.matches,
                    items: e.items,
                    "share-help": `Each percentage is a share of all known values. A website with two values counts once toward each.`
                }, {
                    count: O(({
                        count: e
                    }) => [D(Ze, {
                        count: e
                    }, null, 8, [`count`])]),
                    label: O(({
                        item: t
                    }) => [w(q, {
                        to: ut(e.filter, t.value)
                    }, {
                        default: O(() => [e.key === `countries` ? (k(), T(de, {
                            key: 0,
                            value: t.value
                        }, null, 8, [`value`])) : (k(), _(a, {
                            key: 1
                        }, [g(n(t.label), 1)], 64))]),
                        _: 2
                    }, 1032, [`to`])]),
                    _: 2
                }, 1032, [`label`, `category-label`, `total`, `items`])]),
                _: 2
            }, 1032, [`title`]))), 128))])])) : p(``, !0)]), C(`div`, fn, [S(ue) ? (k(), T(Tt, {
                key: 0,
                product: S(ue)
            }, null, 8, [`product`])) : p(``, !0), S(E) ? .cpe ? (k(), T(Mt, {
                key: 1,
                data: S(_e),
                error: !!S(ve),
                loading: S(be) === `pending`,
                onRetry: c[10] || = e => S(A)()
            }, null, 8, [`data`, `error`, `loading`])) : p(``, !0), S(N) && S(F) && S(z) ? (k(), T(vt, {
                key: 2,
                name: S(y),
                "pricing-url": `pricingUrl` in e ? e.pricingUrl : S(Qe),
                data: S(nt).data.value,
                busy: S(nt).status.value === `pending`,
                error: !!S(nt).error.value,
                onRetry: c[11] || = e => S(nt).refresh(),
                onList: c[12] || = (t, n) => (`navigateTo` in e ? e.navigateTo : S(ie))(ot(t, n))
            }, null, 8, [`name`, `pricing-url`, `data`, `busy`, `error`])) : p(``, !0), S(ct).length ? (k(), T(h, {
                key: 3,
                title: `Related technologies`
            }, {
                default: O(() => [(k(!0), _(a, null, H(S(ct), e => (k(), T(le, {
                    key: e.category
                }, {
                    heading: O(() => [C(`h3`, pn, n(e.category), 1)]),
                    footer: O(() => [w(q, {
                        class: `ui-link`,
                        to: S(f)(S(ke)(e.category))
                    }, {
                        default: O(() => [g(`View all ` + n(e.category) + ` technologies`, 1)]),
                        _: 2
                    }, 1032, [`to`])]),
                    default: O(() => [(k(!0), _(a, null, H(e.technologies, e => (k(), _(`li`, {
                        key: e.slug
                    }, [D(Ce, {
                        name: e.name
                    }, null, 8, [`name`])]))), 128))]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            })) : p(``, !0), D(h, {
                title: `Your Watchlist`
            }, {
                default: O(() => [S(_t) || S(wt) || S(Ot) ? (k(), T(P, {
                    key: 0,
                    variant: `error`,
                    message: `Could not load Watchlist data.`
                }, {
                    action: O(() => [D(G, {
                        variant: `secondary`,
                        onClick: At
                    }, {
                        default: O(() => [...c[29] || = [g(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : S(xt) ? (k(), T(rt, {
                    key: 1,
                    embedded: ``,
                    benefit: `See which websites on your Watchlist use ${S(y)}.`,
                    message: `Watchlist is not included in this plan.`
                }, {
                    default: O(() => [D($e, {
                        surface: `technology_watchlist`,
                        quiet: ``
                    })]),
                    _: 1
                }, 8, [`benefit`])) : S(Z) ? S(Z).watched ? (k(), _(a, {
                    key: 4
                }, [S(Q) && S($) && !S(Q).total && !S($).rows.length ? (k(), T(t, {
                    key: 0,
                    compact: ``,
                    title: `No watched websites currently use ${S(y)}, and there have been no ${S(y)} changes in the last 7 days.`
                }, null, 8, [`title`])) : (k(), _(a, {
                    key: 1
                }, [C(`h3`, mn, `Watched websites using ` + n(S(y)), 1), !S(Q) || S(Q).total ? (k(), T(s, {
                    key: 0,
                    label: `Watched websites using ` + S(y),
                    columns: [{
                        key: `website`,
                        label: `Website`
                    }, {
                        key: `popularity`,
                        label: `CrUX popularity`,
                        help: `Popularity band from Google’s Chrome UX Report. Top 10K means the website is among the 10,000 most visited; it is a ranking, not a visit count.`
                    }],
                    rows: S(Dt),
                    loading: !S(Q)
                }, {
                    cell: O(({
                        row: e,
                        column: t
                    }) => [t.key === `website` ? (k(), o(q, {
                        key: 0,
                        class: `ui-data-link`,
                        to: jt(e.id),
                        "aria-label": e.id
                    }, {
                        default: O(() => [D(Ve, {
                            value: e.id
                        }, null, 8, [`value`])]),
                        _: 2
                    }, 1032, [`to`, `aria-label`])) : e.cells[t.key] === null ? (k(), T(me, {
                        key: 1
                    })) : (k(), _(a, {
                        key: 2
                    }, [g(n(e.cells[t.key]), 1)], 64))]),
                    _: 1
                }, 8, [`label`, `rows`, `loading`])) : (k(), T(t, {
                    key: 1,
                    compact: ``,
                    title: `No watched websites currently use ${S(y)}.`
                }, null, 8, [`title`])), S(Q) ? .total ? (k(), T(i, {
                    key: 2,
                    page: S(ft),
                    range: {
                        total: S(Q).total,
                        pageSize: 25
                    },
                    disabled: S(Ct) === `pending`,
                    onChange: c[13] || = e => ft.value = e
                }, null, 8, [`page`, `range`, `disabled`])) : p(``, !0), c[33] || = C(`h3`, {
                    class: `ui-type-sidebar-heading`
                }, `Changes in the last 7 days`, -1), S($) ? S($).rows.length ? (k(), _(`ul`, gn, [(k(!0), _(a, null, H(S($).rows.slice(0, 5), e => (k(), _(`li`, {
                    key: e.website + e.date + e.type
                }, [w(q, {
                    to: jt(e.website)
                }, {
                    default: O(() => [g(n(e.website), 1)]),
                    _: 2
                }, 1032, [`to`]), g(` · ` + n(e.type) + ` · `, 1), C(`time`, {
                    datetime: e.date
                }, n(S(L)(e.date.slice(0, 10))), 9, _n)]))), 128))])) : (k(), T(t, {
                    key: 5,
                    compact: ``,
                    title: `No recent changes for ${S(y)}.`
                }, null, 8, [`title`])) : (k(), _(a, {
                    key: 3
                }, [D(se, {
                    active: ``,
                    "sr-only": ``,
                    label: `Loading changes…`
                }), C(`ul`, hn, [(k(), _(a, null, H(3, e => C(`li`, {
                    key: e,
                    "aria-hidden": `true`
                }, [D(ce, {
                    width: `18ch`
                }), c[31] || = g(` · `, -1), D(ce, {
                    width: `12ch`
                }), c[32] || = g(` · `, -1), D(ce, {
                    width: `10ch`
                })])), 64))])], 64))], 64)), C(`p`, vn, [w(q, {
                    class: `ui-link`,
                    to: dt
                }, {
                    default: O(() => [...c[34] || = [g(`View Watchlist activity`, -1)]]),
                    _: 1
                })])], 64)) : (k(), T(t, {
                    key: 3,
                    compact: ``,
                    title: `You aren’t watching any websites yet.`,
                    description: `Add websites to your Watchlist to see which of them use ${S(y)}.`
                }, {
                    action: O(() => [w(q, {
                        to: {
                            path: S(f)(`/watchlist/websites`),
                            query: {
                                add: null
                            }
                        },
                        custom: ``
                    }, {
                        default: O(({
                            href: e,
                            navigate: t
                        }) => [D(Ae, {
                            href: e,
                            size: `compact`,
                            variant: `secondary`,
                            onClick: t
                        }, {
                            default: O(() => [...c[30] || = [g(`Add websites`, -1)]]),
                            _: 1
                        }, 8, [`href`, `onClick`])]),
                        _: 1
                    }, 8, [`to`])]),
                    _: 1
                }, 8, [`description`])) : (k(), T(ee, {
                    key: 2,
                    label: `Checking watched websites…`
                }))]),
                _: 1
            })])])]))
        }
    });
export {
    yn as
    default
};