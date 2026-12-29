//# allFunctionsCalledOnLoad
import {
    $i as e,
    Da as t,
    Gi as n,
    Ki as r,
    Li as i,
    M as a,
    Ui as o,
    Wi as s,
    Xi as c,
    Yi as l,
    _a as u,
    aa as d,
    ca as f,
    da as p,
    fa as m,
    j as h,
    kt as g,
    qi as _,
    va as v,
    xn as y
} from "#entry";
import {
    t as b
} from "./BTXxoLq0.js";
var x = {
        key: 1,
        class: `single ui-notice-flow`
    },
    S = y(c({
        __name: `WebsiteLookupLayout`,
        props: e({
            title: {},
            wide: {
                type: Boolean
            },
            loading: {
                type: Boolean,
                default: void 0
            },
            loadingLabel: {},
            asideLabel: {
                default: `Related`
            },
            modes: {}
        }, {
            mode: {
                default: `single`
            },
            modeModifiers: {}
        }),
        emits: [`update:mode`],
        setup(e) {
            let c = e,
                y = p(e, `mode`),
                S = m(),
                C = () => !!c.modes && !!S.single && !!S.bulk,
                w = () => !c.wide && !!S.aside;
            return (c, p) => (d(), r(`div`, {
                class: t([`ui-form-page lookup-page ui-notice-flow`, {
                    wide: e.wide,
                    "has-aside": w()
                }])
            }, [l(h, null, {
                default: u(() => [l(a, {
                    title: e.title,
                    loading: e.loading,
                    "loading-label": e.loadingLabel
                }, _({
                    _: 2
                }, [c.$slots[`title-action`] ? {
                    name: `action`,
                    fn: u(() => [f(c.$slots, `title-action`, {}, void 0, !0)]),
                    key: `0`
                } : void 0]), 1032, [`title`, `loading`, `loading-label`]), f(c.$slots, `action`, {}, void 0, !0)]),
                _: 3
            }), f(c.$slots, `intro`, {}, void 0, !0), o(`div`, {
                class: t([`lookup-main ui-notice-flow`, {
                    "ui-page-main": w()
                }])
            }, [f(c.$slots, `default`, {}, void 0, !0), C() ? (d(), s(g, {
                key: 0,
                modelValue: y.value,
                "onUpdate:modelValue": p[0] || = e => y.value = e,
                class: `mode-switch`,
                variant: `inset`,
                "hide-label": ``,
                label: e.modes.label,
                options: [{
                    value: `single`,
                    label: e.modes.single
                }, {
                    value: `bulk`,
                    label: e.modes.bulk
                }]
            }, null, 8, [`modelValue`, `label`, `options`])) : n(``, !0), c.$slots.single ? v((d(), r(`section`, x, [f(c.$slots, `single`, {}, void 0, !0)], 512)), [
                [i, !C() || y.value !== `bulk`]
            ]) : n(``, !0), c.$slots.bulk ? v((d(), r(`section`, {
                key: 2,
                class: t([`bulk`, {
                    switched: C()
                }])
            }, [f(c.$slots, `bulk`, {}, void 0, !0)], 2)), [
                [i, !C() || y.value === `bulk`]
            ]) : n(``, !0)], 2), w() ? (d(), s(b, {
                key: 0,
                label: e.asideLabel
            }, {
                default: u(() => [f(c.$slots, `aside`, {}, void 0, !0)]),
                _: 3
            }, 8, [`label`])) : n(``, !0)], 2))
        }
    }), [
        [`__scopeId`, `data-v-7fe06745`]
    ]);
export {
    S as t
};