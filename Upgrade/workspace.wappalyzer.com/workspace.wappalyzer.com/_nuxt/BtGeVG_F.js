//# allFunctionsCalledOnLoad
import {
    Ai as e,
    ki as t,
    ma as n,
    ta as r,
    wa as i
} from "#entry";
var a = [`view`, `site`, `type`, `types`, `activity`, `technology`, `technologies`, `category`, `categories`, `period`, `start`, `end`, `confirmed`, `since`, `page`];

function o(o = !1) {
    let s = t(),
        c = e();

    function l() {
        let e = {};
        for (let t of a) {
            let n = s.query[t];
            typeof n == `string` && (e[t] = n)
        }
        let t = s.query.month;
        if (o && typeof t == `string` && /^\d{4}-(0[1-9]|1[0-2])$/.test(t)) {
            e.start = t + `-01`;
            let n = new Date(e.start + `T00:00:00Z`);
            n.setUTCMonth(n.getUTCMonth() + 1, 0), e.end = n.toISOString().slice(0, 10), e.period = `custom`
        }
        return e
    }
    let u = i(l()),
        d = new Set;
    n(() => s.fullPath, e => {
        d.has(e) || (u.value = l())
    });
    async function f(e) {
        let t = { ...s.query
        };
        for (let e of a) delete t[e];
        Object.assign(t, e), o && (delete t.site, delete t.month);
        let n = {
                path: s.path,
                query: t,
                hash: s.hash
            },
            i = c.resolve(n).fullPath;
        if (s.fullPath !== i) {
            d.add(i);
            try {
                await c.replace(n), await r()
            } finally {
                d.delete(i)
            }
        }
    }
    return {
        initial: u,
        saveSelection: f
    }
}
export {
    o as t
};