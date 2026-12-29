//# allFunctionsCalledOnLoad
import {
    tr as e
} from "#entry";
var t = new Set([`gmail.com`, `googlemail.com`, `outlook.com`, `hotmail.com`, `live.com`, `yahoo.com`, `icloud.com`, `me.com`, `proton.me`, `protonmail.com`, `aol.com`, `gmx.com`]);

function n(n) {
    let r = e(n ? .split(`@`)[1] ? ? ``);
    return r && !t.has(r) ? r : ``
}

function r(e, t) {
    return [`recent-websites`, e, t.workspace.id, t.user.id].join(`:`)
}
export {
    r as n, n as t
};