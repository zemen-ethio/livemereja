//# allFunctionsCalledOnLoad
import {
    $i as e,
    $n as t,
    $t as n,
    A as r,
    Aa as i,
    Ai as a,
    An as o,
    Ar as s,
    At as c,
    Bi as l,
    Bn as u,
    Bt as ee,
    Cn as d,
    Da as f,
    Ei as p,
    En as m,
    Et as h,
    Gi as g,
    Gn as te,
    Gt as _,
    Hi as v,
    Ht as y,
    Ii as b,
    It as ne,
    Ji as x,
    Jt as S,
    Ki as C,
    Kt as re,
    Nr as ie,
    Oa as ae,
    Oi as oe,
    On as se,
    Qi as ce,
    Sa as w,
    Sn as le,
    Ta as T,
    Tn as ue,
    Tt as de,
    Ui as E,
    Vn as D,
    Wi as O,
    Xi as fe,
    Xn as pe,
    Y as me,
    Yi as k,
    Yn as he,
    Yt as ge,
    Zi as A,
    _a as j,
    _n as _e,
    aa as M,
    ba as ve,
    bn as N,
    cn as ye,
    d as be,
    da as xe,
    ea as Se,
    en as P,
    ga as Ce,
    gn as we,
    gr as Te,
    ha as Ee,
    i as De,
    ia as Oe,
    in as ke,
    it as Ae,
    ji as je,
    jt as Me,
    ki as Ne,
    kn as Pe,
    kr as Fe,
    m as Ie,
    ma as F,
    mn as Le,
    ni as Re,
    nr as ze,
    nt as Be,
    pr as Ve,
    qi as He,
    qt as Ue,
    ra as I,
    sa as We,
    tn as Ge,
    tr as Ke,
    ua as L,
    va as R,
    vn as z,
    wa as qe,
    wn as Je,
    wt as Ye,
    xn as Xe,
    xr as Ze,
    ya as Qe,
    yn as $e,
    zi as et,
    zn as B
} from "#entry";
import {
    t as tt
} from "./BXcZx26V.js";
import {
    t as nt
} from "./ClxGy4Dk.js";
import {
    a as rt,
    c as it,
    d as at,
    f as ot,
    l as st,
    n as ct,
    o as lt,
    p as ut,
    r as dt,
    s as ft,
    t as pt,
    u as mt
} from "./DKWDpKN1.js";
import {
    n as ht,
    t as gt
} from "./DNwBTX46.js";
import {
    t as _t
} from "./ZP3SuHm_.js";
import {
    n as vt
} from "./B__lOzlm.js";
import {
    n as yt,
    t as bt
} from "./Ck-MsFT3.js";
import {
    t as xt
} from "./jT0bAJJd.js";
import {
    t as St
} from "./BQnbyipy.js";
import {
    r as Ct
} from "./Dch_HVX_.js";
import {
    t as wt
} from "./C4bXMlmv.js";
import {
    t as Tt
} from "./hg4n2PEi.js";
import {
    a as Et,
    n as Dt
} from "./DYLg8g8q.js";
import {
    t as Ot
} from "./UUdVvsW5.js";
import {
    t as kt
} from "./DQIhlwwC.js";
import {
    t as At
} from "./C0VLyXy4.js";

function jt() {
    let {
        api: e,
        request: t,
        session: n
    } = Re(), r = v(() => e.value + `/workspaces/` + n.value ? .context.workspace.id + `/lookup`), i = v(() => r.value + `/refresh`), a = v(() => [r.value, n.value ? .context.user.id, n.value ? .localPlan].join(`:`));
    async function o(e, n, i) {
        let a = {
            hostname: e
        };
        i ? .includeHistory && (a.includeHistory = `1`, i.historyMonths !== void 0 && (a.historyMonths = String(i.historyMonths)));
        let o = await t(r.value, {
            query: a,
            signal: n,
            retry: !1
        });
        return {
            report: ze.parse(o),
            checkedAt: o.monitoring ? .checkedAt ? ? ``
        }
    }
    async function s(e, n) {
        return t(i.value, {
            method: `POST`,
            body: {
                hostname: e
            },
            retry: !1,
            signal: n
        })
    }
    async function c(e, n) {
        return t(i.value, {
            query: {
                hostname: e
            },
            retry: !1,
            signal: n
        })
    }
    return {
        scope: a,
        loadReport: o,
        requestFreshCheck: s,
        checkFreshStatus: c
    }
}
var Mt = 5,
    Nt = Ze.pick({
        rows: !0,
        previewTotal: !0,
        total: !0
    }).partial({
        total: !0
    });

function Pt(e) {
    let {
        api: t,
        session: n,
        hosted: r
    } = Re(), i = ht(), a = qe(), o = v(() => t.value + `/workspaces/` + n.value ? .context.workspace.id + `/leads`), s = e => ge(e, {
        allowPrivateDomains: !0
    });
    return F([e, o, () => n.value ? .localPlan], async ([e, t], o, c) => {
        if (a.value = void 0, !e) return;
        let l = s(e);
        if (!l || l.length + 1 > 160) return;
        let u = new AbortController,
            {
                signal: ee
            } = u;
        c(() => u.abort());
        try {
            let o = (r.value, n.value),
                c = o && gt.get(o),
                u = c && c.base === t && c.until > Date.now(),
                d = u ? c.data : Te.parse(await i(t, {
                    signal: ee
                }));
            if (ee.aborted || (o && !u && gt.set(o, {
                    base: t,
                    until: Date.now() + 6e4,
                    data: d
                }), d.snapshotOnly && !d.fullAudiences)) return;
            let f = {
                    field: `Domain suffix`,
                    mode: `any`,
                    values: [`.` + l]
                },
                p = { ...d.initial,
                    audience: f,
                    columns: [`Website`],
                    filters: {
                        mode: `all`,
                        rules: []
                    },
                    suppressionIds: []
                },
                m = Nt.parse(await i(t + `/query`, {
                    method: `POST`,
                    body: {
                        query: p,
                        page: 1,
                        pageSize: 10
                    },
                    signal: ee
                })),
                h = e.replace(/^www\./, ``),
                g = m.rows.map(e => e.id).filter(e => Ke(e) === e && e.endsWith(`.` + l) && s(e) === l && e !== `www.` + l && e.replace(/^www\./, ``) !== h);
            if (ee.aborted || !g.length) return;
            let te = m.previewTotal ? ? m.total,
                _ = `View all subdomains in Lead Lists`;
            g.length > Mt && (_ = te !== void 0 && te >= m.rows.length ? `View all ` + te.toLocaleString() + ` subdomains in Lead Lists` : `View more subdomains in Lead Lists`), a.value = {
                domain: l,
                hosts: g.slice(0, Mt),
                listLabel: _,
                audience: JSON.stringify(f),
                snapshot: p.snapshot
            }
        } catch {}
    }, {
        immediate: !0
    }), a
}

