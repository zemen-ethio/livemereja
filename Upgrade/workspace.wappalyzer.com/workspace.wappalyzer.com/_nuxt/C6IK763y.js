//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Bi as t,
    Bn as n,
    Gi as r,
    Gn as i,
    Hi as a,
    Ji as o,
    Ki as s,
    Sa as c,
    Ta as l,
    Vn as u,
    Wi as d,
    Xi as f,
    Yi as p,
    _a as m,
    _n as h,
    aa as g,
    bn as _,
    i as v,
    in as y,
    ki as b,
    m as x,
    ni as S,
    tr as C,
    x as w,
    ya as T,
    zn as E
} from "#entry";
import {
    t as D
} from "./BtGeVG_F.js";
import {
    t as O
} from "./jT0bAJJd.js";
import {
    t as k
} from "./C0VLyXy4.js";
import {
    t as A
} from "./DsPesj-W.js";
var j = f({
    __name: `history`,
    setup(f) {
        let {
            api: j,
            request: M,
            screenPath: N,
            session: P
        } = S(), F = b(), I = a(() => C(String(F.query.website ? ? ``))), {
            initial: L,
            saveSelection: R
        } = D(!0), z = a(() => ({ ...L.value,
            site: I.value ? ? ``
        })), B = a(() => j.value + `/workspaces/` + P.value ? .context.workspace.id + `/watchlist/timeline`);

        function V(e, t) {
            return M(B.value, {
                query: { ...e,
                    site: I.value
                },
                signal: t
            })
        }

        function H(e) {
            let t = e.slice(0, 7);
            return {
                path: N(`/lookup`),
                query: {
                    website: I.value,
                    start: t,
                    end: t
                }
            }
        }
        let U = c(!1),
            W = a(() => I.value ? I.value + ` · Website history` : `Website history`);
        return i(() => ({
            title: W.value
        })), (i, a) => (g(), d(k, {
            title: l(W),
            wide: ``
        }, {
            action: m(() => [u(E, {
                to: {
                    path: l(N)(`/lookup`),
                    query: l(I) ? {
                        website: l(I)
                    } : {}
                },
                custom: ``
            }, {
                default: m(({
                    href: t,
                    navigate: n
                }) => [p(y, {
                    href: t,
                    variant: `secondary`,
                    onClick: n
                }, {
                    default: m(() => [p(_, {
                        name: l(I) ? `file-text` : `search`
                    }, null, 8, [`name`]), o(e(l(I) ? `View website report` : `Look up a website`), 1)]),
                    _: 1
                }, 8, [`href`, `onClick`])]),
                _: 1
            }, 8, [`to`])]),
            default: m(() => [l(I) && l(P) ? (g(), d(w, {
                id: `activity`,
                key: [l(B), l(I)].join(`/`),
                timeline: ``,
                xlsx: ``,
                initial: l(z),
                onSelection: l(R),
                onUpgrade: a[0] || = e => U.value = !0,
                load: V,
                search: async (e, t, n) => l(A)(e, t, n),
                "export-csv": (e, t) => l(M)(l(B), {
                    signal: t,
                    query: { ...e,
                        site: l(I)
                    }
                })
            }, {
                date: m(({
                    date: t,
                    label: n
                }) => [u(E, {
                    class: `ui-data-link`,
                    to: H(t)
                }, {
                    default: m(() => [o(e(n), 1)]),
                    _: 2
                }, 1032, [`to`])]),
                category: m(({
                    category: r
                }) => [l(x).includes(r) ? (g(), n(E, {
                    key: 0,
                    class: `ui-data-link`,
                    to: l(N)(l(v)(r))
                }, {
                    default: m(() => [o(e(r), 1)]),
                    _: 2
                }, 1032, [`to`])) : (g(), s(t, {
                    key: 1
                }, [o(e(r), 1)], 64))]),
                website: m(({
                    job: e
                }) => [e ? (g(), n(E, {
                    key: 0,
                    class: `ui-link`,
                    to: {
                        path: l(N)(`/lookup`),
                        query: {
                            job: e
                        }
                    }
                }, {
                    default: m(() => [...a[2] || = [o(`View source lookup`, -1)]]),
                    _: 1
                }, 8, [`to`])) : r(``, !0)]),
                _: 1
            }, 8, [`initial`, `onSelection`, `search`, `export-csv`])) : r(``, !0), p(h, {
                open: l(U),
                "onUpdate:open": a[1] || = e => T(U) ? U.value = e : null,
                title: `Full website history and CSV downloads`,
                description: `Free includes the last 12 months of website history. Upgrade to Pro or Business to see all available history and download activity as CSV.`
            }, {
                default: m(() => [p(O, {
                    surface: `website_history`
                })]),
                _: 1
            }, 8, [`open`])]),
            _: 1
        }, 8, [`title`]))
    }
});
export {
    j as
    default
};