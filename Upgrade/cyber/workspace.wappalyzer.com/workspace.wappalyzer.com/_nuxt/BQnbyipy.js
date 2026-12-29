//# allFunctionsCalledOnLoad
import {
    Bi as e,
    Gi as t,
    Ki as n,
    Ui as r,
    Ut as i,
    Wi as a,
    Xi as o,
    _a as s,
    aa as c,
    qi as l,
    sa as u
} from "#entry";
import {
    t as d
} from "./UUdVvsW5.js";
var f = {
        class: `ui-library-list`,
        "aria-busy": `true`
    },
    p = o({
        __name: `UiLibraryLoading`,
        props: {
            label: {
                default: `Loading…`
            },
            rows: {
                default: 3
            },
            updated: {
                type: Boolean
            },
            actions: {
                type: Boolean
            },
            announce: {
                type: Boolean,
                default: !0
            }
        },
        setup(o) {
            return (p, m) => (c(), n(e, null, [o.announce ? (c(), a(i, {
                key: 0,
                active: ``,
                "sr-only": ``,
                label: o.label
            }, null, 8, [`label`])) : t(``, !0), r(`ul`, f, [(c(!0), n(e, null, u(o.rows, e => (c(), a(d, {
                key: e,
                loading: ``
            }, l({
                _: 2
            }, [o.updated ? {
                name: `updated`,
                fn: s(() => []),
                key: `0`
            } : void 0, o.actions ? {
                name: `actions`,
                fn: s(() => []),
                key: `1`
            } : void 0]), 1024))), 128))])], 64))
        }
    });
export {
    p as t
};