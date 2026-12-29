//# allFunctionsCalledOnLoad
import {
    Ai as e,
    Di as t,
    G as n,
    H as r,
    Hi as i,
    Hn as a,
    Jr as o,
    Kr as s,
    Mr as c,
    Nr as l,
    On as u,
    Or as d,
    Sa as f,
    Sr as p,
    Tt as ee,
    Ur as te,
    W as m,
    Wr as h,
    b as g,
    ba as _,
    gr as ne,
    jn as re,
    jr as ie,
    ki as v,
    ln as ae,
    ma as y,
    ni as b,
    nr as oe,
    oi as x,
    pr as S,
    sr as C,
    tr as se,
    un as w,
    wr as ce,
    xr as le
} from "#entry";
import {
    t as T
} from "./BXcZx26V.js";
import {
    t as ue
} from "./UGDozEtD.js";
import {
    n as E,
    t as de
} from "./DNwBTX46.js";
import {
    t as fe
} from "./DsPesj-W.js";
var D = new Map([
    [`en`, {
        draft: `Select Open Help & support to copy your message into the form. Review your message and click Send request.`,
        form: `In Help & support, describe the issue and select Get help if shown. If you still need help, review your message and choose Send request or Send to support.`,
        limits: `I can’t submit it or check the wait time.`
    }],
    [`zh`, {
        draft: `点击 Open Help & support 将消息复制到表单中。检查您的消息，然后点击 Send request。`,
        form: `在 Help & support 中描述问题。如果看到 Get help，请先点击它。如果仍需帮助，请检查您的消息，然后点击 Send request 或 Send to support。`,
        limits: `我无法代您提交请求或查看等待时间。`
    }],
    [`es`, {
        draft: `Selecciona Open Help & support para copiar tu mensaje al formulario. Revisa tu mensaje y haz clic en Send request.`,
        form: `En Help & support, describe el problema y selecciona Get help si aparece. Si todavía necesitas ayuda, revisa tu mensaje y elige Send request o Send to support.`,
        limits: `No puedo enviarlo ni consultar el tiempo de espera.`
    }],
    [`pt`, {
        draft: `Selecione Open Help & support para copiar sua mensagem para o formulário. Revise sua mensagem e clique em Send request.`,
        form: `Em Help & support, descreva o problema e selecione Get help se essa opção aparecer. Se ainda precisar de ajuda, revise sua mensagem e escolha Send request ou Send to support.`,
        limits: `Não posso enviá-la nem consultar o tempo de espera.`
    }],
    [`ar`, {
        draft: `اختر Open Help & support لنسخ رسالتك إلى النموذج. راجع رسالتك واضغط على Send request.`,
        form: `صف المشكلة في Help & support واختر Get help إذا ظهر هذا الخيار. إذا كنت لا تزال بحاجة إلى مساعدة، فراجع رسالتك واختر Send request أو Send to support.`,
        limits: `لا يمكنني إرسالها أو معرفة وقت الانتظار.`
    }],
    [`fr`, {
        draft: `Sélectionnez Open Help & support pour copier votre message dans le formulaire. Vérifiez votre message et cliquez sur Send request.`,
        form: `Dans Help & support, décrivez le problème et sélectionnez Get help si cette option apparaît. Si vous avez encore besoin d’aide, vérifiez votre message et choisissez Send request ou Send to support.`,
        limits: `Je ne peux pas l’envoyer ni vérifier le délai d’attente.`
    }],
    [`de`, {
        draft: `Wähle Open Help & support, um deine Nachricht ins Formular zu kopieren. Prüfe deine Nachricht und klicke auf Send request.`,
        form: `Beschreibe das Problem unter Help & support und wähle Get help, falls angezeigt. Falls du noch Hilfe brauchst, prüfe deine Nachricht und wähle Send request oder Send to support.`,
        limits: `Ich kann sie nicht absenden oder die Wartezeit abfragen.`
    }],
    [`ja`, {
        draft: `Open Help & support を選んでメッセージをフォームにコピーします。内容を確認し、Send request をクリックしてください。`,
        form: `Help & support で問題を説明し、Get help が表示されたら選択してください。引き続きサポートが必要な場合は、内容を確認して Send request または Send to support を選択してください。`,
        limits: `私が代わりに送信したり、待ち時間を確認したりすることはできません。`
    }]
]);

