//# allFunctionsCalledOnLoad
import {
    Ei as e,
    Hi as t,
    ni as n
} from "#entry";

function r(r) {
    let {
        api: i,
        session: a,
        request: o
    } = n(), s = t(() => i.value + `/workspaces/` + a.value ? .context.workspace.id + `/watchlist/lifecycle`);
    return e(() => s.value + JSON.stringify(r()), async (e, {
        signal: t
    }) => {
        let n = {};
        if (!a.value) return n;
        let i = r();
        for (let e = 0; e < i.length; e += 25) {
            let r = {
                names: JSON.stringify(i.slice(e, e + 25))
            };
            Object.assign(n, await o(s.value, {
                query: r,
                signal: t
            }))
        }
        return n
    }, `$R9iUrhgQDy`).data
}
export {
    r as t
};