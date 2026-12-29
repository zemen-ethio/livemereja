//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Bi as t,
    Da as n,
    Gi as r,
    Hi as i,
    Ji as a,
    Ki as o,
    Ta as s,
    Ui as c,
    Vt as l,
    Wi as u,
    Xi as d,
    Yi as f,
    Zt as p,
    _a as m,
    aa as h,
    ca as g,
    dn as _,
    ka as v,
    pn as y,
    sa as b,
    xn as x
} from "#entry";
var S = {
        key: 0,
        class: `placeholder`,
        "aria-hidden": `true`
    },
    C = {
        key: 0,
        class: `known`
    },
    w = [`aria-label`],
    T = {
        scope: `col`
    },
    E = {
        key: 0,
        class: `ui-sr-only`
    },
    D = {
        key: 0,
        scope: `col`
    },
    O = {
        scope: `col`
    },
    k = {
        key: 1,
        scope: `col`
    },
    A = [`title`],
    j = {
        key: 0
    },
    M = {
        key: 0,
        class: `share`
    },
    N = {
        class: `track`,
        "aria-hidden": `true`
    },
    P = {
        key: 1
    },
    F = x(d({
        __name: `UiShareTable`,
        props: {
            label: {},
            categoryLabel: {},
            total: {},
            items: {},
            distinctGroups: {
                type: Boolean
            },
            hideCounts: {
                type: Boolean
            },
            loading: {
                type: Boolean
            },
            knownWebsites: {},
            shareHelp: {},
            comparison: {}
        },
        setup(d) {
            let x = d,
                F = i(() => {
                    let e = x.total - x.items.reduce((e, t) => e + t.count, 0),
                        t = x.comparison && x.comparison.total - x.items.reduce((e, t) => e + (t.comparisonCount ? ? 0), 0),
                        n = x.items.map(e => ({
                            item: e,
                            other: !1
                        }));
                    return (e > 0 || (t ? ? 0) > 0) && n.push({
                        item: {
                            label: `Other`,
                            value: ``,
                            count: e,
                            comparisonCount: t
                        },
                        other: !0
                    }), n.map(e => {
                        let t = x.total ? e.item.count / x.total : 0;
                        return { ...e,
                            share: t,
                            percent: _(t)
                        }
                    })
                });
            return (i, x) => (h(), o(`div`, {
                class: n([`ui-share-table`, {
                    breakdown: d.knownWebsites != null,
                    compared: d.comparison
                }])
            }, [d.loading ? (h(), o(`div`, S, [(h(), o(t, null, b([`10ch`, `14ch`, `8ch`, `12ch`], e => c(`div`, {
                key: e
            }, [f(l, {
                width: e
            }, null, 8, [`width`]), f(l, {
                width: `9rem`
            })])), 64))])) : (h(), o(t, {
                key: 1
            }, [d.knownWebsites == null ? r(``, !0) : (h(), o(`p`, C, [c(`strong`, null, e(d.knownWebsites.toLocaleString()), 1), a(` ` + e(d.knownWebsites === 1 ? `website` : `websites`) + ` with known values`, 1)])), c(`table`, {
                "aria-label": d.label
            }, [c(`thead`, null, [c(`tr`, null, [c(`th`, T, [a(e(d.categoryLabel), 1), d.categoryLabel ? r(``, !0) : (h(), o(`span`, E, e(d.label), 1))]), d.hideCounts ? r(``, !0) : (h(), o(`th`, D, `Websites`)), c(`th`, O, [d.shareHelp ? (h(), u(y, {
                key: 0,
                text: d.shareHelp
            }, {
                default: m(() => [...x[0] || = [a(`Share`, -1)]]),
                _: 1
            }, 8, [`text`])) : (h(), o(t, {
                key: 1
            }, [a(`Share`)], 64))]), d.comparison ? (h(), o(`th`, k, e(d.comparison.label), 1)) : r(``, !0)])]), c(`tbody`, null, [(h(!0), o(t, null, b(F.value, l => (h(), o(`tr`, {
                key: l.item.value,
                class: n({
                    other: l.other
                })
            }, [c(`td`, null, [c(`span`, {
                class: `ui-chart-legend-label`,
                title: l.item.label
            }, [l.other ? (h(), o(t, {
                key: 1
            }, [a(`Other`)], 64)) : g(i.$slots, `label`, {
                item: l.item
            }, () => [a(e(l.item.label), 1)], !0, 0)], 8, A)]), d.hideCounts ? r(``, !0) : (h(), o(`td`, j, [!l.other || d.distinctGroups ? g(i.$slots, `count`, {
                count: l.item.count
            }, () => [a(e(l.item.count.toLocaleString()), 1)], !0, 0) : (h(), u(p, {
                key: 1,
                label: `Distinct website count unavailable`,
                title: `A website can have several other values`
            }))])), c(`td`, null, [d.total ? (h(), o(`span`, M, [c(`span`, N, [c(`i`, {
                style: v({
                    width: l.share * 100 + `%`
                })
            }, null, 4)]), c(`span`, null, e(l.percent), 1)])) : (h(), u(p, {
                key: 1,
                label: `No known values`
            }))]), d.comparison ? (h(), o(`td`, P, [d.comparison.total ? (h(), o(t, {
                key: 0
            }, [a(e(s(_)((l.item.comparisonCount ? ? 0) / d.comparison.total)), 1)], 64)) : (h(), u(p, {
                key: 1,
                label: `No known values`
            }))])) : r(``, !0)], 2))), 128))])], 8, w), g(i.$slots, `footer`, {}, void 0, !0)], 64))], 2))
        }
    }), [
        [`__scopeId`, `data-v-4a4d946e`]
    ]);
export {
    F as t
};