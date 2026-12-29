//# allFunctionsCalledOnLoad
import {
    Da as e,
    Hi as t,
    Ki as n,
    Sa as r,
    Ui as i,
    Ut as a,
    Vi as o,
    Wi as s,
    Xi as c,
    Yi as l,
    aa as u,
    ca as d,
    ka as f,
    ma as p,
    na as m,
    ra as h,
    xn as g
} from "#entry";
var _ = [`aria-busy`],
    v = g(c({
        __name: `UiAsyncRegion`,
        props: {
            loading: {
                type: Boolean
            },
            ready: {
                type: Boolean
            },
            statusTarget: {},
            failed: {
                type: Boolean
            },
            label: {
                default: `Loading…`
            },
            layout: {}
        },
        setup(c) {
            let g = c,
                v = r(),
                y = r(0),
                b = r(!1),
                x, S = t(() => g.loading && !g.ready);
            p(S, (e, t) => {
                t && !e && (b.value = !0)
            });

            function C(e) {
                e.target === e.currentTarget && (b.value = !1)
            }
            return p(() => g.loading, e => {
                e && v.value && (y.value = v.value.getBoundingClientRect().height)
            }, {
                flush: `pre`
            }), h(() => {
                x = new ResizeObserver(() => {
                    g.loading && !g.ready && v.value && (y.value = v.value.getBoundingClientRect().height)
                }), v.value && x.observe(v.value)
            }), m(() => x ? .disconnect()), (t, r) => (u(), n(`div`, {
                class: e([`ui-async-region`, c.layout])
            }, [(u(), s(o, {
                to: c.statusTarget,
                disabled: !c.statusTarget
            }, [l(a, {
                active: c.loading,
                "sr-only": !c.statusTarget,
                visual: !!c.ready,
                "reserve-label": `Updating…`,
                label: c.ready ? `Updating…` : c.label
            }, null, 8, [`active`, `sr-only`, `visual`, `label`])], 8, [`to`, `disabled`])), i(`div`, {
                ref_key: `content`,
                ref: v,
                class: e([`async-content`, {
                    revealing: b.value
                }]),
                "aria-busy": c.loading,
                style: f({
                    minBlockSize: (c.loading || c.failed) && y.value ? y.value + `px` : void 0
                }),
                onAnimationend: C,
                onAnimationcancel: C
            }, [!c.loading || c.ready ? d(t.$slots, `default`, {}, void 0, !0, 0) : d(t.$slots, `loading`, {}, () => [d(t.$slots, `default`, {}, void 0, !0)], !0, 1)], 46, _)], 2))
        }
    }), [
        [`__scopeId`, `data-v-ea6fa625`]
    ]);
export {
    v as t
};