function Ft(e, t) {
    let {
        request: n
    } = Re(), r = w(!1), i = w(!1), a = w(), o = w(!1), s;
    async function c(c) {
        let l = e();
        if (!l || i.value) return;
        s = new AbortController;
        let {
            signal: u
        } = s;
        i.value = !0, a.value = void 0;
        try {
            let e = await n(t(), {
                method: `POST`,
                body: {
                    action: c,
                    hosts: [l]
                },
                signal: u,
                retry: !1
            });
            if (u.aborted) return;
            r.value = c === `add` || e.existing ? .includes(l) === !0, c === `add` && (a.value = e.changed === 0 ? {
                variant: `info`,
                message: l + ` is already on your watchlist.`
            } : {
                variant: `success`,
                message: `Added ` + l + ` to your watchlist.`
            }), o.value = !1
        } catch (e) {
            if (u.aborted) return;
            o.value = c === `check`;
            let t = e,
                n = t.data ? .error || t.data ? .statusMessage || (o.value ? `Could not check Watchlist membership.` : `Could not add this website to the Watchlist. Try again.`);
            a.value = {
                variant: `error`,
                message: n
            }
        } finally {
            u.aborted || (i.value = !1)
        }
    }
    return F([e, t], ([e]) => {
        s ? .abort(), r.value = i.value = o.value = !1, a.value = void 0, e && c(`check`)
    }, {
        immediate: !0
    }), ve(() => s ? .abort()), {
        watching: r,
        pending: i,
        feedback: a,
        checkFailed: o,
        submit: () => c(o.value ? `check` : `add`)
    }
}
var It = [`for`],
    Lt = {
        class: `company-lookup-anchor`
    },
    Rt = [`id`, `role`, `aria-autocomplete`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, `placeholder`, `readonly`, `disabled`, `aria-invalid`, `aria-describedby`],
    zt = {
        key: 0,
        class: `company-lookup-spinner`,
        "aria-hidden": `true`
    },
    Bt = [`aria-label`],
    Vt = [`id`, `aria-selected`, `onPointerdown`, `onPointerenter`],
    Ht = {
        class: `company-lookup-primary`
    },
    Ut = {
        class: `company-lookup-name`
    },
    Wt = {
        key: 0,
        class: `company-lookup-alias`
    },
    Gt = {
        class: `company-lookup-host`
    },
    Kt = {
        key: 0,
        class: `company-lookup-meta`
    },
    qt = [`id`],
    Jt = Xe(fe({
        __name: `UiCompanyLookupInput`,
        props: e({
            label: {
                default: `Website or company`
            },
            action: {},
            placeholder: {},
            autofocus: {
                type: Boolean
            },
            busy: {
                type: Boolean
            },
            pending: {
                type: Boolean
            },
            disabled: {
                type: Boolean
            },
            searchCompanies: {}
        }, {
            modelValue: {
                default: ``
            },
            modelModifiers: {}
        }),
        emits: e([`submit`], [`update:modelValue`]),
        setup(e, {
            emit: t
        }) {
            let n = e,
                a = t,
                o = xe(e, `modelValue`),
                s = L(),
                c = s + `-matches`,
                u = w(),
                ee = w(),
                d = w(``),
                p = w(``),
                m = qe([]),
                h = w(``),
                te = w(!1),
                _ = w(!1),
                y = w(-1),
                S, re, ie = v(() => !!Ke(o.value)),
                ae = v(() => !!n.searchCompanies && !n.disabled && !n.pending);

            function oe() {
                S !== void 0 && (clearTimeout(S), S = void 0), re ? .abort(), re = void 0, te.value = !1
            }
            I(() => {
                n.autofocus && u.value ? .focus()
            }), ve(oe);
            async function se(e) {
                if (!n.searchCompanies) return [];
                oe();
                let t = new AbortController;
                re = t, te.value = !0;
                try {
                    let r = await n.searchCompanies(e, t.signal);
                    return t.signal.aborted ? [] : (m.value = r, h.value = e, y.value = r.length ? 0 : -1, _.value = r.length > 0, r)
                } catch {
                    return t.signal.aborted || (m.value = [], h.value = ``, _.value = !1), []
                } finally {
                    re === t && (re = void 0, te.value = !1)
                }
            }
            F(o, e => {
                d.value = ``, p.value = ``;
                let t = e.trim();
                !ae.value || t.length < 2 || Ke(t) ? (oe(), m.value = [], h.value = ``, _.value = !1, y.value = -1) : t !== h.value && (oe(), S = setTimeout(() => {
                    S = void 0, se(t)
                }, 200))
            });

            function ce(e) {
                oe(), d.value = ``, p.value = ``, _.value = !1, y.value = -1, m.value = [], h.value = ``, o.value = e.hostname, a(`submit`, e.hostname)
            }
            async function le() {
                if (n.disabled || n.busy || n.pending) return;
                let e = Ke(o.value);
                if (e) {
                    oe(), d.value = ``, p.value = ``, _.value = !1, a(`submit`, e);
                    return
                }
                let t = o.value.trim();
                if (!n.searchCompanies || t.length < 2) {
                    d.value = `Enter a website address or company name.`;
                    return
                }
                if (_.value && y.value >= 0 && m.value[y.value]) {
                    ce(m.value[y.value]);
                    return
                }
                let r = t === h.value ? m.value : await se(t);
                r.length ? r.length === 1 && r[0].confidence === `high` ? ce(r[0]) : (_.value = !0, y.value = 0, p.value = `Select a matching company to look up its website.`, u.value ? .focus()) : d.value = `No matching company found. Enter a website address like example.com.`
            }

            function ue(e) {
                _.value && m.value.length && (e.key === `ArrowDown` ? (e.preventDefault(), y.value = (y.value + 1) % m.value.length) : e.key === `ArrowUp` ? (e.preventDefault(), y.value = (y.value - 1 + m.value.length) % m.value.length) : e.key === `Escape` && (e.preventDefault(), _.value = !1, y.value = -1))
            }

            function de() {
                !ie.value && m.value.length && o.value.trim() === h.value && (_.value = !0)
            }

            function D(e) {
                let t = e.relatedTarget;
                t && ee.value ? .contains(t) || (_.value = !1)
            }

            function fe(e) {
                return [e.country, e.industry, e.companySize].filter(Boolean).join(` · `)
            }
            return (t, n) => (M(), O(r, {
                onSubmit: et(le, [`prevent`])
            }, {
                default: j(() => [E(`div`, {
                    ref_key: `root`,
                    ref: ee,
                    class: `ui-field company-lookup-field`,
                    onFocusout: D
                }, [E(`label`, {
                    class: `ui-field-label`,
                    for: T(s)
                }, i(e.label), 9, It), E(`div`, Lt, [R(E(`input`, {
                    id: T(s),
                    ref_key: `input`,
                    ref: u,
                    "onUpdate:modelValue": n[0] || = e => o.value = e,
                    type: `text`,
                    role: e.searchCompanies ? `combobox` : void 0,
                    "aria-autocomplete": e.searchCompanies ? `list` : void 0,
                    "aria-expanded": e.searchCompanies ? _.value : void 0,
                    "aria-controls": e.searchCompanies && _.value ? c : void 0,
                    "aria-activedescendant": _.value && y.value >= 0 ? T(s) + `-opt-` + y.value : void 0,
                    placeholder: e.placeholder ? ? `example.com or Acme`,
                    required: ``,
                    readonly: e.pending,
                    disabled: e.disabled,
                    autocapitalize: `none`,
                    autocomplete: `off`,
                    spellcheck: !1,
                    "aria-invalid": !!d.value,
                    "aria-describedby": [d.value && T(s) + `-error`, p.value && T(s) + `-hint`].filter(Boolean).join(` `) || void 0,
                    onKeydown: ue,
                    onFocus: de
                }, null, 40, Rt), [
                    [b, o.value]
                ]), te.value ? (M(), C(`span`, zt, [k($e)])) : g(``, !0), _.value && m.value.length ? (M(), C(`ul`, {
                    key: 1,
                    id: c,
                    role: `listbox`,
                    "aria-label": e.label + ` matches`,
                    class: `ui-menu company-lookup-menu`
                }, [(M(!0), C(l, null, We(m.value, (e, t) => (M(), C(`li`, {
                    id: T(s) + `-opt-` + t,
                    key: e.hostname,
                    role: `option`,
                    class: f([`ui-menu-item company-lookup-option`, {
                        "is-active": t === y.value
                    }]),
                    "aria-selected": t === y.value,
                    onPointerdown: et(t => ce(e), [`prevent`]),
                    onPointerenter: e => y.value = t
                }, [E(`span`, Ht, [E(`strong`, Ut, i(e.companyName), 1), e.matchedAlias ? (M(), C(`span`, Wt, `(` + i(e.matchedAlias) + `)`, 1)) : g(``, !0), E(`span`, Gt, i(e.hostname), 1)]), fe(e) ? (M(), C(`span`, Kt, i(fe(e)), 1)) : g(``, !0)], 42, Vt))), 128))], 8, Bt)) : g(``, !0)])], 544), k(z, {
                    type: `submit`,
                    "field-height": ``,
                    pending: e.pending,
                    disabled: e.busy || e.disabled
                }, {
                    default: j(() => [x(i(e.action), 1)]),
                    _: 1
                }, 8, [`pending`, `disabled`]), p.value && !d.value ? (M(), C(`p`, {
                    key: 0,
                    id: T(s) + `-hint`,
                    class: `company-lookup-hint`,
                    role: `status`
                }, i(p.value), 9, qt)) : g(``, !0), d.value ? (M(), O(ne, {
                    key: 1,
                    id: T(s) + `-error`,
                    message: d.value
                }, null, 8, [`id`, `message`])) : g(``, !0)]),
                _: 1
            }))
        }
    }), [
        [`__scopeId`, `data-v-e7dbe2e2`]
    ]),
    Yt = Object.assign(fe({
        __name: `WebsiteInput`,
        props: e({
            label: {},
            action: {},
            placeholder: {},
            autofocus: {
                type: Boolean
            },
            busy: {
                type: Boolean
            },
            pending: {
                type: Boolean
            },
            disabled: {
                type: Boolean
            },
            searchCompanies: {
                type: Function
            }
        }, {
            modelValue: {
                default: ``
            },
            modelModifiers: {}
        }),
        emits: e([`submit`], [`update:modelValue`]),
        setup(e, {
            emit: t
        }) {
            let n = t,
                r = xe(e, `modelValue`);
            return (t, i) => (M(), O(Jt, {
                modelValue: r.value,
                "onUpdate:modelValue": i[0] || = e => r.value = e,
                label: e.label,
                action: e.action,
                placeholder: e.placeholder,
                autofocus: e.autofocus,
                busy: e.busy,
                pending: e.pending,
                disabled: e.disabled,
                "search-companies": e.searchCompanies,
                onSubmit: i[1] || = e => n(`submit`, e)
            }, null, 8, [`modelValue`, `label`, `action`, `placeholder`, `autofocus`, `busy`, `pending`, `disabled`, `search-companies`]))
        }
    }), {
        __name: `WebsiteInput`
    }),
    Xt = [`href`],
    Zt = fe({
        __name: `BulkLookupValue`,
        props: {
            field: {},
            value: {},
            hostname: {},
            category: {
                type: Boolean
            }
        },
        setup(e) {
            let t = e,
                n = v(() => Object.values(Ct.social).includes(t.field)),
                r = ce(Ge, null),
                a = v(() => t.value.split(` ; `));

            function o(e) {
                if (r ? .href(e)) return {
                    name: e
                };
                let t = e.match(/^(.*) \(([^()]*)\)$/);
                return t ? {
                    name: t[1],
                    versions: t[2]
                } : {
                    name: e
                }
            }
            let s = v(() => {
                    let {
                        field: e,
                        value: n
                    } = t;
                    return e === `CrUX popularity` && /^\d+$/.test(n) ? Number(n) : e === `Locations` ? a.value.map(ye) : ([`Countries`, `Languages`, `Phone number`, `WhatsApp`, `People`, `schema.org types`].includes(e) || e.startsWith(`Email address`)) && a.value.length > 1 ? a.value : n
                }),
                c = v(() => ({
                    key: [`Countries`, `Cert country`].includes(t.field) ? `Country` : t.field,
                    kind: typeof s.value == `number` ? `number` : Array.isArray(s.value) ? `list` : `text`
                }));
            return (t, r) => e.category ? (M(), O(re, {
                key: 0,
                value: a.value,
                field: e.field,
                hostname: e.hostname,
                technologies: ``,
                limit: 2
            }, {
                item: j(({
                    value: e
                }) => [k(P, ae(A(o(e))), null, 16)]),
                _: 1
            }, 8, [`value`, `field`, `hostname`])) : n.value ? (M(), O(re, {
                key: 1,
                value: a.value,
                field: e.field,
                hostname: e.hostname,
                limit: 1
            }, {
                item: j(({
                    value: e
                }) => [T(S)(e) ? (M(), C(`a`, {
                    key: 0,
                    class: `ui-external-link`,
                    href: e,
                    target: `_blank`,
                    rel: `noopener noreferrer`
                }, [k(Ue, {
                    value: e
                }, null, 8, [`value`])], 8, Xt)) : (M(), C(l, {
                    key: 1
                }, [x(i(e), 1)], 64))]),
                _: 1
            }, 8, [`value`, `field`, `hostname`])) : (M(), O(_, {
                key: 2,
                field: c.value,
                value: s.value,
                preview: {
                    field: e.field,
                    hostname: e.hostname
                }
            }, null, 8, [`field`, `value`, `preview`]))
        }
    }),
    Qt = [`href`, `aria-label`],
    $t = {
        class: `hostname`
    },
    V = {
        dir: `ltr`
    },
    en = Xe(fe({
        __name: `UiHostnameLink`,
        props: {
            href: {},
            prefix: {},
            suffix: {}
        },
        emits: [`click`],
        setup(e, {
            emit: t
        }) {
            let n = t,
                r = w(),
                a = w(),
                o = w(!1),
                s;
            return I(() => {
                s = new ResizeObserver(() => {
                    r.value && a.value && (r.value.style.maxInlineSize = `calc(100% - ${a.value.getBoundingClientRect().width}px)`, o.value = [r.value, a.value].some(e => e && e.scrollWidth > e.clientWidth))
                }), s.observe(r.value), s.observe(a.value)
            }), Oe(() => s ? .disconnect()), (t, s) => (M(), O(T(m), null, {
                default: j(() => [k(T(ue), {
                    disabled: !o.value
                }, {
                    default: j(() => [k(T(le), {
                        "as-child": ``
                    }, {
                        default: j(() => [E(`a`, {
                            class: `ui-data-link ui-link`,
                            href: e.href,
                            "aria-label": e.prefix + e.suffix,
                            onClick: s[0] || = e => n(`click`, e)
                        }, [E(`span`, $t, [E(`strong`, {
                            ref_key: `start`,
                            ref: r
                        }, i(e.prefix), 513), E(`span`, {
                            ref_key: `end`,
                            ref: a
                        }, [E(`bdi`, V, i(e.suffix), 1)], 512)])], 8, Qt)]),
                        _: 1
                    }), k(T(d), null, {
                        default: j(() => [k(T(Je), {
                            class: `ui-tooltip-content`,
                            "side-offset": 6,
                            "collision-padding": 12
                        }, {
                            default: j(() => [x(i(e.prefix) + i(e.suffix), 1)]),
                            _: 1
                        })]),
                        _: 1
                    })]),
                    _: 1
                }, 8, [`disabled`])]),
                _: 1
            }))
        }
    }), [
        [`__scopeId`, `data-v-0e2be45a`]
    ]),
    tn = {
        class: `ui-notice-flow`
    },
    nn = {
        key: 4
    },
    rn = {
        key: 1
    },
    an = {
        role: `status`
    },
    on = [`value`, `max`],
    sn = {
        key: 1,
        class: `ui-category-value`
    },
    cn = {
        class: `ui-sr-only`,
        role: `status`
    },
    ln = {
        key: 2,
        class: `ui-example-row`,
        role: `group`,
        "aria-label": `Example websites`
    },
    un = {
        key: 1,
        class: `lead-form`
    },
    dn = {
        class: `ui-library-list`
    },
    fn = {
        class: `ui-library-list`
    },
    pn = [`datetime`, `title`],
    mn = {
        key: 0
    },
    hn = 39,
    gn = 2500,
    _n = 45,
    vn = fe({
        __name: `index`,
        async setup(e) {
            let r, d, {
                    session: f,
                    api: m,
                    request: _,
                    screenPath: b,
                    inspection: ne,
                    hosted: S
                } = Re(),
                ae = se(),
                ce = tt(),
                le = o(),
                ue = nt();

            function fe() {
                return ue.supportDraft.value = `Missing or wrong technology on ` + V.value + `:
`, oe(b(`/support`))
            }

            function ge(e, t) {
                return e.toLocaleString() + ` ` + t + (e === 1 ? `` : `s`)
            }
            let A = v(() => m.value + `/workspaces/` + f.value ? .context.workspace.id + `/lookup/bulk`),
                ye = Ne(),
                xe = a(),
                {
                    data: P,
                    error: Te,
                    refresh: Oe
                } = ([r, d] = Ce(() => p(() => A.value + `:` + f.value ? .localPlan, async (e, {
                    signal: t
                }) => _(A.value, {
                    signal: t
                }), `$o0c7pp-hqu`)), r = await r, d(), r),
                ze = w(``),
                I = w(),
                Ge = v(() => !!I.value),
                L = v(() => typeof ye.query.job == `string` ? ye.query.job : ``),
                {
                    data: R,
                    error: Je,
                    refresh: Xe
                } = ([r, d] = Ce(() => p(() => A.value + `/result/` + L.value, async (e, {
                    signal: t
                }) => L.value ? _(A.value + `/` + encodeURIComponent(L.value), {
                    query: {
                        view: `export`
                    },
                    signal: t
                }) : null, `$n9-NEMh40d`)), r = await r, d(), r),
                {
                    prefix: Ze,
                    status: $e,
                    offset: et,
                    pageNumber: ht,
                    page: gt,
                    active: Ct,
                    loading: Mt,
                    error: Nt,
                    move: It,
                    retry: Lt
                } = ut(() => L.value && A.value + `/` + L.value, (e, t) => _(A.value + `/` + L.value, {
                    query: { ...e,
                        view: `export`
                    },
                    signal: t
                }), () => R.value ? .results ? {
                    results: R.value.results,
                    matches: R.value.source ? .total ? ? R.value.job.sites
                } : void 0),
                Rt = v(() => {
                    let e = R.value ? .layout;
                    if (!e) return [];
                    let t = new Set(e.populated);
                    return e.headers.map((n, r) => {
                        let i = r < e.inputs,
                            a = !i && Ie.includes(n) && r > e.inputs + 2,
                            o = r === e.website ? `identity` : r === e.inputs ? `status` : a ? `category` : i && n.trim().toLowerCase() === `source row` ? `row-number` : i ? `input` : `text`;
                        return {
                            key: String(r),
                            label: n,
                            kind: o,
                            group: i ? `Input columns` : a ? `Technology categories` : `Lookup results`,
                            initial: i || o === `status` || t.has(r)
                        }
                    })
                }),
                {
                    visible: zt,
                    apply: Bt
                } = ot(Rt, `website`, () => L.value),
                Vt = w();
            F(zt, e => {
                e.some(e => e.kind === `status`) || ($e.value = ``)
            });
            let Ht = v(() => ((Ct.value || et.value ? gt.value ? .results : R.value ? .results) ? ? []).map((e, t) => ({
                    id: String(et.value + t),
                    cells: { ...e.cells,
                        host: e.website
                    }
                }))),
                Ut = v(() => Ct.value ? gt.value ? .matches : R.value ? .source ? .total ? ? R.value ? .job.sites),
                Wt = v(() => {
                    if (!R.value) return [];
                    let {
                        job: e
                    } = R.value, t = e.matched, n = [ge(e.sites, `website`)];
                    t != null && e.sites > 0 && (t ? t === e.sites ? n.push(t === 1 ? `Has results` : `All ` + t.toLocaleString() + ` have results`) : n.push(t.toLocaleString() + ` with results`, (e.sites - t).toLocaleString() + ` with no result`) : n.push(`No results`)), e.rows && e.rows !== e.sites && n.push(ge(e.rows, `input row`));
                    let r = (e.rows ? ? e.sites) - e.sites - (e.skipped ? ? 0);
                    return r > 0 && n.push(ge(r, `duplicate row`)), e.skipped && n.push(ge(e.skipped, `skipped row`)), e.mode === `live` && n.push(ge(e.units, `lookup`) + ` used`), n
                });

            function Gt(e, t) {
                R.value ? .job.id === e && (R.value = { ...R.value,
                    job: { ...R.value.job,
                        name: t
                    }
                }), P.value && = { ...P.value,
                    jobs: P.value.jobs.map(n => n.id === e ? { ...n,
                        name: t
                    } : n)
                }
            }
            let Kt = new AbortController;

            function qt() {
                Kt.abort(), Kt = new AbortController, ze.value = ``, I.value = void 0
            }
            F(A, qt, {
                flush: `sync`
            }), ve(() => Kt.abort());
            async function Jt(e) {
                await oe({
                    path: b(`/lookup`),
                    query: {
                        job: e
                    }
                }), await Oe()
            }
            F([R, L], ([e, t], n, r) => {
                if (!t || !e || e.job.id !== t || e.job.complete) return;
                let i = setTimeout(() => void Xe(), 1200);
                r(() => clearTimeout(i))
            }, {
                immediate: !0
            });
            async function Xt() {
                if (Ge.value) return;
                let e = Kt.signal;
                I.value = `refresh`;
                try {
                    await Xe()
                } finally {
                    e.aborted || (I.value = void 0)
                }
            }
            let Qt = v(() => Ae(R.value ? .source ? .total ? ? R.value ? .job.sites ? ? 0, (R.value ? .source ? .headers.length ? ? 1) + 2));
            async function $t(e = `zip`, t) {
                let n = Kt.signal;
                if (!Ge.value) {
                    I.value = `download`, ze.value = ``;
                    try {
                        let r = await _(A.value + `/` + encodeURIComponent(t ? .id ? ? L.value), {
                            query: {
                                download: e
                            },
                            signal: n
                        });
                        if (n.aborted) return;
                        let i = t ? ? R.value ? .job;
                        i && rt(r, dt(i, `website`), e)
                    } catch (e) {
                        let t = e ? .data ? .error;
                        n.aborted || (ze.value = t || `Could not download this lookup. Try again.`)
                    } finally {
                        n.aborted || (I.value = void 0)
                    }
                }
            }
            F(L, qt);
            let V = v(() => Ke(String(ye.query.website ? ? ``))),
                vn = w(``),
                yn = w(!1),
                H = w(``),
                U = w(``),
                W = w(),
                bn = w(``),
                G = qe(),
                K = w(``),
                xn = w(``),
                {
                    scope: Sn,
                    loadReport: Cn,
                    requestFreshCheck: wn,
                    checkFreshStatus: Tn
                } = jt();
            async function En(e, t) {
                let n = f.value ? .context.workspace.id;
                if (!n) return [];
                let r = await _(m.value + `/workspaces/` + n + `/lookup/companies`, {
                    query: {
                        q: e,
                        limit: `8`
                    },
                    retry: !1,
                    signal: t
                });
                return pe.parse(r).matches
            }
            async function Dn(e, t) {
                let n = f.value ? .context.workspace.id;
                if (!n) return [];
                let r = await _(m.value + `/workspaces/` + n + `/lookup/companies/resolve`, {
                    method: `POST`,
                    body: {
                        items: e,
                        limitPerItem: 3
                    },
                    retry: !1,
                    signal: t
                });
                return he.parse(r).results
            }
            let q = v(() => !!V.value && V.value === K.value && !!G.value ? .row),
                On = ``;
            F([q, G, K], ([e, t, n]) => {
                if (!e || !t ? .enrichmentRestricted || !n || n === On) return;
                On = n;
                let r = t.enrichmentAvailable,
                    i = r ? r.company.length + r.fields.length + +!!r.people : 0;
                ae.track(`paid_preview_seen`, {
                    surface: `website_report`,
                    locked_field_count: i,
                    plan: le.value ? ? `Free`
                })
            });

            function kn() {
                ae.track(`paid_preview_upgrade_clicked`, {
                    surface: `website_report`,
                    plan: le.value ? ? `Free`
                }), er.value = !0
            }
            let An = Pt(() => q.value ? V.value : void 0),
                {
                    watching: jn,
                    pending: Mn,
                    feedback: Nn,
                    checkFailed: Pn,
                    submit: Fn
                } = Ft(() => q.value && f.value ? V.value : void 0, () => m.value + `/workspaces/` + f.value ? .context.workspace.id + `/watchlist`),
                In = v(() => V.value === K.value && (G.value ? .row || G.value ? .monthlyHistory ? .length) ? V.value : void 0),
                {
                    data: Ln,
                    error: Rn,
                    status: zn,
                    refresh: Bn
                } = ([r, d] = Ce(async () => p(() => [Sn.value, `report-advisories`, In.value].join(`/`), async (e, {
                    signal: t
                }) => {
                    let n = In.value;
                    if (!n) return null;
                    let r = await _(m.value + `/workspaces/` + f.value ? .context.workspace.id + `/watchlist/advisories`, {
                        query: {
                            site: n,
                            mode: `lookup`
                        },
                        signal: t
                    });
                    if (r.site !== n) throw Error(`Site assessment unavailable`);
                    return r
                }, `$jG7WioLRRA`)), r = await r, d(), r),
                Vn = v(() => Ln.value && Ln.value.site === In.value ? Ln.value : void 0),
                Hn = v(() => Vn.value ? .total ? {
                    path: b(`/watchlist/advisories`),
                    query: {
                        site: Vn.value.site,
                        mode: `lookup`
                    }
                } : void 0),
                Un = w(``),
                Wn = v(() => ({
                    path: b(`/lookup/history`),
                    query: {
                        website: V.value
                    }
                })),
                J = v(() => {
                    let e = G.value ? .asOf ? new Date(G.value.asOf + `T00:00:00Z`) : new Date,
                        t = Fe(ye.query, e);
                    return t && (!t.fullMonths || t.fullMonths === 1 || t.fullMonths === 3) ? t : ie(3, e)
                });

            function Gn(e) {
                return {
                    path: b(`/lead-lists`),
                    query: {
                        audience: JSON.stringify({
                            field: `Keyword`,
                            mode: `any`,
                            values: [e]
                        }),
                        source: S.value ? `hosted` : void 0,
                        ...s(J.value)
                    }
                }
            }
            let Kn = v(() => (J.value.fullMonths ? `` : `Observed in `) + Ve(J.value)),
                qn = v(() => (G.value ? .monthlyHistory ? ? []).map(e => e.period)),
                Jn = v(() => (G.value ? .monthlyHistory ? ? []).filter(e => J.value.start <= e.period && e.period <= J.value.end)),
                Yn = new Map(be.map(e => [e.name, e.categories])),
                Xn = v(() => {
                    let e = J.value;
                    if (!e.fullMonths) return Ye(Jn.value, e => Yn.get(e) ? ? []);
                    if (e.fullMonths !== 3) return Object.entries(G.value ? .oneMonthEvidence ? ? {}).map(([t, n]) => ({
                        name: t,
                        categories: n.categories.length ? n.categories : Yn.get(t) ? ? [],
                        versions: n.versions,
                        confirmed: n.lastSeen,
                        paths: n.paths,
                        history: (G.value ? .sightings ? .[t] ? ? []).filter(t => e.start <= t.period && t.period <= e.end)
                    })).sort((e, t) => e.name.localeCompare(t.name))
                }),
                Zn = v(() => G.value ? Xn.value ? ? de({ ...G.value,
                    hostname: V.value ? ? ``,
                    row: G.value.row ? ? void 0
                }).stack : []),
                Qn = _t(() => Zn.value.filter(e => e.versions.length).map(e => e.name));
            Ee(() => {
                ue.report.value = q.value && !H.value ? {
                    website: K.value,
                    observation: `Observed ` + Ve(J.value),
                    detections: Zn.value.map(({
                        name: e,
                        categories: t
                    }) => ({
                        name: e,
                        categories: t
                    }))
                } : void 0
            }), ve(() => {
                ue.report.value = void 0
            });
            let $n = v(() => J.value.fullMonths ? J.value.fullMonths === 1 && G.value ? .oneMonthEvidence === null ? `No observations in this period.` : G.value ? .row ? void 0 : `No technologies recorded in the current period.` : G.value ? .fullHistory === !1 && G.value.historyStart && J.value.start < G.value.historyStart ? `Free includes the last 12 months.` : Jn.value.length ? `No technologies detected in this period.` : `No observations in this period.`),
                er = w(!1);

            function tr(e) {
                return xe.push({
                    path: ye.path,
                    query: { ...ye.query,
                        ...s(e)
                    }
                })
            }
            let nr = at();
            F(nr, e => {
                e === `bulk` && Oe({
                    dedupe: `defer`
                })
            });
            let rr = v(() => ({
                path: b(`/lookup`),
                state: {
                    lookupForm: { ...jr(``),
                        autofocus: !0
                    }
                }
            }));
            te(() => ({
                title: L.value ? `Bulk lookup results` : q.value ? V.value + ` · Website report` : `Website lookup`
            }));
            let ir = v(() => {
                    let e = f.value ? .context;
                    return e && !ne ? yt(m.value, e) : ``
                }),
                ar = w([]);

            function or(e) {
                try {
                    let t = localStorage.getItem(e);
                    if (!t) return [];
                    let n = JSON.parse(t);
                    return Array.isArray(n) ? n.flatMap(e => {
                        let t = typeof e == `string` ? e : e ? .host;
                        return typeof t != `string` || Ke(t) !== t ? [] : [{
                            host: t,
                            time: typeof e ? .time == `string` && Et(e.time) ? e.time : void 0,
                            technologies: Number.isInteger(e ? .technologies) && e.technologies > 0 ? e.technologies : void 0
                        }]
                    }).slice(0, 20) : []
                } catch {
                    return ar.value
                }
            }
            F(ir, e => {
                ar.value = [], e && (ar.value = or(e))
            }, {
                immediate: !0,
                flush: `sync`
            });

            function sr(e, t, n) {
                if (e && e === ir.value) {
                    ar.value = [{
                        host: t,
                        time: new Date().toISOString(),
                        technologies: n
                    }, ...or(e).filter(e => e.host !== t)].slice(0, 20);
                    try {
                        localStorage.setItem(e, JSON.stringify(ar.value))
                    } catch {}
                }
            }
            let cr = Pe(`lookups`),
                lr = Pe(`alerts`),
                ur = w(!1),
                dr = v(() => P.value ? !P.value.usage.enabled : cr.value),
                fr = vt(`lookup-history`, () => ar.value.length || ye.query.tab === `bulk` ? !0 : P.value ? P.value.jobs.length > 0 || P.value.usage.enabled : !Te.value && void 0, () => le.value && !cr.value),
                pr = [{
                    host: `gymshark.com`,
                    kind: `Fitness apparel`
                }, {
                    host: `glossier.com`,
                    kind: `Beauty brand`
                }, {
                    host: `headspace.com`,
                    kind: `Meditation app`
                }, {
                    host: `patagonia.com`,
                    kind: `Outdoor clothing`
                }],
                mr = v(() => !fr.value && dr.value && !ne),
                hr = v(() => !fr.value && !mr.value && !P.value && !Te.value),
                gr = v(() => bt(f.value ? .email)),
                _r = v(() => [...gr.value ? [{
                    host: gr.value,
                    kind: `Your website`
                }] : [], ...pr]),
                vr = v(() => mr.value || hr.value ? [] : [gr.value || pr[0].host]),
                yr, br, xr = w(!1),
                Y = `none`,
                Sr = v(() => !!f.value && !ne),
                X = w(``),
                Cr = w(!1),
                Z = w(!1),
                Q = w(),
                $, wr;

            function Tr() {
                $ ? .abort(), $ = void 0, wr !== void 0 && (clearTimeout(wr), wr = void 0), Cr.value = !1, Z.value = !1, Q.value = void 0, X.value = ``
            }

            function Er() {
                br ? .abort(), br = void 0, xr.value = !1
            }

            function Dr() {
                yr ? .abort(), Er(), Tr(), Y = `none`, H.value = ``
            }
            async function Or(e, t) {
                let n = await Cn(e, t, Y === `none` ? void 0 : {
                    includeHistory: !0,
                    historyMonths: Y === `all` ? `all` : hn
                });
                if (t.aborted) return !1;
                let r = n.report;
                return r.row || r.monthlyHistory ? .length ? (sr(ir.value, e, r.row && de({ ...r,
                    hostname: e,
                    row: r.row
                }).stack.length || void 0), G.value = r, K.value = e, Un.value = n.checkedAt, xn.value = ``, Y = r.historyScope === `recent` ? `none` : r.historyScope === `window` ? `window` : `all`, V.value !== e && (Mr(e), await xe.push({
                    path: b(`/lookup`),
                    query: {
                        website: e
                    }
                })), r.historyScope === `recent` && Nr(e, hn), !0) : !1
            }

            function kr(e, t, n = 0, r = 0) {
                wr = setTimeout(async () => {
                    if (wr = void 0, !(t.signal.aborted || $ !== t)) try {
                        let r = await Tn(e, t.signal);
                        if (t.signal.aborted || $ !== t) return;
                        if (r.state === `complete`) {
                            Z.value = !1;
                            let n = await Or(e, t.signal);
                            if (t.signal.aborted || $ !== t) return;
                            Q.value = n ? {
                                variant: `success`,
                                message: `Updated with a fresh check.`
                            } : {
                                variant: `info`,
                                message: `Checked ${e}, but no technologies were detected.`
                            }, !n && !V.value && (U.value = Q.value.message);
                            return
                        }
                        if (r.state === `failed`) {
                            Z.value = !1, Q.value = {
                                variant: `warning`,
                                message: `Could not complete a fresh check for ${e}.`
                            }, V.value || (U.value = Q.value.message);
                            return
                        }
                        if (r.state === `pending` && n + 1 < _n) {
                            kr(e, t, n + 1, 0);
                            return
                        }
                        Z.value = !1, Q.value = {
                            variant: `info`,
                            message: `Still checking ${e}. We’ll email you the results when ready.`
                        }
                    } catch {
                        if (t.signal.aborted || $ !== t) return;
                        r + 1 < 3 && n + 1 < _n ? kr(e, t, n + 1, r + 1) : Z.value = !1
                    }
                }, gn)
            }
            async function Ar(e) {
                if (!e || Cr.value || !Sr.value) return;
                Tr();
                let t = new AbortController;
                $ = t, X.value = e, Cr.value = !0;
                try {
                    let n = await wn(e, t.signal);
                    if (t.signal.aborted || $ !== t) return;
                    if (n.state === `complete`) {
                        let n = await Or(e, t.signal);
                        if (t.signal.aborted || $ !== t) return;
                        Q.value = n ? {
                            variant: `success`,
                            message: `Updated with today’s check.`
                        } : {
                            variant: `info`,
                            message: `Checked ${e} today, and no technologies were detected.`
                        };
                        return
                    }
                    if (n.queued || n.state === `pending`) {
                        Z.value = !0, Q.value = {
                            variant: `info`,
                            message: `Checking ${e} now. This report will update when ready, and we’ll email you the results.`
                        }, kr(e, t);
                        return
                    }
                    Q.value = {
                        variant: `warning`,
                        message: `Live checks are temporarily unavailable. Try again later.`
                    }
                } catch (e) {
                    if (t.signal.aborted || $ !== t) return;
                    let n = e,
                        r = n.data ? .data ? .retryAt ? ? n.data ? .retryAt,
                        i = n.data ? .data ? ? n.data,
                        a = r || n.status === 429 ? `warning` : `error`,
                        o = r ? `Fresh check limit reached. Try again after ${new Date(r).toLocaleString()}.` : a === `warning` ? `Fresh check limit reached. Try again later.` : i ? .error || `Could not start a fresh check. Try again.`;
                    i ? .reference && (o += ` For help, contact support with reference ` + i.reference + `.`), Q.value = {
                        variant: a,
                        message: o
                    }
                } finally {
                    $ === t && (Cr.value = !1)
                }
            }
            je(Dr), ve(Dr);

            function jr(e) {
                return {
                    scope: Sn.value,
                    host: e
                }
            }

            function Mr(e) {
                history.replaceState({ ...history.state,
                    lookupForm: jr(e)
                }, ``)
            }
            async function Nr(e, t) {
                if (e !== K.value || t === `all` && Y === `all` || t !== `all` && Y !== `none`) return;
                Er();
                let n = new AbortController;
                br = n, xr.value = !0;
                try {
                    let r = await Cn(e, n.signal, {
                        includeHistory: !0,
                        historyMonths: t
                    });
                    if (n.signal.aborted || K.value !== e || !G.value) return;
                    G.value = { ...G.value,
                        monthlyHistory: r.report.monthlyHistory ? ? G.value.monthlyHistory,
                        sightings: r.report.sightings ? ? G.value.sightings,
                        historyScope: r.report.historyScope ? ? `all`,
                        fullHistory: r.report.fullHistory ? ? G.value.fullHistory,
                        historyStart: r.report.historyStart ? ? G.value.historyStart,
                        hasOlderHistory: r.report.hasOlderHistory ? ? G.value.hasOlderHistory
                    }, r.checkedAt && (Un.value = r.checkedAt), Y = r.report.historyScope === `window` ? `window` : `all`
                } catch {} finally {
                    br === n && (br = void 0, xr.value = !1)
                }
            }

            function Pr(e) {
                G.value ? .fullHistory !== !1 && (e === `5` || e === `All`) && K.value && Y !== `all` && Nr(K.value, `all`)
            }
            F(J, e => {
                !e.fullMonths && K.value && Y === `none` && Nr(K.value, hn)
            });
            async function Fr(e, t = !1) {
                if (ce.clear(`lookup`), H.value === e) return;
                Dr();
                let n = new AbortController;
                yr = n, H.value = vn.value = e, U.value = ``, W.value = void 0, bn.value = ``;
                let r = ir.value;
                if (!f.value ? .context.workspace.id) {
                    Dr();
                    return
                }
                let i = V.value === e && !J.value.fullMonths;
                try {
                    let a = await Cn(e, n.signal, i ? {
                        includeHistory: !0,
                        historyMonths: `all`
                    } : void 0);
                    if (n.signal.aborted || !a.report.row && !a.report.monthlyHistory ? .length && a.report.historyScope === `recent` && (a = await Cn(e, n.signal, {
                            includeHistory: !0,
                            historyMonths: hn
                        }), n.signal.aborted)) return;
                    let o = a.report;
                    if (sr(r, e, o.row && de({ ...o,
                            hostname: e,
                            row: o.row
                        }).stack.length || void 0), Un.value = a.checkedAt, Y = o.historyScope === `recent` ? `none` : o.historyScope === `window` ? `window` : `all`, o.row || o.monthlyHistory ? .length) {
                        if (G.value = o, K.value = e, V.value !== e && (Mr(e), await xe.push({
                                path: b(`/lookup`),
                                query: {
                                    website: e
                                }
                            })), o.historyScope === `recent` && Nr(e, hn), o.refreshPending && Sr.value) {
                            let t = new AbortController;
                            $ = t, X.value = e, Z.value = !0, Q.value = {
                                variant: `info`,
                                message: `Checking ${e} now. This report will update when ready.`
                            }, kr(e, t)
                        }
                        return
                    }
                    if (U.value = `We don’t have recent technology data for ${e}. Check the spelling, or try the company’s main website.`, V.value === e && (xn.value = e), o.refreshPending && Sr.value) {
                        let t = new AbortController;
                        $ = t, X.value = e, Z.value = !0, Q.value = {
                            variant: `info`,
                            message: `Checking ${e} now. This report will update when ready.`
                        }, U.value = `We’re checking ${e}. We’ll email you the results.`, kr(e, t)
                    } else if (t && !ne) {
                        let t = await wn(e, n.signal);
                        if (n.signal.aborted) return;
                        if (t.state === `complete`) {
                            if (await Or(e, n.signal) || n.signal.aborted) return
                        } else if (t.queued || t.state === `pending`) {
                            U.value = `We’re checking ${e}. We’ll email you the results.`;
                            let t = new AbortController;
                            $ = t, X.value = e, Z.value = !0, kr(e, t)
                        }
                    }
                } catch (t) {
                    if (n.signal.aborted) return;
                    let r = t,
                        i = r.status ? ? r.statusCode,
                        a = r.data ? .data ? .retryAt ? ? r.data ? .retryAt,
                        o = r.data ? .data ? ? r.data,
                        s = i === 504 || o ? .code === `timeout`,
                        c = i === 503 || i === 502 || o ? .code === `unavailable`;
                    W.value = a || i === 429 ? `warning` : `error`, W.value === `warning` ? ce.remember(`lookup-limit`, a) : (s || c) && ce.remember(`lookup-temporary`), o ? .code === `verification` ? U.value = o.error || `Please try again.` : a ? U.value = `Lookup rate limit reached. Try again after ${new Date(a).toLocaleString()}.` : W.value === `warning` ? U.value = `Lookup rate limit reached. Try again later.` : s ? U.value = `Website lookup timed out. Our data service is temporarily busy—try again in a moment.` : c ? U.value = `Website lookup is temporarily unavailable. Try again in a moment.` : i === 400 && o ? .error ? U.value = o.error : U.value = `Could not load this website. Try again.`, o ? .reference && (U.value += ` For help, contact support with reference ` + o.reference + `.`), bn.value = s || c || W.value === `error` && i !== 400 && o ? .code !== `verification` ? e : ``
                } finally {
                    yr === n && (H.value = ``)
                }
                V.value === e && xn.value !== e && !n.signal.aborted && await xe.replace({
                    path: b(`/lookup`),
                    state: {
                        lookupForm: { ...jr(e),
                            feedback: U.value,
                            issue: W.value,
                            retryHost: bn.value
                        }
                    }
                })
            }
            return F([Sn, V, L], ([e, t, n], r) => {
                if (e === r ? .[0] && t && t === K.value && !n) return;
                Dr(), U.value = ``, W.value = void 0, bn.value = ``, G.value = void 0, Un.value = ``, K.value = ``, xn.value = ``;
                let i = history.state ? .lookupForm;
                yn.value = !t && !n && i ? .scope === e && i ? .autofocus === !0, vn.value = t ? ? (i ? .scope === e ? i.host : ``), t && !n && f.value ? Fr(t) : !n && i ? .scope === e && (U.value = i.feedback ? ? ``, W.value = i.issue, bn.value = i.retryHost ? ? ``)
            }, {
                immediate: !0
            }), (e, r) => (M(), C(`div`, tn, [T(L) ? (M(), O(At, {
                key: 0,
                title: T(R) ? T(dt)(T(R).job, `website`) : `Bulk lookup results`,
                wide: ``
            }, He({
                action: j(() => [k(Me, null, {
                    default: j(() => [D(B, {
                        custom: ``,
                        to: T(rr)
                    }, {
                        default: j(({
                            href: e,
                            navigate: t
                        }) => [k(ke, {
                            href: e,
                            variant: `secondary`,
                            onClick: t
                        }, {
                            default: j(() => [k(N, {
                                name: `search`
                            }), r[22] || = x(`Look up another website`, -1)]),
                            _: 1
                        }, 8, [`href`, `onClick`])]),
                        _: 1
                    }, 8, [`to`]), T(R) && !T(Je) && !T(R).results ? (M(), u(B, {
                        key: 0,
                        to: {
                            path: T(b)(`/lookup`),
                            query: {
                                tab: `bulk`
                            }
                        },
                        custom: ``
                    }, {
                        default: j(({
                            href: e,
                            navigate: t
                        }) => [k(ke, {
                            href: e,
                            variant: `secondary`,
                            onClick: t
                        }, {
                            default: j(() => [k(N, {
                                name: `history`
                            }), r[23] || = x(`Recent lookups`, -1)]),
                            _: 1
                        }, 8, [`href`, `onClick`])]),
                        _: 1
                    }, 8, [`to`])) : g(``, !0)]),
                    _: 1
                })]),
                default: j(() => [!T(R) && !T(Je) ? (M(), O(h, {
                    key: 0,
                    label: `Loading lookup results…`
                })) : g(``, !0), T(Je) ? (M(), O(we, {
                    key: 1,
                    variant: `error`,
                    role: `alert`,
                    message: `Could not load this lookup.`
                }, {
                    action: j(() => [k(z, {
                        disabled: T(Ge),
                        pending: T(I) === `refresh`,
                        onClick: Xt
                    }, {
                        default: j(() => [...r[24] || = [x(`Retry`, -1)]]),
                        _: 1
                    }, 8, [`disabled`, `pending`])]),
                    _: 1
                })) : g(``, !0), T(ze) ? (M(), O(we, {
                    key: 2,
                    variant: `error`,
                    role: `alert`,
                    message: T(ze)
                }, null, 8, [`message`])) : g(``, !0), T(R) && !T(Je) ? (M(), C(l, {
                    key: 3
                }, [T(R).results ? (M(), C(l, {
                    key: 0
                }, [k(ft, {
                    parts: T(Wt),
                    columns: T(Rt),
                    visible: T(zt),
                    onApply: T(Bt),
                    total: T(R).source ? .total ? ? T(R).job.sites,
                    unit: T(R).source && (T(R).source.headers.length > 1 || T(R).source.total !== T(R).job.sites) ? `row` : `website`,
                    filtered: T(Ct),
                    xlsx: T(Qt),
                    onTarget: r[1] || = e => Vt.value = e,
                    busy: T(Ge) || T(Mt) || !!T(Nt),
                    downloading: T(I) === `download`,
                    onDownload: r[2] || = e => $t(`zip`),
                    onXlsx: r[3] || = e => $t(`xlsx`)
                }, null, 8, [`parts`, `columns`, `visible`, `onApply`, `total`, `unit`, `filtered`, `xlsx`, `busy`, `downloading`]), T(Nt) ? (M(), O(we, {
                    key: 0,
                    variant: `error`,
                    message: T(Nt)
                }, {
                    action: j(() => [k(z, {
                        onClick: T(Lt)
                    }, {
                        default: j(() => [...r[25] || = [x(`Retry`, -1)]]),
                        _: 1
                    }, 8, [`onClick`])]),
                    _: 1
                }, 8, [`message`])) : g(``, !0), k(ee, {
                    label: `Bulk lookup results`,
                    rows: T(Ht),
                    columns: T(zt),
                    "fill-last-column": ``,
                    loading: T(Mt) && !T(Ht).length,
                    refreshing: T(Mt) && !!T(Ht).length,
                    "loading-rows": 10,
                    failed: !!T(Nt),
                    "scroll-controls": !!T(Vt),
                    "scroll-controls-target": T(Vt)
                }, {
                    header: j(({
                        column: e
                    }) => [e.kind === `identity` ? (M(), O(mt, {
                        key: 0,
                        modelValue: T(Ze),
                        "onUpdate:modelValue": r[4] || = e => Qe(Ze) ? Ze.value = e : null,
                        label: e.label,
                        target: `Website`
                    }, null, 8, [`modelValue`, `label`])) : e.kind === `status` ? (M(), O(mt, {
                        key: 1,
                        modelValue: T($e),
                        "onUpdate:modelValue": r[5] || = e => Qe($e) ? $e.value = e : null,
                        label: e.label,
                        options: [`success`, `error`]
                    }, null, 8, [`modelValue`, `label`])) : (M(), C(l, {
                        key: 2
                    }, [x(i(e.label), 1)], 64))]),
                    cell: j(({
                        row: e,
                        column: t
                    }) => [t.kind === `identity` && e.cells.host ? (M(), u(B, {
                        key: 0,
                        class: `ui-data-link`,
                        to: {
                            path: T(b)(`/lookup`),
                            query: {
                                website: String(e.cells.host)
                            }
                        },
                        "aria-label": String(e.cells[t.key])
                    }, {
                        default: j(() => [k(Ue, {
                            value: String(e.cells[t.key])
                        }, null, 8, [`value`])]),
                        _: 2
                    }, 1032, [`to`, `aria-label`])) : t.kind === `status` ? (M(), O(Le, {
                        key: 1,
                        tone: e.cells[t.key] === `success` ? `success` : `neutral`,
                        label: String(e.cells[t.key])
                    }, null, 8, [`tone`, `label`])) : e.cells[t.key] && (t.kind === `text` || t.kind === `category`) ? (M(), O(Zt, {
                        key: 2,
                        field: t.label,
                        category: t.kind === `category`,
                        value: String(e.cells[t.key]),
                        hostname: String(e.cells.host)
                    }, null, 8, [`field`, `category`, `value`, `hostname`])) : e.cells[t.key] ? (M(), O(re, {
                        key: 3,
                        value: String(e.cells[t.key]),
                        field: t.label,
                        hostname: `Row ` + (Number(e.id) + 1)
                    }, null, 8, [`value`, `field`, `hostname`])) : (M(), C(`span`, nn))]),
                    _: 1
                }, 8, [`rows`, `columns`, `loading`, `refreshing`, `failed`, `scroll-controls`, `scroll-controls-target`]), !T(Nt) && T(Ut) !== void 0 ? (M(), O(c, {
                    key: 1,
                    page: T(ht),
                    range: {
                        total: T(Ut),
                        offset: T(et),
                        shown: T(Ht).length
                    },
                    "show-summary": T(Ct),
                    "item-label": (T(Ct) ? `matching ` : ``) + (T(Ut) === 1 ? `row` : `rows`),
                    disabled: T(Mt),
                    onChange: r[6] || = e => T(It)(e - T(ht), T(Ht).length)
                }, null, 8, [`page`, `range`, `show-summary`, `item-label`, `disabled`])) : g(``, !0)], 64)) : (M(), C(`div`, rn, [E(`p`, an, i(T(R).job.position ? T(R).job.position.toLocaleString() + ` of ` + ge(T(R).job.sites, `website`) + ` checked` : ge(T(R).job.sites, `website`) + ` queued`), 1), T(R).job.position ? (M(), C(`progress`, {
                    key: 0,
                    "aria-label": `Website lookup progress`,
                    value: T(R).job.position,
                    max: T(R).job.sites
                }, null, 8, on)) : g(``, !0)]))], 64)) : g(``, !0)]),
                _: 2
            }, [T(R) ? {
                name: `title-action`,
                fn: j(() => [(M(), O(ct, {
                    key: T(R).job.id,
                    endpoint: T(A),
                    job: T(R).job,
                    title: T(dt)(T(R).job, `website`),
                    onRenamed: r[0] || = e => Gt(T(R).job.id, e)
                }, null, 8, [`endpoint`, `job`, `title`]))]),
                key: `0`
            } : void 0]), 1032, [`title`])) : T(V) && T(xn) === T(V) ? (M(), O(At, {
                key: 1,
                title: T(V),
                wide: ``
            }, {
                action: j(() => [D(B, {
                    custom: ``,
                    to: T(rr)
                }, {
                    default: j(({
                        href: e,
                        navigate: t
                    }) => [k(ke, {
                        href: e,
                        variant: `secondary`,
                        onClick: t
                    }, {
                        default: j(() => [k(N, {
                            name: `search`
                        }), r[26] || = x(`Look up another website`, -1)]),
                        _: 1
                    }, 8, [`href`, `onClick`])]),
                    _: 1
                }, 8, [`to`])]),
                default: j(() => [k(y, null, {
                    default: j(() => [k(n, {
                        centered: ``,
                        icon: `search`,
                        title: T(Z) && T(X) === T(V) ? `Checking ` + T(V) : `No recent technology data`,
                        description: T(Q) && T(X) === T(V) ? T(Q).message : T(U)
                    }, He({
                        _: 2
                    }, [T(Sr) && !(T(Z) && T(X) === T(V)) ? {
                        name: `action`,
                        fn: j(() => [k(z, {
                            pending: T(Cr),
                            onClick: r[7] || = e => Ar(T(V))
                        }, {
                            default: j(() => [k(N, {
                                name: `arrows-clockwise`
                            }), r[27] || = x(`Check this website`, -1)]),
                            _: 1
                        }, 8, [`pending`])]),
                        key: `0`
                    } : void 0]), 1032, [`title`, `description`])]),
                    _: 1
                })]),
                _: 1
            }, 8, [`title`])) : T(V) && (T(V) === T(K) || T(H) === T(V)) ? (M(), O(me, {
                key: 2,
                lifecycle: T(Qn),
                hostname: T(V),
                "selected-stack": T(Xn),
                "period-label": T(Kn),
                "empty-stack-label": T($n),
                "advisory-report": T(Vn),
                "advisory-pending": T(zn) === `pending`,
                "advisory-error": !!T(Rn),
                "history-pending": T(xr),
                "full-history": T(G) ? .fullHistory,
                "history-start": T(G) ? .historyStart,
                "has-older-history": T(G) ? .hasOlderHistory,
                onRetryAdvisories: r[12] || = e => T(Bn)(),
                onHistoryRange: Pr,
                onUpgrade: kn,
                subdomains: T(An) ? .hosts,
                "monthly-history": T(G) ? .monthlyHistory,
                "subdomain-root": T(An) ? .domain,
                company: T(G) ? .company,
                "revenue-source": T(G) ? .revenueSource,
                "checked-at": T(Un),
                "technology-evidence": T(G) ? .technologyEvidence,
                "enrichment-restricted": T(G) ? .enrichmentRestricted,
                "enrichment-available": T(G) ? .enrichmentAvailable,
                people: T(G) ? .people,
                sightings: T(G) ? .sightings,
                label: T(G) ? .label,
                fields: T(G) ? .fields,
                row: T(G) ? .row ? ? void 0
            }, He({
                allowances: j(() => [k(xt, {
                    surface: `website_report`,
                    quiet: ``
                })]),
                keyword: j(({
                    keyword: e
                }) => [D(B, {
                    class: `ui-link`,
                    to: Gn(e),
                    "aria-label": `Find websites matching ‘` + e + `’`
                }, {
                    default: j(() => [x(i(e), 1)]),
                    _: 2
                }, 1032, [`to`, `aria-label`])]),
                category: j(({
                    category: e
                }) => [T(Ie).includes(e) ? (M(), u(B, {
                    key: 0,
                    class: `ui-category-value ui-link`,
                    to: T(b)(T(De)(e))
                }, {
                    default: j(() => [x(i(e), 1)]),
                    _: 2
                }, 1032, [`to`])) : (M(), C(`span`, sn, i(e), 1))]),
                action: j(() => [T(f) ? (M(), C(l, {
                    key: 0
                }, [T(jn) ? (M(), u(B, {
                    key: 0,
                    custom: ``,
                    to: {
                        path: T(b)(`/watchlist/websites`),
                        query: {
                            site: T(V)
                        }
                    }
                }, {
                    default: j(({
                        href: e,
                        navigate: t
                    }) => [k(ke, {
                        href: e,
                        variant: `secondary`,
                        onClick: t
                    }, {
                        default: j(() => [k(N, {
                            name: `check`
                        }), r[29] || = x(`Watching`, -1)]),
                        _: 1
                    }, 8, [`href`, `onClick`])]),
                    _: 1
                }, 8, [`to`])) : T(lr) && !T(Pn) ? (M(), O(z, {
                    key: 1,
                    variant: `secondary`,
                    "aria-haspopup": `dialog`,
                    disabled: !T(q),
                    onClick: r[8] || = e => ur.value = !0
                }, {
                    default: j(() => [k(N, {
                        name: `lock`
                    }), r[30] || = x(`Add to Watchlist `, -1)]),
                    _: 1
                }, 8, [`disabled`])) : (M(), O(z, {
                    key: 2,
                    disabled: !T(q),
                    pending: T(Mn),
                    onClick: T(Fn)
                }, {
                    default: j(() => [k(N, {
                        name: T(Pn) ? `history` : `plus`
                    }, null, 8, [`name`]), x(i(T(Pn) ? `Retry Watchlist check` : `Add to Watchlist`), 1)]),
                    _: 1
                }, 8, [`disabled`, `pending`, `onClick`]))], 64)) : g(``, !0), D(B, {
                    custom: ``,
                    to: T(rr)
                }, {
                    default: j(({
                        href: e,
                        navigate: t
                    }) => [k(ke, {
                        class: `ui-wide-only`,
                        href: e,
                        variant: `secondary`,
                        onClick: t
                    }, {
                        default: j(() => [k(N, {
                            name: `search`
                        }), r[31] || = x(`Look up another website`, -1)]),
                        _: 1
                    }, 8, [`href`, `onClick`])]),
                    _: 1
                }, 8, [`to`])]),
                subdomain: j(({
                    host: e,
                    prefix: t,
                    suffix: n
                }) => [D(B, {
                    custom: ``,
                    to: {
                        path: T(b)(`/lookup`),
                        query: {
                            website: e,
                            source: T(S) ? `hosted` : void 0
                        }
                    }
                }, {
                    default: j(({
                        href: e,
                        navigate: r
                    }) => [k(en, {
                        href: e,
                        prefix: t,
                        suffix: n,
                        onClick: r
                    }, null, 8, [`href`, `prefix`, `suffix`, `onClick`])]),
                    _: 2
                }, 1032, [`to`])]),
                "explore-subdomains": j(() => [T(An) ? (M(), u(B, {
                    key: 0,
                    class: `ui-link`,
                    to: {
                        path: T(b)(`/lead-lists`),
                        query: {
                            audience: T(An).audience,
                            snapshot: T(An).snapshot,
                            source: T(S) ? `hosted` : void 0
                        }
                    }
                }, {
                    default: j(() => [x(i(T(An).listLabel), 1)]),
                    _: 1
                }, 8, [`to`])) : g(``, !0)]),
                freshness: j(({
                    lastObserved: e
                }) => [T(Sr) && T(V) === T(K) && (T(Z) && T(X) === T(V) || !T(G) ? .row || T(t)(e, T(G) ? .asOf)) ? (M(), O(z, {
                    key: 0,
                    variant: `secondary`,
                    size: `compact`,
                    pending: T(Cr),
                    disabled: T(Z),
                    onClick: r[9] || = e => Ar(T(V))
                }, {
                    default: j(() => [k(N, {
                        name: `arrows-clockwise`
                    }), x(i(T(Z) ? `Checking…` : `Refresh`), 1)]),
                    _: 1
                }, 8, [`pending`, `disabled`])) : g(``, !0)]),
                period: j(() => [k(kt, {
                    range: T(J),
                    "available-months": T(qn),
                    "full-history": T(G) ? .fullHistory,
                    "min-month": T(G) ? .historyStart,
                    onChange: tr,
                    onUpgrade: r[11] || = e => er.value = !0
                }, null, 8, [`range`, `available-months`, `full-history`, `min-month`])]),
                "history-link": j(() => [D(B, {
                    class: `ui-link`,
                    to: T(Wn)
                }, {
                    default: j(() => [...r[33] || = [x(`View history`, -1)]]),
                    _: 1
                }, 8, [`to`])]),
                _: 2
            }, [T(In) ? {
                name: `advisory-action`,
                fn: j(() => [T(Hn) ? (M(), u(B, {
                    key: 0,
                    class: `ui-link`,
                    to: T(Hn)
                }, {
                    default: j(() => [...r[28] || = [x(`View advisory details`, -1)]]),
                    _: 1
                }, 8, [`to`])) : g(``, !0)]),
                key: `0`
            } : void 0, T(q) && T(Nn) ? {
                name: `feedback`,
                fn: j(() => [k(we, {
                    presentation: `inline`,
                    variant: T(Nn).variant,
                    role: T(Nn).variant === `error` ? `alert` : `status`,
                    message: T(Nn).message
                }, null, 8, [`variant`, `role`, `message`])]),
                key: `1`
            } : void 0, T(Q) && T(X) === T(V) ? {
                name: `refresh-feedback`,
                fn: j(() => [k(we, {
                    presentation: `inline`,
                    variant: T(Q).variant,
                    role: T(Q).variant === `error` ? `alert` : `status`,
                    message: T(Q).message
                }, null, 8, [`variant`, `role`, `message`])]),
                key: `2`
            } : void 0, T(Sr) && T(V) === T(K) && !T(G) ? .row && T(J).fullMonths && !(T(Z) && T(X) === T(V)) ? {
                name: `empty-stack-action`,
                fn: j(() => [k(z, {
                    variant: `secondary`,
                    size: `compact`,
                    pending: T(Cr),
                    onClick: r[10] || = e => Ar(T(V))
                }, {
                    default: j(() => [k(N, {
                        name: `arrows-clockwise`
                    }), r[32] || = x(`Run a fresh check`, -1)]),
                    _: 1
                }, 8, [`pending`])]),
                key: `3`
            } : void 0, T(f) && T(q) ? {
                name: `table-footer`,
                fn: j(() => [k(z, {
                    variant: `secondary`,
                    size: `compact`,
                    onClick: fe
                }, {
                    default: j(() => [...r[34] || = [x(`Report an issue`, -1)]]),
                    _: 1
                })]),
                key: `4`
            } : void 0]), 1032, `lifecycle.hostname.selected-stack.period-label.empty-stack-label.advisory-report.advisory-pending.advisory-error.history-pending.full-history.history-start.has-older-history.subdomains.monthly-history.subdomain-root.company.revenue-source.checked-at.technology-evidence.enrichment-restricted.enrichment-available.people.sightings.label.fields.row`.split(`.`))) : (M(), O(At, {
                key: 3,
                mode: T(nr),
                "onUpdate:mode": r[19] || = e => Qe(nr) ? nr.value = e : null,
                title: `Website lookup`,
                "aside-label": T(mr) ? `Example lookups` : `Recent lookups`,
                modes: {
                    label: `Lookup type`,
                    single: `One website`,
                    bulk: `Many websites`
                }
            }, He({
                intro: j(() => [r[35] || = E(`p`, {
                    class: `ui-page-intro`
                }, `See which technologies a website uses. Search by domain or company name.`, -1)]),
                single: j(() => [k(Yt, {
                    modelValue: T(vn),
                    "onUpdate:modelValue": [r[13] || = e => Qe(vn) ? vn.value = e : null, r[14] || = e => {
                        U.value = ``, bn.value = ``, Tr()
                    }],
                    autofocus: T(yn),
                    action: `Look up`,
                    placeholder: `example.com or Acme`,
                    pending: !!T(H),
                    "search-companies": T(f) ? En : void 0,
                    onSubmit: r[15] || = e => Fr(e, !0)
                }, null, 8, [`modelValue`, `autofocus`, `pending`, `search-companies`]), E(`span`, cn, i(T(H) ? `Looking up ${T(H)}…` : ``), 1), T(U) && T(W) ? (M(), O(we, {
                    key: 0,
                    variant: T(W),
                    role: `alert`,
                    message: T(U)
                }, He({
                    _: 2
                }, [T(bn) && !T(H) ? {
                    name: `action`,
                    fn: j(() => [k(z, {
                        variant: `secondary`,
                        onClick: r[16] || = e => Fr(T(bn), !0)
                    }, {
                        default: j(() => [...r[36] || = [x(`Try again`, -1)]]),
                        _: 1
                    })]),
                    key: `0`
                } : void 0]), 1032, [`variant`, `message`])) : T(U) ? (M(), O(n, {
                    key: 1,
                    compact: ``,
                    title: T(U)
                }, null, 8, [`title`])) : g(``, !0), !T(ar).length && !T(ne) && T(vr).length ? (M(), C(`div`, ln, [r[37] || = E(`span`, null, `Try`, -1), (M(!0), C(l, null, We(T(vr), e => (M(), O(z, {
                    key: e,
                    variant: `outlined`,
                    size: `compact`,
                    disabled: !!T(H),
                    onClick: t => Fr(e, !0)
                }, {
                    default: j(() => [x(i(e), 1)]),
                    _: 2
                }, 1032, [`disabled`, `onClick`]))), 128))])) : g(``, !0)]),
                bulk: j(() => [r[39] || = E(`h2`, {
                    class: `ui-sr-only`
                }, `Bulk website lookup`, -1), !T(P) && !T(Te) && !T(dr) ? (M(), O(h, {
                    key: 0,
                    label: `Checking bulk lookup allowance…`
                })) : g(``, !0), T(P) || T(dr) ? (M(), C(`div`, un, [T(P) && !T(dr) ? (M(), O(st, {
                    request: T(_),
                    "resolve-companies": T(le) && T(le) !== `Free` ? Dn : void 0,
                    key: T(A),
                    kind: `website`,
                    endpoint: T(A),
                    usage: T(P).usage,
                    onSubmitted: Jt,
                    onRefresh: r[17] || = e => T(Oe)()
                }, null, 8, [`request`, `resolve-companies`, `endpoint`, `usage`])) : (M(), O(wt, {
                    key: 1,
                    benefit: `See which technologies a list of websites uses and download the results as CSV and JSON.`,
                    message: `Available on paid plans.`
                }, {
                    default: j(() => [k(xt, {
                        surface: `bulk_lookup`
                    })]),
                    _: 1
                }))])) : g(``, !0), T(Te) ? (M(), O(we, {
                    key: 2,
                    variant: `error`,
                    role: `alert`,
                    message: `Could not load bulk lookups.`
                }, {
                    action: j(() => [k(z, {
                        onClick: r[18] || = e => T(Oe)()
                    }, {
                        default: j(() => [...r[38] || = [x(`Retry`, -1)]]),
                        _: 1
                    })]),
                    _: 1
                })) : g(``, !0)]),
                _: 2
            }, [T(fr) || T(mr) || T(hr) ? {
                name: `aside`,
                fn: j(() => [T(hr) ? (M(), O(y, {
                    key: 0
                }, {
                    default: j(() => [k(St, {
                        label: `Loading lookups…`
                    })]),
                    _: 1
                })) : T(fr) ? (M(), O(it, {
                    key: 2,
                    label: `Recent lookups`,
                    "bulk-label": `Recent bulk lookups`,
                    bulk: T(nr) === `bulk` || !!T(ne)
                }, {
                    individual: j(() => [k(pt, {
                        items: T(ar),
                        text: e => e.host,
                        "search-label": `Search recent websites`,
                        "item-label": `websites`,
                        "empty-title": `No recent websites yet.`,
                        "empty-description": `Websites you look up are saved in this browser.`
                    }, {
                        default: j(({
                            items: e
                        }) => [E(`ul`, fn, [(M(!0), C(l, null, We(e, e => (M(), O(Ot, {
                            key: e.host
                        }, He({
                            default: j(() => [D(B, {
                                class: `ui-link`,
                                to: {
                                    path: T(b)(`/lookup`),
                                    query: {
                                        website: e.host
                                    }
                                }
                            }, {
                                default: j(() => [x(i(e.host), 1)]),
                                _: 2
                            }, 1032, [`to`])]),
                            _: 2
                        }, [e.time || e.technologies ? {
                            name: `description`,
                            fn: j(() => [e.time ? (M(), C(`time`, {
                                key: 0,
                                datetime: e.time,
                                title: `Looked up ` + T(Et)(e.time)
                            }, i(T(Dt)(e.time)), 9, pn)) : g(``, !0), e.technologies ? (M(), C(l, {
                                key: 1
                            }, [x(i(e.time ? ` · ` : ``) + i(e.technologies === 1 ? `1 technology` : e.technologies.toLocaleString() + ` technologies`), 1)], 64)) : g(``, !0)]),
                            key: `0`
                        } : void 0]), 1024))), 128))])]),
                        _: 1
                    }, 8, [`items`, `text`])]),
                    bulk: j(() => [!T(P) && !T(Te) ? (M(), O(St, {
                        key: 0,
                        label: `Loading recent bulk lookups…`
                    })) : T(P) ? (M(), O(pt, {
                        key: 1,
                        items: T(P).jobs,
                        text: e => T(dt)(e, `website`),
                        "search-label": `Search bulk lookups`,
                        "item-label": `bulk lookups`,
                        "empty-title": `No bulk lookups yet.`
                    }, {
                        default: j(({
                            items: e
                        }) => [k(lt, {
                            jobs: e
                        }, {
                            link: j(({
                                job: e,
                                title: t,
                                attrs: n
                            }) => [`originalZip` in e && e.originalZip ? (M(), C(`span`, mn, i(t), 1)) : (M(), u(B, Se({
                                key: 1
                            }, n, {
                                to: {
                                    path: T(b)(`/lookup`),
                                    query: {
                                        job: e.id
                                    }
                                }
                            }), {
                                default: j(() => [x(i(t), 1)]),
                                _: 2
                            }, 1040, [`to`]))]),
                            actions: j(({
                                job: e,
                                title: t
                            }) => [`originalZip` in e && e.originalZip ? (M(), O(z, {
                                key: 0,
                                variant: `secondary`,
                                size: `compact`,
                                disabled: T(Ge),
                                "aria-label": `Download original ZIP for ` + t,
                                title: `Download ZIP`,
                                onClick: t => $t(`zip`, e)
                            }, {
                                default: j(() => [k(N, {
                                    name: `export`
                                })]),
                                _: 1
                            }, 8, [`disabled`, `aria-label`, `onClick`])) : (M(), O(ct, {
                                key: 1,
                                "menu-title": t,
                                xlsx: (`sites` in e ? e.sites : e.total) <= T(Be),
                                endpoint: T(A),
                                job: e,
                                title: T(dt)(e, `website`),
                                onRenamed: t => Gt(e.id, t)
                            }, null, 8, [`menu-title`, `xlsx`, `endpoint`, `job`, `title`, `onRenamed`]))]),
                            _: 1
                        }, 8, [`jobs`])]),
                        _: 1
                    }, 8, [`items`, `text`])) : g(``, !0)]),
                    _: 1
                }, 8, [`bulk`])) : (M(), O(y, {
                    key: 1,
                    title: `Example lookups`
                }, {
                    default: j(() => [r[40] || = E(`p`, {
                        class: `ui-type-detail`
                    }, `Open a report to see what a lookup returns.`, -1), E(`ul`, dn, [(M(!0), C(l, null, We(T(_r), e => (M(), O(Ot, {
                        key: e.host
                    }, {
                        description: j(() => [x(i(e.kind), 1)]),
                        default: j(() => [D(B, {
                            class: `ui-link`,
                            to: {
                                path: T(b)(`/lookup`),
                                query: {
                                    website: e.host
                                }
                            }
                        }, {
                            default: j(() => [x(i(e.host), 1)]),
                            _: 2
                        }, 1032, [`to`])]),
                        _: 2
                    }, 1024))), 128))])]),
                    _: 1
                })), T(fr) ? (M(), O(y, {
                    key: 3,
                    title: `Allowance`
                }, {
                    default: j(() => [r[41] || = E(`p`, {
                        class: `ui-type-detail`
                    }, `Single website lookups are free.`, -1), T(P) ? .usage.enabled ? (M(), O(Tt, {
                        key: 0,
                        limit: T(P).usage.limit,
                        remaining: T(P).usage.remaining,
                        "resets-at": T(P).usage.resetsAt,
                        unit: `bulk lookup`
                    }, null, 8, [`limit`, `remaining`, `resets-at`])) : g(``, !0)]),
                    _: 1
                })) : g(``, !0)]),
                key: `0`
            } : void 0]), 1032, [`mode`, `aside-label`])), T(ze) ? (M(), O(we, {
                key: 4,
                variant: `error`,
                role: `alert`,
                message: T(ze)
            }, null, 8, [`message`])) : g(``, !0), k(_e, {
                open: T(er),
                "onUpdate:open": r[20] || = e => Qe(er) ? er.value = e : null,
                title: `Full observation history and downloads`,
                description: `Free includes the last 12 months of observations. Upgrade to Pro or Business to see all available history and download reports as CSV or ZIP.`
            }, {
                default: j(() => [k(xt, {
                    surface: `website_report`
                })]),
                _: 1
            }, 8, [`open`]), k(_e, {
                open: T(ur),
                "onUpdate:open": r[21] || = e => Qe(ur) ? ur.value = e : null,
                title: `Add to Watchlist`,
                description: `Hear when ` + T(V) + ` adds, removes or upgrades a technology. Watchlist isn’t included in your plan.`
            }, {
                default: j(() => [k(xt, {
                    surface: `website_report_watchlist`
                })]),
                _: 1
            }, 8, [`open`, `description`])]))
        }
    });
export {
    vn as
    default
};