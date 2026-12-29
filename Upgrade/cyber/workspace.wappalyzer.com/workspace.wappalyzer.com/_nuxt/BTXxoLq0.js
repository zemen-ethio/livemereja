//# allFunctionsCalledOnLoad
import {
    Ki as e,
    Xi as t,
    aa as n,
    ca as r,
    ft as i,
    oa as a
} from "#entry";
var o = [`aria-label`],
    s = t({
        __name: `UiPageAside`,
        props: {
            label: {}
        },
        setup(t) {
            return a(i, !0), (i, a) => (n(), e(`aside`, {
                class: `ui-page-aside`,
                "aria-label": t.label
            }, [r(i.$slots, `default`)], 8, o))
        }
    });
export {
    s as t
};