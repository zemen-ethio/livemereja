//# allFunctionsCalledOnLoad
import {
    $i as e,
    $t as t,
    Aa as n,
    Ai as r,
    At as i,
    Bi as a,
    Bt as o,
    Ea as s,
    Ft as c,
    Gi as l,
    Hi as u,
    Ht as d,
    Ji as f,
    Jn as p,
    Ki as m,
    Mt as h,
    Pt as g,
    Sa as _,
    Ta as v,
    Ui as y,
    Wi as b,
    Xi as x,
    Yi as S,
    _a as C,
    _n as ee,
    aa as w,
    ba as te,
    bn as T,
    ca as E,
    da as ne,
    dt as D,
    ea as re,
    gn as O,
    jt as k,
    ki as A,
    kt as ie,
    ma as j,
    mn as ae,
    ni as M,
    pt as oe,
    qi as se,
    rn as ce,
    rt as N,
    sa as P,
    ua as F,
    vn as I,
    wa as L,
    xn as R,
    ya as z,
    yn as le,
    zi as ue,
    zt as B
} from "#entry";
import {
    t as de
} from "./DK9iR8UD.js";
import {
    a as V,
    n as fe
} from "./DYLg8g8q.js";
import {
    t as pe
} from "./B__lOzlm.js";
import {
    t as me
} from "./Bfe0eB6R.js";
import {
    t as he
} from "./NQkz3-_D.js";
import {
    t as ge
} from "./hg4n2PEi.js";
import {
    i as H,
    n as U,
    t as _e
} from "./Dch_HVX_.js";
import {
    t as W
} from "./UUdVvsW5.js";

function ve(e, t, n) {
    let r = _(``),
        i = _(``),
        a = _([0]),
        o = L(),
        s = _(!1),
        c = _(``),
        l = _(0),
        d = u(() => !!(r.value.trim() || i.value)),
        f = u(() => a.value.at(-1) ? ? 0);
    j(e, () => {
        o.value = void 0, r.value = ``, i.value = ``, a.value = [0]
    }, {
        flush: `sync`
    }), j([r, i], () => {
        a.value = [0]
    }, {
        flush: `sync`
    }), j([e, r, i, f, l], ([e, r, i, a], l, u) => {
        if (e !== l[0] || !d.value && a === 0 ? o.value = void 0 : o.value || = n ? .(), c.value = ``, s.value = !!e && (d.value || a > 0), !s.value) return;
        let f = new AbortController,
            p = setTimeout(async () => {
                try {
                    let e = await t({
                        filter: `1`,
                        prefix: r.trim(),
                        status: i,
                        offset: a
                    }, f.signal);
                    f.signal.aborted || (o.value = e)
                } catch {
                    f.signal.aborted || (c.value = o.value ? `Could not update results. Showing previous results.` : `Could not load result rows.`)
                } finally {
                    f.signal.aborted || (s.value = !1)
                }
            }, 200);
        u(() => {
            clearTimeout(p), f.abort()
        })
    }, {
        flush: `sync`
    });

    function p(e, t) {
        e < 0 && a.value.length > 1 && (a.value = a.value.slice(0, -1)), e > 0 && t > 0 && (a.value = [...a.value, f.value + t])
    }
    return {
        prefix: r,
        status: i,
        offset: f,
        pageNumber: u(() => a.value.length),
        page: o,
        active: d,
        loading: s,
        error: c,
        move: p,
        retry: () => l.value++
    }
}

function G(e, t, n) {
    let {
        session: r
    } = M(), i = u(() => `bulk-columns:` + r.value ? .context.user.id + `:` + t + (n ? `:` + n() : ``)), a = _({});
    j(i, e => {
        a.value = {};
        try {
            let t = JSON.parse(localStorage.getItem(e) || `{}`);
            t && typeof t == `object` && (a.value = t)
        } catch {}
    }, {
        immediate: !0
    });
    let o = u(() => {
        let n = e.value.filter(e => e.kind === `identity` || (a.value[e.key] ? ? e.initial));
        return t === `email` && n.sort((e, t) => Number(t.kind === `identity`) - Number(e.kind === `identity`)), n
    });

    function s(t) {
        let n = new Set(t);
        for (let t of e.value) a.value[t.key] = n.has(t.key);
        try {
            localStorage.setItem(i.value, JSON.stringify(a.value))
        } catch {}
    }
    return {
        visible: o,
        apply: s
    }
}

