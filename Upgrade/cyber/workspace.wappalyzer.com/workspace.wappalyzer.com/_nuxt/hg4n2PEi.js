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
    Xi as l,
    Yi as u,
    aa as d,
    ca as f,
    fa as p,
    ka as m,
    sa as h,
    xn as g
} from "#entry";
import {
    t as _
} from "./NQkz3-_D.js";
var v = {
        class: `allowance-head`
    },
    y = {
        key: 0,
        class: `allowance-label`
    },
    b = {
        class: `allowance-count`
    },
    x = {
        key: 0
    },
    S = [`aria-label`],
    C = {
        key: 1,
        class: `allowance-bar`,
        "aria-hidden": `true`
    },
    w = {
        key: 2
    },
    T = g(l({
        __name: `UiAllowance`,
        props: {
            limit: {},
            remaining: {},
            planned: {},
            action: {},
            held: {},
            unit: {},
            units: {},
            resetsAt: {},
            label: {},
            hint: {}
        },
        setup(l) {
            let g = l,
                T = p(),
                E = i(() => g.units ? ? (g.unit ? g.unit + `s` : ``)),
                D = i(() => g.label ? ? E.value.charAt(0).toUpperCase() + E.value.slice(1)),
                O = i(() => typeof g.limit == `number` && g.limit > 0 && typeof g.remaining == `number` ? {
                    limit: g.limit,
                    remaining: Math.max(0, Math.min(g.remaining, g.limit))
                } : void 0),
                k = e => Math.min(100, Math.max(0, e) / O.value.limit * 100) + `%`,
                A = i(() => O.value ? Math.min(Math.max(0, g.planned ? ? 0), O.value.remaining) : 0),
                j = i(() => typeof g.remaining == `number` ? Math.max(0, g.remaining - (g.planned ? ? 0)) : 0),
                M = i(() => O.value ? Math.min(Math.max(0, g.held ? ? 0), O.value.limit - O.value.remaining) : 0),
                N = i(() => O.value ? O.value.limit - O.value.remaining - M.value : 0),
                P = i(() => !!O.value && j.value / O.value.limit <= .1),
                F = i(() => T.items && O.value && O.value.limit <= 6 ? O.value.remaining : 0),
                I = i(() => O.value ? [`of`, O.value.limit.toLocaleString(), `left`, g.planned ? `after this ` + (g.action ? ? `batch`) : ``].filter(Boolean).join(` `) : g.remaining === `unlimited` ? `Unlimited` : `left`);
            return (i, p) => (d(), o(`div`, {
                class: n([`allowance`, {
                    low: P.value
                }])
            }, [c(`p`, v, [D.value ? (d(), o(`span`, y, e(D.value), 1)) : r(``, !0), c(`span`, b, [l.remaining === `unlimited` ? r(``, !0) : (d(), o(`strong`, x, e(j.value.toLocaleString()), 1)), a(e((l.remaining === `unlimited` ? `` : ` `) + I.value), 1)])]), s(T).items ? (d(), o(`ul`, {
                key: 0,
                class: `allowance-items`,
                "aria-label": D.value ? D.value + ` chosen this month` : `Chosen this month`
            }, [f(i.$slots, `items`, {}, void 0, !0), (d(!0), o(t, null, h(F.value, e => (d(), o(`li`, {
                key: e,
                class: `allowance-place`
            }, `Available`))), 128))], 8, S)) : O.value ? (d(), o(`div`, C, [N.value ? (d(), o(`span`, {
                key: 0,
                class: `used`,
                style: m({
                    width: k(N.value)
                })
            }, null, 4)) : r(``, !0), M.value ? (d(), o(`span`, {
                key: 1,
                class: `planned`,
                style: m({
                    width: k(M.value)
                })
            }, null, 4)) : r(``, !0), A.value ? (d(), o(`span`, {
                key: 2,
                class: `planned`,
                style: m({
                    width: k(A.value)
                })
            }, null, 4)) : r(``, !0)])) : r(``, !0), l.hint || l.resetsAt ? (d(), o(`small`, w, [l.hint ? (d(), o(t, {
                key: 0
            }, [a(e(l.hint), 1)], 64)) : r(``, !0), l.resetsAt ? (d(), o(t, {
                key: 1
            }, [a(e(l.hint ? ` ` : ``) + `Resets `, 1), u(_, {
                "resets-at": l.resetsAt
            }, null, 8, [`resets-at`]), a(e(l.hint ? `.` : ``), 1)], 64)) : r(``, !0)])) : r(``, !0)], 2))
        }
    }), [
        [`__scopeId`, `data-v-250b96c5`]
    ]);
export {
    T as t
};