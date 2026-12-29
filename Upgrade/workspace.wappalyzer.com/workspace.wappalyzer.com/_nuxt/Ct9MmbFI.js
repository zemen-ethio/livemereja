//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Bi as t,
    Da as n,
    Gi as r,
    Ji as i,
    Ki as a,
    Sa as o,
    Ta as s,
    Ui as c,
    Vt as l,
    Wi as u,
    Xi as d,
    Yi as f,
    _a as p,
    aa as m,
    bn as h,
    ca as g,
    gn as _,
    ma as v,
    mt as y,
    ta as b,
    ua as x,
    vn as S,
    xn as C
} from "#entry";
var w = [`aria-label`, `aria-busy`],
    T = {
        key: 1
    },
    E = {
        class: `code-actions`
    },
    D = [`id`, `inert`],
    O = [`tabindex`],
    k = C(d({
        __name: `UiCodeBlock`,
        props: {
            label: {},
            code: {},
            copyLabel: {
                default: `Copy`
            },
            wrap: {
                type: Boolean
            },
            inlineCopy: {
                type: Boolean
            },
            loading: {
                type: Boolean
            },
            collapsible: {
                type: Boolean
            }
        },
        setup(d) {
            let C = d,
                k = o(!C.collapsible),
                A = x(),
                j = o(!1),
                M = o();
            v(() => C.code, () => {
                j.value = !1
            });
            async function N() {
                let e = C.code;
                if (k.value = !0, await b(), e !== C.code || !M.value) return;
                let t = document.createRange();
                t.selectNodeContents(M.value);
                let n = window.getSelection();
                n ? .removeAllRanges(), n ? .addRange(t), j.value = !0
            }
            return (o, v) => (m(), a(`figure`, {
                class: n([`code-block`, {
                    inline: d.inlineCopy
                }]),
                "aria-label": d.label,
                "aria-busy": d.loading
            }, [c(`figcaption`, null, [d.collapsible ? (m(), u(S, {
                key: 0,
                class: `code-toggle`,
                variant: `secondary`,
                size: `compact`,
                "aria-expanded": k.value,
                "aria-controls": s(A),
                onClick: v[0] || = e => k.value = !k.value
            }, {
                default: p(() => [f(h, {
                    name: `caret`,
                    class: `ui-disclosure-caret`
                }), i(e(d.label), 1)]),
                _: 1
            }, 8, [`aria-expanded`, `aria-controls`])) : d.inlineCopy ? r(``, !0) : (m(), a(`span`, T, e(d.label), 1)), c(`span`, E, [f(y, {
                value: d.code,
                label: d.copyLabel,
                text: d.copyLabel,
                disabled: d.loading,
                onClick: v[1] || = e => j.value = !1,
                onFailed: N
            }, null, 8, [`value`, `label`, `text`, `disabled`]), g(o.$slots, `actions`, {}, void 0, !0)])]), j.value ? (m(), u(_, {
                key: 0,
                class: `copy-help`,
                presentation: `inline`,
                variant: `info`,
                role: `status`,
                message: `Use your browser’s Copy command to copy the selected text.`
            })) : r(``, !0), c(`div`, {
                id: s(A),
                class: n([`code-content`, {
                    "ui-disclosure-panel": d.collapsible
                }]),
                inert: d.collapsible && !k.value
            }, [c(`pre`, {
                tabindex: d.loading ? void 0 : 0,
                class: n({
                    wrap: d.wrap
                })
            }, [c(`code`, {
                ref_key: `codeElement`,
                ref: M
            }, [d.loading ? (m(), u(l, {
                key: 0,
                width: `min(44ch, 100%)`
            })) : (m(), a(t, {
                key: 1
            }, [i(e(d.code), 1)], 64))], 512)], 10, O)], 10, D)], 10, w))
        }
    }), [
        [`__scopeId`, `data-v-8f845ca1`]
    ]);
export {
    k as t
};