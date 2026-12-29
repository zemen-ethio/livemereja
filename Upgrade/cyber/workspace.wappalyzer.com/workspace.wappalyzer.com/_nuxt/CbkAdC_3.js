//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Bi as t,
    Da as n,
    Ei as r,
    G as i,
    Gi as a,
    Hi as o,
    J as ee,
    Ji as s,
    Ki as c,
    Kn as te,
    Li as ne,
    Mt as l,
    Nt as re,
    Sa as u,
    Ta as d,
    Ui as f,
    V as ie,
    Wi as p,
    Xi as m,
    Yi as h,
    _a as g,
    _n as ae,
    aa as _,
    bn as v,
    ca as oe,
    gn as y,
    ja as b,
    ki as se,
    kn as ce,
    kt as le,
    la as x,
    ma as S,
    na as ue,
    ni as de,
    oi as C,
    qn as fe,
    ra as pe,
    sa as w,
    si as me,
    t as he,
    va as ge,
    vn as T,
    xn as E,
    ya as _e,
    zi as ve,
    zn as D
} from "#entry";
import {
    f as ye,
    n as be
} from "./ClxGy4Dk.js";
import {
    t as xe
} from "./DK9iR8UD.js";
import {
    t as Se
} from "./CjMs0cPl.js";
var O = `wappalyzer.workspace.appearance`,
    Ce = [`System`, `Light`, `Dark`];

function k(e) {
    return e === `Light` || e === `Dark` ? e : `System`
}

