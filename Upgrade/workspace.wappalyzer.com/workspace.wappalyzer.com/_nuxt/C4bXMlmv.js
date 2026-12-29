//# allFunctionsCalledOnLoad
import {
    $t as e,
    Aa as t,
    Da as n,
    Gi as r,
    Ht as i,
    Ki as a,
    Ui as o,
    Wi as s,
    Xi as c,
    Yi as l,
    _a as u,
    aa as d,
    bn as f,
    ca as p,
    xn as m
} from "#entry";
var h = {
        class: `allowance-content`
    },
    g = {
        class: `allowance-text`
    },
    _ = {
        key: 0,
        class: `benefit`
    },
    v = {
        key: 0,
        class: `allowance-actions`
    },
    y = m(c({
        __name: `AllowanceNotice`,
        props: {
            message: {},
            benefit: {},
            embedded: {
                type: Boolean
            },
            centered: {
                type: Boolean
            },
            split: {
                type: Boolean
            }
        },
        setup(c) {
            return (m, y) => c.centered ? (d(), s(i, {
                key: 0
            }, {
                default: u(() => [l(e, {
                    centered: ``,
                    icon: `lock`,
                    title: c.message,
                    description: c.benefit
                }, {
                    action: u(() => [p(m.$slots, `default`, {}, void 0, !0)]),
                    _: 3
                }, 8, [`title`, `description`])]),
                _: 3
            })) : (d(), a(`div`, {
                key: 1,
                class: n([`allowance-notice`, {
                    embedded: c.embedded,
                    split: c.split
                }])
            }, [l(f, {
                name: `lock`
            }), o(`div`, h, [o(`div`, g, [o(`p`, {
                class: n({
                    headline: c.benefit
                })
            }, t(c.message), 3), c.benefit ? (d(), a(`p`, _, t(c.benefit), 1)) : r(``, !0)]), m.$slots.default ? (d(), a(`div`, v, [p(m.$slots, `default`, {}, void 0, !0)])) : r(``, !0)])], 2))
        }
    }), [
        [`__scopeId`, `data-v-24fc2753`]
    ]);
export {
    y as t
};