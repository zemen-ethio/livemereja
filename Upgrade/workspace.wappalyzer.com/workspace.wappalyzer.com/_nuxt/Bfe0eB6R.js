//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Bi as t,
    Gi as n,
    Ki as r,
    Ui as i,
    Xi as a,
    Yi as o,
    aa as s,
    bn as c,
    ca as l,
    ea as u,
    xn as d
} from "#entry";
var f = {
        class: `disclosure-label`
    },
    p = {
        key: 0,
        class: `disclosure-value`
    },
    m = {
        class: `fields`
    },
    h = {
        key: 0,
        class: `disclosure-divider`,
        "aria-hidden": `true`
    },
    g = d(a({
        inheritAttrs: !1,
        __name: `UiDisclosure`,
        props: {
            label: {},
            value: {},
            divider: {
                type: Boolean,
                default: !0
            }
        },
        setup(a) {
            return (d, g) => (s(), r(t, null, [i(`details`, u({
                class: `disclosure ui-disclosure`
            }, d.$attrs), [i(`summary`, null, [o(c, {
                name: `caret`,
                class: `ui-disclosure-caret`
            }), l(d.$slots, `summary`, {
                label: a.label
            }, () => [i(`span`, f, e(a.label), 1), a.value ? (s(), r(`span`, p, e(a.value), 1)) : n(``, !0)], !0)]), i(`div`, m, [l(d.$slots, `default`, {}, void 0, !0)])], 16), a.divider ? (s(), r(`div`, h)) : n(``, !0)], 64))
        }
    }), [
        [`__scopeId`, `data-v-8771dd18`]
    ]);
export {
    g as t
};