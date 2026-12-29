//# allFunctionsCalledOnLoad
import {
    Aa as e,
    An as t,
    Bi as n,
    Bn as r,
    Da as i,
    Hi as a,
    Ji as o,
    Ki as s,
    On as c,
    Sa as l,
    Ta as u,
    Ui as d,
    Vt as f,
    Wi as p,
    Xi as m,
    Yi as h,
    _a as g,
    aa as _,
    in as v,
    ma as y,
    ni as b,
    oi as x,
    xn as S,
    zn as C
} from "#entry";
import {
    t as w
} from "./UGDozEtD.js";
var T = new Map;

function E(e) {
    let {
        session: n,
        api: r,
        request: i,
        inspection: o
    } = b(), s = t(), c = a(() => !o && !!n.value && x(n.value.context).billing), u = l(), d = l(!0), f = a(() => c.value && s.value ? [r.value + `/workspaces/` + n.value.context.workspace.id + `/billing`, s.value].join(` `) : ``);
    y([f, c], async ([e, t], n, r) => {
        let a = !1;
        if (r(() => {
                a = !0
            }), u.value = void 0, d.value = t, !e) return;
        let [o, s] = e.split(` `), c = T.get(e);
        c || (c = Promise.all([i(o + `/offers`, {
            query: {
                pricing: `1`
            }
        }), s === `Free` ? void 0 : i(o + `/subscription`)]).then(([e, t]) => ({ ...e,
            canUpgrade: !!t ? .subscription ? .canUpgrade
        })), T.set(e, c), c.catch(() => T.delete(e)));
        let l = await c.catch(() => void 0);
        a || (u.value = l, d.value = !1)
    }, {
        immediate: !0
    });
    let p = a(() => !c.value || !u.value ? !1 : s.value === `Free` ? !!u.value.products ? .includes(e().toLowerCase()) : e() === `Business` && u.value.canUpgrade);
    return {
        canPurchase: c,
        pending: d,
        available: p,
        price: a(() => p.value ? u.value ? .prices ? .[e()] : void 0),
        current: s
    }
}
var D = {
        key: 0,
        "aria-hidden": `true`
    },
    O = {
        key: 1
    },
    k = {
        key: 2
    },
    A = {
        key: 3
    },
    j = {
        class: `actions`
    },
    M = [`href`],
    N = S(m({
        __name: `PlanUpgrade`,
        props: {
            plan: {},
            price: {},
            pending: {
                type: Boolean
            },
            checkoutHref: {},
            compareHref: {},
            askOwner: {
                type: Boolean
            },
            centered: {
                type: Boolean
            },
            quiet: {
                type: Boolean
            }
        },
        emits: [`upgrade`, `compare`],
        setup(t) {
            return (r, a) => (_(), s(`div`, {
                class: i([`plan-upgrade`, {
                    centered: t.centered
                }])
            }, [t.pending ? (_(), s(`p`, D, [h(f, {
                width: `16ch`
            })])) : t.askOwner ? (_(), s(`p`, O, `Included with ` + e(t.plan) + `. Ask your workspace owner or billing manager to upgrade.`, 1)) : t.price ? (_(), s(`p`, k, [d(`strong`, null, e(t.plan), 1), o(` · ` + e(t.price.amount) + ` / ` + e(t.price.period), 1)])) : (_(), s(`p`, A, `Included with ` + e(t.plan), 1)), d(`div`, j, [t.checkoutHref ? (_(), s(n, {
                key: 0
            }, [h(v, {
                href: t.checkoutHref,
                variant: t.quiet ? `outlined` : void 0,
                onClick: a[0] || = e => r.$emit(`upgrade`, e)
            }, {
                default: g(() => [o(`Upgrade to ` + e(t.plan), 1)]),
                _: 1
            }, 8, [`href`, `variant`]), d(`a`, {
                class: `ui-link ui-external-link`,
                href: t.compareHref,
                target: `_blank`,
                rel: `noopener noreferrer`,
                onClick: a[1] || = e => r.$emit(`compare`)
            }, `Compare plans`, 8, M)], 64)) : (_(), p(v, {
                key: 1,
                href: t.compareHref,
                variant: t.quiet || t.pending ? `outlined` : void 0,
                target: `_blank`,
                rel: `noopener noreferrer`,
                onClick: a[2] || = e => r.$emit(`compare`)
            }, {
                default: g(() => [...a[3] || = [o(`Compare plans`, -1)]]),
                _: 1
            }, 8, [`href`, `variant`]))])], 2))
        }
    }), [
        [`__scopeId`, `data-v-88e31e3f`]
    ]),
    P = Object.assign(m({
        __name: `WorkspaceUpgrade`,
        props: {
            plan: {
                default: `Pro`
            },
            surface: {},
            centered: {
                type: Boolean
            },
            quiet: {
                type: Boolean
            }
        },
        setup(e) {
            let t = e,
                n = c(),
                {
                    canPurchase: i,
                    pending: o,
                    available: s,
                    price: l,
                    current: d
                } = E(() => t.plan),
                f = a(() => `/settings/usage?plan=` + t.plan.toLowerCase()),
                p = () => n.track(`paid_preview_upgrade_clicked`, {
                    surface: t.surface,
                    plan: d.value ? ? `Free`
                });
            return (t, n) => (_(), r(C, {
                custom: ``,
                to: u(f)
            }, {
                default: g(({
                    href: n,
                    navigate: r
                }) => [h(N, {
                    plan: e.plan,
                    price: u(l),
                    pending: u(i) && u(o),
                    "checkout-href": u(s) ? n ? ? void 0 : void 0,
                    "compare-href": `pricingUrl` in t ? t.pricingUrl : u(w),
                    "ask-owner": !u(i),
                    centered: e.centered,
                    quiet: e.quiet,
                    onUpgrade: e => {
                        p(), r(e)
                    },
                    onCompare: p
                }, null, 8, [`plan`, `price`, `pending`, `checkout-href`, `compare-href`, `ask-owner`, `centered`, `quiet`, `onUpgrade`])]),
                _: 1
            }, 8, [`to`]))
        }
    }), {
        __name: `WorkspaceUpgrade`
    });
export {
    P as t
};