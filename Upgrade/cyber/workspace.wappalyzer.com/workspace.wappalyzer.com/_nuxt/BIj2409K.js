//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Ei as t,
    Hi as n,
    Ki as r,
    Ta as i,
    Xi as a,
    aa as o,
    fi as s,
    fn as c,
    hi as l,
    ma as u,
    mi as d,
    ni as f,
    pi as p
} from "#entry";
var m = d(l(), s().int().nonnegative()),
    h = p({
        snapshot: l(),
        label: l(),
        population: l(),
        counts: m,
        categories: m,
        memberships: d(l(), m)
    });

function g(e = n(() => !0)) {
    let {
        api: r,
        session: i,
        request: a
    } = f(), o = n(() => r.value + `/workspaces/` + i.value ? .context.workspace.id + `/leads`), s = t(() => o.value + `/technology-counts`, async (e, {
        signal: t
    }) => h.parse(await a(o.value, {
        query: {
            directory: `technologies`
        },
        signal: t
    })), {
        immediate: e.value
    });
    return u(e, e => {
        e && s.status.value === `idle` && s.execute()
    }), s
}
var _ = [`title`],
    v = a({
        __name: `UiWebsiteCount`,
        props: {
            count: {},
            headline: {
                type: Boolean
            }
        },
        setup(t) {
            return (n, a) => (o(), r(`span`, {
                title: t.count >= 1e4 ? t.count.toLocaleString(`en-US`) : void 0
            }, e(i(c)(t.count, t.headline)), 9, _))
        }
    });
export {
    g as n, v as t
};