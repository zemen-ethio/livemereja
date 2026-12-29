//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Hi as t,
    Ji as n,
    Ki as r,
    Sa as i,
    Ta as a,
    Ui as o,
    Xi as s,
    aa as c,
    ea as l,
    ma as u,
    ni as d,
    ua as f,
    xn as p
} from "#entry";

function m(e, n, r) {
    let {
        session: a,
        api: o
    } = d(), s = [`aside`, e, o.value, a.value ? .context.workspace.id, a.value ? .context.user.id].join(`:`), c = i();
    try {
        let e = localStorage.getItem(s);
        e !== null && (c.value = e === `1`)
    } catch {}
    return u(n, e => {
        if (e !== void 0) {
            c.value = e;
            try {
                localStorage.setItem(s, e ? `1` : `0`)
            } catch {}
        }
    }, {
        immediate: !0
    }), t(() => n() ? ? (c.value || (r ? .() ? ? c.value)))
}
var h = {
        key: 0,
        class: `file-action ui-button ui-button--secondary ui-button--compact`
    },
    g = [`aria-label`],
    _ = {
        key: 1,
        class: `ui-field`
    },
    v = [`for`],
    y = [`id`],
    b = p(s({
        inheritAttrs: !1,
        __name: `UiFileField`,
        props: {
            label: {},
            id: {},
            compact: {
                type: Boolean
            }
        },
        setup(t) {
            let i = f();
            return (s, u) => t.compact ? (c(), r(`label`, h, [u[0] || = n(` Import file`, -1), o(`input`, l({
                type: `file`,
                "aria-label": t.label
            }, s.$attrs), null, 16, g)])) : (c(), r(`div`, _, [o(`label`, {
                class: `ui-field-label`,
                for: t.id || a(i)
            }, e(t.label), 9, v), o(`input`, l({
                id: t.id || a(i),
                type: `file`
            }, s.$attrs), null, 16, y)]))
        }
    }), [
        [`__scopeId`, `data-v-cc34d29e`]
    ]);
export {
    m as n, b as t
};