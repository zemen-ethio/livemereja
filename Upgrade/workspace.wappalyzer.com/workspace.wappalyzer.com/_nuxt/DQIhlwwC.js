//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Bi as t,
    Gi as n,
    Hi as r,
    Ji as i,
    Ki as a,
    Mt as o,
    Nr as s,
    Or as c,
    Pt as l,
    Rr as u,
    Sa as d,
    Ta as f,
    Ui as p,
    Wi as m,
    Xi as h,
    Yi as g,
    _a as _,
    _n as v,
    aa as y,
    pr as b,
    ua as x,
    vn as S,
    xn as C,
    zr as w
} from "#entry";
var T = {
        class: `month-fields`
    },
    E = {
        key: 0,
        class: `history-note`
    },
    D = {
        key: 1,
        class: `history-note`
    },
    O = C(h({
        __name: `LeadObservationPeriod`,
        props: {
            range: {},
            availableMonths: {},
            fullHistory: {
                type: Boolean
            },
            minMonth: {}
        },
        emits: [`change`, `upgrade`],
        setup(h, {
            emit: C
        }) {
            let O = h,
                k = C,
                A = x(),
                j = d(!1),
                M = d(``),
                N = d(``),
                P = [{
                    value: `three`,
                    label: `Last 3 months`,
                    count: 3
                }, {
                    value: `one`,
                    label: `Last 1 month`,
                    count: 1
                }],
                F = r(() => P.find(e => e.count === O.range.fullMonths)),
                I = r(() => F.value ? F.value.label : b(O.range)),
                L = r(() => [...P.map(e => ({ ...e,
                    current: e === F.value
                })), {
                    value: `custom`,
                    label: `Custom month range`,
                    current: !F.value
                }]),
                R = r(() => O.fullHistory === !1),
                z = r(() => w()[0] ? ? ``),
                B = r(() => !R.value && !!M.value && !!z.value && M.value < z.value);

            function V() {
                let e = [...new Set([...w(), ...O.availableMonths ? ? []])].sort();
                if (O.fullHistory === !1 && O.minMonth) {
                    let t = e.filter(e => e >= O.minMonth);
                    if (t.length) return t
                }
                return e
            }
            let H = d(V()),
                U = new Intl.DateTimeFormat(`en`, {
                    month: `long`,
                    year: `numeric`,
                    timeZone: `UTC`
                }),
                W = r(() => H.value.map(e => ({
                    value: e,
                    label: U.format(new Date(e + `-01T00:00:00Z`))
                }))),
                G = r(() => u(H.value, M.value)),
                K = r(() => W.value.filter(e => G.value.includes(e.value)));

            function q(e) {
                M.value = e, G.value.includes(N.value) || (N.value = N.value < e ? e : G.value.at(-1))
            }

            function J(e) {
                H.value = V();
                let t = H.value[0],
                    n = H.value.at(-1);
                N.value = e.end, q(e.start < t ? t : e.start > n ? n : e.start)
            }

            function Y(e) {
                let t = P.find(t => t.value === e);
                t ? k(`change`, s(t.count)) : (J(O.range), j.value = !0)
            }

            function X() {
                u(V(), M.value).includes(N.value) ? (k(`change`, {
                    start: M.value,
                    end: N.value
                }), j.value = !1) : J({
                    start: M.value,
                    end: N.value
                })
            }

            function Z(e) {
                e.preventDefault(), document.getElementById(A) ? .focus()
            }
            return (r, s) => (y(), a(t, null, [g(o, {
                "trigger-id": f(A),
                label: I.value,
                heading: `Observation period`,
                description: `Only websites where we observed the audience during these months are counted.`,
                "trigger-variant": `compact`,
                items: L.value,
                onSelect: Y,
                onCloseAutoFocus: s[0] || = e => {
                    j.value && e.preventDefault()
                }
            }, {
                default: _(() => [i(e(I.value), 1)]),
                _: 1
            }, 8, [`trigger-id`, `label`, `items`]), g(v, {
                open: j.value,
                "onUpdate:open": s[3] || = e => j.value = e,
                title: `Custom month range`,
                description: f(c),
                onCloseAutoFocus: Z
            }, {
                actions: _(() => [R.value ? (y(), m(S, {
                    key: 0,
                    variant: `secondary`,
                    onClick: s[2] || = e => {
                        j.value = !1, k(`upgrade`)
                    }
                }, {
                    default: _(() => [...s[4] || = [i(`View plans`, -1)]]),
                    _: 1
                })) : n(``, !0), g(S, {
                    onClick: X
                }, {
                    default: _(() => [...s[5] || = [i(`Apply`, -1)]]),
                    _: 1
                })]),
                default: _(() => [p(`div`, T, [g(l, {
                    label: `Start month`,
                    "model-value": M.value,
                    options: W.value,
                    "onUpdate:modelValue": q
                }, null, 8, [`model-value`, `options`]), g(l, {
                    label: `End month`,
                    modelValue: N.value,
                    "onUpdate:modelValue": s[1] || = e => N.value = e,
                    options: K.value
                }, null, 8, [`modelValue`, `options`])]), R.value ? (y(), a(`p`, E, `Free includes the last 12 months. Upgrade to Pro or Business for earlier months.`)) : B.value ? (y(), a(`p`, D, `Earlier historical ranges take longer to load and export.`)) : n(``, !0)]),
                _: 1
            }, 8, [`open`, `description`])], 64))
        }
    }), [
        [`__scopeId`, `data-v-ff6d285b`]
    ]);
export {
    O as t
};