function pe(e, t) {
    let n = D.get(e ? .toLowerCase().split(`-`)[0] ? ? ``) ? ? D.get(`en`);
    return n[t] + (n[t].endsWith(`。`) ? `` : ` `) + n.limits
}
var O = `Our team may review redacted conversations for up to 30 days to improve answers. Leave out personal details and credentials.`,
    me = [/@|\b(?:my name is|my address is|i live at|contact me at|account number|card number|private key)\b/i, /\b(?:name|address|contact|phone|mobile|login|passcode|authorization|credentials?|key|signature|cookie)\s*[:=]/i, /\b(?:password|token|secret|passcode|api[ _-]?key)\s+(?:is\b|["']?[^\s]{4,}\d|[\w-]{8,})/i, /\b(?:[Ii] am|[Ii]['’]m|[Tt]his is|[Ss]igned by)\s+\p{Lu}\p{Ll}+\s+\p{Lu}\p{Ll}+/u, /\b\d+\s+[\p{L} .-]+\s(?:Street|Road|Avenue|Drive|Lane|Boulevard|St|Rd|Ave)\b/iu, /\b(?:\d{1,3}\.){3}\d{1,3}\b|(?:[\da-f]{0,4}:){2,}[\da-f:]+/i, /\b(?:gh[pousr]_|xox[baprs]-|sk_|pk_|whsec_|ph[cx]_)/i, /\b[A-Z0-9_-]{16,}\b/];

function he(e, t) {
    let n = e.normalize(`NFKC`).replace(/[\p{Cc}\p{Cf}]/gu, ` `).trim();
    if (!n || n.length > t || r(n) || me.some(e => e.test(n))) return `[withheld]`;
    try {
        let e = m(n, t).safe;
        return !e || /:\/\/|\p{L}\.[\p{L}\d-]{2,}/u.test(e) ? `[withheld]` : e
    } catch {
        return `[withheld]`
    }
}
var k = [`all`, `any`, `none`],
    A = [`any`, `all`, `none`],
    j = {
        any: `any of`,
        all: `all of`,
        none: `none of`
    };

function M(e, t) {
    let n = e[t].mode,
        r = `Match ` + j[n];
    return e.filter(e => e.mode === n).length > 1 ? r + ` (group ` + (t + 1) + `)` : r
}

function N(e) {
    return o(e.field, e.values).map(t => w(e.field, t)).join(e.mode === `all` ? ` and ` : ` or `)
}

function P(e) {
    return e.field + ` · ` + N(e)
}
var F = 50,
    I = e => e ? `Finds websites that use this exact word in their domain, title, company name or keywords. For a type of business, use Industry.` : `Finds websites with this word in their domain. For a type of business, use Industry.`;

function L(e, t) {
    return e === `Keyword` ? `“` + t + `”` : e === `Domain suffix` ? `.` + t.replace(/^\.+/, ``) : w(e, t)
}

function ge(e, t) {
    let {
        field: n,
        mode: r,
        values: i,
        technologies: a = []
    } = e, o = a.length + i.length, s = r === `all` ? ` and ` : ` or `;
    if (o > 2 || o > 1 && [...a, ...i].join(s).length > 36) {
        let [e, i] = {
            Technology: [`using`, `technologies`],
            "Technology category": [`matching`, a.length ? `technologies and categories` : `technology categories`],
            Industry: [`in`, `industries`],
            Keyword: [`matching`, `keywords`],
            "Domain suffix": [`ending in`, `domain suffixes`]
        }[n], s = o + ` ` + i;
        return t ? (r === `all` ? `All ` : `Any of `) + s : `Websites ` + e + (r === `all` ? ` all ` : ` any of `) + s
    }
    let c = i.map(e => {
        let t = Array.from(e),
            r = t.length > 32 ? t.slice(0, 31).join(``).trimEnd() + `…` : e;
        return L(n, r)
    }).join(s);
    switch (n) {
        case `Technology`:
            return t ? c : o === 1 ? c + ` websites` : `Websites using ` + c;
        case `Technology category`:
            return a.length ? `Websites matching ` + a[0] + s + `the ` + c + ` category` : `Websites using technology in ` + c;
        case `Industry`:
            return t ? c : `Websites in ` + c;
        case `Keyword`:
            return t && o === 1 ? c + ` keyword` : `Websites matching ` + c;
        case `Domain suffix`:
            return `Websites ending in ` + c
    }
}

function _e(e) {
    return ge(e, !1)
}

function ve(e) {
    if (e.field === `Country`) return N(e);
    if (e.field === `Verified emails` && e.values.length === 1) {
        if (e.values[0] === `Yes`) return `Verified emails`;
        if (e.values[0] === `No`) return `No verified emails`
    }
    return P(e)
}

function R(e, t = !1) {
    let n = e.rules.map(t => `rules` in t ? R(t, e.mode !== `all`) : ve(t));
    return e.mode === `none` ? `Exclude (` + n.join(` or `) + `)` : e.mode === `any` && n.length > 1 ? `Any of (` + n.join(`, `) + `)` : t && n.length > 1 ? `All of (` + n.join(`, `) + `)` : n.join(` · `)
}

function ye(e, t) {
    let n = [ge(e.audience, !0), e.rootPath ? `On homepage` : ``, e.onePerDomain ? `One website per domain` : ``, e.customDomainsOnly ? `Custom domains only` : ``, R(e.filters)];
    for (let [t, r] of Object.entries(e.breakdownFilters ? ? {})) n.push(t + ` · ` + w(t, r));
    if (e.suppressionIds.length) {
        let r = e.suppressionIds.map(e => t.get(e) ? ? `exclusion list`);
        n.push(`Excluding ` + r.join(`, `))
    }
    return n.filter(Boolean).join(` · `)
}

function be(e) {
    return e.mode === `none` || e.mode === `any` && e.rules.length > 1 ? [] : e.rules.flatMap(e => `rules` in e ? be(e) : [e])
}

function xe(e) {
    if (e.values.length === 2 && e.field === `Country` && e.mode === `any`) return `in ` + N(e);
    if (e.values.length !== 1) return;
    let t = L(e.field, e.values[0]);
    switch (e.field) {
        case `Country`:
            return `in ` + t;
        case `Verified emails`:
            return t === `Yes` ? `with verified emails` : t === `No` ? `without verified emails` : void 0;
        case `Technology`:
            return `using ` + t;
        case `Technology category`:
            return `using technology in ` + t;
        case `Exclude technology`:
            return `without ` + t;
        case `Keyword`:
            return `matching ` + t;
        case `Domain suffix`:
            return `ending in ` + t;
        case `Company size`:
            return `with ` + N(e);
        case `Estimated revenue`:
            return t === `Unknown` ? `with unknown revenue` : `with ` + t + ` revenue`;
        case `Industry`:
            return `in the ` + t + ` industry`;
        case `Language`:
            return `in ` + t;
        case `Last observed`:
            return `last observed on ` + t
    }
}

function z(e) {
    let t = ge(e.audience, !0),
        n = 0;
    for (let r of be(e.filters)) {
        let e = xe(r);
        if (e && t.length + 1 + e.length <= F && (t += ` ` + e, n++, n === 2)) break
    }
    if (n) return t;
    let r = _e(e.audience);
    return r.length <= F ? r : t
}
var B = /\b(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may(?!\s+(?:i|we|you)\b)|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/i;

function Se(e) {
    return /\b(?:observed|as of|observation (?:period|window)|date range|time ?frame|weeks?|months?|years?|20\d\d|historical|quarter|periods?)\b/i.test(e) || B.test(e)
}

function Ce(e) {
    let t = /\b(?:last|past|recent)\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) (?:complete )?months?\b/i.exec(e) ? .[1] ? .toLowerCase();
    if (t) return Number(t) || `one two three four five six seven eight nine ten eleven twelve`.split(` `).indexOf(t) + 1
}
var we = /^(?:when (?:was|were) (?:this|these|the) (?:list|data|websites|results|sites) (?:observed|collected)|(?:what|which) (?:dates?|months?|(?:observation )?(?:period|window)|date range|time ?frame) (?:does (?:this|the) (?:list|count|data|period) cover|do these (?:results|counts) cover|(?:is|was) (?:this|the list) (?:from|based on)))[?.!]?$/i;

function Te(e) {
    let t = /^(?:please )?compare ([a-z]+(?: 20\d{2})?) (?:and|with|to|versus|vs\.?) ([a-z]+(?: 20\d{2})?)(?: for this list)?[?.!]?$/i.exec(e);
    if (t && B.test(t[1]) && B.test(t[2])) return t.slice(1)
}

function Ee(e, t) {
    let n = [`jan`, `feb`, `mar`, `apr`, `may`, `jun`, `jul`, `aug`, `sep`, `oct`, `nov`, `dec`].indexOf(e.slice(0, 3).toLowerCase()),
        r = (e.split(` `)[1] || t) + `-` + String(n + 1).padStart(2, `0`);
    return {
        start: r,
        end: r
    }
}

function De(e) {
    let t = Ce(e);
    if (t !== void 0) {
        if (t < 1 || t > 12) throw Error(d);
        return l(t)
    }
    let n = [...e.matchAll(/\b(20\d{2})\b/g)].map(e => e[1]);
    if (!n.length || /\b(before|after|since|until)\b/i.test(e)) return;
    let r = [...e.matchAll(/\b(20\d{2}-(?:0[1-9]|1[0-2]))\b/g)].map(e => e[1]);
    if (r.length) return {
        start: r[0],
        end: r.at(-1)
    };
    let i = [...e.matchAll(new RegExp(B.source, `gi`))].map(e => e[0]);
    return {
        start: i.length ? Ee(i[0], n[0]).start : n[0] + `-01`,
        end: i.length ? Ee(i.at(-1), n.at(-1)).end : n.at(-1) + `-12`
    }
}

function Oe(e, t) {
    if (t.observationPeriod) return S(t.observationPeriod);
    let n = e.periodMonths ? .[t.snapshot];
    return n ? .length ? S({
        start: n[0],
        end: n.at(-1)
    }) : e.periods ? .[t.snapshot] ? ? e.label
}

function ke(e, t, n) {
    if (!t && e.observationPeriod) return `No results.`;
    let r = t > 0 && t < 10 ? `fewer than 10` : t.toLocaleString(`en-US`),
        i = e.filters.rules,
        a = i.length === 1 ? i[0] : void 0,
        o = a && !(`rules` in a) && a.field === `Country` ? a : void 0;
    if (e.audience.field === `Technology` && !e.suppressionIds.length && (!i.length || o)) {
        let t = o ? ` in ` + o.values.map(e => w(`Country`, e)).join(o.mode === `all` ? ` and ` : ` or `) : ``;
        return `I found ` + r + ` websites` + t + ` that use ` + C(e.audience) + `.`
    }
    let s = new Map(n.suppressions.map(e => [e.id, e.name]));
    return `I found ` + r + ` matching websites (` + ye(e, s) + `).`
}

function Ae(e, t, n) {
    let r = e.toLowerCase().replaceAll(`’`, `'`);
    if (/\b(mcp|endpoint|v[23]|api(?! credits?\b))\b/.test(r)) return;
    if (/^(?:请问|请)?(?:我)?(?:想要?|要|需要|打算|如何|怎么|怎样|可以|在哪里)?(?:购买|订阅|开通|升级到?)\s*(?:wappalyzer\s*)?(?:专业版|pro)(?:套餐|计划)?[吗呢?？。!！]*$/.test(r)) return `pro`;
    let i = /\b(check ?out|payment link)\b/.test(r),
        a = /\b(membership|subscription|paid plan|pro|business plan)\b/.test(r),
        o = /\bpro\b/.test(r),
        s = /\b(buy|purchase|subscribe|sign up|upgrade|pay for)\b/.test(r),
        c = /\b(fail(?:ed|s|ing)?|error|declined|broken|try again|not working|doesn't work|won't (?:load|open|work))\b/.test(r),
        l = /\b(?:unable to|cannot|can't|couldn't) (?:(?:i|we) )?(?:buy|purchase|subscribe|pay|upgrade|check out|open checkout|sign up)\b/.test(r);
    if ((c || l) && (i || a && s || n && /\b(payment|subscription|pay|subscribe|upgrade)\b/.test(r))) return `checkout`;
    let u = /\bcredits?\b/.test(r),
        d = /\b(lead[ -]?lists?|lists? of (?:leads|websites|companies)|(?:this|that|the|full) list)\b/.test(r),
        f = t && /\b(lists?|leads?|pay for (?:this|these|it|them)|(?:use|spend) (?:my )?credits?)\b/.test(r);
    if ((d || f) && (u || /\b(buy|purchase|pay(?:ing)? for|payment for|cost of)\b/.test(r))) return `list`;
    if (u || /\b(cancel|renew|refund|downgrade|invoice|switch|annual(?:ly)?|yearly|business)\b/.test(r)) return;
    let p = /\b(one month|1 month|monthly)\b/.test(r);
    if (o && s || o && p && /\b(want|need|get|join)\b/.test(r) || n && (p || s)) return `pro`
}

function je(e, t) {
    return /\p{Script=Han}/u.test(e) ? `Pro 每月可选择两种技术。在本月额度重置前，可以用已选技术创建任意数量的潜在客户列表。每月另有 50,000 个网站的导出额度。` + (t ? `如需按月订阅，请在价格页面选择 Monthly，然后选择 Choose Pro。订阅会每月自动续费，可在 Billing 中取消。` : `请联系工作区所有者或有账单权限的成员订阅。`) : `Pro lets you choose two technologies each month. Reuse those selections for as many lists as you like until your allowance resets. You can export up to 50,000 websites per month.` + (t ? ` For one month of Pro, select Monthly on the pricing page, then Choose Pro. The subscription renews monthly unless you cancel in Billing.` : ` Ask the workspace owner or a member with billing access to subscribe.`)
}

function Me(e, t) {
    let n = e.toLowerCase().replaceAll(`’`, `'`);
    if (!/\b(bulk|api|v[23]|csv|lead lists?|verification)\b/.test(n)) {
        if (t && /^(?:it |that )?(?:still |keeps? )?(?:doesn't work|not working|fails?|failed|failing|same error|no luck|error again)[.!?]*$/.test(n)) return t;
        if (/\b(website (?:look ?up|search|report)|look ?up|load this website|search (?:for )?(?:a |the )?(?:website|company))\b/.test(n)) {
            if (/\b(rate limited|rate limit (?:reached|exceeded)|(?:hit|reached) (?:the |my )?rate limit|too many requests|429)\b/.test(n)) return `limit`;
            if (/\b(timed? ?out|temporarily (?:unavailable|busy)|50[234])\b/.test(n)) return `temporary`;
            if (/\b(fail(?:ed|s|ing)?|error|not working|doesn't work|could not load|try again|won't load)\b/.test(n)) return `unknown`
        }
    }
}

function V(e, t) {
    if (e === `limit`) {
        let e = new Date(t ? ? ``);
        return Number.isFinite(e.getTime()) ? `Website lookup reached its rate limit. Try again after ` + e.toLocaleString() + `.` : `Website lookup reached its rate limit. Wait until the retry time shown, or try again later if no time is shown.`
    }
    return e === `temporary` ? `Website lookup timed out or is temporarily unavailable. Wait a moment and retry the same domain.` : `Check the exact domain in Website lookup and try again. A load error alone doesn’t tell us whether you reached a limit.`
}
var H = {
        sample: `workspace/lead-lists#get-a-sample`,
        catalogue: `workspace/technologies#browse-or-search-the-directory`,
        dates: `workspace/lookup#first-seen-and-last-seen`,
        refresh: `workspace/lookup#request-a-fresh-check`,
        language: `workspace/account#interface-language`,
        category: `workspace/lookup#filter-by-category`
    },
    Ne = /\b(?:https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}\S*/gi;

function Pe(e, {
    previous: t,
    lookup: n,
    leads: r
}) {
    let i = e.toLowerCase().replace(Ne, `website`);
    if (!/\b(api|mcp|sandbox|v[23]|bulk|support|human|agent)\b/.test(i) && !(/\b(?:answers?|repl(?:y|ies)|respond|speak|chat|conversation|assistant|your language)\b/.test(i) && /\b(?:language|idioma)\b/.test(i))) {
        if (/\b(?:cambiar (?:el )?idioma|idioma de (?:la )?interfaz|wappalyzer en español|de ingl[eé]s a español)\b/.test(i)) return `spanish`;
        if (/\b(?:interface|workspace|display|app|ui|wappalyzer) language\b|\b(?:change|switch|set) (?:my |the )?(?:interface |workspace |wappalyzer )?language\b/.test(i) || /\b(?:translate wappalyzer|(?:change|switch) wappalyzer (?:from|to)|language settings)\b/.test(i)) return `language`;
        if (/\b(?:technology catalog(?:ue)?|(?:in|search|check|open) (?:the |your |wappalyzer )?catalog(?:ue)?)\b/.test(i) || t === H.catalogue && /\b(?:catalog(?:ue)?|search for it|is it listed|check for it)\b/.test(i)) return `catalogue`;
        if (!/\b(?:code|request|response|website lookup|dataset|upload|template|research|verification|build|create|generate)\b/.test(i) && (/\bsamples?\b/.test(i) && (r || t === H.sample || /\b(?:lead lists?|download|export|preview|count)\b/.test(i)) || t === H.sample && /\b(?:download|export|load|view|see|get) (?:it|one|that|the count)\b/.test(i))) return `sample`;
        if (/\b(?:first|last) seen\b/.test(i) && (n || t === H.dates || /\b(?:mean|meaning|explain|difference|technology|report)\b/.test(i))) return `dates`;
        if ((n || t === H.refresh || /\b(?:website|report|lookup|fresh check)\b/.test(i)) && /\b(?:refresh|recheck|rescan|fresh check|(?:check|scan|observe) (?:it |this |the site )?(?:again|now)|still checking|checking .+ now|check (?:is )?(?:pending|in progress))\b/.test(i)) return `refresh`
    }
}
var U = new Map(Object.keys(g.Technology).map(e => [e.toLowerCase(), e])),
    W = `(?:it|(?:this|that|the) (?:site|website|store)|this|that)`,
    G = RegExp(`^(?:does ${W} (?:use|have|run(?: on)?)|is ${W}(?: using| built (?:with|on)| powered by| running(?: on)?)?|what about|how about|and) `),
    K = RegExp(` (?:detected |used |installed )?on ${W}$`);

function Fe(e, t) {
    let n = e.toLowerCase().replace(/[?!.]+$/, ``).replace(/[?, ]+yes or no$/, ``).trim().replace(Ne, e => se(e) === t ? `it` : e).replace(G, ``).replace(K, ``).replace(/^is /, ``).replace(/^(?:please )?(?:check (?:if |whether )?)?it (?:uses|has|runs on) /, ``);
    return U.get(n) ? ? U.get(n.replace(/^(?:a|an) /, ``).replace(/ (?:store|site|website|shop)$/, ``))
}

function Ie(e, t) {
    let n = e.toLowerCase().replaceAll(`’`, `'`).replace(/[?!.]+$/, ``).trim(),
        r = /^(?:what is|what's|(?:please )?explain|tell me about) (.+?)(?: used for)?$/.exec(n) ? .[1] ? ? /^what does (.+) do$/.exec(n) ? .[1],
        i = /^(.+?)(?: mention(?:ed)?)?[, .:–-]+what (?:is it|it is|does it do)$/.exec(n) ? .[1];
    if (!r && (!i || /\b(?:and|or)\b|[./]/.test(i))) return;
    let a = t.filter(e => {
        let t = e.toLowerCase();
        return U.has(t) && (r === t || i === t || i ? .endsWith(` ` + t))
    });
    return a.length === 1 ? a[0] : void 0
}

function Le(e, t, n) {
    return n.some(e => e.toLowerCase() === t.toLowerCase()) ? `Wappalyzer detected ${t} on ${e}.` : `Wappalyzer didn’t detect ${t} on ${e}. The site could still use it without exposing it publicly.`
}
var q = Object.keys(g[`Technology category`]),
    J = [`Themes`, `Plugins`];

function Re(e, t, n, r) {
    let i = n.lookupFocus,
        a = n.technology ? .trim().toLowerCase(),
        o = [...new Set(r.map(e => e.name))],
        s = i !== `component` && Fe(e, t);
    if (s) return Le(t, s, o);
    if (i === `named` && a) {
        let n = U.get(a);
        if (n && e.replace(Ne, ``).toLowerCase().includes(a)) return Le(t, n, o)
    }
    let c = (i === `category` || i === `component` ? [...q, ...J].find(e => e.toLowerCase() === a) : void 0) ? ? ze(e);

    function l(e) {
        let t = e.slice(0, 8).join(`, `);
        return e.length > 8 ? t + ` and ` + (e.length - 8) + ` more` : t
    }
    if (i === `list` && o.length) return `Wappalyzer detected ` + l(o) + ` on ` + t + `. Open the report for details.`;
    let u = c ? [...new Set(r.filter(e => e.categories.some(e => e === c || J.includes(c) && e.toLowerCase().endsWith(` ` + c.toLowerCase()))).map(e => e.name))] : [],
        d = u.length ? c + ` detected on ` + t + `: ` + l(u) + `. ` : ``;
    if (i === `component`) return d + `The report shows site-wide detections. It can’t establish what ran on a particular part of the page. Expand a technology in the report to inspect its evidence.`;
    if (c && r.length) return d || `No detections in ` + c + ` appear in this report. The site may use software that isn’t publicly visible.`;
    if (i === `named` || i === `category`) return `I can’t match that to a specific technology or category in this report. Try the exact product name or open the report to review the detections.`
}

function ze(e) {
    let t = e.replace(Ne, ``);
    if (/\b(?:programming|coding) languages?\b/i.test(t)) return `Programming languages`;
    if (/\b(?:hosting|hosted|hosts)\b/i.test(t)) return `Hosting`;
    if (/\b(?:web )?servers?\b/i.test(t)) return `Web servers`;
    if (/\b(?:themes?|templates?)\b/i.test(t)) return `Themes`
}
var Y = {
    email: `workspace/account#change-your-sign-in-email`,
    admin: `workspace/team#add-an-admin`,
    name: `workspace/team#workspace-name`,
    billing: `workspace/billing#check-a-subscription-payment`,
    export: `workspace/lead-lists#_7-export`,
    breakdown: `workspace/lead-lists#audience-breakdown`,
    industry: `workspace/lead-lists#_3-narrow-the-list`
};

function Be(e, t, n) {
    let r = e.toLowerCase().replaceAll(`’`, `'`);
    if (/\b(api|v[23]|mcp|sandbox|support|human|agent|bulk)\b|人工客服|联系支持/.test(r)) return;
    if (!/\b(billing|invoice|notification|alert|verify emails|transfer|invite|member's)\b|账单邮箱|转让|转移|发票/.test(r) && (/\b(change|update|edit|replace|switch)\b.{0,40}\be-?mail\b|(?:更改|变更|更换|修改|换).{0,20}(?:邮箱|邮件地址)/.test(r) || n === Y.email && /^(my (?:own )?email|how do i do that|我的邮箱|怎么改)[?!？]*$/.test(r))) return `email`;
    if (/\b(add|invite|assign|make|grant|appoint|new)\b.{0,45}\badmin(?:istrator)?s?\b|(?:添加|新增|增加|邀请|设置).{0,12}管理员|管理员.{0,8}(?:添加|新增|增加|邀请)/.test(r)) return `admin`;
    if (/\b(?:workspace|organi[sz]ation|team) name\b|\brename (?:my |the |our )?(?:workspace|team|organi[sz]ation)\b|(?:组织|工作区|团队)(?:名|的名|改名)/.test(r)) return `name`;
    let i = /\b(paid|charged|billed)\b.{0,60}\b(but|still|twice|free|upgraded?|yet|already)\b|\b(already paid|paid twice|charged twice)\b/.test(r),
        a = /\b(did .{0,24}(?:pay|renew)|was .{0,20}charged|subscription status|payment status|is .{0,20}subscription active)\b/.test(r),
        o = /\b(payment|renewal|invoice|subscription)\b.{0,36}\b(successful|succeed|pending|paid|confirmed|go through|went through|complete|work)\b/.test(r);
    if (i || a || o || /付款成功|支付成功|付过款|已付款|已支付|续订.{0,20}成功|账单.{0,12}支付/.test(r)) return `billing`;
    if (/\b(export\w*|download\w*)\b/.test(r) && !/\b(samples?|credits?|invoices?|receipts?)\b/.test(r) && /\b(rest|remaining|remainder|more|another|next|left|limits?|quota|allowance|reset|failed|can't|cannot|unable)\b/.test(r) || n === Y.export && /\b(the rest|another batch|when does it reset)\b/.test(r)) return `export`;
    if ((t || /\b(audience|lead list|filtered results)\b/.test(r)) && /\b(breakdown|break down|distribution|audience overview|rank(?:ed|ing)? by|top \d+ (?:cms|technologies))\b/.test(r)) return `breakdown`;
    if (t && /^(?:fintech|healthcare)[.!?]*$/.test(r) || /\b(?:by industry|industry filter|filter.{0,18}industr(?:y|ies))\b/.test(r)) return `industry`
}
var X = Object.keys(g.Country).sort((e, t) => t.length - e.length),
    Ve = RegExp(`\\b(?:` + X.map(e => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)).join(`|`) + `|USA?|UK)\\b`, `gi`);

function He(e, t) {
    let n = e.trim().toLowerCase();
    return t.find(e => e.toLowerCase() === n)
}
var Ue = /\b(?:company size|employees?|small (?:businesses|companies|firms)|smbs?|smes?)\b/i;

function Z(e, t, n = []) {
    let r = [`In Lead lists, start with a keyword or technology.`],
        i = t ? .industries ? .filter(e => !X.some(t => t.toLowerCase() === e.trim().toLowerCase())) ? ? [],
        a = i.map(e => He(e, n)).filter(Boolean),
        o = t ? .companySizes ? ? [],
        c = o.length || Ue.test(e);
    if (!t || i.length) {
        let e = a.join(` or `) || `the closest listed industry`;
        r.push(`Select Add condition, choose Industry and search for ` + e + `. Use Keyword for a term that isn’t listed.`)
    }
    let l = t ? .countries ? .length ? t.countries : (e.match(Ve) ? ? []).filter(e => e !== `us`).map(e => e.toUpperCase() === `UK` ? `GB` : e.toUpperCase() === `USA` ? `US` : e);
    if (l.length && r.push(`Set Country to ` + l.map(e => w(`Country`, e)).join(` or `) + `.`), c) {
        let t = /\b(?:small|smbs?|smes?)\b/i.test(e) && !/\d[\d,– -]* employees?\b/i.test(e);
        r.push(o.length && !t ? `Under Add condition, set Company size to ` + o.map(e => w(`Company size`, e)).join(` or `) + `.` : `Under Add condition, choose Company size and select the employee ranges you mean, such as ` + h[1] + ` or ` + h[2] + ` employees.`)
    }
    let u = t ? .cruxPopularity ? .length ? t.cruxPopularity : s.filter(t => RegExp(`\\b` + t + `\\b`, `i`).test(e));
    return (u.length || /\b(top|popular|popularity|most visited|rank(?:ed|ing)?|traffic|crux)\b/i.test(e)) && (r.push(u.length ? `Choose ` + u.join(` or `) + ` under CrUX popularity.` : `Add a CrUX popularity filter, such as Top 10K.`), r.push(`CrUX groups sites into global popularity bands. Exact rankings and country-specific ranks aren’t available.`)), t ? .unapplied ? .length && r.push(`I couldn’t apply the following filters — ` + t.unapplied.join(`, `) + `.`), r.join(` `)
}

function We() {
    return {
        report: t(`assistant-visible-report`),
        draft: t(`assistant-current-draft`),
        supportDraft: t(`assistant-support-draft`, () => ``)
    }
}

function Ge(e, t, n) {
    let r = [...e.technology ? [e.technology] : [], ...e.technologies ? ? []].filter((e, t, n) => e && n.findIndex(t => t.toLowerCase() === e.toLowerCase()) === t);
    if (!n && !r.length) throw Error(`Which technology should this audience use?`);
    let i = p.parse(n ? ? t.initial);
    n || (i.filters = {
        mode: `all`,
        rules: []
    });
    let a = [...e.unapplied ? ? []],
        o = e => {
            let n = fe(`Technology`, e, 1, t.options).items[0];
            return n && n.value.toLowerCase() === e.toLowerCase() ? n.value : void 0
        };
    if (r.length) {
        let t = [];
        for (let e of r) {
            let n = o(e);
            n ? t.push(n) : a.push(`Technology “${e}”`)
        }
        if (!t.length) return;
        i.audience = {
            field: `Technology`,
            mode: t.length > 1 ? e.technologyMode ? ? `all` : `any`,
            values: t
        }
    }

    function s(e, t) {
        let n = i.filters.rules,
            r = () => Error(`This change affects a grouped condition. Review the group in the filter editor.`);
        if (i.filters.mode === `any` && n.length > 1) {
            if (n.some(t => `rules` in t || t.field === e)) throw r();
            i.filters = {
                mode: `all`,
                rules: [{
                    mode: `any`,
                    rules: n
                }]
            }
        }
        let a = [];
        for (let t of i.filters.rules)
            if (`rules` in t) {
                if (!t.rules.some(t => t.field === e)) {
                    a.push(t);
                    continue
                }
                if (t.mode === `none` || t.mode === `any` && t.rules.length > 1) throw r();
                let n = t.rules.filter(t => t.field !== e);
                n.length && a.push({ ...t,
                    rules: n
                })
            } else t.field !== e && a.push(t);
        t.length && a.push({
            field: e,
            mode: `any`,
            values: t
        }), i.filters = {
            mode: `all`,
            rules: a
        }
    }
    if (e.excludeTechnologies ? .length) {
        let t = [];
        for (let n of e.excludeTechnologies) {
            let e = o(n);
            e ? t.push(e) : a.push(`Exclude technology “${n}”`)
        }
        t.length && s(`Exclude technology`, t)
    }
    if (e.companySizes ? .length && s(`Company size`, [...new Set(e.companySizes)]), e.revenueBands ? .length && s(`Estimated revenue`, [...new Set(e.revenueBands)]), e.cruxPopularity ? .length && s(`CrUX popularity`, [...new Set(e.cruxPopularity)]), e.languages ? .length && s(`Language`, [...new Set(e.languages)]), e.industries ? .length) {
        let n = [];
        for (let r of e.industries) {
            let e = He(r, t.options.Industry ? ? []);
            e ? n.push(e) : a.push(`Industry “${r}”`)
        }
        n.length && s(`Industry`, [...new Set(n)])
    }
    e.countries.length && s(`Country`, e.countries.map(e => {
        let n = fe(`Country`, e, 1).items[0];
        if (n ? .detail !== e) throw Error(`Choose a country from the Wappalyzer catalogue.`);
        return t.periods ? e : n.value
    })), e.suffix && s(`Domain suffix`, [e.suffix]), (e.email === `unverified` || e.email === `verified`) && s(`Verified emails`, [e.email === `verified` ? `Yes` : `No`]);
    let c = [...new Set(a)];
    if (e.email === `compare`) {
        s(`Verified emails`, []);
        let e = p.parse(i);
        return s(`Verified emails`, [`Yes`]), {
            plans: [{
                label: `All matches`,
                query: e
            }, {
                label: `With verified emails`,
                query: p.parse(i)
            }],
            unapplied: c
        }
    }
    return {
        plans: [{
            label: `Matching websites`,
            query: p.parse(i)
        }],
        unapplied: c
    }
}

function Ke() {
    let {
        session: t,
        api: o,
        request: s,
        screenPath: d,
        assistantReviewUntil: m,
        inspection: h
    } = b(), g = re(), S = i(() => g.value ? .plan), C = u(), w = v(), fe = e(), {
        draft: D,
        supportDraft: O,
        report: me
    } = We(), k = f(!1), A = E(), j = T();
    y(() => w.path, () => j.clear());
    let M = i(() => [o.value, t.value ? .context.user.id, t.value ? .context.workspace.id, t.value && x(t.value.context).products, t.value ? .context.membership ? .roles.join(), t.value ? .context.membership ? .state].join(`/`)),
        N = f(``),
        P = f([]),
        F = f(!1),
        I = i(() => w.path.endsWith(`/lead-lists`) ? `leads` : w.path.endsWith(`/lookup`) ? `lookup` : w.path.includes(`/watchlist`) ? `watchlist` : w.path.endsWith(`/support`) ? `support` : `workspace`),
        L = i(() => {
            let e = {
                icon: `gauge`,
                text: `How do I check my allowances?`,
                detail: `Your plan, quotas and when they reset`
            };
            if (!t.value || !x(t.value.context).products) return [e, {
                icon: `credit-card`,
                text: `How do I download my invoice?`,
                detail: `Billing and payment records`
            }, {
                icon: `team`,
                text: `How do I invite team members?`,
                detail: `Members and their roles`
            }];
            let n = {
                    icon: `list`,
                    text: `Build a lead list`,
                    detail: `Find websites by the technology they use`
                },
                r = {
                    icon: `globe`,
                    text: `Look up a website`,
                    detail: `See the technologies a website uses`
                },
                i = {
                    icon: `bookmarks`,
                    text: `Watch a website`,
                    detail: `Follow a website’s technology changes`
                };
            return I.value === `leads` && D.value ? [{
                icon: `filter`,
                text: `Narrow this list to Australia`,
                detail: `Refine the list you have open`
            }, { ...n,
                detail: `Start from a technology or category`
            }, r, e] : I.value === `watchlist` ? [i, {
                icon: `file-text`,
                text: `What changes does Watchlist show?`,
                detail: `How Watchlist reports work`
            }, n, r] : [n, r, i, e]
        }),
        ge = i(() => !t.value || !x(t.value.context).products ? [`How do allowances work?`, `How do I download my invoice?`, `How do I invite team members?`] : [`Build a Shopify list`, `Look up a website`, `Watch a website`, `How do allowances work?`]),
        _e = new Map([
            [`Build a lead list`, `leads`],
            [`Look up a website`, `lookup`],
            [`Watch a website`, `watch`]
        ]),
        ve = {
            leads: `Which technology or category should the list include?`,
            lookup: `Which website would you like to look up?`,
            watch: `Which website would you like to watch?`
        };

    function R(e, n = S.value === `Free` && !g.value ? .included) {
        if (!e || !t.value) return;
        let r = x(t.value.context);
        return {
            usage: n ? {
                icon: `gauge`,
                label: `Compare plans`,
                to: ue,
                external: !0
            } : {
                icon: `gauge`,
                label: `Open Usage & quotas`,
                to: d(`/settings/usage`)
            },
            billing: r.billing ? {
                icon: `credit-card`,
                label: `Open Billing`,
                to: d(`/settings/billing`)
            } : {
                icon: `gauge`,
                label: `Open Usage & quotas`,
                to: d(`/settings/usage`)
            },
            credits: {
                icon: `coins`,
                label: `Open API credits`,
                to: d(`/settings/credits`)
            },
            "api-keys": {
                icon: `key`,
                label: `Open API keys`,
                to: d(`/settings/api-keys`)
            },
            members: {
                icon: `team`,
                label: `Open Members`,
                to: d(`/settings/members`)
            },
            account: {
                icon: `user`,
                label: `Open Account settings`,
                to: `/account`
            },
            integrations: {
                icon: `plug`,
                label: `Open Integrations`,
                to: d(`/settings/integrations`)
            },
            ...r.products ? {
                leads: {
                    icon: `list`,
                    label: `Open Lead lists`,
                    to: d(`/lead-lists`)
                },
                lookup: {
                    icon: `globe`,
                    label: `Open Website lookup`,
                    to: d(`/lookup`)
                },
                verify: {
                    icon: `envelope`,
                    label: `Open Email verification`,
                    to: d(`/verify`)
                },
                watchlist: {
                    icon: `bookmarks`,
                    label: `Open Watchlist`,
                    to: d(`/watchlist`)
                },
                technologies: {
                    icon: `chart-bar`,
                    label: `Open Technologies`,
                    to: d(`/technologies`)
                }
            } : {}
        }[e]
    }

    function ye(e) {
        let t = [];
        for (let n of P.value.slice(0, e).slice(-4)) {
            if (n.localStatus) continue;
            let e = n.question.trim().slice(0, 300);
            if (!e) continue;
            t.push({
                role: `user`,
                text: e
            });
            let r = ((n.reportEvidence ? `Website report for ` + n.website : n.text) || n.previews ? .map(e => e.sentence).join(` `) || n.error || ``).trim().slice(0, 300);
            r && t.push({
                role: `assistant`,
                text: r
            })
        }
        return t.slice(-8)
    }

    function be(e) {
        if (!e) return ``;
        let t = new Date(e);
        return Number.isNaN(t.getTime()) ? `` : new Intl.DateTimeFormat(`en-US`, {
            month: `short`,
            day: `numeric`,
            timeZone: `UTC`
        }).format(t)
    }
    let xe, z, B, Ce, U = ``,
        W = 0;

    function G(e, n, r = {}) {
        if (!e.review || !t.value || h || Date.now() >= m.value) return;
        let {
            conversation: i,
            turn: a
        } = e.review;
        fetch(o.value + `/workspaces/` + t.value.context.workspace.id + `/assistant-review`, {
            method: `POST`,
            keepalive: !0,
            headers: {
                "Content-Type": `application/json`
            },
            body: JSON.stringify({
                conversation: i,
                turn: a,
                kind: n,
                ...r
            })
        }).catch(() => {})
    }

    function K(e, t) {
        h || Date.now() >= m.value || (U || = crypto.randomUUID(), e.review = {
            conversation: U,
            turn: ++W,
            started: performance.now()
        }, G(e, `question`, {
            question: he(e.question, 1200),
            requestId: t,
            screen: I.value,
            plan: S.value
        }))
    }

    function q(e, t = !1) {
        if (!e.review) return;
        let n = [e.text, e.error, e.observation, ...e.previews ? .map(e => e.sentence) ? ? [], e.link ? .label, e.website && `Open website report`, e.watch && `Review in Add websites`, e.contact && `Open Help & support`, ...e.examples ? ? []].filter(Boolean).join(` `);
        G(e, `answer`, {
            answer: e.localStatus || e.reportEvidence ? `[withheld]` : he(n, 6e3),
            error: t,
            citation: e.citations ? .[0],
            action: e.action ? ? (t ? `error` : e.awaiting ? `starter` : `period`),
            elapsedMs: Math.round(performance.now() - e.review.started)
        })
    }

    function J(e, t) {
        G(e, t)
    }

    function X() {
        j.clear(), U = ``, W = 0, xe ? .abort(), xe = void 0, z = void 0, B = void 0, Ce = void 0, N.value = ``, P.value = [], F.value = !1, k.value = !1, O.value = ``, me.value = void 0
    }
    y(M, X, {
        flush: `sync`
    }), _(X);

    function Ve(e, t, n) {
        let r = n.toLowerCase() + `.com`;
        e.awaiting = t, e.text = P.value.at(-2) ? .examples ? .includes(r) ? `To confirm, select ` + r + ` below. For another site, enter its full address including the domain ending.` : `Did you mean ` + r + `? Select it below or enter the full domain.`, e.examples = [r]
    }

    function Ke(e, t, n, r) {
        e.lookupIssue = t, n ? .lookupIssue && (e.lookupHost ? ? = n.lookupHost), e.text = V(t, r), e.link = R(`lookup`), n ? .lookupIssue && n.lookupHost === e.lookupHost && (e.text += ` If it still fails, open Help & support, add the error message and click Send request.`, e.contact = !0, e.contactDraft = `Website lookup keeps failing` + (e.lookupHost ? ` for ` + e.lookupHost : ``) + `. The error message is: `)
    }

    function qe(e, t, r) {
        let i = H[t === `spanish` ? `language` : t];
        e.action = `guide`, e.citations = [i], e.text = t === `spanish` ? `Workspace está disponible en inglés y no tiene un selector de idioma. Si tu navegador permite traducir páginas, puedes usar esa opción para leerlo en español.` : n.find(e => e.id === i) ? .text, t === `catalogue` && (e.link = R(`technologies`)), t === `sample` && (e.link = R(`leads`)), (t === `dates` || t === `refresh`) && (r ? e.website = r : e.link = R(`lookup`))
    }

    function Je(e, t, n) {
        e.website = n, e.citations = [H.category], e.text = `In the website report, open the Category filter and look for ` + t + `. Expand a technology to see the available evidence. Only detected categories appear. A site can use software without exposing it publicly.`
    }

    function Ye(e, t, n) {
        e.action = `guide`, e.citations = [Y.industry], e.text = Z(e.question, t, n), e.link = R(`leads`)
    }
    async function Xe(e, r, i, a, o) {
        if (e.screen = I.value, r === `industry`) return Ye(e);
        e.action = `guide`, e.citations = [Y[r]];
        let c = t.value.context,
            l = x(c),
            u = /\p{Script=Han}/u.test(e.question),
            d = n.find(e => e.id === Y[r]) ? .text;
        if (r === `email`) e.text = u ? `在 Sign-in methods 中选择 Change email，确认身份后输入发送至新邮箱的验证码。工作区所有权不会改变。` : d, h || (e.link = {
            icon: `user`,
            label: `Open Sign-in methods`,
            to: `/account/sign-in`
        });
        else if (r === `admin`) e.text = c.workspace.kind === `personal` || c.membership ? .roles.includes(`owner`) ? u ? `个人工作区需要至少两个席位才能在 Members 中转为团队工作区。所有者可在 Edit roles 中选择 Admin。如有空余席位，也可通过 Invite member 邀请新管理员。` : d : u ? `请联系工作区所有者。只有所有者才能在 Members 中授予 Admin 权限。邀请新成员需要空余席位。` : `Ask your workspace owner to assign Admin in Members. Inviting a new member requires a free seat.`, e.link = R(`members`);
        else if (r === `name`) e.text = u ? `工作区菜单显示当前工作区的名称。创建团队时可在 Members 设置名称。修改个人显示名不会更改团队名称。如需更改已有团队名称，请联系支持。` : d, e.contact = !0, e.contactDraft = u ? `我想更改团队工作区名称。` : `I’d like to change my team workspace name.`;
        else if (r === `billing`) {
            if (e.localStatus = !0, !l.billing || h) e.text = u ? `请让工作区所有者或拥有 Billing 权限的成员核对订阅和发票。` : `Ask the workspace owner or a member with Billing access to check the subscription and invoice.`, e.link = R(`members`);
            else {
                let t = (await s(i + `/billing/subscription`, {
                        signal: a,
                        retry: !1
                    }).catch(() => null)) ? .subscription,
                    n = t ? t.pausedUntil || t.status === `paused` ? [`paused`, `已暂停`] : t.status === `past_due` ? [`past due`, `已逾期`] : t.status === `active` ? t.cancelAt || t.cancelAtPeriodEnd ? [`active with cancellation scheduled`, `有效，已安排取消`] : [`active`, `有效`] : void 0 : void 0;
                e.text = u ? (n ? `当前工作区的订阅状态为` + n[1] + `。` : `我无法确认当前工作区的订阅状态。`) + `请确认所选工作区，在 Billing 中通过 Manage billing 核对发票。如果已扣款却没有相应权限，请联系支持，不要重复付款。` : (n ? `This workspace’s subscription is ` + n[0] + `. ` : `I couldn’t confirm this workspace’s subscription status. `) + `I can’t confirm an individual charge. Check the selected workspace and review the invoice under Billing using Manage billing, if available. If charged without access, contact support before paying again.`, e.link = R(`billing`)
            }
            e.contact = !0, e.contactDraft = u ? `请帮我核对当前工作区的订阅和付款状态。` : `Please check the subscription and payment status for this workspace.`
        } else if (!l.products) e.text = `Ask your workspace owner for the Member role to use Lead lists.`, e.link = R(`members`);
        else if (r === `export`) {
            e.localStatus = !0;
            let t = await s(i + `/leads/usage`, {
                    signal: a,
                    retry: !1
                }).then(e => ce.parse(e)).catch(() => null),
                n = t ? .exportRows;
            if (e.link = R(`usage`, !1), t ? .plan === `Free` && !n ? .remaining) e.text = `Free includes Export sample. Full list exports require a paid plan.`;
            else if (!n) e.text = `I couldn’t check your remaining monthly allowance. Check Usage & quotas before starting another export.`;
            else if (n.remaining === 0) {
                let t = be(n.resetsAt);
                e.text = `Your monthly export allowance is used up. ` + (t ? `It resets on ` + t + `. ` : `Wait for the reset. `) + `Filters and exclusions won’t increase it. Contact sales if you need more rows sooner.`
            } else e.text = o ? .kind === `export-limit` ? `Your last export reached a rate limit. ` + (o.retryAt ? `Try again after ` + new Date(o.retryAt).toLocaleString() + `.` : `Try again later.`) : o || /failed/i.test(e.question) ? `You still have monthly allowance. Check Views & exports for a completed file before retrying. Downloading it again won’t count twice.` : `You have ` + (n.remaining === `unlimited` ? `no monthly row limit` : n.remaining.toLocaleString(`en-US`) + ` monthly rows left`) + `, with up to ` + n.perExport.toLocaleString(`en-US`) + ` websites per file. Exclude previously exported websites before exporting the next batch.`
        } else e.text = d, e.link = R(`leads`)
    }
    async function Q(e = N.value) {
        let i = e.trim();
        if (!t.value || F.value || !i) return;
        let u = P.value.at(-1),
            f = !!u ? .error && u.question === i;
        f && G(u, `retry`);
        let p = (f ? P.value.at(-2) : u) ? .awaiting,
            m = {
                question: i
            },
            h = f ? P.value.length - 1 : P.value.length;
        P.value[h] = {
            question: i
        }, e === N.value && (N.value = ``);
        let g = P.value[h - 1],
            _ = /^(?:(?:look up|check|watch|a) )?([a-z][a-z0-9-]{0,22}[a-z0-9])(?: website)?$/i.exec(i) ? .[1],
            re = _ && !/^(yes|no|help|support|agent|sales|billing|allowances|quota|plan|usage|hi|hello|retry|human|cancel|stop|thanks|please|why|again|ok|website|lookup)$/i.test(_) && he(_, 24) !== `[withheld]` ? _ : void 0;
        if (re && (p === `lookup` || p === `watch`)) {
            K(m, crypto.randomUUID()), Ve(m, p, re), P.value[h] = m, q(m);
            return
        }
        let v = _e.get(i);
        if (v && x(t.value.context).products) {
            K(m, crypto.randomUUID()), m.text = ve[v], m.awaiting = v, P.value[h] = m, q(m);
            return
        }
        let y = o.value + `/workspaces/` + t.value.context.workspace.id,
            b = se(String(w.query.website ? ? w.query.site ? ? ``)) ? ? ``,
            T = I.value === `leads` ? D.value : void 0,
            ue = T && JSON.stringify(T),
            E = B && ue === Ce ? B : T ? ? B,
            O = !r(i),
            M = j.recent(i);
        M && (m.localStatus = !0);
        let L = M ? .kind === `checkout` ? `checkout` : O && Ae(i, !!E || p === `leads`, g ? .citations ? .[0] === `workspace/billing#subscribe`),
            V = L === `pro` && S.value && S.value !== `Free` ? void 0 : L,
            U = M ? .kind === `lookup-limit` ? `limit` : M ? .kind === `lookup-temporary` ? `temporary` : O && Me(i, u ? .lookupIssue),
            W = I.value === `leads` || !!E || p === `leads`,
            J = M ? .kind.startsWith(`export`) ? `export` : O && Be(i, W, g ? .citations ? .[0]),
            Y = b || g ? .website,
            X = x(t.value.context).products ? b ? me.value ? .website === b ? me.value : void 0 : g : void 0,
            Z;
        if (O && X ? .website && X.detections ? .length) {
            let e = X.detections.map(e => e.name);
            Z = Ie(i, e);
            let t = !Z && Fe(i, X.website);
            if ((t || Z) && (m.action = `lookup`, m.website = X.website, m.detections = X.detections, m.observation = X.observation), t) {
                K(m, crypto.randomUUID()), m.text = Le(X.website, t, e), P.value[h] = m, q(m);
                return
            }
        }
        let We = P.value.slice(Math.max(0, h - 4), h).some(e => e.replyPreference),
            Q = O && !We && Pe(i, {
                previous: g ? .citations ? .[0],
                lookup: I.value === `lookup` || !!Y,
                leads: W
            });
        if (!Z && !J && (V || U || Q)) {
            if (K(m, crypto.randomUUID()), m.screen = I.value, m.action = `guide`, V === `checkout`) m.action = `support`, m.text = (M ? `Checkout couldn’t start. ` : ``) + `Open Help & support, add the checkout error and click Send request. Leave out card details. I can’t send the request for you.`, m.contact = !0, m.contactDraft = `I couldn’t complete checkout. The error message is: `;
            else if (V) {
                let e = x(t.value.context).billing;
                m.text = V === `list` ? `Full lead lists in Workspace require Pro or Business. API credits can pay for API exports, but they don’t unlock Workspace lists. Individual lists aren’t sold separately.` : je(i, e), m.citations = [V === `list` ? `workspace/plans#api-credits` : `workspace/billing#subscribe`], V === `list` && S.value && S.value !== `Free` ? (m.text += ` Your ` + S.value + ` plan already includes list access within its allowances.`, m.link = R(`leads`)) : (!e && V === `list` && (m.text += ` Ask the workspace owner or a member with billing access to subscribe.`), m.link = R(`usage`, !0))
            } else if (U) m.citations = [`workspace/lookup#look-up-one-website`], Ke(m, U, u, M ? .retryAt);
            else if (Q) {
                let e = i.match(Ne),
                    n = e ? e.length === 1 ? se(e[0]) : void 0 : Y;
                qe(m, Q, x(t.value.context).products ? n : void 0), Q === `sample` && g ? .citations ? .[0] === H.sample && (m.text = `In Lead lists, choose a technology. The count and sample appear in the results. Above the sample, choose Export sample, pick a format and select Download.`), Q === `catalogue` && g ? .citations ? .[0] === H.catalogue && (m.text = `Open Technologies and search by technology or category. Try part of the name or another spelling. If you find a match, open it and select Build a lead list.`)
            }
            P.value[h] = m, z = void 0, q(m);
            return
        }
        let Ze = ye(h),
            Qe = {
                question: i,
                awaiting: p,
                screen: I.value,
                hasWebsite: !!b,
                hasDraft: !!E,
                ...S.value ? {
                    plan: S.value
                } : {},
                ...Ze.length ? {
                    history: Ze
                } : {}
            },
            $e = JSON.stringify([Qe, b, E]);
        z ? .signature !== $e && (z = {
            signature: $e,
            id: crypto.randomUUID()
        }), K(m, z.id);
        let et = !1,
            tt = new AbortController,
            $ = tt.signal;
        xe = tt, F.value = !0;
        async function nt(e, t, n) {
            let r = le.parse(await A(y + `/leads/query`, {
                method: `POST`,
                body: {
                    query: t,
                    page: 1,
                    pageSize: 10
                },
                signal: $
            }));
            return {
                label: e,
                query: t,
                sentence: ke(t, r.total, n),
                sample: r.previewTotal !== void 0
            }
        }
        try {
            if (Z) {
                let e = await a(() =>
                    import (`#entry`).then(e => e.p).then(e => e.technologyProfile(Z)), [],
                    import.meta.url).catch(() => void 0);
                $.throwIfAborted(), m.text = e ? .description || `I couldn’t load a description for ` + Z + ` from the technology catalogue.`, P.value[h] = m, z = void 0;
                return
            }
            if (J) {
                await Xe(m, J, y, $, M), $.throwIfAborted(), P.value[h] = m, z = void 0;
                return
            }
            let e = E && Te(i);
            if (E && (we.test(i) || e)) {
                let t = ne.parse(await A(y + `/leads`, {
                        signal: $
                    })),
                    n = Oe(t, E);
                if (e) {
                    let n = ie(E, t) ? .end.slice(0, 4) ? ? String(new Date().getUTCFullYear()),
                        r = e.map(e => Ee(e, n));
                    r[0].start === r[1].start ? m.text = `Choose two different months to compare.` : m.previews = await Promise.all(r.map(async e => {
                        let n = te(E, e, t),
                            r = await nt(Oe(t, n), n, t);
                        return { ...r,
                            sentence: `For ` + r.label + `, ` + r.sentence
                        }
                    }))
                } else m.text = `This list covers ` + n + `.`;
                $.throwIfAborted(), P.value[h] = m, z = void 0;
                return
            }
            let r = await s(y + `/assistant`, {
                method: `POST`,
                body: { ...Qe,
                    requestId: z.id
                },
                signal: $,
                retry: !1
            });
            m.action = r.action, m.screen = Qe.screen;
            let o = r.action === `lookup` && ze(i),
                u = se(r.host || b || r.action === `lookup` && g ? .detections && g.website || ``),
                f = r.action === `lookup` && u && X ? .website === u && X.detections ? .length ? X : void 0,
                _ = /\b(?:unlock|limited|under my limit|upgrade prompt|why.*upgrade|asked to upgrade)\b/i.test(i),
                v = _ && I.value === `leads` && (r.action === `guide` || r.action === `clarify`);
            if (!f && o && Y && u === Y) m.action = `guide`, Je(m, o, Y);
            else if ((r.action === `lookup` || r.action === `watch`) && re && !r.lookupFocus) Ve(m, r.action, re);
            else if (r.action === `guide` && !v) {
                let e = n.find(e => e.id === r.citations[0]);
                m.citations = e ? [e.id] : [], m.text = r.excerpt || e ? .text.split(/(?<=\.) /)[0], r.lookupFocus === `replyLanguage` ? m.replyPreference = !0 : m.citations.length || (m.examples = ge.value);
                let t = r.host ? se(r.host) : void 0;
                t && (m.website = t), r.nextStep === `support` ? (m.text = pe(r.languages ? .[0], `draft`), m.examples = void 0, m.contact = !0, m.contactDraft = i) : r.nextStep && !(t && r.nextStep === `lookup`) && (m.link = R(r.nextStep))
            } else if (r.action === `usage` || v) {
                if (m.action = `usage`, x(t.value.context).products) {
                    let [e, t] = await Promise.all([s(y + `/leads/usage`, {
                        signal: $
                    }), s(y + `/watchlist`, {
                        query: {
                            directory: `1`,
                            summary: `1`
                        },
                        signal: $
                    }).catch(() => void 0)]), n = ce.parse(e);
                    if (n.plan === `Free` && (n.included || t && t.limit !== 0)) m.text = `You can preview lead list counts and samples.` + (t && typeof t.limit == `number` && t.limit > 0 ? ` You’ve used ${t.watched} of ${t.limit.toLocaleString(`en-US`)} Watchlist places.` : ``) + ` Open Usage & quotas to check your allowances.`;
                    else if (n.plan === `Free`) m.text = `You’re on the Free plan. You can look up websites and preview lead list counts and samples. Your plan includes 0 full list exports and 0 Watchlist places. Unlocking full lists requires a paid plan.`;
                    else {
                        let e = [];
                        if (n.exportRows) {
                            let t = n.exportRows.remaining,
                                r = n.exportRows.limit;
                            e.push(t === `unlimited` || r === `unlimited` ? `unlimited exported websites` : `${t.toLocaleString(`en-US`)} of ${r.toLocaleString(`en-US`)} exported websites left`)
                        }
                        if (n.plan === `Pro`) {
                            let t = Math.max(0, n.limit - n.technologies.length);
                            e.push(`${t} of ${n.limit} monthly technology selections left`), n.technologies.length && e.push(`selected ` + n.technologies.join(`, `));
                            let r = T && c(T),
                                i = r ? .filter(e => !n.technologies.includes(e));
                            r === null ? e.push(`this audience requires Business because it is not a technology-only audience`) : i ? .length && i.length > t ? e.push(`this list needs more selections than you have left (` + i.join(`, `) + `). Remove those technologies, wait for the reset or upgrade`) : i ? .length ? e.push(`you have enough selections to unlock ` + i.join(`, `)) : r ? .length ? e.push(`your selections cover this list`) : _ && e.push(`each new technology needs a selection, even when combined in one list`), _ && r !== null && (!i || i.length <= t) && (m.contact = !0, m.contactDraft = `Please check why I see an upgrade prompt when unlocking a lead list.`)
                        }
                        t && t.limit !== `unlimited` && t.limit > 0 && e.push(`${t.watched} of ${t.limit.toLocaleString(`en-US`)} Watchlist places used`);
                        let r = be(n.exportRows ? .resetsAt),
                            i = n.plan === `Pro` ? be(n.resetsAt) : ``,
                            a = i || r,
                            o = r && i && r !== i ? ` Technology selections reset on ${i}. Exports reset on ${r}.` : a ? ` Allowances reset on ${a}.` : ``;
                        m.text = `You’re on the ${n.plan} plan${e.length?` — `+e.join(`, `):``}.${o}`
                    }
                    m.link = R(`usage`, !1)
                } else m.text = `You can view your workspace plan and allowances on Usage and quotas.`, m.link = R(`usage`)
            } else if (r.action === `support`) {
                let e = /^I’m an AI assistant\b/.test(r.excerpt ? ? ``);
                m.text = pe(r.languages ? .[0], e ? `form` : `draft`), m.contact = !0, e || (m.contactDraft = i), $.throwIfAborted(), P.value[h] = m, z = void 0, e && I.value !== `support` && (G(m, `support`), C.track(`assistant_support_opened`, {
                    screen: I.value,
                    reason: `human`
                }), k.value = !1, await fe.push(d(`/support`)));
                return
            } else if (r.action === `leads` && !r.technology && !r.technologies ? .length && !(r.refine && E) && (r.industries ? .length || r.companySizes ? .length || Ue.test(i))) {
                let e;
                if (r.industries ? .length) {
                    let n = y + `/leads`,
                        r = t.value && de.get(t.value),
                        i = r ? .base === n && r.until > Date.now() ? r.data : await A(n, {
                            signal: $
                        }).then(e => ne.parse(e)).catch(() => void 0);
                    $.throwIfAborted(), e = i ? .options.Industry
                }
                Ye(m, r, e)
            } else if (r.action === `leads` && !r.technology && !r.technologies ? .length && !(r.refine && E) || (r.action === `watch` || r.action === `lookup`) && !u) m.awaiting = r.action, m.text = ve[r.action];
            else if (r.action === `leads`) {
                let e = ne.parse(await A(y + `/leads`, {
                    signal: $
                }));
                $.throwIfAborted();
                let t = Ge(r, e, r.refine ? E : void 0);
                if (!t) {
                    let t = r.technology || r.technologies ? .[0],
                        n = t && He(t, e.options.Industry ? ? []);
                    n || r.industries ? .length || r.companySizes ? .length || Ue.test(i) ? Ye(m, n && !r.industries ? .length ? { ...r,
                        industries: [n]
                    } : r, e.options.Industry) : (qe(m, `catalogue`), m.text = `I couldn’t match that technology. Open Technologies and search for part of the name. Use the listed name to build the lead list.`), $.throwIfAborted(), P.value[h] = m, z = void 0;
                    return
                }
                let {
                    plans: n,
                    unapplied: a
                } = t, o = De(i) ? ? (!r.refine && e.periodMonths ? l(3) : void 0);
                if (o)
                    for (let t of n) t.query = te(t.query, o, e);
                m.previews = await Promise.all(n.map(t => nt(t.label, t.query, e))), $.throwIfAborted(), a.length && (m.unapplied = a);
                let s = n[0].query.snapshot,
                    c = Oe(e, n[0].query);
                Se(i) ? m.text = (n.length > 1 ? `These counts cover ` : `This count covers `) + c + `.` : r.refine && B ? .snapshot === s || (m.observation = `Observed ` + c), B = n[0].query, Ce = ue
            } else if (r.action === `watch` || r.action === `lookup`) {
                let e = u;
                if (!e) throw Error(`Which website would you like to use?`);
                if (r.action === `watch`) {
                    let [t, n] = await Promise.all([s(y + `/watchlist`, {
                        query: {
                            directory: `1`,
                            summary: `1`
                        },
                        signal: $
                    }), s(y + `/watchlist`, {
                        method: `POST`,
                        body: {
                            action: `check`,
                            hosts: [e]
                        },
                        signal: $
                    })]);
                    n.existing.includes(e) ? (m.text = e + ` is already on your Watchlist.`, m.link = R(`watchlist`)) : t.limit === 0 ? (m.text = `Watchlist isn’t included on the Free plan. Upgrade to Pro (up to 100 websites) or Business (up to 1,000 websites) to watch ${e}.`, m.link = R(`usage`, !0)) : t.limit !== `unlimited` && t.watched >= t.limit ? (m.text = `You’ve used all ${t.limit.toLocaleString(`en-US`)} Watchlist places on your plan. Remove a website from your Watchlist or upgrade to add ${e}.`, m.link = R(`watchlist`)) : (m.text = `Add ` + e + ` to your watchlist?`, m.watch = e)
                } else {
                    if (f ? .detections) m.detections = f.detections, m.observation = f.observation;
                    else {
                        m.lookupHost = e;
                        let t = await s(y + `/lookup`, {
                                query: {
                                    hostname: e,
                                    includeHistory: `1`
                                },
                                signal: $,
                                retry: !1
                            }),
                            n = oe.parse(t),
                            r = t.monitoring;
                        m.detections = (r ? .checkedAt ? r.current ? ? [] : ee({ ...n,
                            hostname: e,
                            row: n.row ? ? void 0
                        }).stack).map(({
                            name: e,
                            categories: t
                        }) => ({
                            name: e,
                            categories: t
                        }));
                        let i = r ? .checkedAt ? ae(r.checkedAt.slice(0, 10)) : n.label;
                        i && (m.observation = `Observed ` + i)
                    }
                    let t = m.detections,
                        n = new Set(t.map(e => e.name)).size,
                        a = Re(i, e, r, t);
                    a && n ? (m.reportEvidence = !0, m.text = a, m.citations = [H.category]) : m.text = n ? `${n.toLocaleString(`en-US`)} ${n===1?`technology`:`technologies`} found on ${e}.` : `No recorded technologies were found for ` + e + `.`, n || (m.emptyHost = e, m.text = g ? .emptyHost === e ? `Still empty? Open Help & support below, add the technology you expected and click Send request.` : m.text + ` We may lack recent data or the site may block detection. Check the exact subdomain and try the browser extension on the live page. You can report missing detections through Help & support.`, m.citations = [`integrations/extension`], m.contact = !0, m.contactDraft = `Missing technologies on ` + e + `. I expected to see: `), m.website = e
                }
            } else m.text = r.excerpt || `I couldn’t find an answer for that. Try one of these examples, or ask about plans, billing or settings.`, m.examples = ge.value;
            let S = m.action === `clarify` && g ? .action === `clarify`,
                w = !o && !r.lookupFocus && m.citations ? .[0] !== `workspace/lead-lists#_1-choose-a-starting-audience` && m.text && m.text === g ? .text && !m.emptyHost && !m.examples ? .length;
            if (S || w || m.awaiting && p === m.awaiting && !m.examples) {
                m.contact = m.action !== `clarify`, m.examples = void 0;
                let e = /[پچژگکی]/.test([i, g ? .question, g ? .text].join(` `));
                m.text = S && r.excerpt && r.excerpt !== g ? .text && !P.value.slice(Math.max(0, h - 3), h).some(e => e.text === r.excerpt) ? r.excerpt : e ? `لطفاً هدف خود را با یک مثال بنویسید یا برای کمک از بخش پشتیبانی پیام بفرستید.` : m.awaiting === `lookup` || m.awaiting === `watch` ? `Enter the full domain, such as example.com, or open Help & support.` : S ? `Describe the result you want with an example, or open Help & support to ask our team.` : m.action === `usage` ? `Open Usage & quotas for the breakdown. If the numbers don’t explain a restriction, ask support to check your workspace.` : m.action === `lookup` ? `Open the website report below for the full list. If a detection is missing, share the domain and expected technology with support.` : `I couldn’t resolve that. ` + pe(r.languages ? .[0], m.contactDraft ? `draft` : `form`)
            }
            $.throwIfAborted(), P.value[h] = m, z = void 0
        } catch (e) {
            if (!$.aborted) {
                et = !0;
                let t = e,
                    n = t.status ? ? t.statusCode,
                    r = [t.data ? .error, t.data ? .data ? .error].find(e => typeof e == `string` && !!e),
                    a = t.data ? .data ? ? t.data;
                if (n === 503 && !m.action && a ? .code === `assistant_attempt_failed` && (z = void 0), m.lookupHost && a ? .code !== `verification` && (n === 429 || n && n >= 500)) {
                    let e = n === 429 ? `limit` : a ? .code === `timeout` || [502, 503, 504].includes(n) ? `temporary` : `unknown`;
                    Ke(m, e, u, a ? .retryAt), e !== `limit` && !m.contact ? (m.error = m.text, m.text = void 0, m.retryable = !0) : z = void 0
                } else n === 429 ? (m.error = r ? ? `You have reached the usage limit. Try again later.`, m.errorTone = `warning`, m.retryable = !1, z = void 0) : n === 503 && !m.action && (p === `leads` || /\b(lead lists?|build (?:a |an )?(?:\w+ )?list|find (?:companies|websites)|list of (?:companies|websites))\b/i.test(i)) ? (m.error = `I couldn’t build this list. No new filters were applied. Start with one technology, then add a country or another filter one at a time.`, m.examples = [`Build a lead list`], m.retryable = !0) : n && n >= 400 && n < 500 && n !== 409 && r || !n && t.message && t.name !== `FetchError` && !(t instanceof TypeError) && !(e instanceof TypeError) && !/<no response>|failed to fetch|load failed|networkerror/i.test(t.message) ? (m.text = r ? ? t.message, /\bbrowser extension\b/i.test(m.text ? ? ``) && (m.citations = [`integrations/extension`]), z = void 0) : (m.error = r ? ? (n ? `Could not complete the request. Try again.` : `Assistant is temporarily unavailable.`), m.errorTone = `error`, m.retryable = !0);
                P.value[h] = m
            }
        } finally {
            xe === tt && (F.value = !1, q(m, et))
        }
    }

    function Ze(e) {
        return I.value === `leads` && !!D.value && JSON.stringify(p.parse(D.value)) === JSON.stringify(p.parse(e))
    }

    function Qe(e) {
        if (k.value = !1, !Ze(e)) return C.track(`assistant_draft_opened`, {
            screen: I.value
        }), fe.push({
            path: d(`/lead-lists`),
            query: {
                audience: JSON.stringify(e.audience),
                draft: crypto.randomUUID()
            },
            state: {
                leadDraft: {
                    workspace: t.value.context.workspace.id,
                    query: JSON.parse(JSON.stringify(e))
                }
            }
        })
    }

    function $e(e, t) {
        let n = P.value[e];
        n && !n.feedback && (n.feedback = t ? `helpful` : `not_helpful`, G(n, n.feedback), C.track(`assistant_feedback`, {
            helpful: t,
            action: n.action,
            screen: n.screen ? ? I.value,
            citation: n.citations ? .[0]
        }))
    }

    function et(e, t) {
        C.track(`assistant_citation_clicked`, {
            citation: e,
            screen: t ? ? I.value
        })
    }

    function tt(e, t = `error`) {
        return C.track(`assistant_support_opened`, {
            screen: I.value,
            reason: t
        }), e && (O.value = e), k.value = !1, fe.push(d(`/support`))
    }
    return {
        open: k,
        question: N,
        results: P,
        pending: F,
        starters: L,
        submit: Q,
        openDraft: Qe,
        isCurrentList: Ze,
        rate: $e,
        trackCitation: et,
        support: tt,
        trackReview: J
    }
}
export {
    z as a, j as c, N as d, O as f, ye as i, A as l, Ke as n, P as o, he as p, I as r, k as s, We as t, M as u
};