//# allFunctionsCalledOnLoad
import {
    Da as e,
    Ki as t,
    Sa as n,
    Ui as r,
    Xi as i,
    aa as a,
    ca as o,
    ma as s,
    na as c,
    ra as l,
    xn as u
} from "#entry";
var d = [`aria-label`],
    f = u(i({
        __name: `UiSectionNav`,
        props: {
            label: {},
            current: {},
            divider: {
                type: Boolean,
                default: !0
            }
        },
        setup(i) {
            let u = i,
                f = n(),
                p = n(),
                m;

            function h(e = !1) {
                let t = p.value;
                if (!f.value || !t) return;
                let n = f.value.querySelector(`a[aria-current="page"]`);
                if (!n) {
                    t.hidden = !0;
                    return
                }
                let r = `translateX(${n.offsetLeft}px) scaleX(${n.offsetWidth})`;
                (t.hidden || t.style.transform !== r) && (t.toggleAttribute(`data-slide`, e && !t.hidden), t.style.transform = r, t.hidden = !1)
            }
            return l(() => {
                let e = f.value;
                if (e) {
                    h(), m = new ResizeObserver(() => h()), m.observe(e);
                    for (let t of e.querySelectorAll(`a`)) m.observe(t)
                }
            }), c(() => m ? .disconnect()), s(() => u.current, () => h(!0), {
                flush: `post`
            }), (n, s) => (a(), t(`nav`, {
                ref_key: `nav`,
                ref: f,
                "aria-label": i.label,
                class: e([`ui-section-nav`, {
                    "with-divider": i.divider
                }])
            }, [o(n.$slots, `default`, {}, void 0, !0), r(`span`, {
                ref_key: `indicator`,
                ref: p,
                class: `nav-indicator`,
                "aria-hidden": `true`,
                hidden: ``
            }, null, 512)], 10, d))
        }
    }), [
        [`__scopeId`, `data-v-a766a305`]
    ]);
export {
    f as t
};