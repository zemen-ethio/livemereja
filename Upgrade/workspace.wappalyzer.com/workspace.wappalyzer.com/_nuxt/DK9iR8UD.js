//# allFunctionsCalledOnLoad
import {
    $i as e,
    Aa as t,
    Da as n,
    Gi as r,
    Ii as i,
    It as a,
    Ki as o,
    Ta as s,
    Ui as c,
    Vt as l,
    Wi as u,
    Xi as d,
    Yi as f,
    aa as p,
    da as m,
    ea as h,
    ua as g,
    va as _,
    xn as v
} from "#entry";
var y = {
        class: `ui-field`
    },
    b = [`for`],
    x = {
        class: `textarea-wrap`
    },
    S = [`disabled`, `aria-hidden`, `id`, `aria-describedby`],
    C = {
        key: 0,
        class: `value-placeholder`,
        "aria-hidden": `true`
    },
    w = v(d({
        inheritAttrs: !1,
        __name: `UiTextArea`,
        props: e({
            label: {},
            id: {},
            hideLabel: {
                type: Boolean
            },
            error: {},
            disabled: {
                type: Boolean
            },
            loading: {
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
            let d = m(e, `modelValue`),
                v = g();
            return (m, g) => (p(), o(`div`, y, [c(`label`, {
                class: n([`ui-field-label`, {
                    "ui-sr-only": e.hideLabel
                }]),
                for: e.id || s(v)
            }, t(e.label), 11, b), c(`div`, x, [_(c(`textarea`, h({
                disabled: e.loading || e.disabled,
                "aria-hidden": e.loading || void 0,
                class: {
                    loading: e.loading
                },
                id: e.id || s(v),
                "onUpdate:modelValue": g[0] || = e => d.value = e
            }, e.error ? { ...m.$attrs,
                "aria-invalid": !0
            } : m.$attrs, {
                "aria-describedby": [m.$attrs[`aria-describedby`], e.error && (e.id || s(v)) + `-error`].filter(Boolean).join(` `) || void 0
            }), null, 16, S), [
                [i, d.value]
            ]), e.loading ? (p(), o(`span`, C, [f(l, {
                width: `60%`
            })])) : r(``, !0)]), e.error ? (p(), u(a, {
                key: 0,
                id: (e.id || s(v)) + `-error`,
                message: e.error
            }, null, 8, [`id`, `message`])) : r(``, !0)]))
        }
    }), [
        [`__scopeId`, `data-v-3345f3d3`]
    ]);
export {
    w as t
};