function ye() {
    let e = A(),
        t = r(),
        n = () => e.query.tab === `bulk` ? `bulk` : `single`,
        i = _(n());
    return j(n, e => {
        i.value = e
    }), j(i, r => {
        r !== n() && t.replace({
            path: e.path,
            query: { ...e.query,
                tab: r === `bulk` ? `bulk` : void 0
            }
        })
    }), i
}
var be = x({
        __name: `BulkResultFilter`,
        props: e({
            label: {},
            options: {},
            target: {}
        }, {
            modelValue: {
                required: !0
            },
            modelModifiers: {}
        }),
        emits: [`update:modelValue`],
        setup(e) {
            let t = ne(e, `modelValue`),
                n = F(),
                r = u(() => t.value.split(`,`).filter(Boolean));

            function i(e, n) {
                t.value = (n ? [...r.value, e] : r.value.filter(t => t !== e)).join(`,`)
            }
            return (o, l) => (w(), b(B, {
                label: e.label,
                selection: e.options && t.value ? r.value.map(s) : t.value,
                onClear: l[1] || = e => t.value = ``
            }, {
                default: C(() => [e.options ? (w(!0), m(a, {
                    key: 0
                }, P(e.options, e => (w(), b(oe, {
                    key: e,
                    label: s(e),
                    checked: r.value.includes(e),
                    onChange: t => i(e, t)
                }, null, 8, [`label`, `checked`, `onChange`]))), 128)) : (w(), b(c, {
                    key: 1,
                    modelValue: t.value,
                    "onUpdate:modelValue": l[0] || = e => t.value = e,
                    id: v(n),
                    label: e.target + ` starts with`,
                    type: `search`,
                    maxlength: `2048`,
                    autocomplete: `off`,
                    spellcheck: `false`
                }, null, 8, [`modelValue`, `id`, `label`]))]),
                _: 1
            }, 8, [`label`, `selection`]))
        }
    }),
    xe = {
        class: `bulk-import`
    },
    Se = {
        key: 0,
        class: `input-type`
    },
    Ce = {
        class: `ui-type-detail`
    },
    we = {
        class: `import-file`
    },
    Te = {
        key: 4,
        class: `ui-type-subheading`
    },
    Ee = {
        key: 0
    },
    De = {
        class: `match-status ui-type-detail`,
        role: `status`
    },
    Oe = {
        key: 0,
        class: `review-filter`
    },
    ke = {
        key: 1,
        class: `ui-type-detail`
    },
    Ae = {
        key: 1,
        class: `ui-type-detail`
    },
    je = {
        class: `batch-action`
    },
    Me = {
        class: `batch-summary`,
        role: `status`
    },
    Ne = {
        key: 0
    },
    Pe = {
        key: 1
    },
    Fe = {
        key: 0
    },
    Ie = {
        key: 1
    },
    Le = {
        key: 2
    },
    Re = {
        key: 8,
        class: `ui-type-detail`,
        role: `status`
    },
    K = R(x({
        __name: `BulkImport`,
        props: {
            kind: {},
            endpoint: {},
            usage: {},
            request: {
                type: Function
            },
            resolveCompanies: {
                type: Function
            }
        },
        emits: [`submitted`, `refresh`],
        setup(e, {
            emit: t
        }) {
            let r = e,
                i = t,
                s = r.request,
                c = r.kind === `website`,
                d = _(`website`),
                h = u(() => c && !!r.resolveCompanies && d.value === `company`),
                x = u(() => h.value ? `company` : r.kind),
                ee = _(``),
                T = L(),
                E = _(0),
                ne = _(0),
                D = _(`auto`),
                re = _(``),
                k = _(!1),
                A = _(``),
                M = _(``),
                ce = u(() => T.value ? ? ee.value),
                N = L([]),
                P = _(0),
                F = _(0),
                R = L(),
                z = L(),
                ue = _(``),
                B = _(``),
                V = _(!1),
                fe = [{
                    value: `auto`,
                    label: `Automatic`
                }, {
                    value: `,`,
                    label: `Comma`
                }, {
                    value: `	`,
                    label: `Tab`
                }, {
                    value: `;`,
                    label: `Semicolon`
                }, {
                    value: ``,
                    label: `One value per line`
                }],
                H = _(`standard`),
                U = L(),
                _e = _(0),
                W, ve = _(),
                G, ye = _(!1),
                be = _(``),
                K = L(),
                q = _({}),
                J = _(`all`),
                ze;

            function Be(e, t) {
                let n = t && /^[A-Za-z]{2}$/.test(t.trim()) ? t.trim().toUpperCase() : ``;
                return e.trim().toLowerCase() + `\0` + n
            }

            function Ve() {
                ze ? .abort(), ze = void 0, ye.value = !1, be.value = ``, K.value = void 0, q.value = {}, J.value = `all`
            }
            let Y = u(() => {
                    if (!h.value || !K.value) return;
                    let e = new Set,
                        t = 0,
                        n = 0,
                        r = 0;
                    for (let i of K.value) {
                        let a = Be(i.name, i.country),
                            o = q.value[a] ? ? ``;
                        o && e.add(o), i.status === `matched` ? t++ : i.status === `ambiguous` ? n++ : r++
                    }
                    return {
                        firstWebsite: e.values().next().value,
                        total: e.size,
                        matched: t,
                        needsReview: n,
                        unmatched: r,
                        rows: U.value ? .rows ? ? K.value.length,
                        skipped: (U.value ? .skipped ? ? 0) + K.value.filter(e => !(q.value[Be(e.name, e.country)] ? ? ``)).length
                    }
                }),
                X = u(() => h.value ? Y.value ? .total ? ? 0 : U.value ? .total ? ? 0),
                Z = u(() => ve.value ? ? X.value * (c ? p[H.value] : 1)),
                He = u(() => Math.max(0, F.value - Number(k.value))),
                Q = u(() => h.value ? (U.value ? .total ? ? 0) > 1e4 : He.value > 1e5),
                Ue = u(() => Array.from({
                    length: P.value
                }, (e, t) => ({
                    key: String(t),
                    label: k.value && N.value[0] ? .[t] || `Column ` + (t + 1)
                }))),
                We = u(() => N.value.slice(Number(k.value), Number(k.value) + 10).map((e, t) => ({
                    id: String(t),
                    cells: Object.fromEntries(e.map((e, t) => [String(t), e]))
                }))),
                Ge = u(() => !!T.value || P.value > 1 || k.value || D.value !== `auto`),
                Ke = _(!1);
            j(ce, () => {
                Ke.value = !1
            }, {
                flush: `sync`
            }), j(() => r.usage.liveAvailable, e => {
                e || (H.value = `standard`)
            });

            function qe(e) {
                let t = e.target.files ? .[0];
                t && (D.value = `auto`, T.value = t)
            }

            function Je() {
                T.value = void 0, D.value = `auto`, E.value++
            }

            function Ye(e) {
                let t = e;
                return [t.data ? .error, t.data ? .statusMessage, t.message].find(e => typeof e == `string` && !!e.trim()) || `Could not prepare this import.`
            }
            j([R, k, A, M, x], () => {
                U.value = void 0, Ve(), R.value && A.value && G ? .postMessage({
                    column: Number(A.value),
                    countryColumn: M.value === `` ? void 0 : Number(M.value),
                    header: k.value,
                    kind: x.value
                })
            }, {
                flush: `sync`
            }), j([ce, D, k, A, M, H, d], () => {
                W = void 0, ve.value = void 0, z.value = void 0, B.value = ``
            }, {
                flush: `sync`
            }), j([ce, D, ne, x], ([e, t, , n], r, i) => {
                N.value = [], R.value = z.value = void 0, F.value = P.value = 0, k.value = !1, A.value = ``, M.value = ``, Ve(), B.value = ``, ue.value = T.value ? `Reading list…` : ``;
                let a = setTimeout(() => {
                    e && (G = new Worker(new URL(new URL(`bulk-import.worker-CwUXRNSC.js`,
                            import.meta.url).href, `` +
                        import.meta.url), {
                        type: `module`
                    }), G.onerror = () => {
                        ue.value = ``, B.value = `Could not read this list. Try again.`
                    }, G.onmessage = ({
                        data: e
                    }) => {
                        e.type === `preview` ? (N.value = e.rows, P.value = e.width, re.value = e.delimiter, A.value = e.column, M.value = e.countryColumn ? ? ``, k.value = e.header, e.column || (Ke.value = !0)) : e.type === `summary` ? A.value === String(e.column) && k.value === e.header && (U.value = e.summary) : (ue.value = ``, e.type === `error` ? B.value = e.error : (P.value = e.width, F.value = e.count, R.value = e.parts))
                    }, G.postMessage({
                        source: e,
                        kind: n,
                        delimiter: t
                    }))
                }, T.value ? 0 : 250);
                i(() => {
                    clearTimeout(a), G ? .terminate()
                })
            }, {
                flush: `sync`
            });
            let Xe = u(() => [{
                    key: `name`,
                    label: `Company`
                }, ...Y.value ? .needsReview || Y.value ? .unmatched ? [{
                    key: `status`,
                    label: `Match`
                }] : [], {
                    key: `website`,
                    label: `Website to look up`
                }]),
                Ze = u(() => {
                    let e = K.value ? ? [];
                    return (J.value === `review` ? e.filter(e => e.status !== `matched`) : e).slice(0, 50)
                }),
                Qe = u(() => Ze.value.map((e, t) => {
                    let n = Be(e.name, e.country),
                        r = n + `:` + t;
                    return {
                        id: r,
                        key: n,
                        item: e,
                        row: {
                            id: r,
                            cells: {
                                name: e.country ? `${e.name} (${e.country})` : e.name,
                                status: e.status,
                                website: q.value[n] ? ? ``
                            }
                        }
                    }
                })),
                $e = u(() => Qe.value.map(e => e.row)),
                et = u(() => new Map(Qe.value.map(e => [e.id, e])));

            function tt(e, t) {
                let n = t > 1 ? [e.companyName, e.country].filter(Boolean).join(` · `) : ``;
                return n ? `${e.hostname} — ${n}` : e.hostname
            }
            async function nt() {
                if (!r.resolveCompanies || !U.value ? .companyItems ? .length || ye.value || Q.value) return;
                Ve(), ye.value = !0;
                let e = new AbortController;
                ze = e;
                try {
                    let t = await r.resolveCompanies(U.value.companyItems.slice(0, 1e4), e.signal);
                    if (e.signal.aborted) return;
                    let n = {};
                    for (let e of t) {
                        let t = Be(e.name, e.country);
                        n[t] = e.hostname ? ? ``
                    }
                    q.value = n, K.value = t, z.value = void 0, W = void 0
                } catch (t) {
                    e.signal.aborted || (be.value = Ye(t))
                } finally {
                    ze === e && (ze = void 0, ye.value = !1)
                }
            }
            j([U, h], ([e, t], n, r) => {
                if (!t || !e ? .companyItems ? .length || Q.value) return;
                let i = setTimeout(() => void nt(), T.value ? 0 : 400);
                r(() => clearTimeout(i))
            });

            function rt(e, t) {
                q.value = { ...q.value,
                    [e]: t
                }, z.value = void 0, W = void 0, ve.value = void 0
            }

            function it() {
                let e = R.value ? ? [],
                    t = Number(A.value),
                    n = M.value === `` ? -1 : Number(M.value),
                    r = Math.max(P.value, t + 1, n + 1),
                    i = [],
                    a = 0;
                for (let o of e) {
                    let e = [];
                    for (let i of o) {
                        let o = Array.from({
                            length: r
                        }, (e, t) => i[t] ? ? ``);
                        if (k.value && a === 0) o.push(`Resolved website`);
                        else {
                            let e = (i[t] ? ? ``).trim(),
                                r = n >= 0 ? (i[n] ? ? ``).trim() : ``,
                                a = e ? q.value[Be(e, r)] ? ? `` : ``;
                            o.push(a)
                        }
                        e.push(o), a++
                    }
                    i.push(e)
                }
                return {
                    resolvedParts: i,
                    targetColumn: r
                }
            }
            let at = u(() => {
                    let e = r.usage.remaining;
                    return e === `unlimited` ? `` : c && e === 0 ? `You’ve used all your bulk lookups for this period.` : h.value && !Y.value || !U.value || Z.value <= e ? `` : c ? `This batch needs ` + $(Z.value, `lookup`) + `. You have ` + $(e, `lookup`) + ` left. Reduce the batch to ` + $(Math.floor(e / p[H.value]), `website`) + ` or fewer.` : `This batch exceeds your allowance. You have ` + $(e, `verification`) + ` remaining.`
                }),
                ot = u(() => c && typeof r.usage.limit == `number` && !at.value && !Q.value && !ue.value ? Z.value : 0),
                $ = (e, t, n = t + `s`) => e.toLocaleString() + ` ` + (e === 1 ? t : n),
                st = u(() => {
                    if (!c) return `Uses up to ` + Z.value.toLocaleString() + ` of your monthly email verifications`;
                    let e = r.usage.remaining;
                    return e === `unlimited` ? `Uses ` + $(Z.value, `lookup`) : `Uses ` + Z.value.toLocaleString() + ` of your ` + e.toLocaleString() + ` remaining lookups`
                }),
                ct = u(() => U.value ? U.value.rows - U.value.total - U.value.skipped : 0),
                lt = new AbortController;
            te(() => {
                Ve(), lt.abort()
            });
            async function ut() {
                if (V.value || !R.value || !X.value || Q.value || at.value || h.value && !Y.value) return;
                V.value = !0, B.value = ``, _e.value = 0;
                let e = h.value ? Y.value ? .firstWebsite : U.value ? .firstWebsite;
                if (!W) {
                    let t = T.value ? .name.replace(/\.(csv|tsv|txt)$/i, ``).replace(/[\x00-\x1f\x7f]/g, ` `).trim().slice(0, 160),
                        n = X.value,
                        r = n > 1 ? ` and ` + $(n - 1, `other`) : ``,
                        i = e && e.length + r.length <= 160 ? e + r : void 0;
                    W = {
                        id: crypto.randomUUID(),
                        name: t || i
                    }
                }
                let t = h.value ? it() : {
                        resolvedParts: R.value,
                        targetColumn: Number(A.value)
                    },
                    n = { ...W,
                        header: k.value,
                        column: t.targetColumn,
                        mode: H.value,
                        maxUnits: Z.value
                    },
                    a = lt.signal;
                try {
                    if (!z.value) {
                        let e = [];
                        for (let n of t.resolvedParts) {
                            let t = await s(r.endpoint + `/import`, {
                                method: `POST`,
                                body: {
                                    rows: n
                                },
                                retry: 1,
                                signal: a
                            });
                            if (a.aborted) return;
                            e.push(t.part), _e.value += n.length
                        }
                        z.value = e
                    }
                    let e = { ...n,
                            parts: z.value
                        },
                        o = await s(r.endpoint + `/run`, {
                            method: `POST`,
                            body: e,
                            retry: !1,
                            signal: a
                        });
                    a.aborted || i(`submitted`, o.id)
                } catch (e) {
                    if (a.aborted) return;
                    B.value = Ye(e);
                    let t = e.status;
                    if (t === 409 && (i(`refresh`), z.value)) try {
                        let e = await s(r.endpoint + `/quote`, {
                            method: `POST`,
                            body: { ...n,
                                parts: z.value
                            },
                            retry: !1,
                            signal: a
                        });
                        if (!a.aborted) {
                            let t = e.sites ? ? e.total;
                            h.value || (U.value = { ...e,
                                total: t,
                                duplicateRows: e.duplicateRows ? ? [],
                                skippedRows: e.skippedRows ? ? []
                            }), ve.value = e.units ? ? t
                        }
                    } catch {}
                    t === 400 && (z.value = void 0)
                } finally {
                    V.value = !1
                }
            }
            return (t, r) => (w(), m(`div`, xe, [c && e.resolveCompanies ? (w(), m(`div`, Se, [S(ie, {
                modelValue: d.value,
                "onUpdate:modelValue": r[0] || = e => d.value = e,
                label: `Input type`,
                compact: ``,
                disabled: V.value,
                options: [{
                    value: `website`,
                    label: `Websites`
                }, {
                    value: `company`,
                    label: `Company names`
                }]
            }, null, 8, [`modelValue`, `disabled`]), y(`p`, Ce, n(h.value ? `Each name is matched to a website first. Matching uses no lookups.` : `Enter domains or URLs.`), 1)])) : l(``, !0), T.value ? l(``, !0) : (w(), b(de, {
                key: 1,
                modelValue: ee.value,
                "onUpdate:modelValue": r[1] || = e => ee.value = e,
                label: h.value ? `Company names, one per line` : c ? `Websites, one per line` : `Email addresses, one per line`,
                rows: `4`,
                spellcheck: `false`,
                disabled: V.value
            }, null, 8, [`modelValue`, `label`, `disabled`])), y(`div`, we, [(w(), b(pe, {
                key: E.value,
                compact: ``,
                label: h.value ? `Import companies from CSV, TSV or TXT` : c ? `Import websites from CSV, TSV or TXT` : `Import addresses from CSV, TSV or TXT`,
                accept: `.csv,.tsv,.txt,text/plain,text/csv,text/tab-separated-values`,
                disabled: V.value,
                onChange: qe
            }, null, 8, [`label`, `disabled`])), y(`span`, null, n(T.value ? .name || `CSV, TSV or TXT`), 1), T.value ? (w(), b(I, {
                key: 0,
                size: `compact`,
                variant: `secondary`,
                disabled: V.value,
                onClick: Je
            }, {
                default: C(() => [...r[11] || = [f(`Remove file`, -1)]]),
                _: 1
            }, 8, [`disabled`])) : l(``, !0)]), Ge.value || B.value || U.value ? .skipped ? (w(), b(me, {
                key: 2,
                label: `Import settings`,
                open: Ke.value,
                onToggle: r[4] || = e => Ke.value = e.target.open
            }, {
                default: C(() => [S(g, {
                    modelValue: D.value,
                    "onUpdate:modelValue": r[2] || = e => D.value = e,
                    label: `Format`,
                    disabled: V.value,
                    options: fe.map(e => e.value === `auto` && N.value.length ? { ...e,
                        label: `Automatic (` + fe.find(e => e.value === re.value) ? .label + `)`
                    } : e)
                }, null, 8, [`modelValue`, `disabled`, `options`]), N.value.length ? (w(), b(oe, {
                    key: 0,
                    label: `First row contains headers`,
                    checked: k.value,
                    disabled: V.value,
                    onChange: r[3] || = e => k.value = e
                }, null, 8, [`checked`, `disabled`])) : l(``, !0)]),
                _: 1
            }, 8, [`open`])) : l(``, !0), N.value.length && Ge.value ? (w(), m(a, {
                key: 3
            }, [P.value > 1 ? (w(), b(g, {
                key: 0,
                modelValue: A.value,
                "onUpdate:modelValue": r[5] || = e => A.value = e,
                label: h.value ? `Company column` : c ? `Website column` : `Email column`,
                placeholder: `Choose a column`,
                disabled: V.value,
                options: Ue.value.map(e => ({
                    value: e.key,
                    label: e.label
                }))
            }, null, 8, [`modelValue`, `label`, `disabled`, `options`])) : l(``, !0), h.value && P.value > 1 ? (w(), b(g, {
                key: 1,
                modelValue: M.value,
                "onUpdate:modelValue": r[6] || = e => M.value = e,
                label: `Country column (optional)`,
                disabled: V.value,
                options: [{
                    value: ``,
                    label: `None`
                }, ...Ue.value.filter(e => e.key !== A.value).map(e => ({
                    value: e.key,
                    label: e.label
                }))]
            }, null, 8, [`modelValue`, `disabled`, `options`])) : l(``, !0), A.value ? F.value && F.value <= Number(k.value) ? (w(), b(O, {
                key: 3,
                presentation: `inline`,
                variant: `warning`,
                role: `status`,
                message: `The file contains a header and no data rows.`
            })) : l(``, !0) : (w(), b(O, {
                key: 2,
                presentation: `inline`,
                variant: `info`,
                role: `status`,
                message: `Choose the column to check.`
            })), We.value.length ? (w(), m(`h3`, Te, `Preview`)) : l(``, !0), We.value.length ? (w(), b(o, {
                key: 5,
                label: `Import preview`,
                columns: Ue.value,
                rows: We.value
            }, {
                cell: C(({
                    row: e,
                    column: t
                }) => [t.key === A.value ? (w(), m(`strong`, Ee, n(e.cells[t.key]), 1)) : (w(), m(a, {
                    key: 1
                }, [f(n(e.cells[t.key]), 1)], 64))]),
                _: 1
            }, 8, [`columns`, `rows`])) : l(``, !0)], 64)) : l(``, !0), h.value && U.value && !Q.value ? (w(), m(a, {
                key: 4
            }, [y(`p`, De, [ye.value ? (w(), b(le, {
                key: 0
            }, {
                default: C(() => [f(`Matching ` + n($(U.value.total, `company`, `companies`)) + ` to websites…`, 1)]),
                _: 1
            })) : Y.value ? (w(), m(a, {
                key: 1
            }, [!Y.value.needsReview && !Y.value.unmatched ? (w(), m(a, {
                key: 0
            }, [f(n(Y.value.matched === 1 ? `Matched to a website` : `All ` + Y.value.matched.toLocaleString() + ` companies matched to a website`), 1)], 64)) : (w(), m(a, {
                key: 1
            }, [f(n(Y.value.matched.toLocaleString()) + ` matched `, 1), Y.value.needsReview ? (w(), m(a, {
                key: 0
            }, [f(` · ` + n($(Y.value.needsReview, `needs review`, `need review`)), 1)], 64)) : l(``, !0), Y.value.unmatched ? (w(), m(a, {
                key: 1
            }, [f(` · ` + n(Y.value.unmatched.toLocaleString()) + ` with no match`, 1)], 64)) : l(``, !0)], 64))], 64)) : l(``, !0)]), be.value ? (w(), b(O, {
                key: 0,
                variant: `error`,
                role: `alert`,
                message: be.value
            }, {
                action: C(() => [S(I, {
                    variant: `secondary`,
                    onClick: nt
                }, {
                    default: C(() => [...r[12] || = [f(`Retry matching`, -1)]]),
                    _: 1
                })]),
                _: 1
            }, 8, [`message`])) : l(``, !0), K.value ? .length ? (w(), m(a, {
                key: 1
            }, [Y.value && (Y.value.needsReview || Y.value.unmatched) ? (w(), m(`div`, Oe, [S(I, {
                size: `compact`,
                variant: J.value === `all` ? `primary` : `secondary`,
                onClick: r[7] || = e => J.value = `all`
            }, {
                default: C(() => [f(` All (` + n(K.value.length.toLocaleString()) + `) `, 1)]),
                _: 1
            }, 8, [`variant`]), S(I, {
                size: `compact`,
                variant: J.value === `review` ? `primary` : `secondary`,
                onClick: r[8] || = e => J.value = `review`
            }, {
                default: C(() => [f(` Needs review (` + n((Y.value.needsReview + Y.value.unmatched).toLocaleString()) + `) `, 1)]),
                _: 1
            }, 8, [`variant`])])) : l(``, !0), S(o, {
                label: `Company match review`,
                columns: Xe.value,
                rows: $e.value
            }, {
                cell: C(({
                    row: e,
                    column: t
                }) => [t.key === `status` ? (w(), m(a, {
                    key: 0
                }, [et.value.get(e.id) ? .item.status === `matched` ? (w(), b(ae, {
                    key: 0,
                    tone: `success`,
                    label: `Matched`
                })) : et.value.get(e.id) ? .item.status === `ambiguous` ? (w(), b(ae, {
                    key: 1,
                    tone: `warning`,
                    label: `Review`
                })) : (w(), b(ae, {
                    key: 2,
                    tone: `neutral`,
                    label: `No match`
                }))], 64)) : t.key === `website` ? (w(), m(a, {
                    key: 1
                }, [et.value.get(e.id) ? .item.matches.length ? (w(), b(g, {
                    key: 0,
                    "model-value": q.value[et.value.get(e.id).key] ? ? ``,
                    label: `Website for ` + et.value.get(e.id).item.name,
                    "hide-label": ``,
                    disabled: V.value,
                    options: [{
                        value: ``,
                        label: `Skip (do not look up)`
                    }, ...et.value.get(e.id).item.matches.map((e, t, n) => ({
                        value: e.hostname,
                        label: tt(e, n.length)
                    }))],
                    "onUpdate:modelValue": t => rt(et.value.get(e.id).key, t)
                }, null, 8, [`model-value`, `label`, `disabled`, `options`, `onUpdate:modelValue`])) : (w(), m(`span`, ke, `Skipped`))], 64)) : (w(), m(a, {
                    key: 2
                }, [f(n(e.cells[t.key]), 1)], 64))]),
                _: 1
            }, 8, [`columns`, `rows`]), K.value.length > 50 ? (w(), m(`p`, Ae, `Showing first 50 companies in review. All matched companies are included in the lookup.`)) : l(``, !0)], 64)) : l(``, !0)], 64)) : l(``, !0), c && e.usage.liveAvailable ? (w(), b(ie, {
                key: 5,
                modelValue: H.value,
                "onUpdate:modelValue": r[9] || = e => H.value = e,
                label: `Lookup mode`,
                disabled: V.value,
                options: [{
                    value: `standard`,
                    label: `Standard`,
                    detail: `Uses our stored results · 1 lookup per website`
                }, {
                    value: `live`,
                    label: `Live crawl`,
                    detail: `Scans each website now, which takes longer · ` + v(p).live + ` lookups per website`
                }]
            }, null, 8, [`modelValue`, `disabled`, `options`])) : l(``, !0), Q.value ? (w(), b(O, {
                key: 6,
                role: `alert`,
                variant: `error`,
                message: h.value ? `Choose up to 10,000 unique company names.` : `Choose up to 100,000 data rows.`
            }, null, 8, [`message`])) : l(``, !0), y(`div`, je, [y(`p`, Me, [ue.value ? (w(), b(le, {
                key: 0
            }, {
                default: C(() => [f(n(ue.value), 1)]),
                _: 1
            })) : h.value && Y.value && !Q.value ? (w(), m(a, {
                key: 1
            }, [V.value ? (w(), m(`span`, Ne, n($(Y.value.total, `website`)), 1)) : l(``, !0), y(`span`, null, n(st.value), 1), Y.value.skipped ? (w(), m(`span`, Pe, n($(Y.value.skipped, `row`)) + ` skipped (unmatched or deselected)`, 1)) : l(``, !0)], 64)) : !h.value && U.value && !Q.value ? (w(), m(a, {
                key: 2
            }, [V.value ? (w(), m(`span`, Fe, n(c ? $(U.value.total, `website`) : $(U.value.total, `address`, `addresses`)), 1)) : l(``, !0), y(`span`, null, n(st.value), 1), ct.value ? (w(), m(`span`, Ie, [f(n($(ct.value, `duplicate`)), 1), U.value.duplicateRows.length ? (w(), m(a, {
                key: 0
            }, [f(`, including ` + n(U.value.duplicateRows.length === 1 ? `row` : `rows`) + ` ` + n(U.value.duplicateRows.join(`, `)), 1)], 64)) : l(``, !0)])) : l(``, !0), U.value.skipped ? (w(), m(`span`, Le, [f(n($(U.value.skipped, `row`)) + ` skipped (blank or malformed)`, 1), U.value.skippedRows.length ? (w(), m(a, {
                key: 0
            }, [f(`, including ` + n(U.value.skippedRows.length === 1 ? `row` : `rows`) + ` ` + n(U.value.skippedRows.join(`, `)), 1)], 64)) : l(``, !0)])) : l(``, !0)], 64)) : l(``, !0)]), S(I, {
                disabled: !X.value || Q.value || !!at.value || h.value && !Y.value,
                pending: V.value,
                "pending-label": `Starting…`,
                onClick: ut
            }, {
                default: C(() => [f(n(X.value ? c ? `Look up ` + $(X.value, `website`) : `Verify ` + $(X.value, `email`) : c ? `Look up websites` : `Verify emails`), 1)]),
                _: 1
            }, 8, [`disabled`, `pending`])]), ot.value ? (w(), b(ge, {
                key: 7,
                limit: e.usage.limit,
                remaining: e.usage.remaining,
                planned: ot.value,
                action: `batch`,
                unit: `lookup`
            }, null, 8, [`limit`, `remaining`, `planned`])) : l(``, !0), V.value && R.value && R.value.length > 1 && _e.value > Number(k.value) ? (w(), m(`p`, Re, n((_e.value - Number(k.value)).toLocaleString()) + ` of ` + n($(He.value, `row`)) + ` uploaded `, 1)) : l(``, !0), at.value ? (w(), b(O, {
                key: 9,
                variant: `warning`,
                role: `status`,
                message: at.value
            }, se({
                _: 2
            }, [e.usage.resetsAt ? {
                name: `detail`,
                fn: C(() => [r[13] || = f(` Resets `, -1), S(he, {
                    "resets-at": e.usage.resetsAt
                }, null, 8, [`resets-at`]), r[14] || = f(`.`, -1)]),
                key: `0`
            } : void 0]), 1032, [`message`])) : l(``, !0), B.value ? (w(), b(O, {
                key: 10,
                variant: `error`,
                role: `alert`,
                message: B.value
            }, {
                action: C(() => [R.value ? l(``, !0) : (w(), b(I, {
                    key: 0,
                    variant: `secondary`,
                    onClick: r[10] || = e => ne.value++
                }, {
                    default: C(() => [...r[15] || = [f(`Retry import`, -1)]]),
                    _: 1
                }))]),
                _: 1
            }, 8, [`message`])) : l(``, !0)]))
        }
    }), [
        [`__scopeId`, `data-v-10b96fcb`]
    ]),
    q = {
        class: `recent-history`
    },
    J = R(x({
        __name: `RecentHistoryPanel`,
        props: {
            label: {},
            bulkLabel: {},
            bulk: {
                type: Boolean
            }
        },
        setup(e) {
            return (t, n) => (w(), b(d, {
                title: e.bulk ? e.bulkLabel : e.label
            }, {
                default: C(() => [S(D, null, {
                    default: C(() => [y(`div`, q, [e.bulk ? E(t.$slots, `bulk`, {}, void 0, !0, 0) : E(t.$slots, `individual`, {}, void 0, !0, 1)])]),
                    _: 3
                })]),
                _: 3
            }, 8, [`title`]))
        }
    }), [
        [`__scopeId`, `data-v-90ea7609`]
    ]),
    ze = {
        class: `summary`
    },
    Be = {
        class: `ui-type-section`
    },
    Ve = {
        key: 0,
        class: `ui-type-detail`
    },
    Y = R(x({
        __name: `BulkResultsSummary`,
        props: {
            parts: {}
        },
        setup(e) {
            return (t, r) => (w(), m(`div`, ze, [y(`h2`, Be, n(e.parts[0]), 1), e.parts.length > 1 ? (w(), m(`p`, Ve, [r[0] || = y(`span`, {
                "aria-hidden": `true`
            }, ` · `, -1), f(n(e.parts.slice(1).join(` · `)), 1)])) : l(``, !0)]))
        }
    }), [
        [`__scopeId`, `data-v-8006d324`]
    ]),
    X = {
        class: `results-toolbar`
    },
    Z = {
        class: `actions`
    },
    He = R(x({
        __name: `BulkResultsToolbar`,
        props: {
            filtered: {
                type: Boolean
            },
            total: {},
            unit: {},
            enriched: {
                type: Boolean
            },
            xlsx: {
                type: Boolean
            },
            usage: {},
            busy: {
                type: Boolean
            },
            downloading: {
                type: Boolean
            }
        },
        emits: [`enriched`, `download`, `xlsx`],
        setup(e, {
            emit: t
        }) {
            let r = e,
                i = t,
                o = u(() => [...r.xlsx ? [{
                    value: `xlsx`,
                    label: `Download Excel (.xlsx)`
                }] : [], ...r.enriched ? [{
                    value: `zip`,
                    label: `Download full ZIP`
                }] : []]);

            function s(e) {
                i(e === `xlsx` ? `xlsx` : `download`)
            }
            return (t, r) => (w(), m(`div`, X, [y(`div`, null, [E(t.$slots, `summary`, {}, () => [y(`span`, null, [f(n(e.total.toLocaleString()) + ` ` + n(e.unit) + n(e.total === 1 ? `` : `s`), 1), e.usage ? (w(), m(a, {
                key: 0
            }, [f(` · ` + n(e.usage), 1)], 64)) : l(``, !0)])], !0)]), y(`div`, Z, [E(t.$slots, `tools`, {}, void 0, !0), S(ce, {
                disabled: e.busy,
                pending: e.downloading,
                onClick: r[0] || = n => e.enriched ? t.$emit(`enriched`) : t.$emit(`download`)
            }, {
                default: C(() => [f(n(e.enriched ? `Download results CSV` : e.filtered ? `Download full ZIP` : `Download ZIP`), 1)]),
                _: 1
            }, 8, [`disabled`, `pending`]), o.value.length ? (w(), b(h, {
                key: 0,
                label: `More download options`,
                disabled: e.busy,
                items: o.value,
                onSelect: s
            }, {
                trigger: C(() => [S(I, {
                    variant: `secondary`,
                    size: `compact`
                }, {
                    default: C(() => [S(T, {
                        name: `more`
                    })]),
                    _: 1
                })]),
                _: 1
            }, 8, [`disabled`, `items`])) : l(``, !0)])]))
        }
    }), [
        [`__scopeId`, `data-v-3041cd30`]
    ]),
    Q = Object.assign(x({
        __name: `BulkResultSummary`,
        props: {
            parts: {},
            total: {},
            unit: {},
            columns: {},
            filtered: {
                type: Boolean
            },
            visible: {},
            busy: {
                type: Boolean
            },
            enriched: {
                type: Boolean
            },
            xlsx: {
                type: Boolean
            },
            downloading: {
                type: Boolean
            }
        },
        emits: [`enriched`, `download`, `xlsx`, `apply`, `target`],
        setup(e) {
            let t = e,
                n = u(() => t.columns.map(e => ({
                    key: e.key,
                    kind: `text`,
                    group: e.group
                }))),
                r = u(() => Object.fromEntries(t.columns.map(e => [e.key, e.label])));
            return (t, i) => (w(), b(He, {
                enriched: e.enriched,
                xlsx: e.xlsx,
                onEnriched: i[2] || = e => t.$emit(`enriched`),
                onXlsx: i[3] || = e => t.$emit(`xlsx`),
                filtered: e.filtered,
                total: e.total,
                unit: e.unit,
                busy: e.busy,
                downloading: e.downloading,
                onDownload: i[4] || = e => t.$emit(`download`)
            }, {
                summary: C(() => [S(Y, {
                    parts: e.parts
                }, null, 8, [`parts`])]),
                tools: C(() => [S(H, {
                    onTarget: i[1] || = e => t.$emit(`target`, e)
                }, {
                    default: C(() => [S(U, {
                        fields: v(n),
                        columns: e.visible.map(e => e.key),
                        labels: v(r),
                        pinned: e.columns.find(e => e.kind === `identity`) ? .key,
                        onApply: i[0] || = e => t.$emit(`apply`, e)
                    }, null, 8, [`fields`, `columns`, `labels`, `pinned`])]),
                    _: 1
                })]),
                _: 1
            }, 8, [`enriched`, `xlsx`, `filtered`, `total`, `unit`, `busy`, `downloading`]))
        }
    }), {
        __name: `BulkResultSummary`
    }),
    Ue = {
        class: `ui-library-list`
    },
    We = {
        class: `ui-row-details`
    },
    Ge = [`datetime`],
    Ke = R(x({
        __name: `BulkJobHistory`,
        props: {
            jobs: {}
        },
        setup(e) {
            function t(e) {
                return `sites` in e ? e.sites.toLocaleString() + (e.sites === 1 ? ` website` : ` websites`) : e.total.toLocaleString() + (e.total === 1 ? ` email address` : ` email addresses`)
            }

            function r(e, t) {
                let n = `sites` in e ? `Website lookup · ` : `Email verification · `,
                    r = e.name ? .startsWith(n) ? e.name.slice(n.length) : ``;
                return !e.name || /^(?:\d{1,2} \p{L}{3,5} \d{4}|\p{L}{3,5} \d{1,2}, \d{4}), \d{1,2}:\d{2}(?::\d{2})?(?:\s?[ap]m)?$/iu.test(r) ? t : e.name
            }
            let i = e;

            function o(e) {
                return e.complete ? `total` in e && e.counts.failed ? e.counts.failed === e.total ? {
                    tone: `error`,
                    label: `Failed`
                } : {
                    tone: `warning`,
                    label: e.counts.failed.toLocaleString() + ` failed`
                } : {
                    tone: `success`,
                    label: `Complete`
                } : {
                    tone: `neutral`,
                    label: e.position ? `Processing` : `Queued`
                }
            }
            let s = u(() => {
                let e = new Map,
                    n = new Map;
                return i.jobs.map(i => {
                    let a = t(i),
                        o = r(i, a),
                        s = V(i.created),
                        c = JSON.stringify([o, s]);
                    e.set(c, (e.get(c) ? ? 0) + 1);
                    let l = fe(i.created),
                        u = JSON.stringify([o, l]);
                    return n.set(u, (n.get(u) ? ? 0) + 1), {
                        job: i,
                        title: o,
                        date: s,
                        key: c,
                        day: l,
                        dayKey: u,
                        detail: !i.complete && i.position ? i.position.toLocaleString() + (o === a ? `` : ` of ` + a) + ` checked` : o === a ? `` : a
                    }
                }).map(t => {
                    let r = e.get(t.key) > 1 ? V(t.job.created, !0) : t.date,
                        i = n.get(t.dayKey) > 1 ? r : t.day;
                    return { ...t,
                        date: r,
                        summary: [i, t.detail].filter(Boolean).join(` · `)
                    }
                })
            });
            return (e, t) => (w(), m(`ul`, Ue, [(w(!0), m(a, null, P(s.value, ({
                job: r,
                title: i,
                date: s,
                detail: c,
                summary: u
            }) => (w(), b(W, {
                key: r.id,
                "single-line": ``,
                "wide-description": ``,
                "disclosure-label": `Details for ` + i
            }, {
                description: C(() => [f(n(u), 1)]),
                details: C(() => [y(`dl`, We, [c ? (w(), m(a, {
                    key: 0
                }, [t[0] || = y(`dt`, null, `Size`, -1), y(`dd`, null, n(c), 1)], 64)) : l(``, !0), t[1] || = y(`dt`, null, `Started`, -1), y(`dd`, null, [y(`time`, {
                    datetime: r.created
                }, n(s), 9, Ge)])])]),
                actions: C(() => [S(k, null, {
                    default: C(() => [o(r).tone === `success` ? l(``, !0) : (w(), b(ae, re({
                        key: 0,
                        ref_for: !0
                    }, o(r)), null, 16)), E(e.$slots, `actions`, {
                        job: r,
                        title: i
                    }, void 0, !0)]),
                    _: 2
                }, 1024)]),
                default: C(() => [E(e.$slots, `link`, {
                    job: r,
                    title: i,
                    attrs: {
                        class: `ui-link`,
                        id: `job-` + r.id
                    }
                }, void 0, !0)]),
                _: 2
            }, 1032, [`disclosure-label`]))), 128))]))
        }
    }), [
        [`__scopeId`, `data-v-d5faa017`]
    ]);