function we() {
    let e = u(k(document.documentElement.dataset.appearance));

    function t(t) {
        e.value = k(t), document.documentElement.dataset.appearance = e.value
    }

    function n(n) {
        t(n);
        try {
            localStorage.setItem(O, e.value)
        } catch {}
    }

    function r(e) {
        (e.key === `wappalyzer.workspace.appearance` || e.key === null) && t(e.newValue)
    }
    return pe(() => window.addEventListener(`storage`, r)), ue(() => window.removeEventListener(`storage`, r)), {
        current: e,
        choose: n
    }
}
var Te = {
        class: `ui-assistant-card-icon`
    },
    Ee = {
        class: `ui-assistant-card-text`
    },
    A = {
        key: 0,
        class: `ui-assistant-meta`
    },
    j = m({
        __name: `UiAssistantCard`,
        props: {
            icon: {},
            title: {},
            detail: {},
            as: {
                type: [Object, Function, String]
            }
        },
        setup(t) {
            return (n, r) => (_(), p(x(t.as ? ? `button`), {
                type: t.as ? void 0 : `button`,
                class: `ui-assistant-card`
            }, {
                default: g(() => [f(`span`, Te, [h(v, {
                    name: t.icon
                }, null, 8, [`name`])]), f(`span`, Ee, [f(`span`, null, e(t.title), 1), t.detail ? (_(), c(`small`, A, e(t.detail), 1)) : a(``, !0)]), h(v, {
                    name: `arrow`
                })]),
                _: 1
            }, 8, [`type`]))
        }
    }),
    De = {
        type: `button`,
        class: `ui-assistant-action`
    },
    M = m({
        __name: `UiAssistantAction`,
        props: {
            icon: {}
        },
        setup(e) {
            return (t, n) => (_(), c(`button`, De, [h(v, {
                name: e.icon
            }, null, 8, [`name`]), oe(t.$slots, `default`)]))
        }
    }),
    Oe = m({
        __name: `UiAssistantLauncher`,
        setup(e) {
            return (e, t) => (_(), p(T, {
                class: `ui-assistant-launcher`,
                "aria-label": `Assistant`
            }, {
                default: g(() => [h(v, {
                    name: `sparkle`
                }), t[0] || = f(`span`, {
                    class: `ui-assistant-label`
                }, `Assistant`, -1)]),
                _: 1
            }))
        }
    }),
    N = {
        class: `workspace-label`
    },
    ke = E(m({
        __name: `WorkspaceSwitcher`,
        props: {
            current: {},
            workspaces: {},
            disabled: {
                type: Boolean
            }
        },
        emits: [`select`],
        setup(t, {
            emit: n
        }) {
            let r = t,
                i = n,
                ee = o(() => r.workspaces.map(e => ({
                    label: e.name,
                    value: e.id,
                    icon: e.kind === `team` ? `team` : `user`,
                    current: e.id === r.current.id
                })));
            return (n, o) => r.workspaces.length > 1 ? (_(), p(l, {
                key: 0,
                label: `Switch workspace`,
                items: ee.value,
                disabled: t.disabled,
                onSelect: o[0] || = e => i(`select`, e)
            }, {
                default: g(() => [h(v, {
                    name: t.current.kind === `team` ? `team` : `user`
                }, null, 8, [`name`]), f(`span`, N, e(t.current.name), 1)]),
                _: 1
            }, 8, [`items`, `disabled`])) : a(``, !0)
        }
    }), [
        [`__scopeId`, `data-v-292bdd8d`]
    ]),
    Ae = {
        class: `shell ui-notice-flow`
    },
    je = {
        class: `topbar`
    },
    Me = {
        key: 0,
        class: `workspace-products`
    },
    Ne = {
        class: `product-menu`,
        "aria-label": `Products`
    },
    Pe = {
        class: `topbar-actions`
    },
    Fe = {
        class: `environment-menu`
    },
    Ie = {
        key: 0,
        class: `ui-acting-badge`
    },
    Le = {
        class: `ui-acting-name`
    },
    Re = {
        key: 2,
        class: `ui-assistant-dock`
    },
    ze = {
        key: 0,
        class: `ui-assistant-answer ui-assistant-intro`
    },
    Be = {
        class: `ui-assistant-answer`,
        "aria-labelledby": `assistant-suggestions`,
        role: `group`
    },
    Ve = {
        class: `ui-assistant-question`
    },
    He = {
        key: 0,
        class: `ui-assistant-answer`
    },
    Ue = {
        key: 0
    },
    We = {
        key: 1,
        class: `ui-assistant-meta`
    },
    Ge = {
        key: 5,
        class: `ui-assistant-actions`
    },
    Ke = [`href`, `onClick`],
    qe = {
        key: 6,
        class: `ui-assistant-starters`,
        "aria-label": `Example questions`,
        role: `group`
    },
    Je = {
        key: 7,
        class: `ui-assistant-feedback`
    },
    Ye = {
        key: 1,
        class: `ui-assistant-meta`
    },
    Xe = [`href`],
    Ze = {
        key: 0,
        class: `ui-assistant-meta`
    },
    Qe = {
        key: 0,
        class: `ui-assistant-feedback`
    },
    $e = {
        key: 0,
        class: `ui-assistant-typing`
    },
    et = {
        class: `ui-assistant-meta`
    },
    P = m({
        __name: `default`,
        setup(m) {
            let {
                inspection: b,
                screenPath: x,
                exitView: ue,
                setPlan: pe,
                hosted: E,
                chooseEnvironment: O,
                session: k,
                switchWorkspace: Te,
                signOut: Ee,
                api: A,
                request: De
            } = de(), N = se(), P = o(() => N.name === `sign-in` ? null : k.value), {
                current: F,
                choose: I
            } = we(), L = o(() => E.value ? `Hosted` : `Local`), tt = o(() => [`claim-orderId`, `join`].includes(String(N.name))), R = o(() => tt.value || [`welcome`, `connect-agent`, `connect-aws-marketplace`].includes(String(N.name))), nt = o(() => [`Local`, `Hosted`].map(e => ({
                label: e,
                value: e.toLowerCase(),
                current: e === L.value
            }))), rt = o(() => Ce.map(e => ({
                label: e,
                value: e,
                current: F.value === e
            })));

            function it(e) {
                if (e === `stop`) return yt(ue);
                if (e === `out`) return yt(Ee);
                me.safeParse(e), I(e)
            }
            let at = ce(`verifications`),
                ot = ce(`alerts`),
                z = o(() => P.value && !R.value && !b && C(P.value.context).billing ? [`billing-status`, A.value, P.value.context.workspace.id].join(`/`) : `billing-status`),
                {
                    data: st
                } = r(z, async (e, {
                    signal: t
                }) => {
                    let n = z.value,
                        r = P.value ? .context.workspace.id;
                    if (n === `billing-status` || !r) return null;
                    try {
                        return {
                            scope: n,
                            paymentPastDue: (await De(A.value + `/workspaces/` + r + `/billing/status`, {
                                signal: t,
                                retry: !1
                            })).paymentPastDue ? ? null
                        }
                    } catch {
                        return {
                            scope: n,
                            paymentPastDue: null
                        }
                    }
                }, `$sBXLId4RTz`),
                B = o(() => N.path === x(`/settings/billing`) ? null : st.value ? .scope === z.value ? st.value.paymentPastDue : null),
                V = o(() => P.value && C(P.value.context).products ? [{
                    label: `Lead lists`,
                    value: `leads`,
                    href: x(`/lead-lists`)
                }, {
                    label: `Website lookup`,
                    value: `lookup`,
                    href: x(`/lookup`)
                }, {
                    label: `Email verification`,
                    value: `verify`,
                    href: x(`/verify`),
                    locked: at.value
                }, {
                    label: `Technologies`,
                    value: `technologies`,
                    href: x(`/technologies`)
                }, {
                    label: `Watchlist`,
                    value: `watchlist`,
                    href: x(`/watchlist`),
                    locked: ot.value
                }] : []),
                {
                    open: H,
                    question: U,
                    results: W,
                    pending: G,
                    starters: ct,
                    submit: K,
                    openDraft: lt,
                    isCurrentList: ut,
                    rate: dt,
                    trackCitation: ft,
                    support: q,
                    trackReview: J
                } = be(),
                pt = u(),
                mt = u(),
                Y = u(!1),
                X = u(!0);

            function Z() {
                let e = pt.value ? .parentElement;
                e && (e.scrollTop = e.scrollHeight)
            }
            S(pt, (e, t, n) => {
                let r = e ? .parentElement;
                if (!r) return;
                X.value = !0;
                let i = () => {
                    X.value = r.scrollHeight - r.clientHeight - r.scrollTop < 64
                };
                r.addEventListener(`scroll`, i, {
                    passive: !0
                }), Z();
                let a = requestAnimationFrame(Z);
                n(() => {
                    cancelAnimationFrame(a), r.removeEventListener(`scroll`, i)
                })
            }, {
                flush: `post`
            }), S(G, (e, t, n) => {
                if (Y.value = !1, e) {
                    let e = setTimeout(() => {
                        Y.value = !0
                    }, 300);
                    n(() => clearTimeout(e))
                }
            }), S([() => W.value.length, () => W.value.at(-1), () => W.value.at(-1) ? .feedback, G, Y, H], ([e, , , t, , n], [r, , , i, , a]) => {
                n && ((!a || e > r || t && !i) && (X.value = !0), X.value && Z())
            }, {
                flush: `post`
            });

            function ht(e) {
                e.key !== `Enter` || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || e.isComposing || e.keyCode === 229 || window.matchMedia(`(pointer: coarse)`).matches || (e.preventDefault(), e.repeat || K())
            }

            function gt(e) {
                K(e), mt.value ? .querySelector(`textarea`) ? .focus()
            }
            let Q = u(!1),
                $ = u(``),
                _t = o(() => N.path === x(`/lead-lists`) && !!(N.query.view || N.query.audience || N.query.cohort) || [x(`/lookup`), x(`/verify`)].includes(N.path) && !!N.query.job || N.path === x(`/lookup`) && !!N.query.website),
                vt = o(() => V.value.find(({
                    href: e
                }) => N.path === e || N.path.startsWith(e + `/`)));
            async function yt(e) {
                if (!Q.value) {
                    Q.value = !0, $.value = ``;
                    try {
                        await e()
                    } catch {
                        $.value = `Could not complete this action. Try again.`
                    } finally {
                        Q.value = !1
                    }
                }
            }
            return (r, o) => (_(), c(`div`, Ae, [o[28] || = f(`a`, {
                href: `#main-content`,
                class: `skip-link`
            }, `Skip to content`, -1), f(`header`, je, [h(d(D), {
                to: d(b) ? d(V)[0] ? .href ? ? d(x)(`/settings/usage`) : `/`,
                class: `brand-link`,
                "aria-label": `Wappalyzer Workspace home`
            }, {
                default: g(() => [h(he)]),
                _: 1
            }, 8, [`to`]), d(V).length && !d(R) ? (_(), c(`div`, Me, [h(Se, {
                class: `product-links`,
                divider: !1,
                label: `Workspace navigation`,
                current: d(N).path
            }, {
                default: g(() => [(_(!0), c(t, null, w(d(V), n => (_(), p(d(D), {
                    key: n.href,
                    to: n.href,
                    "aria-current": n === d(vt) ? `page` : void 0
                }, {
                    default: g(() => [s(e(n.label), 1), n.locked ? (_(), c(t, {
                        key: 0
                    }, [h(v, {
                        name: `lock`,
                        class: `ui-nav-lock`
                    }), o[5] || = f(`span`, {
                        class: `ui-sr-only`
                    }, ` (not included in your plan)`, -1)], 64)) : a(``, !0)]),
                    _: 2
                }, 1032, [`to`, `aria-current`]))), 128))]),
                _: 1
            }, 8, [`current`]), f(`nav`, Ne, [h(l, {
                label: `Open product navigation`,
                items: d(V)
            }, {
                trigger: g(() => [h(T, {
                    variant: `secondary`,
                    class: `product-menu-button`
                }, {
                    default: g(() => [h(v, {
                        name: `list`
                    })]),
                    _: 1
                })]),
                link: g(({
                    item: n
                }) => [h(d(D), {
                    to: n.href,
                    class: `ui-menu-item`,
                    "aria-current": n.value === d(vt) ? .value ? `page` : void 0
                }, {
                    default: g(() => [s(e(n.label), 1), d(V).find(e => e.value === n.value) ? .locked ? (_(), c(t, {
                        key: 0
                    }, [h(v, {
                        name: `lock`,
                        class: `ui-nav-lock`
                    }), o[6] || = f(`span`, {
                        class: `ui-sr-only`
                    }, ` (not included in your plan)`, -1)], 64)) : a(``, !0), n.value === d(vt) ? .value ? (_(), p(v, {
                        key: 1,
                        name: `check`
                    })) : a(``, !0)]),
                    _: 2
                }, 1032, [`to`, `aria-current`])]),
                _: 1
            }, 8, [`items`])])])) : a(``, !0), f(`div`, Pe, [d(!1) && !d(b) ? (_(), c(t, {
                key: 0
            }, [h(le, {
                class: `environment-options`,
                "hide-label": ``,
                variant: `inset`,
                label: `Data environment`,
                "model-value": d(L).toLowerCase(),
                options: d(nt),
                "onUpdate:modelValue": d(O)
            }, null, 8, [`model-value`, `options`, `onUpdate:modelValue`]), f(`div`, Fe, [h(l, {
                label: `Data environment, ` + d(L),
                items: d(nt),
                onSelect: o[0] || = e => e !== d(L).toLowerCase() && d(O)(e)
            }, {
                default: g(() => [s(e(d(L)), 1)]),
                _: 1
            }, 8, [`label`, `items`])])], 64)) : a(``, !0), d(P) ? (_(), c(t, {
                key: 1
            }, [h(ke, {
                current: d(P).context.workspace,
                workspaces: d(P).workspaces,
                disabled: d(Q),
                onSelect: o[1] || = e => yt(() => d(Te)(e))
            }, null, 8, [`current`, `workspaces`, `disabled`]), h(l, {
                label: d(b) ? `Account menu, acting as ` + d(P).context.user.displayName : `Account menu`,
                heading: d(P).context.user.displayName,
                description: d(P).email,
                disabled: d(Q),
                items: [...d(b) ? [{
                    label: `Return to user directory`,
                    value: `stop`,
                    icon: `arrow-left`
                }] : [], d(b) ? {
                    label: `Settings`,
                    value: `settings`,
                    icon: `gear`,
                    separatorBefore: !0,
                    href: d(x)(`/settings/usage`)
                } : {
                    label: `Settings`,
                    value: `settings`,
                    icon: `gear`,
                    href: `/account`
                }, {
                    label: `Help & support`,
                    value: `support`,
                    icon: `lifebuoy`,
                    href: d(x)(`/support`)
                }, ...!d(b) && d(P).planAdmin ? [{
                    label: `Staff administration`,
                    value: `staff`,
                    icon: `shield`,
                    href: `/staff/users`,
                    separatorBefore: !0
                }] : [], ...!d(b) && d(!1) && !d(E) && d(P).localPlan && d(C)(d(P).context).billing ? [{
                    label: `Workspace plan`,
                    value: `plan`,
                    icon: `credit-card`,
                    children: d(me).options.map(e => ({
                        label: e,
                        value: e,
                        current: e === d(P).localPlan
                    }))
                }] : [], {
                    label: `Appearance`,
                    value: `theme`,
                    icon: `circle-half`,
                    detail: d(F),
                    children: d(rt)
                }, ...d(b) ? [] : [{
                    label: `Sign out`,
                    value: `out`,
                    icon: `sign-out`,
                    separatorBefore: !0
                }]],
                onSelect: it
            }, {
                link: g(({
                    item: t
                }) => [h(d(D), {
                    to: t.href,
                    class: `ui-menu-item`
                }, {
                    default: g(() => [h(re, {
                        icon: t.icon
                    }, {
                        default: g(() => [s(e(t.label), 1)]),
                        _: 2
                    }, 1032, [`icon`])]),
                    _: 2
                }, 1032, [`to`])]),
                default: g(() => [d(b) ? (_(), c(`span`, Ie, [o[7] || = s(`Acting as `, -1), f(`span`, Le, e(d(P).context.user.displayName), 1)])) : (_(), p(ee, {
                    key: 1,
                    name: d(P).context.user.displayName
                }, null, 8, [`name`]))]),
                _: 1
            }, 8, [`label`, `heading`, `description`, `disabled`, `items`])], 64)) : (_(), p(l, {
                key: 2,
                label: `Appearance`,
                items: d(rt),
                onSelect: d(I)
            }, {
                default: g(() => [...o[8] || = [s(`Appearance`, -1)]]),
                _: 1
            }, 8, [`items`, `onSelect`]))])]), d($) ? (_(), p(y, {
                key: 0,
                variant: `error`,
                role: `alert`,
                class: n([`frame`, {
                    "frame--full": d(_t)
                }]),
                message: d($)
            }, null, 8, [`class`, `message`])) : a(``, !0), d(B) ? (_(), p(y, {
                key: 1,
                variant: `error`,
                role: `alert`,
                class: n([`frame`, {
                    "frame--full": d(_t)
                }]),
                message: d(B).status === `unpaid` ? `Your ${d(B).plan} plan payment failed. Update your payment method to restore billing.` : `Your ${d(B).plan} plan payment is overdue. Update your payment method to keep your subscription active.`
            }, {
                action: g(() => [h(d(D), {
                    to: d(x)(`/settings/billing`)
                }, {
                    default: g(() => [...o[9] || = [s(`Update payment method`, -1)]]),
                    _: 1
                }, 8, [`to`])]),
                _: 1
            }, 8, [`class`, `message`])) : a(``, !0), f(`main`, {
                id: `main-content`,
                tabindex: `-1`,
                class: n(d(P) && !d(tt) || (`lockedLookupWebsite` in r ? r.lockedLookupWebsite : d(fe))(d(N)) || (`signedOutPreview` in r ? r.signedOutPreview : d(te))(d(N)) ? [`page`, `frame`, `ui-notice-flow`, {
                    "frame--full": d(_t)
                }] : `login-page`)
            }, [oe(r.$slots, `default`)], 2), d(P) && !d(R) ? (_(), c(`div`, Re, [h(ae, {
                open: d(H),
                "onUpdate:open": o[4] || = e => _e(H) ? H.value = e : null,
                drawer: ``,
                title: `Wappalyzer Assistant`
            }, {
                trigger: g(() => [ge(h(Oe, null, null, 512), [
                    [ne, !d(H)]
                ])]),
                actions: g(() => [f(`form`, {
                    ref_key: `composer`,
                    ref: mt,
                    class: `ui-assistant-form`,
                    onSubmit: o[3] || = ve(e => d(K)(), [`prevent`])
                }, [f(`small`, et, e(d(ye)), 1), h(xe, {
                    modelValue: d(U),
                    "onUpdate:modelValue": o[2] || = e => _e(U) ? U.value = e : null,
                    label: `Message Assistant`,
                    "hide-label": ``,
                    placeholder: `Message Assistant…`,
                    rows: `2`,
                    required: ``,
                    maxlength: `1200`,
                    onKeydown: ht
                }, null, 8, [`modelValue`]), h(T, {
                    type: `submit`,
                    disabled: !d(U).trim() || d(G)
                }, {
                    default: g(() => [...o[27] || = [s(`Send`, -1)]]),
                    _: 1
                }, 8, [`disabled`])], 544)]),
                default: g(() => [d(W).length ? a(``, !0) : (_(), c(`div`, ze, [o[11] || = f(`p`, null, `Ask in your own words. I can build lead lists, look up and watch websites, and answer questions about your plan and how Workspace works.`, -1), f(`div`, Be, [o[10] || = f(`small`, {
                    id: `assistant-suggestions`,
                    class: `ui-assistant-meta`
                }, `Or start with a suggestion`, -1), (_(!0), c(t, null, w(d(ct), e => (_(), p(j, {
                    key: e.text,
                    icon: e.icon,
                    title: e.text,
                    detail: e.detail,
                    onClick: t => gt(e.text)
                }, null, 8, [`icon`, `title`, `detail`, `onClick`]))), 128))])])), f(`div`, {
                    ref_key: `conversation`,
                    ref: pt,
                    role: `log`,
                    "aria-label": `Conversation`,
                    class: `ui-assistant-log`
                }, [(_(!0), c(t, null, w(d(W), (n, r) => (_(), c(`div`, {
                    key: r,
                    class: `ui-assistant-turn`
                }, [f(`p`, Ve, [o[12] || = f(`span`, {
                    class: `ui-sr-only`
                }, `You: `, -1), s(e(n.question), 1)]), n.text || n.error || n.previews ? (_(), c(`div`, He, [o[25] || = f(`span`, {
                    class: `ui-sr-only`
                }, `Assistant: `, -1), n.text ? (_(), c(`p`, Ue, e(n.text), 1)) : a(``, !0), n.observation && !n.previews ? .length ? (_(), c(`small`, We, e(n.observation), 1)) : a(``, !0), n.website ? (_(), p(j, {
                    key: 2,
                    as: d(D),
                    icon: `globe`,
                    title: `Open website report`,
                    detail: n.website,
                    to: {
                        path: d(x)(`/lookup`),
                        query: {
                            website: n.website
                        }
                    },
                    onClick: e => {
                        d(J)(n, `website`), H.value = !1
                    }
                }, null, 8, [`as`, `detail`, `to`, `onClick`])) : a(``, !0), n.watch ? (_(), p(j, {
                    key: 3,
                    as: d(D),
                    icon: `bookmarks`,
                    title: `Review in Add websites`,
                    detail: n.watch,
                    to: {
                        path: d(x)(`/watchlist/websites`),
                        query: {
                            add: n.watch
                        }
                    },
                    onClick: e => {
                        d(J)(n, `watchlist`), H.value = !1
                    }
                }, null, 8, [`as`, `detail`, `to`, `onClick`])) : a(``, !0), n.link ? (_(), p(j, {
                    key: 4,
                    as: d(D),
                    icon: n.link.icon,
                    title: n.link.label,
                    to: n.link.to,
                    target: n.link.external ? `_blank` : void 0,
                    onClick: e => {
                        d(J)(n, `next_step`), H.value = !1
                    }
                }, null, 8, [`as`, `icon`, `title`, `to`, `target`, `onClick`])) : a(``, !0), n.contact || n.citations ? .length ? (_(), c(`div`, Ge, [(_(!0), c(t, null, w(d(i).filter(e => n.citations ? .includes(e.id)), t => (_(), c(`a`, {
                    key: t.id,
                    class: `ui-assistant-action`,
                    href: t.url,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    onClick: e => {
                        d(J)(n, `citation`), d(ft)(t.id, n.screen)
                    }
                }, [o[14] || = f(`span`, {
                    class: `ui-icon ui-assistant-external`,
                    "aria-hidden": `true`
                }, null, -1), f(`span`, null, [s(`Docs: ` + e(t.label), 1), o[13] || = f(`span`, {
                    class: `ui-sr-only`
                }, ` (opens in a new tab)`, -1)])], 8, Ke))), 128)), n.contact ? (_(), p(M, {
                    key: 0,
                    icon: `lifebuoy`,
                    onClick: e => {
                        d(J)(n, `support`), d(q)(n.contactDraft ? ? ``, `human`)
                    }
                }, {
                    default: g(() => [...o[15] || = [s(`Open Help & support`, -1)]]),
                    _: 1
                }, 8, [`onClick`])) : a(``, !0)])) : a(``, !0), n.examples ? .length && r === d(W).length - 1 ? (_(), c(`div`, qe, [(_(!0), c(t, null, w(n.examples, t => (_(), p(T, {
                    key: t,
                    variant: `outlined`,
                    size: `compact`,
                    onClick: e => gt(t)
                }, {
                    default: g(() => [s(e(t), 1)]),
                    _: 2
                }, 1032, [`onClick`]))), 128))])) : a(``, !0), !n.error && (n.action === `guide` && n.citations ? .length || n.action === `clarify`) ? (_(), c(`div`, Je, [n.action === `guide` && !n.feedback ? (_(), c(t, {
                    key: 0
                }, [o[18] || = f(`small`, {
                    class: `ui-assistant-meta`
                }, `Was this answer useful?`, -1), h(T, {
                    variant: `outlined`,
                    size: `compact`,
                    onClick: e => d(dt)(r, !0)
                }, {
                    default: g(() => [...o[16] || = [s(`Helpful`, -1)]]),
                    _: 1
                }, 8, [`onClick`]), h(T, {
                    variant: `outlined`,
                    size: `compact`,
                    onClick: e => d(dt)(r, !1)
                }, {
                    default: g(() => [...o[17] || = [s(`Not helpful`, -1)]]),
                    _: 1
                }, 8, [`onClick`])], 64)) : n.feedback === `helpful` ? (_(), c(`small`, Ye, `Thanks for the feedback.`)) : n.feedback === `not_helpful` ? (_(), c(t, {
                    key: 2
                }, [o[20] || = f(`small`, {
                    class: `ui-assistant-meta`
                }, `Sorry that didn’t help.`, -1), h(M, {
                    icon: `lifebuoy`,
                    onClick: e => {
                        d(J)(n, `support`), d(q)(n.question, `not_helpful`)
                    }
                }, {
                    default: g(() => [...o[19] || = [s(`Contact support`, -1)]]),
                    _: 1
                }, 8, [`onClick`])], 64)) : n.action === `clarify` ? (_(), c(t, {
                    key: 3
                }, [f(`a`, {
                    class: `ui-assistant-action`,
                    href: d(ie) + `/docs`,
                    target: `_blank`,
                    rel: `noopener noreferrer`
                }, [...o[21] || = [f(`span`, {
                    class: `ui-icon ui-assistant-external`,
                    "aria-hidden": `true`
                }, null, -1), f(`span`, null, [s(`Browse documentation`), f(`span`, {
                    class: `ui-sr-only`
                }, ` (opens in a new tab)`)], -1)]], 8, Xe), h(M, {
                    icon: `lifebuoy`,
                    onClick: e => {
                        d(J)(n, `support`), d(q)(n.question, `clarify`)
                    }
                }, {
                    default: g(() => [...o[22] || = [s(`Contact support`, -1)]]),
                    _: 1
                }, 8, [`onClick`])], 64)) : a(``, !0)])) : a(``, !0), n.unapplied ? .length ? (_(), p(y, {
                    key: 8,
                    variant: `warning`,
                    presentation: `inline`,
                    message: `Some conditions couldn’t be applied automatically: ` + n.unapplied.join(`, `) + `. Adjust them in the filter editor after opening the list.`
                }, null, 8, [`message`])) : a(``, !0), (_(!0), c(t, null, w(n.previews, (t, r) => (_(), c(`div`, {
                    key: t.label,
                    class: `ui-assistant-preview`
                }, [f(`p`, null, e(t.sentence), 1), n.observation && !r || t.sample ? (_(), c(`small`, Ze, e([!r && n.observation, t.sample && `Sample available`].filter(Boolean).join(` · `)), 1)) : a(``, !0), h(j, {
                    icon: `list`,
                    title: d(ut)(t.query) ? `Back to list` : `View list`,
                    detail: n.previews.length > 1 ? t.label : void 0,
                    onClick: e => {
                        d(J)(n, `draft`), d(lt)(t.query)
                    }
                }, null, 8, [`title`, `detail`, `onClick`])]))), 128)), n.error ? (_(), c(t, {
                    key: 9
                }, [h(y, {
                    variant: n.errorTone ? ? `error`,
                    message: n.error
                }, null, 8, [`variant`, `message`]), n.retryable ? (_(), c(`div`, Qe, [r === d(W).length - 1 ? (_(), p(M, {
                    key: 0,
                    icon: `arrows-clockwise`,
                    onClick: e => gt(n.question)
                }, {
                    default: g(() => [...o[23] || = [s(`Try again`, -1)]]),
                    _: 1
                }, 8, [`onClick`])) : a(``, !0), h(M, {
                    icon: `lifebuoy`,
                    onClick: e => {
                        d(J)(n, `support`), d(q)(n.question)
                    }
                }, {
                    default: g(() => [...o[24] || = [s(`Contact support`, -1)]]),
                    _: 1
                }, 8, [`onClick`])])) : a(``, !0)], 64)) : a(``, !0)])) : a(``, !0)]))), 128)), d(Y) ? (_(), c(`div`, $e, [...o[26] || = [f(`span`, {
                    class: `ui-sr-only`
                }, `Assistant is working`, -1), f(`span`, {
                    "aria-hidden": `true`
                }, [f(`i`), f(`i`), f(`i`)], -1)]])) : a(``, !0)], 512)]),
                _: 1
            }, 8, [`open`])])) : a(``, !0)]))
        }
    }),
    F = b({
        default: () => I
    }),
    I = P;
export {
    F as n, I as t
};