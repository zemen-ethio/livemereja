//# allFunctionsCalledOnLoad
import {
    Di as e
} from "#entry";

function t() {
    let t = e(`assistant-recent-issue`);

    function n(e, n) {
        let r = n && Date.parse(n),
            i = r && Number.isFinite(r) ? new Date(r).toISOString() : void 0;
        t.value = {
            kind: e,
            until: Date.now() + 3e5,
            retryAt: i
        }
    }

    function r(e) {
        (!e || t.value ? .kind.startsWith(e)) && (t.value = void 0)
    }

    function i(e) {
        let n = t.value;
        if (!(!n || Date.now() >= n.until) && /^(?:why (?:did (?:it|this|that) fail|isn['’]t (?:it|this) working|doesn['’]t (?:it|this) work)|what (?:went wrong|happened|does this error mean)|(?:it|this) (?:failed|isn['’]t working)|为什么失败了|怎么回事)[?!.？]*$/i.test(e)) return n
    }
    return {
        remember: n,
        clear: r,
        recent: i
    }
}
export {
    t
};