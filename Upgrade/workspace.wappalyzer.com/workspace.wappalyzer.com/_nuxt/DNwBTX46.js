//# allFunctionsCalledOnLoad
import {
    Cr as e,
    g as t,
    ni as n,
    o as r,
    vr as i
} from "#entry";
var a = new WeakMap;

function o() {
    let t = n().request;
    return async function(n, r, a, o) {
        let s = `start`,
            c = 0;
        for (;;) {
            r ? .signal ? .throwIfAborted();
            let l = r ? .body,
                u = a && l && typeof l == `object` ? { ...r,
                    body: { ...l,
                        progress: s,
                        progressRevision: c
                    }
                } : r,
                d = await t(n, u);
            if (!d || typeof d != `object` || !(`pending` in d) || d.pending !== !0) return d;
            if (r ? .signal ? .throwIfAborted(), o && `exportProgress` in d) {
                let e = i.safeParse(d.exportProgress);
                e.success && o(e.data)
            }
            if (a && `stage` in d) {
                let t = e.parse(d),
                    n = t.revision !== void 0 && t.revision !== c;
                if (s = t.stage, c = t.revision ? ? 0, a(t), n) continue
            }
            await new Promise(e => setTimeout(e, 650))
        }
    }
}

function s(e) {
    let n = o();
    return async (i, a, o, s) => {
        let c = await n(e() + `/values`, {
            query: {
                field: i,
                search: a,
                limit: o
            },
            signal: s
        });
        if (i === `Technology category`) {
            let e = c.items.filter(e => !r.has(e.value)),
                t = c.items.length - e.length;
            return { ...c,
                items: e,
                total: Math.max(e.length, c.total - t)
            }
        }
        return i !== `Technology` && i !== `Exclude technology` ? c : { ...c,
            items: c.items.map(e => ({ ...e,
                icon: e.icon ? ? t[e.value]
            }))
        }
    }
}
export {
    o as n, s as r, a as t
};