//# allFunctionsCalledOnLoad
import {
    Gr as e,
    _ as t,
    b as n,
    g as r,
    ja as i,
    ot as a,
    qr as o,
    st as s,
    un as c,
    v as l,
    y as u
} from "#entry";
var d = i({
        searchLeadValues: () => S
    }),
    f = [`Shopify`, `WordPress`, `WooCommerce`, `Google Analytics`, `Cloudflare`, `Stripe`, `HubSpot`, `Salesforce`, `Webflow`, `Magento`, `Drupal`, `Klaviyo`],
    p = n,
    m = l(n.Technology),
    h = new Set(Object.keys(p[`Technology category`] ? ? {}).filter(e => !m.has(e))),
    g = new Intl.DateTimeFormat(`en-US`, {
        month: `long`,
        year: `numeric`,
        timeZone: `UTC`
    }),
    _ = new Intl.DateTimeFormat(`en-US`, {
        day: `numeric`,
        month: `long`,
        year: `numeric`,
        timeZone: `UTC`
    });

function v(e) {
    return e.normalize(`NFD`).replace(/\p{Mn}/gu, ``).replace(/[\u2013\u2014\u2212]/g, `-`).replace(/\u2019/g, `'`).trim().toLowerCase()
}

function y(e) {
    let t = e.trim(),
        n = /^\d{4}-\d{2}$/.test(t),
        r = new Date((n ? t + `-01` : t) + `T00:00:00Z`);
    if (!Number.isFinite(r.getTime())) return [];
    let i = c(`Last observed`, t),
        a = Object.fromEntries(_.formatToParts(r).map(e => [e.type, e.value])),
        o = a.month.slice(0, 3),
        s = [i, g.format(r), o + ` ` + a.year];
    return n ? s : [...s, _.format(r), a.day + ` ` + o + ` ` + a.year, a.day + ` ` + a.month + ` ` + a.year]
}

function b(e, t, n) {
    let r = [t],
        i = c(e, t);
    if (i !== t && r.push(i), e === `Country` && n) {
        r.push(n);
        let e = c(`Country`, n);
        e !== n && r.push(e)
    } else e === `Company size` ? t.trim().replaceAll(`,`, ``) === `10001+` && r.push(`10,000+ employees`) : e === `Last observed` && r.push(...y(t));
    return r
}

function x(e, t, n) {
    let r = n ? t.replaceAll(`,`, ``) : t;
    if (!r) return 0;
    let i = r.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`),
        a = RegExp(`[^\\p{L}\\p{N}]${i}`, `u`),
        o = 1 / 0;
    for (let t of e) {
        let e = v(t),
            i = n ? e.replaceAll(`,`, ``) : e;
        if (!i.includes(r)) continue;
        let s = i === r ? 0 : i.startsWith(r) ? 1 : a.test(i) ? 2 : 3;
        s < o && (o = s)
    }
    return o
}

function S(n, i, c, l = {}) {
    let d = n === `Exclude technology` ? `Technology` : n,
        m = p[d] ? ? {},
        g = v(i),
        _ = d === `Technology` || d === `Technology category` ? s(i) : void 0,
        y = d === `Technology` && g ? Object.keys(p[`Technology category`] ? ? {}).find(e => !h.has(e) && e.toLowerCase() === g) : void 0,
        S = [...new Set([...Object.keys(m), ...l[d] ? ? []])],
        C = d === `Technology category` ? S.filter(e => !h.has(e)) : S,
        w = d === `Last observed` || o(d),
        T = d === `Company size`,
        E = C.map((e, n) => {
            let r = m[e] ? ? ``,
                i = !g && d === `Technology` ? f.indexOf(e) : -1,
                o = i >= 0 ? i - f.length : _ ? .(e) ? ? x(b(d, e, r), g, T),
                s = y && o > 0 && r.split(`, `).includes(y) && u(y, e),
                c = !g || !_ ? 0 : d === `Technology` ? t(e, r) : a(e);
            return {
                value: e,
                detail: r,
                rank: s ? .5 : o,
                priority: c,
                index: n
            }
        }).filter(e => Number.isFinite(e.rank)).sort((t, n) => t.rank - n.rank || t.priority - n.priority || e(d, t.value, n.value) || (w ? t.index - n.index : t.value.localeCompare(n.value, `en`)));
    return {
        items: E.slice(0, c).map(({
            value: e,
            detail: t
        }) => ({
            value: e,
            detail: t,
            icon: d === `Technology` ? r[e] : void 0
        })),
        total: E.length
    }
}
export {
    d as n, S as t
};