function qe(e, t) {
    return e.name || (t === `website` ? `Website lookup` : `Email verification`) + ` · ` + V(e.created)
}

function Je(e, t, n) {
    let r = new Map;
    return e.map((e, i) => {
        let a = e || `Column ` + (i + 1),
            o = (r.get(a) ? ? 0) + 1;
        return r.set(a, o), {
            key: i === t ? n : JSON.stringify([a, o]),
            label: a,
            kind: i === t ? `identity` : `input`,
            group: `Input columns`,
            initial: i === t
        }
    })
}

function Ye(e, t, n) {
    let r = ``;
    if (!(`url` in e && typeof e.url == `string` && e.url)) {
        if (n === `zip` && `zip` in e && typeof e.zip == `string` && e.zip.startsWith(`UEsD`)) r = URL.createObjectURL(new Blob([Uint8Array.from(atob(e.zip), e => e.charCodeAt(0))], {
            type: `application/zip`
        }));
        else if (n === `xlsx` && `xlsx` in e && typeof e.xlsx == `string` && e.xlsx.startsWith(`UEsD`)) r = URL.createObjectURL(new Blob([Uint8Array.from(atob(e.xlsx), e => e.charCodeAt(0))], {
            type: N
        }));
        else if (n === `csv` && `csv` in e && typeof e.csv == `string` && e.csv.length) r = URL.createObjectURL(new Blob([e.csv], {
            type: `text/csv`
        }));
        else throw Error(`The requested download is unavailable.`)
    }
    let i = document.createElement(`a`);
    i.href = r || (`url` in e ? e.url : ``), i.download = (t.replace(/[\u0000-\u001f\u007f/\\:*?"<>|]/g, `-`).replace(/^[. ]+|[. ]+$/g, ``) || `results`).replace(/\.(zip|csv|xlsx)$/i, ``) + `.` + n, i.click(), r && setTimeout(() => URL.revokeObjectURL(r), 1e3)
}
var Xe = [`id`],
    Ze = Object.assign(x({
        __name: `BulkJobActions`,
        props: {
            job: {},
            title: {},
            endpoint: {},
            menuTitle: {},
            enriched: {
                type: Boolean
            },
            xlsx: {
                type: Boolean
            }
        },
        emits: [`renamed`],
        setup(e, {
            emit: t
        }) {
            let n = e,
                r = t,
                {
                    request: i
                } = M(),
                o = _(!1),
                s = _(``),
                u = _(!1),
                d = _(``),
                p = F(),
                g = new AbortController;
            te(() => g.abort()), j(o, e => {
                e && (s.value = n.title, d.value = ``)
            });
            async function x(e) {
                if (e === `rename`) {
                    o.value = !0;
                    return
                }
                if (u.value) return;
                u.value = !0, d.value = ``;
                let t = n.endpoint + `/` + n.job.id;
                try {
                    if (e === `download` || e === `enriched` || e === `xlsx`) {
                        let r = e === `enriched` ? `csv` : e === `xlsx` ? `xlsx` : `zip`,
                            a = await i(t, {
                                query: {
                                    download: r
                                },
                                signal: g.signal
                            });
                        g.signal.aborted || Ye(a, n.title, r)
                    } else {
                        let e = await i(t, {
                            method: `POST`,
                            body: {
                                name: s.value.trim()
                            },
                            retry: !1,
                            signal: g.signal
                        });
                        r(`renamed`, e.name), o.value = !1
                    }
                } catch {
                    g.signal.aborted || (d.value = e === `save` ? `Could not save the name. Try again.` : `Download failed. Try again.`)
                } finally {
                    u.value = !1
                }
            }
            return (t, n) => (w(), m(a, null, [e.menuTitle && e.job.complete ? (w(), b(I, {
                key: 0,
                variant: `secondary`,
                size: `compact`,
                pending: v(u) && !v(o),
                disabled: v(u),
                "aria-label": `Download ` + e.menuTitle + ` (ZIP)`,
                title: `Download ZIP`,
                onClick: n[0] || = e => x(`download`)
            }, {
                default: C(() => [S(T, {
                    name: `export`
                })]),
                _: 1
            }, 8, [`pending`, `disabled`, `aria-label`])) : e.menuTitle ? (w(), b(I, {
                key: 1,
                variant: `secondary`,
                size: `compact`,
                disabled: ``,
                "aria-hidden": `true`,
                class: `ui-button-space`
            }, {
                default: C(() => [S(T, {
                    name: `export`
                })]),
                _: 1
            })) : l(``, !0), e.menuTitle ? (w(), b(h, {
                key: 2,
                label: `More actions for ` + e.menuTitle,
                disabled: v(u),
                items: [...e.job.complete && e.enriched ? [{
                    value: `enriched`,
                    label: `Download results CSV`
                }] : [], ...e.job.complete && e.xlsx ? [{
                    value: `xlsx`,
                    label: `Download Excel (.xlsx)`
                }] : [], {
                    value: `rename`,
                    label: `Rename`
                }],
                onSelect: x,
                onCloseAutoFocus: n[1] || = e => {
                    v(o) && e.preventDefault()
                }
            }, {
                trigger: C(() => [S(I, {
                    variant: `secondary`,
                    size: `compact`
                }, {
                    default: C(() => [S(T, {
                        name: `more`
                    })]),
                    _: 1
                })]),
                _: 1
            }, 8, [`label`, `disabled`, `items`])) : l(``, !0), S(ee, {
                open: v(o),
                "onUpdate:open": n[5] || = e => z(o) ? o.value = e : null,
                title: `Rename job`
            }, se({
                actions: C(() => [S(I, {
                    variant: `secondary`,
                    disabled: v(u),
                    onClick: n[4] || = e => o.value = !1
                }, {
                    default: C(() => [...n[6] || = [f(`Cancel`, -1)]]),
                    _: 1
                }, 8, [`disabled`]), S(I, {
                    form: v(p),
                    type: `submit`,
                    pending: v(u),
                    disabled: !v(s).trim() || v(s).trim() === e.title
                }, {
                    default: C(() => [...n[7] || = [f(`Save name`, -1)]]),
                    _: 1
                }, 8, [`form`, `pending`, `disabled`])]),
                default: C(() => [y(`form`, {
                    id: v(p),
                    onSubmit: n[3] || = ue(e => x(`save`), [`prevent`])
                }, [S(c, {
                    id: v(p) + `-name`,
                    modelValue: v(s),
                    "onUpdate:modelValue": n[2] || = e => z(s) ? s.value = e : null,
                    label: `Job name`,
                    required: ``,
                    maxlength: `160`,
                    disabled: v(u)
                }, null, 8, [`id`, `modelValue`, `disabled`])], 40, Xe), v(d) ? (w(), b(O, {
                    key: 0,
                    variant: `error`,
                    role: `alert`,
                    message: v(d)
                }, null, 8, [`message`])) : l(``, !0)]),
                _: 2
            }, [e.menuTitle ? void 0 : {
                name: `trigger`,
                fn: C(() => [S(I, {
                    variant: `secondary`,
                    "aria-label": `Rename job`,
                    title: `Rename job`
                }, {
                    default: C(() => [S(T, {
                        name: `pencil`
                    })]),
                    _: 1
                })]),
                key: `0`
            }]), 1032, [`open`]), v(d) && !v(o) ? (w(), b(O, {
                key: 3,
                variant: `error`,
                role: `alert`,
                message: v(d)
            }, null, 8, [`message`])) : l(``, !0)], 64))
        }
    }), {
        __name: `BulkJobActions`
    }),
    Qe = {
        class: `ui-history-list`
    },
    $e = R(x({
        __name: `UiHistoryList`,
        props: {
            items: {},
            text: {},
            searchLabel: {},
            itemLabel: {},
            emptyTitle: {},
            emptyDescription: {
                default: void 0
            },
            pageSize: {
                default: 8
            }
        },
        setup(e) {
            let n = e,
                r = _(``),
                a = _(1),
                o = _(),
                s = u(() => {
                    let e = r.value.trim().toLowerCase();
                    return e ? n.items.filter(t => n.text(t).toLowerCase().includes(e)) : n.items
                }),
                c = u(() => s.value.slice((a.value - 1) * n.pageSize, a.value * n.pageSize));
            return j([r, () => n.items.length], () => {
                a.value = 1
            }), (n, l) => (w(), m(`div`, Qe, [S(_e, {
                ref_key: `searchField`,
                ref: o,
                modelValue: r.value,
                "onUpdate:modelValue": l[0] || = e => r.value = e,
                label: e.searchLabel,
                count: e.items.length
            }, null, 8, [`modelValue`, `label`, `count`]), e.items.length ? s.value.length ? E(n.$slots, `default`, {
                items: c.value
            }, void 0, !0, 2) : (w(), b(t, {
                key: 1,
                compact: ``,
                title: `No ${e.itemLabel} match “${r.value.trim()}”`,
                "action-label": `Clear search`,
                onAction: l[1] || = e => o.value ? .clear()
            }, null, 8, [`title`])) : (w(), b(t, {
                key: 0,
                compact: ``,
                title: e.emptyTitle,
                description: e.emptyDescription
            }, null, 8, [`title`, `description`])), S(i, {
                page: a.value,
                range: {
                    total: s.value.length,
                    pageSize: e.pageSize
                },
                "item-label": e.itemLabel,
                onChange: l[2] || = e => a.value = e
            }, null, 8, [`page`, `range`, `item-label`])]))
        }
    }), [
        [`__scopeId`, `data-v-b19e5a3e`]
    ]);
export {
    Ye as a, J as c, ye as d, G as f, Je as i, K as l, Ze as n, Ke as o, ve as p, qe as r, Q as s, $e as t, be as u
};