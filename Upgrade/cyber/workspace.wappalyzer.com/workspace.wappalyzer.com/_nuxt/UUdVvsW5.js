//# allFunctionsCalledOnLoad
import {
    Bi as e,
    Da as t,
    Gi as n,
    Ki as r,
    Qt as i,
    Sa as a,
    Ta as o,
    Ui as s,
    Vt as c,
    Wi as l,
    Xi as u,
    Yi as d,
    _a as f,
    aa as p,
    bn as m,
    ca as h,
    ua as g,
    vn as _,
    xn as v
} from "#entry";
var y = [`aria-hidden`, `inert`],
    b = {
        class: `identity`
    },
    x = {
        class: `row-name`
    },
    S = {
        key: 1,
        class: `with-status`
    },
    C = [`inert`],
    w = {
        key: 0,
        class: `row-metadata`
    },
    T = {
        key: 1,
        class: `updated`
    },
    E = {
        key: 2,
        class: `actions ui-notice-flow`
    },
    D = {
        key: 0,
        class: `row-feedback`
    },
    O = [`id`, `inert`],
    k = {
        class: `row-details`
    },
    A = v(u({
        __name: `UiLibraryRow`,
        props: {
            loading: {
                type: Boolean
            },
            wideDescription: {
                type: Boolean
            },
            disclosureLabel: {},
            singleLine: {
                type: Boolean
            }
        },
        setup(u) {
            let v = a(!1),
                A = g();
            return (a, g) => (p(), r(`li`, {
                class: t([`library-row`, {
                    "wide-description": u.wideDescription,
                    "single-line": u.singleLine && !v.value,
                    "plain-toggle": u.singleLine,
                    expandable: !!a.$slots.details && !u.loading,
                    "linked-disclosure": !!u.disclosureLabel && !!a.$slots.details && !u.loading,
                    "with-metadata": !!a.$slots.metadata && !u.loading
                }]),
                "aria-hidden": u.loading || void 0,
                inert: u.loading || void 0
            }, [s(`div`, b, [u.loading ? (p(), r(e, {
                key: 0
            }, [d(c, {
                width: `12rem`
            }), s(`small`, null, [d(c, {
                width: `18rem`
            })])], 64)) : (p(), r(e, {
                key: 1
            }, [a.$slots.details ? (p(), r(`div`, {
                key: 0,
                class: t([{
                    "with-status": a.$slots.status
                }, `row-title`])
            }, [u.disclosureLabel ? (p(), r(e, {
                key: 0
            }, [d(i, {
                class: `row-disclosure`,
                expanded: v.value,
                "onUpdate:expanded": g[0] || = e => v.value = e,
                label: u.disclosureLabel,
                controls: o(A)
            }, null, 8, [`expanded`, `label`, `controls`]), h(a.$slots, `default`, {}, void 0, !0)], 64)) : (p(), l(_, {
                key: 1,
                class: `row-toggle ui-link`,
                variant: `secondary`,
                size: `compact`,
                "aria-expanded": v.value,
                "aria-controls": o(A),
                onClick: g[1] || = e => v.value = !v.value
            }, {
                default: f(() => [d(m, {
                    name: `caret`,
                    class: `ui-disclosure-caret`
                }), s(`span`, x, [h(a.$slots, `default`, {}, void 0, !0)])]),
                _: 3
            }, 8, [`aria-expanded`, `aria-controls`])), h(a.$slots, `status`, {}, void 0, !0)], 2)) : a.$slots.status ? (p(), r(`div`, S, [h(a.$slots, `default`, {}, void 0, !0), h(a.$slots, `status`, {}, void 0, !0)])) : h(a.$slots, `default`, {}, void 0, !0, 2), a.$slots.description ? (p(), r(`small`, {
                key: 3,
                class: t({
                    "ui-disclosure-panel": u.singleLine && a.$slots.details
                }),
                inert: u.singleLine && !!a.$slots.details && v.value
            }, [h(a.$slots, `description`, {}, void 0, !0)], 10, C)) : n(``, !0), a.$slots.details ? n(``, !0) : h(a.$slots, `feedback`, {}, void 0, !0, 4)], 64))]), a.$slots.metadata && !u.loading ? (p(), r(`small`, w, [h(a.$slots, `metadata`, {}, void 0, !0)])) : n(``, !0), a.$slots.updated ? (p(), r(`small`, T, [u.loading ? (p(), l(c, {
                key: 0,
                width: `12ch`
            })) : h(a.$slots, `updated`, {}, void 0, !0, 1)])) : n(``, !0), a.$slots.actions ? (p(), r(`div`, E, [u.loading ? (p(), l(c, {
                key: 0,
                width: `6rem`,
                height: `var(--size-button-compact)`
            })) : h(a.$slots, `actions`, {}, void 0, !0, 1)])) : n(``, !0), a.$slots.details && !u.loading ? (p(), r(e, {
                key: 3
            }, [a.$slots.feedback ? (p(), r(`div`, D, [h(a.$slots, `feedback`, {}, void 0, !0)])) : n(``, !0), s(`div`, {
                id: o(A),
                class: `ui-disclosure-panel`,
                inert: !v.value
            }, [s(`div`, k, [h(a.$slots, `details`, {}, void 0, !0)])], 8, O)], 64)) : n(``, !0)], 10, y))
        }
    }), [
        [`__scopeId`, `data-v-8bd43f00`]
    ]);
export {
    A as t
};