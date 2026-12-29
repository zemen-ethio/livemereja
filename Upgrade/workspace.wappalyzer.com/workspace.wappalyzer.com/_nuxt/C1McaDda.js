//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Ki as t,
    Ta as n,
    Ui as r,
    Xi as i,
    aa as a,
    dn as o,
    ka as s,
    xn as c
} from "#entry";
var l = {
        class: `ui-share-bar`
    },
    u = {
        class: `track`,
        "aria-hidden": `true`
    },
    d = c(i({
        __name: `UiShareBar`,
        props: {
            fraction: {}
        },
        setup(i) {
            return (c, d) => (a(), t(`span`, l, [r(`span`, u, [r(`i`, {
                style: s({
                    width: i.fraction * 100 + `%`
                })
            }, null, 4)]), r(`span`, null, e(n(o)(i.fraction)), 1)]))
        }
    }), [
        [`__scopeId`, `data-v-a593a0d6`]
    ]);
export {
    d as t
};