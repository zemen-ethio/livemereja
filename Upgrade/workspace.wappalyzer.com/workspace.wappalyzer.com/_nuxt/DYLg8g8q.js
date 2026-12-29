//# allFunctionsCalledOnLoad
var e = {
        day: `numeric`,
        month: `short`,
        year: `numeric`,
        hour: `numeric`,
        hour12: !0,
        minute: `2-digit`
    },
    t = new Intl.DateTimeFormat(`en-US`, e),
    n = new Intl.DateTimeFormat(`en-US`, { ...e,
        second: `2-digit`
    }),
    r = new Intl.DateTimeFormat(`en-US`, {
        day: `numeric`,
        month: `short`,
        year: `numeric`
    });

function i(e) {
    let t = new Date(e);
    return Number.isFinite(t.getTime()) ? r.format(t) : ``
}

function a(e, r = !1) {
    let i = new Date(e);
    return Number.isFinite(i.getTime()) ? (r ? n : t).format(i) : ``
}
var o = new Intl.RelativeTimeFormat(`en`, {
    numeric: `auto`
});

function s(e) {
    let t = new Date(e).getTime();
    if (!Number.isFinite(t)) return ``;
    let n = (t - Date.now()) / 1e3,
        r = Math.abs(n);
    return r < 45 ? `just now` : r < 3600 ? o.format(Math.round(n / 60), `minute`) : r < 86400 ? o.format(Math.round(n / 3600), `hour`) : r < 2592e3 ? o.format(Math.round(n / 86400), `day`) : i(t)
}
var c = new Intl.DateTimeFormat(`en-US`, {
        day: `numeric`,
        month: `short`
    }),
    l = new Intl.DateTimeFormat(`en-US`, {
        hour: `numeric`,
        hour12: !0,
        minute: `2-digit`
    }),
    u = e => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();

function d(e) {
    let t = new Date(e);
    return Number.isFinite(t.getTime()) ? t.getFullYear() === new Date().getFullYear() ? c.format(t) : r.format(t) : ``
}

function f(e) {
    let t = new Date(e);
    if (!Number.isFinite(t.getTime())) return ``;
    let n = Math.round((u(new Date) - u(t)) / 864e5);
    return (n === 0 ? `today` : n === 1 ? `yesterday` : d(t)) + `, ` + l.format(t)
}
export {
    a,
    f as i,
    i as n,
    d as r,
    s as t
};