//# allFunctionsCalledOnLoad
import {
    Aa as e,
    Hi as t,
    Ki as n,
    Xi as r,
    aa as i
} from "#entry";
import {
    a,
    n as o
} from "./DYLg8g8q.js";
var s = [`datetime`, `title`],
    c = r({
        __name: `QuotaResetTime`,
        props: {
            resetsAt: {},
            compact: {
                type: Boolean
            }
        },
        setup(r) {
            let c = r,
                l = t(() => new Date(c.resetsAt).getTime() - Date.now() < 864e5 ? a(c.resetsAt) : o(c.resetsAt)),
                u = t(() => new Date(c.resetsAt).toLocaleString(`en-US`, {
                    day: `numeric`,
                    month: `short`,
                    year: `numeric`,
                    hour: `numeric`,
                    minute: `2-digit`,
                    hour12: !0,
                    timeZone: `UTC`,
                    timeZoneName: `short`
                }));
            return (t, a) => (i(), n(`time`, {
                datetime: r.resetsAt,
                title: u.value
            }, e(l.value), 9, s))
        }
    });
export {
    c as t
};