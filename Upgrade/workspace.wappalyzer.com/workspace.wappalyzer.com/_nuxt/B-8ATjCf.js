var e = `u` > typeof window ? window : void 0,
    t = `u` > typeof globalThis ? globalThis : e,
    n = t ? .navigator,
    r = t ? .document,
    i = t ? .location,
    a = t ? .fetch,
    o = t ? .XMLHttpRequest && `withCredentials` in new t.XMLHttpRequest ? t.XMLHttpRequest : void 0,
    s = t ? .AbortController,
    c = t ? .CompressionStream,
    l = n ? .userAgent,
    u = typeof globalThis < `u` ? globalThis : e;
u && typeof self > `u` && (u.self = u), u && typeof File > `u` && (u.File = function() {});
var d = e ? ? {},
    f = `0.16.0`,
    p = {
        DEBUG: !1,
        LIB_VERSION: f,
        LIB_NAME: `browser-common`,
        JS_SDK_VERSION: f
    },
    m = function(e) {
        return e.AnonymousId = `anonymous_id`, e.DistinctId = `distinct_id`, e.Props = `props`, e.EnablePersonProcessing = `enable_person_processing`, e.PersonMode = `person_mode`, e.FeatureFlagDetails = `feature_flag_details`, e.FeatureFlags = `feature_flags`, e.FeatureFlagPayloads = `feature_flag_payloads`, e.BootstrapFeatureFlagDetails = `bootstrap_feature_flag_details`, e.BootstrapFeatureFlags = `bootstrap_feature_flags`, e.BootstrapFeatureFlagPayloads = `bootstrap_feature_flag_payloads`, e.OverrideFeatureFlags = `override_feature_flags`, e.Queue = `queue`, e.AiQueue = `ai_queue`, e.AiCaptureQueue = `ai_capture_queue`, e.LogsQueue = `logs_queue`, e.OptedOut = `opted_out`, e.SessionId = `session_id`, e.SessionStartTimestamp = `session_start_timestamp`, e.SessionLastTimestamp = `session_timestamp`, e.PersonProperties = `person_properties`, e.GroupProperties = `group_properties`, e.InstalledAppBuild = `installed_app_build`, e.InstalledAppVersion = `installed_app_version`, e.SessionReplay = `session_replay`, e.PushRegistered = `push_registered`, e.SessionReplayEventTriggerActivatedSession = `session_replay_event_trigger_activated_session`, e.SessionReplayTriggerGroupsActivation = `session_replay_trigger_groups_activation`, e.SurveyLastSeenDate = `survey_last_seen_date`, e.SurveysInProgress = `surveys_in_progress`, e.SurveysSeen = `surveys_seen`, e.Surveys = `surveys`, e.RemoteConfig = `remote_config`, e.FlagsEndpointWasHit = `flags_endpoint_was_hit`, e.DeviceId = `device_id`, e
    }({}),
    h = function(e) {
        return e.GZipJS = `gzip-js`, e.Base64 = `base64`, e
    }({}),
    g = [`$snapshot`, `$pageview`, `$pageleave`, `$set`, `survey dismissed`, `survey sent`, `survey shown`, `$identify`, `$groupidentify`, `$create_alias`, `$$client_ingestion_warning`, `$web_experiment_applied`, `$feature_enrollment_update`, `$feature_flag_called`],
    _ = [`token`];

function v(e, t) {
    return e.indexOf(t) !== -1
}
var y = function(e) {
        return e.trim()
    },
    b = function(e) {
        return e.replace(/^\$/, ``)
    };

function x(e) {
    let t = [];
    return JSON.stringify(e, function(e, n) {
        if (typeof n == `bigint`) return n.toString();
        if (typeof n != `function` && typeof n != `symbol`) {
            if (n instanceof Error) return {
                name: n.name,
                message: n.message,
                stack: n.stack
            };
            if (n && typeof n == `object`) {
                for (; t.length > 0 && t[t.length - 1] !== this;) t.pop();
                if (t.includes(n)) return `[Circular]`;
                t.push(n)
            }
            return n
        }
    }) ? ? `null`
}
var S = Object.prototype,
    C = S.hasOwnProperty,
    w = S.toString,
    T = Array.isArray || function(e) {
        return w.call(e) === `[object Array]`
    },
    E = e => typeof e == `function`,
    D = e => e === Object(e) && !T(e),
    O = e => {
        if (D(e)) {
            for (let t in e)
                if (C.call(e, t)) return !1;
            return !0
        }
        return !1
    },
    k = e => e === void 0,
    A = e => w.call(e) == `[object String]`,
    j = e => A(e) && e.trim().length === 0,
    M = e => e === null,
    N = e => k(e) || M(e),
    P = e => w.call(e) == `[object Number]` && e == e,
    ee = e => P(e) && e > 0,
    F = e => w.call(e) === `[object Boolean]`,
    te = e => v(g, e),
    ne = e => v(_, e);

function re(e) {
    return typeof e != `object` || !e
}

function ie(e, t) {
    return {}.toString.call(e) === `[object ${t}]`
}

function I(e) {
    switch ({}.toString.call(e)) {
        case `[object Error]`:
        case `[object Exception]`:
        case `[object DOMException]`:
        case `[object DOMError]`:
        case `[object WebAssembly.Exception]`:
            return !0;
        default:
            return oe(e, Error)
    }
}

function ae(e) {
    return `u` > typeof Event && oe(e, Event)
}

function oe(e, t) {
    try {
        return e instanceof t
    } catch {
        return !1
    }
}
var se = [!0, `true`, 1, `1`, `yes`],
    ce = e => v(se, e),
    le = [!1, `false`, 0, `0`, `no`];

function ue(e, t, n, r, i, a, o) {
    try {
        var s = e[a](o),
            c = s.value
    } catch (e) {
        n(e);
        return
    }
    s.done ? t(c) : Promise.resolve(c).then(r, i)
}

function L(e) {
    return function() {
        var t = this,
            n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);

            function o(e) {
                ue(a, r, i, o, s, `next`, e)
            }

            function s(e) {
                ue(a, r, i, o, s, `throw`, e)
            }
            o(void 0)
        })
    }
}
var de = `amazonbot,amazonproductbot,app.hypefactors.com,applebot,archive.org_bot,awariobot,backlinksextendedbot,baiduspider,bingbot,bingpreview,chrome-lighthouse,dataforseobot,deepscan,duckduckbot,facebookexternal,facebookcatalog,http://yandex.com/bots,hubspot,ia_archiver,leikibot,linkedinbot,meta-externalagent,mj12bot,msnbot,nessus,petalbot,pinterestbot,prerender,rogerbot,screaming frog,sebot-wa,sitebulb,slackbot,slurp,trendictionbot,turnitin,twitterbot,vercel-screenshot,vercelbot,yahoo! slurp,yandexbot,zoombot,bot.htm,bot.php,(bot;,bot/,crawler,ahrefsbot,ahrefssiteaudit,semrushbot,siteauditbot,splitsignalbot,gptbot,oai-searchbot,chatgpt-user,perplexitybot,better uptime bot,sentryuptimebot,uptimerobot,headlesschrome,lightpanda,cypress,google-hoteladsverifier,adsbot-google,apis-google,duplexweb-google,feedfetcher-google,google favicon,google web preview,google-read-aloud,googlebot,googleother,google-cloudvertexbot,googleweblight,mediapartners-google,storebot-google,google-inspectiontool,bytespider`.split(`,`),
    fe = new Map,
    R = function(e, t = []) {
        if (!e) return !1;
        let n = function(e, t) {
                let n = ``;
                for (let e = 0; t.length > e; e++) {
                    let r = t[e];
                    n += r.length + `:` + r
                }
                return e.length + `:` + e + `|` + t.length + `:` + n
            }(e, t),
            r = fe.get(n);
        if (r !== void 0) return r;
        let i = e.toLowerCase(),
            a = de.concat(t).some(e => i.indexOf(e.toLowerCase()) !== -1);
        return 256 > fe.size || fe.clear(), fe.set(n, a), a
    };

function pe(e, t, n, r, i) {
    return t > n && (r.warn(`min cannot be greater than max.`), t = n), P(e) ? e > n ? (r.warn(` cannot be  greater than max: ` + n + `. Using max value instead.`), n) : t > e ? (r.warn(` cannot be less than min: ` + t + `. Using min value instead.`), t) : e : (r.warn(` must be a number. using max or fallback. max: ` + n + `, fallback: ` + i), pe(i ? ? n, t, n, r))
}
var z = class {
        constructor(e) {
            this.C = {}, this.I = e.I, this.A = pe(e.bucketSize, 0, 100, e.R), this.O = pe(e.refillRate, 0, this.A, e.R), this.$ = pe(e.refillInterval, 0, 864e5, e.R)
        }
        F(e, t) {
            let n = Math.floor((t - e.lastAccess) / this.$);
            n > 0 && (e.tokens = Math.min(e.tokens + n * this.O, this.A), e.lastAccess += n * this.$)
        }
        consumeRateLimit(e) {
            var t;
            let n = Date.now(),
                r = String(e),
                i = this.C[r];
            return i ? this.F(i, n) : (i = {
                tokens: this.A,
                lastAccess: n
            }, this.C[r] = i), i.tokens === 0 || (i.tokens--, i.tokens === 0 && ((t = this.I) == null || t.call(this, e)), i.tokens === 0)
        }
        stop() {
            this.C = {}
        }
    },
    me = `Mobile`,
    he = `Android`,
    ge = `Tablet`,
    _e = `Android Tablet`,
    ve = `iPad`,
    ye = `Apple Watch`,
    be = `Safari`,
    xe = `BlackBerry`,
    Se = `Samsung Internet`,
    Ce = `Chrome`,
    we = `Chrome iOS`,
    Te = `Internet Explorer`,
    Ee = `Internet Explorer Mobile`,
    De = `Opera`,
    Oe = `Microsoft Edge`,
    ke = `Firefox`,
    Ae = `Firefox iOS`,
    je = `Nintendo`,
    Me = `PlayStation`,
    Ne = `Xbox`,
    Pe = `Android Mobile`,
    Fe = `Mobile Safari`,
    Ie = `Windows`,
    Le = `Windows Phone`,
    Re = `Nokia`,
    ze = `Ouya`,
    Be = `Generic tablet`,
    Ve = `Konqueror`,
    He = `Oculus Browser`,
    Ue = `Vivaldi`,
    We = `Yandex`,
    Ge = `Whale`,
    Ke = `DuckDuckGo`,
    qe = `Pale Moon`,
    Je = `Waterfox`,
    Ye = `Brave`,
    Xe = `Claude`,
    Ze = `Codex`,
    Qe = `ChatGPT`,
    $e = `Google Search App`,
    et = RegExp(`Version/(\\d+(\\.\\d+)?)`),
    tt = RegExp(`(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)`),
    nt = new RegExp(Ne, `i`),
    rt = RegExp(`PlayStation \\w+`, `i`),
    it = RegExp(`Nintendo \\w+`, `i`),
    at = RegExp(`BlackBerry|PlayBook|BB10`, `i`),
    ot = {
        "NT3.51": `NT 3.11`,
        "NT4.0": `NT 4.0`,
        "5.0": `2000`,
        5.1: `XP`,
        5.2: `XP`,
        "6.0": `Vista`,
        6.1: `7`,
        6.2: `8`,
        6.3: `8.1`,
        6.4: `10`,
        "10.0": `10`
    },
    st = function(e, t, n, r) {
        return t || = ``,
            function(e) {
                return e ? .brave ? Ye : null
            }(n) || (r ? .detectGoogleSearchApp && v(e, `GSA/`) ? $e : v(e, ` OPR/`) && v(e, `Mini`) ? `Opera Mini` : v(e, ` OPR/`) ? De : at.test(e) ? xe : v(e, `IEMobile`) || v(e, `WPDesktop`) ? Ee : v(e, `OculusBrowser`) ? He : v(e, `SamsungBrowser`) ? Se : v(e, `Edge`) || v(e, `Edg/`) ? Oe : v(e, `Vivaldi/`) ? Ue : v(e, `YaBrowser/`) ? We : v(e, `Whale/`) ? Ge : v(e, `DuckDuckGo/`) || v(e, `Ddg/`) ? Ke : v(e, `Claude/`) ? Xe : v(e, `Codex/`) ? Ze : v(e, `ChatGPT/`) ? Qe : v(e, `FBIOS`) ? `Facebook Mobile` : v(e, `UCWEB`) || v(e, `UCBrowser`) ? `UC Browser` : v(e, `CriOS`) ? we : v(e, `CrMo`) || v(e, Ce) ? Ce : v(e, he) && v(e, be) ? Pe : v(e, `FxiOS`) ? Ae : v(e.toLowerCase(), Ve.toLowerCase()) ? Ve : v(e, `Brave/`) ? Ye : ((e, t) => t && v(t, `Apple`) || function(e) {
                return v(e, be) && !v(e, Ce) && !v(e, he)
            }(e))(e, t) ? v(e, me) ? Fe : be : v(e, `PaleMoon/`) ? qe : v(e, `Waterfox/`) ? Je : v(e, ke) ? ke : v(e, `MSIE`) || v(e, `Trident/`) ? Te : v(e, `Gecko`) ? ke : ``)
    },
    B = {
        [Ee]: [RegExp(`rv:(\\d+(\\.\\d+)?)`)],
        [Oe]: [RegExp(`Edge?\\/(\\d+(\\.\\d+)?)`)],
        [Ce]: [RegExp(`(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)`)],
        [we]: [RegExp(`CriOS\\/(\\d+(\\.\\d+)?)`)],
        "UC Browser": [RegExp(`(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)`)],
        [be]: [et],
        [Fe]: [et],
        [De]: [RegExp(`(Opera|OPR)\\/(\\d+(\\.\\d+)?)`)],
        [ke]: [RegExp(`Firefox\\/(\\d+(\\.\\d+)?)`)],
        [Ae]: [RegExp(`FxiOS\\/(\\d+(\\.\\d+)?)`)],
        [Ve]: [RegExp(`Konqueror[:/]?(\\d+(\\.\\d+)?)`, `i`)],
        [xe]: [RegExp(`BlackBerry (\\d+(\\.\\d+)?)`), et],
        [Pe]: [RegExp(`android\\s(\\d+(\\.\\d+)?)`, `i`)],
        [Se]: [RegExp(`SamsungBrowser\\/(\\d+(\\.\\d+)?)`)],
        [He]: [RegExp(`OculusBrowser\\/(\\d+(\\.\\d+)?)`)],
        [Ue]: [RegExp(`Vivaldi\\/(\\d+(\\.\\d+)?)`)],
        [We]: [RegExp(`YaBrowser\\/(\\d+(\\.\\d+)?)`)],
        [Ge]: [RegExp(`Whale\\/(\\d+(\\.\\d+)?)`)],
        [Ye]: [RegExp(`Brave\\/(\\d+(\\.\\d+)?)`)],
        [Xe]: [tt],
        [Ze]: [tt],
        [Qe]: [tt],
        [Ke]: [RegExp(`(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)`)],
        [qe]: [RegExp(`PaleMoon\\/(\\d+(\\.\\d+)?)`)],
        [Je]: [RegExp(`Waterfox\\/(\\d+(\\.\\d+)?)`)],
        [$e]: [RegExp(`GSA\\/(\\d+(\\.\\d+)?)`)],
        [Te]: [RegExp(`(rv:|MSIE )(\\d+(\\.\\d+)?)`)],
        Mozilla: [RegExp(`rv:(\\d+(\\.\\d+)?)`)]
    },
    ct = function(e, t, n, r) {
        let i = B[st(e, t, n, r)];
        if (k(i)) return null;
        for (let t = 0; i.length > t; t++) {
            let n = e.match(i[t]);
            if (n) return parseFloat(n[n.length - 2])
        }
        return null
    },
    lt = [
        [RegExp(`Xbox; Xbox (.*?)[);]`, `i`), e => [Ne, e && e[1] || ``]],
        [new RegExp(je, `i`), [je, ``]],
        [new RegExp(Me, `i`), [Me, ``]],
        [at, [xe, ``]],
        [new RegExp(Ie, `i`), (e, t) => {
            if (/Phone/.test(t) || /WPDesktop/.test(t)) return [Le, ``];
            if (new RegExp(me).test(t) && !/IEMobile\b/.test(t)) return [`Windows Mobile`, ``];
            let n = /Windows NT ([0-9.]+)/i.exec(t);
            if (n && n[1]) {
                let e = ot[n[1]] || ``;
                return /arm/i.test(t) && (e = `RT`), [Ie, e]
            }
            return [Ie, ``]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, e => e && e[3] ? [`iOS`, [e[3], e[4], e[5] || `0`].join(`.`)] : [`iOS`, ``]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, e => {
            let t = ``;
            return e && e.length >= 3 && (t = k(e[2]) ? e[3] : e[2]), [`watchOS`, t]
        }],
        [RegExp(`(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)`, `i`), e => e && e[2] ? [he, [e[2], e[3], e[4] || `0`].join(`.`)] : [he, ``]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, e => {
            let t = [`Mac OS X`, ``];
            return e && e[1] && (t[1] = [e[1], e[2], e[3] || `0`].join(`.`)), t
        }],
        [/Mac/i, [`Mac OS X`, ``]],
        [/CrOS/, [`Chrome OS`, ``]],
        [/Linux|debian/i, [`Linux`, ``]]
    ],
    ut = function(e) {
        for (let t = 0; lt.length > t; t++) {
            let [n, r] = lt[t], i = n.exec(e), a = i && (E(r) ? r(i, e) : r);
            if (a) return a
        }
        return [``, ``]
    },
    dt = function(e) {
        return it.test(e) ? je : rt.test(e) ? Me : nt.test(e) ? Ne : new RegExp(ze, `i`).test(e) ? ze : RegExp(`(Windows Phone|WPDesktop)`, `i`).test(e) ? Le : /iPad/.test(e) ? ve : /iPod/.test(e) ? `iPod Touch` : /iPhone/.test(e) ? `iPhone` : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? ye : at.test(e) ? xe : /(kobo)\s(ereader|touch)/i.test(e) ? `Kobo` : new RegExp(Re, `i`).test(e) ? Re : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? `Kindle Fire` : /(Android|ZTE)/i.test(e) ? new RegExp(me).test(e) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) || /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? he : _e : RegExp(`(pda|Mobile)`, `i`).test(e) ? `Generic mobile` : new RegExp(ge, `i`).test(e) && !RegExp(`Tablet pc`, `i`).test(e) ? Be : ``
    },
    ft = function(e, t) {
        let n = dt(e);
        return n === ve || n === _e || n === `Kobo` || n === `Kindle Fire` || n === Be ? ge : n === je || n === Ne || n === Me || n === ze ? `Console` : n === ye ? `Wearable` : n ? me : t ? .userAgentDataPlatform === `Android` && (t ? .maxTouchPoints ? ? 0) > 0 ? 600 > Math.min((r = t ? .screenWidth) ? ? 0, (i = t ? .screenHeight) ? ? 0) / ((a = t ? .devicePixelRatio) ? ? 1) ? me : ge : `Desktop`;
        var r, i, a
    },
    pt = /\bFBAV\/(\d+(?:\.\d+)*)/i,
    mt = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, `Instagram`],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, `Threads`],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, `Messenger`, pt],
        [/\bFBAN\/EMA\b/i, `Facebook Lite`, pt],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, `Facebook`, pt],
        [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, `LinkedIn`],
        [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, `Twitter`],
        [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, `TikTok`, /\bapp_version\/(\d+(?:\.\d+)*)/i],
        [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, `WeChat`],
        [/\bLine\/(\d+(?:\.\d+)*)?/i, `Line`],
        [/\bGSA\/(\d+(?:\.\d+)*)?/i, `Google`],
        [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, `Pinterest`],
        [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, `WhatsApp`],
        [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, `Snapchat`],
        [/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, `Bing`],
        [/\bNAVER\(inapp; search;/i, `Naver`, /\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i],
        [/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, `KakaoTalk`]
    ],
    ht = `[Truncated]`,
    gt = `[Unserializable]`;

function _t(e) {
    let t = ``;
    for (let n = 0; e.length > n; n++) {
        let r = e.charCodeAt(n);
        if (55296 > r || r > 56319) t += 56320 > r || r > 57343 ? e[n] : `�`;
        else {
            let r = e.charCodeAt(n + 1);
            56320 > r || r > 57343 ? t += `�` : (t += e[n] + e[n + 1], n++)
        }
    }
    return t
}

function vt(e, t) {
    if (!t) return e;
    let n = [];
    try {
        n = Object.keys(t)
    } catch {
        n = []
    }
    for (let r of n) {
        let n;
        try {
            n = t[r]
        } catch {
            n = gt
        }
        Object.defineProperty(e, r, {
            value: n,
            enumerable: !0,
            writable: !0,
            configurable: !0
        })
    }
    return e
}
var yt = 3e5,
    bt = class {
        record(e) {
            if (e.kind === `too-large`) return;
            if (e.kind !== `retry-later`) return void this.reset();
            if (!e.retryAfterMs) return;
            let t = this.isOpen(),
                n = Date.now(),
                r = Math.min(e.retryAfterMs, yt);
            if (!t) return this.ns = n, void(this.ss = n + r);
            this.ss = Math.max(this.ss, Math.min(n + r, this.ns + yt))
        }
        remainingMs() {
            let e = Date.now();
            if (this.ns - 5e3 > e) return this.reset(), 0;
            let t = Math.min(yt, Math.max(0, this.ss - e));
            return t === 0 && this.reset(), t
        }
        isOpen() {
            return this.remainingMs() > 0
        }
        reset() {
            this.ss = 0, this.ns = 0
        }
        constructor() {
            this.ss = 0, this.ns = 0
        }
    },
    xt = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function St(e, t) {
    return typeof(n = e) == `string` && xt.test(n) ? e : t();
    var n
}

function Ct(e, t) {
    let n = Error(t);
    try {
        Object.defineProperty(n, "name", {
            value: e,
            writable: !0,
            enumerable: !0,
            configurable: !0
        })
    } catch {}
    return n
}

function wt(e) {
    return e && e.split(`#`)[0]
}

function Tt(e, t) {
    let n = setTimeout(e, t);
    return n != null && n.unref && n ? .unref(), n
}

function Et(e, t, n) {
    return Dt.apply(this, arguments)
}

function Dt() {
    return (Dt = L(function*(e, t, n) {
        let r;
        try {
            return yield Promise.race([e, new Promise((e, i) => {
                r = Tt(() => {
                    try {
                        n ? .(), e()
                    } catch (e) {
                        i(e)
                    }
                }, t)
            })])
        } finally {
            clearTimeout(r)
        }
    })).apply(this, arguments)
}

function Ot(e) {
    return Ot = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, Ot(e)
}

function kt(e, t, n) {
    return (t = function(e) {
        var t = function(e) {
            if (Ot(e) != `object` || !e) return e;
            var t = e[Symbol.toPrimitive];
            if (t !== void 0) {
                var n = t.call(e, `string`);
                if (Ot(n) != `object`) return n;
                throw TypeError(`@@toPrimitive must return a primitive value.`)
            }
            return String(e)
        }(e);
        return Ot(t) == `symbol` ? t : t + ``
    }(t)) in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e
}

function At(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
        })), n.push.apply(n, r)
    }
    return n
}

function V(e) {
    for (var t = 1; arguments.length > t; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2 ? At(Object(n), !0).forEach(function(t) {
            kt(e, t, n[t])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : At(Object(n)).forEach(function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        })
    }
    return e
}
var jt, Mt, Nt, Pt;

function Ft(e) {
    let t = globalThis._posthogChunkIds,
        n = globalThis._debugIds;
    if (!t && !n) return;
    let r = t ? Object.keys(t) : [],
        i = n ? Object.keys(n) : [];
    if (Pt && It(t, r, Mt) && It(n, i, Nt)) return Pt;
    Mt = t ? V({}, t) : void 0, Nt = n ? V({}, n) : void 0, Pt = {}, jt ? ? = {};
    let a = (t, n) => {
        for (let r of t) {
            let t = n[r];
            if (!t) continue;
            let i = jt ? .[r];
            if (i) {
                Pt[i] = t;
                continue
            }
            let a = e(r);
            for (let e = a.length - 1; e >= 0; e--) {
                let n = a[e] ? .filename;
                if (n) {
                    Pt[n] = t, jt[r] = n;
                    break
                }
            }
        }
    };
    return n && a(i, n), t && a(r, t), Pt
}

function It(e, t, n) {
    return e && n ? t.length === Object.keys(n).length && t.every(t => e[t] === n[t]) : e === n
}
var Lt = class {
        constructor(e, t, n = []) {
            this.coercers = e, this.stackParser = t, this.modifiers = n
        }
        buildFromUnknown(e, t = {}) {
            let n = t && t.mechanism || {
                    handled: !0,
                    type: `generic`
                },
                r = this.buildCoercingContext(n, t, 0).apply(e),
                i = this.buildParsingContext(t),
                a = this.parseStacktrace(r, i);
            return {
                $exception_list: this.convertToExceptionList(a, n),
                $exception_level: `error`
            }
        }
        modifyFrames(e) {
            var t = this;
            return L(function*() {
                for (let n of e) n.stacktrace && n.stacktrace.frames && T(n.stacktrace.frames) && (n.stacktrace.frames = yield t.applyModifiers(n.stacktrace.frames));
                return e
            })()
        }
        coerceFallback(e) {
            return {
                type: `Error`,
                value: `Unknown error`,
                stack: e.syntheticException ? .stack,
                synthetic: !0
            }
        }
        parseStacktrace(e, t) {
            let n, r;
            if (e.cause != null && (n = this.parseStacktrace(e.cause, t)), e.stack != `` && e.stack != null) try {
                r = this.applyChunkIds(this.stackParser(e.stack, e.synthetic ? t.skipFirstLines : 0), t.chunkIdMap)
            } catch {}
            return V(V({}, e), {}, {
                cause: n,
                stack: r,
                errors: e.errors ? .map(e => this.parseStacktrace(e, t))
            })
        }
        applyChunkIds(e, t) {
            return e.map(e => (e.filename && t && (e.chunk_id = t[e.filename]), e))
        }
        applyCoercers(e, t) {
            for (let n of this.coercers)
                if (n.match(e)) return n.coerce(e, t);
            return this.coerceFallback(t)
        }
        applyModifiers(e) {
            var t = this;
            return L(function*() {
                let n = e;
                for (let e of t.modifiers) n = yield e(n);
                return n
            })()
        }
        convertToExceptionList(e, t) {
            let n = [],
                r = (e, i, a) => {
                    let o = n.length,
                        s = i === void 0 ? V(V({
                            type: typeof t.type == `string` && t.type.length > 0 ? t.type : `generic`
                        }, typeof t.handled == `boolean` ? {
                            handled: t.handled
                        } : t.handled === void 0 ? {
                            handled: !0
                        } : {}), {}, {
                            synthetic: typeof t.synthetic == `boolean` ? t.synthetic : e.synthetic,
                            exception_id: o
                        }) : {
                            type: `chained`,
                            source: a,
                            synthetic: e.synthetic,
                            exception_id: o,
                            parent_id: i
                        },
                        c = {
                            type: e.type,
                            value: e.value,
                            mechanism: s
                        };
                    e.stack && (c.stacktrace = {
                        type: `raw`,
                        frames: e.stack
                    }), n.push(c), e.cause && r(e.cause, o, `cause`);
                    for (let t of e.errors ? ? []) r(t, o, `member`)
                };
            return r(e), n
        }
        buildParsingContext(e) {
            return {
                chunkIdMap: Ft(this.stackParser),
                skipFirstLines: e.skipFirstLines ? ? 1
            }
        }
        getAggregateErrors(e) {
            try {
                if (I(e)) {
                    let t = Object.getPrototypeOf(e);
                    for (let n = 0; t && 100 > n; n++) {
                        let n = Object.getOwnPropertyDescriptor(t, `constructor`) ? .value;
                        if (typeof n == `function` && n.name === `AggregateError`) {
                            let t = e.errors;
                            return T(t) ? t : void 0
                        }
                        t = Object.getPrototypeOf(t)
                    }
                }
            } catch {}
        }
        buildCoercingContext(e, t, n = 0) {
            let r = 0,
                i = 0,
                a = !1,
                o = new Set,
                s = [],
                c = {},
                l = (e, t, n = 0) => {
                    let l = u(t, n),
                        d = l.apply;
                    if (l.apply = t => {
                            s.push(e);
                            try {
                                return d(t)
                            } finally {
                                s.pop()
                            }
                        }, n > 4 || n > 0 && s.indexOf(e) !== -1) return this.coerceFallback(l);
                    let f = typeof e == `object` && !!e || typeof e == `function`;
                    if (n === 0 && r >= 50 || f && o.has(e)) return;
                    f && o.add(e), n === 0 && r++;
                    let p = this.getAggregateErrors(e),
                        m, h;
                    a || = !!p;
                    try {
                        if (m = this.applyCoercers(e, l), !m) throw c
                    } catch (e) {
                        if (e === c) return void(n === 0 && r--);
                        if (!a) throw e;
                        m = this.coerceFallback(l)
                    }
                    if (!p || r >= 50) return m;
                    try {
                        h = p.length
                    } catch {
                        return m
                    }
                    if (!Number.isInteger(h) || 0 > h || h > 4294967295) return m;
                    let g = [];
                    for (let e = 0; 50 > r && 1e3 > i && h > e; e++) {
                        let n;
                        i++;
                        try {
                            n = l.next(p[e])
                        } catch {
                            r++, n = this.coerceFallback(u(t + 1))
                        }
                        n && g.push(n)
                    }
                    return V(V({}, m), {}, {
                        errors: g
                    })
                },
                u = (n, r = 0) => V(V({}, t), {}, {
                    syntheticException: n == 0 ? t.syntheticException : void 0,
                    mechanism: n == 0 ? e : {},
                    apply(e) {
                        let t = l(e, n, r + 1);
                        if (!t) throw c;
                        return t
                    },
                    next: e => l(e, n + 1)
                }),
                d = u(n);
            return V(V({}, d), {}, {
                apply: e => l(e, n) ? ? this.coerceFallback(d)
            })
        }
    },
    Rt = /^([a-z][a-z0-9.+-]+):/i,
    zt = [`http`, `https`, `file`, `blob`, `app`, `capacitor`, `ionic`, `webpack`, `webpack-internal`, `ng`];

function Bt(e) {
    if (!e || e === `<anonymous>`) return !1;
    let t = Rt.exec(e);
    return !t || zt.includes(t[1].toLowerCase())
}

function Vt(e, t, n, r, i) {
    let a = {
        platform: e,
        filename: t,
        function: n === `<anonymous>` ? `?` : n,
        in_app: Bt(t)
    };
    return k(r) || (a.lineno = r), k(i) || (a.colno = i), a
}
var Ht = (e, t) => {
        let n = e.indexOf(`safari-extension`) !== -1,
            r = e.indexOf(`safari-web-extension`) !== -1;
        return n || r ? [e.indexOf(`@`) === -1 ? `?` : e.split(`@`)[0], n ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t]
    },
    Ut = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
    Wt = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
    Gt = /\((\S*)(?::(\d+))(?::(\d+))\)/,
    Kt = (e, t) => {
        let n = Ut.exec(e);
        if (n) {
            let [, e, r, i] = n;
            return Vt(t, e, `?`, +r, +i)
        }
        let r = Wt.exec(e);
        if (r) {
            if (r[2] && r[2].indexOf(`eval`) === 0) {
                let e = Gt.exec(r[2]);
                e && (r[2] = e[1], r[3] = e[2], r[4] = e[3])
            }
            let [e, n] = Ht(r[1] || `?`, r[2]);
            return Vt(t, n, e, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0)
        }
    },
    qt = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
    Jt = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
    Yt = (e, t) => {
        let n = qt.exec(e);
        if (n) {
            if (n[3] && n[3].indexOf(` > eval`) > -1) {
                let e = Jt.exec(n[3]);
                e && (n[1] = n[1] || `eval`, n[3] = e[1], n[4] = e[2], n[5] = ``)
            }
            let e = n[3],
                r = n[1] || `?`;
            return [r, e] = Ht(r, e), Vt(t, e, r, n[4] ? +n[4] : void 0, n[5] ? +n[5] : void 0)
        }
    },
    Xt = /\(error: (.*)\)/;

function Zt(e, t) {
    return e.filename === t.filename && e.function === t.function && e.module === t.module && e.lineno === t.lineno && e.colno === t.colno
}

function Qt(e) {
    for (let t = 1; 10 >= t; t++) {
        let n = e.length - 2 * t;
        if (0 > n) break;
        let r = !0;
        for (let i = 0; t > i; i++)
            if (!Zt(e[n + i], e[n + t + i])) {
                r = !1;
                break
            }
        if (r) {
            for (let r = 0; t > r; r++) e[n + r] = e[n + t + r];
            return e.length = n + t, {
                start: n,
                length: t
            }
        }
    }
}

function $t(e, t) {
    let n = t.start + t.length,
        r = tn(e, t);
    r && e.splice(n + r === e.length ? n : t.start, r)
}

function en(e, t) {
    let n = t.start;
    for (; n > 0 && Zt(e[n - 1], e[n - 1 + t.length]);) n--;
    return t.start - n
}

function tn(e, t) {
    let n = t.start + t.length,
        r = n;
    for (; e.length > r && Zt(e[r], e[r - t.length]);) r++;
    return r - n
}

function nn(e, t) {
    let n = t[0],
        r = e.length - (n ? en(e, n) : 0);
    for (let n of t) r -= tn(e, n);
    return r
}

function rn(e, t, n) {
    for (let r = 0; e.length > r; r++) {
        let i = e[(t + r) % e.length],
            a = e[(n + r) % e.length];
        if (i !== a) return a > i
    }
    return !1
}
var an = class {
        match(e) {
            return this.isDOMException(e) || this.isDOMError(e)
        }
        coerce(e, t) {
            let n = A(e.stack);
            return {
                type: this.getType(e),
                value: this.getValue(e),
                stack: n ? e.stack : void 0,
                cause: e.cause ? t.next(e.cause) : void 0,
                synthetic: !1
            }
        }
        getType(e) {
            return this.isDOMError(e) ? `DOMError` : `DOMException`
        }
        getValue(e) {
            let t = e.name || (this.isDOMError(e) ? `DOMError` : `DOMException`);
            return e.message ? `${t}: ${e.message}` : t
        }
        isDOMException(e) {
            return ie(e, `DOMException`)
        }
        isDOMError(e) {
            return ie(e, `DOMError`)
        }
    },
    on = class {
        match(e) {
            return I(e)
        }
        coerce(e, t) {
            let n = this.getStack(e),
                r = n === void 0 ? t.syntheticException ? .stack : void 0,
                i = !!r;
            return {
                type: this.getType(e),
                value: this.getMessage(e, t),
                stack: n ? ? r,
                cause: e.cause ? t.next(e.cause) : void 0,
                synthetic: i
            }
        }
        getType(e) {
            return e.name || e.constructor.name
        }
        getMessage(e, t) {
            let n = e.message;
            return String(n.error && typeof n.error.message == `string` ? n.error.message : n)
        }
        getStack(e) {
            try {
                let t = e.stacktrace;
                if (typeof t == `string` && t.length > 0) return t;
                let n = e.stack;
                return typeof n == `string` && n.length > 0 ? n : void 0
            } catch {
                return
            }
        }
    },
    sn = class {
        match(e) {
            return !!ie(e, `ErrorEvent`) && (e.error != null || this.Xr(e))
        }
        coerce(e, t) {
            if (e.error != null) return t.apply(e.error);
            let n = t.apply(e.message);
            return V(V({}, n), {}, {
                stack: this.eo(e) ? ? n.stack,
                synthetic: !0
            })
        }
        Xr(e) {
            return A(e.message) && e.message.length > 0
        }
        eo(e) {
            let t = e,
                n = t.lineno ? ? 0,
                r = t.colno ? ? 0;
            if (A(t.filename) && t.filename.length !== 0 && n !== 0) return `Error\n    at ${t.filename}:${n}:${r}`
        }
    },
    cn = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
    ln = class {
        match(e) {
            return typeof e == `string`
        }
        coerce(e, t) {
            let [n, r] = this.getInfos(e);
            return {
                type: n ? ? `Error`,
                value: r ? ? e,
                stack: t.syntheticException ? .stack,
                synthetic: !0
            }
        }
        getInfos(e) {
            let t = `Error`,
                n = e,
                r = e.match(cn);
            return r && (t = r[1], n = r[2]), [t, n]
        }
    },
    un = [`fatal`, `error`, `warning`, `log`, `info`, `debug`];

function dn(e, t = 40) {
    let n = Object.keys(e);
    if (n.sort(), !n.length) return `[object has no keys]`;
    let r = ``;
    for (let e of n) {
        let n = r ? `${r}, ${e}` : e;
        if (n.length > t) break;
        r = n
    }
    return r
}
var fn = class {
        match(e) {
            return typeof e == `object` && !!e
        }
        coerce(e, t) {
            let n = this.getErrorPropertyFromObject(e);
            return n ? t.apply(n) : {
                type: this.getType(e),
                value: this.getValue(e),
                stack: this.getStack(e) ? ? t.syntheticException ? .stack,
                level: this.isSeverityLevel(e.level) ? e.level : `error`,
                synthetic: !0
            }
        }
        getType(e) {
            if (ae(e)) return e.constructor.name;
            let t = `name` in e ? e.name : void 0;
            return A(t) && !j(t) ? t : `Error`
        }
        getValue(e) {
            if (`name` in e && typeof e.name == `string`) {
                let t = `'${e.name}' captured as exception`;
                return `message` in e && typeof e.message == `string` && (t += ` with message: '${e.message}'`), t
            }
            if (`message` in e && typeof e.message == `string`) return e.message;
            let t = this.getObjectClassName(e);
            return `${t&&t!==`Object`?`'${t}'`:`Object`} captured as exception with keys: ${dn(e)}`
        }
        isSeverityLevel(e) {
            return A(e) && !j(e) && un.indexOf(e) >= 0
        }
        getStack(e) {
            try {
                return A(e.stacktrace) && e.stacktrace.length > 0 ? e.stacktrace : A(e.stack) && e.stack.length > 0 ? e.stack : void 0
            } catch {
                return
            }
        }
        getErrorPropertyFromObject(e) {
            for (let t in e)
                if ({}.hasOwnProperty.call(e, t)) {
                    let n = e[t];
                    if (I(n)) return n
                }
        }
        getObjectClassName(e) {
            try {
                let t = Object.getPrototypeOf(e);
                return t ? t.constructor.name : void 0
            } catch {
                return
            }
        }
    },
    pn = class {
        match(e) {
            return ae(e)
        }
        coerce(e, t) {
            let n = e.constructor.name;
            return {
                type: n,
                value: `${n} captured as exception with keys: ${dn(e)}`,
                stack: t.syntheticException ? .stack,
                synthetic: !0
            }
        }
    },
    mn = class {
        match(e) {
            return re(e)
        }
        coerce(e, t) {
            return {
                type: `Error`,
                value: `Primitive value captured as exception: ${String(e)}`,
                stack: t.syntheticException ? .stack,
                synthetic: !0
            }
        }
    },
    hn = class {
        match(e) {
            return ie(e, `PromiseRejectionEvent`) || this.isCustomEventWrappingRejection(e)
        }
        isCustomEventWrappingRejection(e) {
            if (!ae(e)) return !1;
            try {
                let t = e.detail;
                return typeof t == `object` && !!t && `reason` in t
            } catch {
                return !1
            }
        }
        coerce(e, t) {
            let n = this.getUnhandledRejectionReason(e);
            return re(n) ? {
                type: `UnhandledRejection`,
                value: `Non-Error promise rejection captured with value: ${String(n)}`,
                stack: t.syntheticException ? .stack,
                synthetic: !0
            } : t.apply(n)
        }
        getUnhandledRejectionReason(e) {
            try {
                if (`reason` in e) return e.reason;
                if (`detail` in e && e.detail != null && typeof e.detail == `object` && `reason` in e.detail) return e.detail.reason
            } catch {}
            return e
        }
    },
    gn = `$message`,
    _n = `$timestamp`,
    vn = new Set([gn, _n]),
    yn = {
        enabled: !0,
        max_bytes: 32768
    };

function bn(e) {
    return e ? {
        enabled: e.enabled ? ? yn.enabled,
        max_bytes: Sn(e.max_bytes, yn.max_bytes)
    } : V({}, yn)
}
var xn = class {
    constructor(e) {
        this.rs = [], this.ls = 0, this.bo = bn(e)
    }
    setConfig(e) {
        this.bo = bn(e), this.us()
    }
    add(e) {
        let t = function(e) {
            let t;
            try {
                t = x(e)
            } catch {
                return
            }
            try {
                let e = JSON.parse(t);
                if (!D(e)) return;
                let n = e,
                    r = n[gn],
                    i = n[_n];
                return !A(r) || r.trim().length === 0 || !A(i) && !P(i) ? void 0 : {
                    step: n,
                    json: t
                }
            } catch {
                return
            }
        }(e);
        if (!t) return;
        let n = function(e) {
            if (`u` > typeof TextEncoder) return new TextEncoder().encode(e).length;
            let t = encodeURIComponent(e),
                n = 0;
            for (let e = 0; t.length > e; e++) t[e] === `%` ? (n += 1, e += 2) : n += 1;
            return n
        }(t.json);
        n > this.bo.max_bytes || (this.rs.push({
            step: t.step,
            bytes: n
        }), this.ls += n, this.us())
    }
    getAttachable() {
        return this.rs.map(e => e.step)
    }
    clear() {
        this.rs = [], this.ls = 0
    }
    clearThrough(e) {
        let t = this.rs.findIndex(t => t.step === e);
        if (t !== -1) {
            for (let e = 0; t >= e; e++) this.ls -= this.rs[e].bytes;
            this.rs.splice(0, t + 1)
        }
    }
    size() {
        return this.rs.length
    }
    us() {
        for (; this.ls > this.bo.max_bytes && this.rs.length > 0;) {
            let e = this.rs.shift();
            e && (this.ls -= e.bytes)
        }
    }
};

function Sn(e, t) {
    if (!P(e) || 1 / 0 === e || -1 / 0 === e) return t;
    let n = Math.floor(e);
    return 0 > n ? t : n
}
var Cn = e => {
    if (typeof e != `string`) return e;
    try {
        return JSON.parse(e)
    } catch {
        return e
    }
};

function wn(e) {
    return typeof e == `string` || e
}

function Tn(e) {
    return typeof e == `string` ? e : void 0
}
var En = `$feature_flag.$feature_flag_response.$feature_flag_has_experiment.$feature_flag_id.$feature_flag_version.$feature_flag_reason.$feature_flag_request_id.$feature_flag_evaluated_at.$feature_flag_error.locally_evaluated.$groups.$process_person_profile.$geoip_disable.$current_url.$pathname.$referring_domain.utm_source.utm_medium.utm_campaign.utm_content.utm_term.gad_source.mc_cid.gclid.gclsrc.dclid.gbraid.wbraid.fbclid.msclkid.twclid.li_fat_id.igshid.ttclid.rdt_cid.epik.qclid.sccid.oppref.bfcid.irclid._kx.$session_id.$window_id.$lib.$lib_version.$device_id.$is_server.$release_id`.split(`.`),
    Dn = `NativeGzipValidationError`,
    On = e => e.length >= 2 && e[0] === 31 && e[1] === 139,
    kn = (e, t) => e === h.GZipJS || t === h.GZipJS || t === `gzip`,
    An = e => !(!e || typeof e != `object`) && (`name` in e ? String(e.name) : ``) === `NotReadableError`,
    jn, Mn = e => {
        throw Ct(Dn, `Native gzip produced invalid output: ${e}`)
    },
    Nn = 0,
    Pn = !1,
    Fn = function() {
        var e = L(function*(e, t) {
            18 > e.size && Mn(`too-short`);
            let n = new Uint8Array(yield e.slice(0, 10).arrayBuffer());
            On(n) && n[2] === 8 || Mn(`invalid-header`);
            let r = new DataView(yield e.slice(e.size - 8).arrayBuffer()),
                i = t.length >>> 0;
            r.getUint32(4, !0) !== i && Mn(`invalid-size`), (Pn || 3 > Nn) && (r.getUint32(0, !0) !== (e => {
                let t = (() => {
                        if (jn) return jn;
                        jn = [];
                        for (let e = 0; 256 > e; e++) {
                            let t = e;
                            for (let e = 0; 8 > e; e++) t = 1 & t ? 3988292384 ^ t >>> 1 : t >>> 1;
                            jn[e] = t >>> 0
                        }
                        return jn
                    })(),
                    n = 4294967295;
                for (let r = 0; e.length > r; r++) n = t[255 & (n ^ e[r])] ^ n >>> 8;
                return (4294967295 ^ n) >>> 0
            })(t) && (Pn = !0, Mn(`invalid-crc`)), Nn++)
        });
        return function(t, n) {
            return e.apply(this, arguments)
        }
    }();

function In() {
    return In = L(function*(e, t = !0, n) {
        try {
            let t = new TextEncoder().encode(e),
                n = new globalThis.CompressionStream(`gzip`),
                i = n.writable.getWriter(),
                a = i.write(t).then(() => i.close()).catch((r = L(function*(e) {
                    try {
                        yield i.abort(e)
                    } catch {}
                    throw e
                }), function(e) {
                    return r.apply(this, arguments)
                })),
                o = new Response(n.readable).blob(),
                [s] = yield Promise.all([o, a]);
            return yield Fn(s, t), s
        } catch (e) {
            if (n ? .rethrow) throw e;
            return t && console.error(`Failed to gzip compress data`, e), null
        }
        var r
    }), In.apply(this, arguments)
}

function Ln(e, t) {
    if (e == null) return {};
    var n, r, i = function(e, t) {
        if (e == null) return {};
        var n = {};
        for (var r in e)
            if ({}.hasOwnProperty.call(e, r)) {
                if (t.includes(r)) continue;
                n[r] = e[r]
            }
        return n
    }(e, t);
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (r = 0; a.length > r; r++) t.includes(n = a[r]) || {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n])
    }
    return i
}
var Rn = `[redacted]`,
    zn = /^[A-Za-z0-9+/\n\r]+=*$/,
    Bn = /^[A-Za-z0-9_-]+={0,2}$/,
    Vn = /[-_]/,
    Hn = /^data:[^,\s]*;base64,/i,
    Un = /^[A-Za-z0-9+/_-]+={0,2}$/,
    Wn = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
    Gn = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
    Kn = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
    qn = /[\s<>"]/,
    Jn = new RegExp(Kn.source, `i`),
    Yn = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
    Xn = RegExp(`^${Yn.source}`, `i`),
    Zn = new RegExp(Yn.source, `gi`),
    Qn = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
    $n = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
    er = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
    tr = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
    nr = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
    rr = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
    ir = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
    ar = /\d+/g,
    or = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
    sr = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

function cr(e) {
    return function(e) {
        return Gn.test(e)
    }(e) || Qn.test(e) || $n.test(e)
}

function lr(e) {
    return e.split(`&`, 129).length > 128
}

function ur(e, t, n) {
    return cr(e) || t.includes(`;`) && function(e) {
        return e.split(`;`).some(e => cr(e.split(`=`, 1)[0]))
    }(t) ? Rn : Jn.test(t) ? n ? gr(t, {
        allowNestedUrls: !1,
        stripPunctuation: !0
    }) : Rn : t
}

function dr(e, t) {
    let n = new URLSearchParams,
        r = !1,
        i = !1;
    for (let [a, o] of new URLSearchParams(e)) {
        let e = _r(a),
            s = _r(o);
        r || = e !== a || s !== o;
        let c = ur(e, s, t);
        r || = c !== s, i = cr(e) || c !== s, n.append(e, c)
    }
    return {
        changed: r,
        lastFieldSensitive: i,
        serialized: n.toString()
    }
}

function fr(e, t) {
    if (!e.includes(`=`)) return {
        value: pr(e, t),
        lastFieldSensitive: !1
    };
    let n = dr(e, t);
    return {
        value: n.changed ? n.serialized : e,
        lastFieldSensitive: n.lastFieldSensitive
    }
}

function pr(e, t) {
    return t ? gr(e, {
        allowNestedUrls: !1,
        stripPunctuation: !0
    }) : Jn.test(e) ? Rn : e
}

function mr(e, t, n) {
    return e === `#` ? !t.fragment && (t.fragment = !0) : e === `?` && (t.fragment ? n !== `=` && !t.fragmentQuery && (t.fragmentQuery = !0) : !t.query && (t.query = !0))
}

function hr(e, t) {
    if (e.length > 8192 && Xn.test(e)) return Rn;
    let {
        address: n,
        suffix: r
    } = t.stripPunctuation ? function(e) {
        let t = e.length;
        for (; t > 0 && `.,;:!?)]}'`.includes(e[t - 1]);) t--;
        return {
            address: e.slice(0, t),
            suffix: e.slice(t)
        }
    }(e) : {
        address: e,
        suffix: ``
    }, i;
    try {
        i = new URL(n)
    } catch {
        return Rn + r
    }
    let a = i.search.slice(1),
        o = i.hash !== ``,
        s = function(e) {
            let t = e.slice(1),
                n = t.indexOf(`?`);
            return 0 > n ? {
                head: t,
                tail: null
            } : {
                head: t.slice(0, n),
                tail: t.slice(n + 1)
            }
        }(i.hash);
    if (lr(a) || lr(s.head) || lr(s.tail ? ? ``)) return Rn + r;
    let c = !1;
    (i.username || i.password) && (i.username = Rn, i.password = ``, c = !0);
    let l = dr(a, t.allowNestedUrls);
    l.changed && (i.search = l.serialized, c = !0);
    let u = fr(s.head, t.allowNestedUrls),
        d = s.tail === null ? null : (f = s.tail, u.lastFieldSensitive ? {
            value: f === `` ? `` : Rn,
            lastFieldSensitive: !0
        } : fr(f, t.allowNestedUrls));
    var f;
    let p = d === null ? u.value : `${u.value}?${d.value}`;
    p !== i.hash.slice(1) && (i.hash = p, c = !0);
    let m = o ? d ? ? u : l;
    return (c ? _r(i.toString()) : n) + (m.lastFieldSensitive ? `` : r)
}

function gr(e, t) {
    return e.replace(Kn, n => function(e, t) {
        let n = function(e) {
            if (!e.includes(`://`)) return [];
            let t = [...e.matchAll(Zn)].map(e => e.index),
                n = [],
                r = {
                    query: !1,
                    fragment: !1,
                    fragmentQuery: !1
                },
                i = 0,
                a = !1,
                o = ``;
            for (let s = 0; e.length > s && t.length > i; s++) {
                t[i] === s && (s > 0 && o !== `=` && n.push(s), i++);
                let c = e[s];
                mr(c, r, o) ? (o = c, a = !0) : a && `=&`.includes(c) && (o = c)
            }
            return n
        }(e);
        if (n.length === 0) return hr(e, t);
        let r = ``,
            i = 0;
        for (let a of n) r += hr(e.slice(i, a), V(V({}, t), {}, {
            stripPunctuation: !1
        })), i = a;
        return r + hr(e.slice(i), t)
    }(n, V(V({}, t), {}, {
        stripPunctuation: t.stripPunctuation && n.length !== e.length
    })))
}

function _r(e) {
    return e.replace(Wn, Rn)
}

function vr(e, t) {
    return function(e) {
        return e.length >= 10240 && (zn.test(e) || function(e) {
            let t = Hn.exec(e);
            if (!t) return !1;
            let n;
            try {
                n = decodeURIComponent(e.slice(t[0].length))
            } catch {
                return !1
            }
            return Un.test(n.replace(/[\r\n]/g, ``))
        }(e) || Vn.test(e) && Bn.test(e))
    }(e) ? `[binary data redacted - not supported by PostHog MCP analytics]` : function(e, t, n) {
        let r = 4 * n.maxStringLength;
        if (e.length > r) {
            let i = t(e.slice(0, function(e, t) {
                let n = t;
                for (; n > 0 && !qn.test(e[n - 1]);) n--;
                return n
            }(e, r)));
            if (i.length >= 2 * n.maxStringLength) return i + n.truncationSuffix
        }
        return t(e)
    }(e, e => function(e) {
        return gr(e, {
            allowNestedUrls: !0,
            stripPunctuation: !0
        })
    }(function(e) {
        let t = e.replace(er, ` `);
        return t = t.replace(tr, Rn), t = t.replace(nr, Rn), t = t.replace(rr, `$1${Rn}`), t = function(e) {
            let t = ``,
                n = 0;
            for (let r = Cr(e, 0); r !== null; r = Cr(e, r[1])) t += e.slice(n, r[0]) + wr(e.slice(r[0], r[1])), n = r[1];
            return t + e.slice(n)
        }(t), t = t.replace(ir, Rn), t = t.replace(or, `$1${Rn}`), t = t.replace(sr, `$1${Rn}`), t
    }(function(e, t) {
        let n = _r(e);
        return t.redactSecrets ? t.redactSecrets(n) : n
    }(e, t))), t)
}

function yr(e) {
    let t = 0,
        n = !1;
    for (let r = e.length - 1; r >= 0; r--) {
        let i = e.charCodeAt(r) - 48;
        if (0 > i || i > 9) return !1;
        n && (i *= 2, i > 9 && (i -= 9)), t += i, n = !n
    }
    return t % 10 == 0
}

function br(e, t) {
    let n = e.charCodeAt(t);
    return n >= 48 && 57 >= n
}

function xr(e, t) {
    let n = e.charCodeAt(t);
    return br(e, t) || n === 95 || n >= 65 && 90 >= n || n >= 97 && 122 >= n
}

function Sr(e, t) {
    let n = t;
    for (; br(e, n);) n++;
    return n
}

function Cr(e, t) {
    for (let n = t; e.length > n; n++) {
        if (!br(e, n) || xr(e, n - 1)) continue;
        let t = 0,
            r = -1,
            i = n;
        for (;;) {
            let n = Sr(e, i);
            if (t += n - i, 13 > t || xr(e, n) || (r = n), i = n + 1, !` ./-`.includes(e.charAt(n)) || !br(e, i)) break
        }
        if (r >= 0) return [n, r];
        n = i - 1
    }
    return null
}

function wr(e) {
    let t = [];
    for (let n = ar.exec(e); n !== null; n = ar.exec(e)) t.push({
        digits: n[0],
        start: n.index,
        end: n.index + n[0].length
    });
    let n = ``,
        r = 0,
        i = 0;
    for (; t.length > i;) {
        let a = ``,
            o = -1;
        for (let e = i; t.length > e && (a += t[e].digits, 19 >= a.length); e++) a.length >= 13 && yr(a) && (o = e);
        0 > o ? i++ : (n += e.slice(r, t[i].start) + Rn, r = t[o].end, i = o + 1)
    }
    return n + e.slice(r)
}
var Tr = {}.propertyIsEnumerable;

function Er(e, t) {
    try {
        return kr(e, t, {
            ancestors: new WeakSet,
            remainingNodes: 1e4
        }, 0)
    } catch {
        return []
    }
}

function Dr(e, t, n, r) {
    if (0 >= n.remainingNodes) return {
        stringValue: ht
    };
    if (n.remainingNodes--, F(e)) return {
        boolValue: e
    };
    if (typeof e == `bigint`) return function(e, t) {
        let n = e.toString(),
            r = BigInt(`9223372036854775808`);
        return e >= r || -r > e ? (t ? .debug(`Attribute ${n} is outside the int64 range; encoding it as a string`), {
            stringValue: n
        }) : {
            intValue: n
        }
    }(e, t);
    if (typeof e == `number`) {
        if (!Number.isFinite(e)) return {
            stringValue: String(e)
        };
        if (Number.isInteger(e)) {
            if (Number.isSafeInteger(e)) return {
                intValue: String(e)
            };
            if (typeof BigInt > `u`) return {
                stringValue: String(e)
            };
            let n = BigInt(e).toString();
            return e >= 0x8000000000000000 || -0x8000000000000000 > e ? (t ? .debug(`Attribute ${n} is outside the int64 range; encoding it as a string`), {
                stringValue: n
            }) : {
                intValue: n
            }
        }
        return {
            doubleValue: e
        }
    }
    if (typeof e == `string`) return {
        stringValue: _t(e)
    };
    if (typeof e == `function`) return {
        stringValue: `[Function]`
    };
    if (typeof e == `symbol`) return {
        stringValue: String(e)
    };
    if (typeof e == `object` && e) {
        if (n.ancestors.has(e)) return {
            stringValue: `[Circular]`
        };
        if (r >= 20) return {
            stringValue: ht
        };
        if (e instanceof Date) {
            let t = e.getTime(),
                n = Number.isFinite(t) ? e.toISOString() : String(e);
            return {
                stringValue: typeof n == `string` ? _t(n) : String(n)
            }
        }
        n.ancestors.add(e);
        try {
            try {
                let i = e.toJSON;
                if (typeof i == `function`) return Dr(i.call(e), t, n, r + 1)
            } catch {}
            return T(e) ? {
                arrayValue: {
                    values: Or(e, t, n, r + 1)
                }
            } : {
                kvlistValue: {
                    values: kr(e, t, n, r + 1)
                }
            }
        } finally {
            n.ancestors.delete(e)
        }
    }
    return {
        stringValue: _t(String(e))
    }
}

function Or(e, t, n, r) {
    let i = [],
        a = Math.min(e.length, 1e3),
        o = 0;
    for (; a > o && n.remainingNodes > 0; o++) try {
        let a = o in e ? e[o] : void 0;
        if (N(a)) continue;
        i.push(Dr(a, t, n, r))
    } catch {
        i.push({
            stringValue: gt
        })
    }
    return e.length > o && i.push({
        stringValue: ht
    }), i
}

function kr(e, t, n, r) {
    let i = [];
    for (let a in e)
        if (Tr.call(e, a)) {
            if (!a) {
                t ? .debug(`Dropping an attribute with an empty key`);
                continue
            }
            if (i.length >= 1e3 || 0 >= n.remainingNodes) {
                t ? .debug(`Attributes truncated: the value exceeds the OTLP encoder budget`);
                break
            }
            try {
                let o = e[a];
                if (M(o) || k(o)) continue;
                i.push({
                    key: _t(a),
                    value: Dr(o, t, n, r)
                })
            } catch {
                i.push({
                    key: _t(a),
                    value: {
                        stringValue: gt
                    }
                })
            }
        }
    return i
}

function Ar(e, t, n) {
    return V(V(V(V({}, vt({}, e.resourceAttributes)), {}, {
        "service.name": e.serviceName || `unknown_service`
    }, e.environment && {
        "deployment.environment": e.environment
    }), e.serviceVersion && {
        "service.version": e.serviceVersion
    }), {}, {
        "telemetry.sdk.name": t,
        "telemetry.sdk.version": n
    })
}
var jr = [`service.name`, `deployment.environment`, `service.version`, `telemetry.sdk.name`, `telemetry.sdk.version`];

function Mr(e, t) {
    let n = vt({}, e),
        r = {};
    for (let e of jr)({}).hasOwnProperty.call(n, e) && (r[e] = n[e], delete n[e]);
    return [...Er(n, t), ...Er(r, t)]
}
var Nr = {
        darwin: `macOS`,
        win32: `Windows`,
        cygwin: `Windows`,
        linux: `Linux`,
        android: `Android`,
        freebsd: `FreeBSD`,
        openbsd: `OpenBSD`,
        netbsd: `NetBSD`,
        sunos: `SunOS`,
        aix: `AIX`,
        haiku: `Haiku`,
        "Mac OS X": `macOS`
    },
    Pr = {
        text: `INFO`,
        number: 9
    },
    Fr = {
        trace: {
            text: `TRACE`,
            number: 1
        },
        debug: {
            text: `DEBUG`,
            number: 5
        },
        info: Pr,
        warn: {
            text: `WARN`,
            number: 13
        },
        error: {
            text: `ERROR`,
            number: 17
        },
        fatal: {
            text: `FATAL`,
            number: 21
        }
    };

function Ir(e) {
    try {
        return _t(String(e))
    } catch {
        return gt
    }
}

function Lr(e, t, n, r) {
    let {
        text: i,
        number: a
    } = Fr[e.level || `info`] || Pr, o = function(e = Date.now()) {
        return String(e) + `000000`
    }(P(r) ? r : void 0), s = {};
    t.distinctId && (s.posthogDistinctId = t.distinctId), t.sessionId && (s.sessionId = t.sessionId), t.windowId && (s[`window.id`] = t.windowId), N(t.sessionStartTimestamp) || (s.sessionStartTimestamp = String(t.sessionStartTimestamp)), N(t.lastActivityTimestamp) || (s.lastActivityTimestamp = String(t.lastActivityTimestamp)), t.currentUrl && (s[`url.full`] = t.currentUrl), t.screenName && (s[`screen.name`] = t.screenName), t.appState && (s[`app.state`] = t.appState), t.activeFeatureFlags && t.activeFeatureFlags.length > 0 && (s.feature_flags = t.activeFeatureFlags);
    let c = V({}, s),
        l = e.attributes;
    if (l) {
        let e = [];
        try {
            e = Object.keys(l)
        } catch {
            e = []
        }
        for (let t of e) {
            let e;
            try {
                e = l[t]
            } catch {
                e = gt
            }
            Object.defineProperty(c, t, {
                value: e,
                enumerable: !0,
                writable: !0,
                configurable: !0
            })
        }
    }
    let u = {
        timeUnixNano: o,
        observedTimeUnixNano: o,
        severityNumber: a,
        severityText: i,
        body: {
            stringValue: Ir(e.body)
        },
        attributes: Er(c, n)
    };
    return e.trace_id && (u.traceId = e.trace_id), e.span_id && (u.spanId = e.span_id), k(e.trace_flags) || (u.flags = e.trace_flags), u
}

function Rr(e, t, n) {
    return Ar(e, t, n)
}

function zr(e, t, n, r) {
    return {
        resourceLogs: [{
            resource: {
                attributes: Mr(t)
            },
            scopeLogs: [{
                scope: {
                    name: n,
                    version: r
                },
                logRecords: e
            }]
        }]
    }
}
var Br = class {
    constructor(e) {
        this.cs = e, this.hs = 0
    }
    get pending() {
        return !!this.ds
    }
    arm(e) {
        this.clear(), this.hs = Date.now() + e, this.ds = Tt(() => {
            this.ds = void 0, this.cs()
        }, e)
    }
    armNoEarlierThan(e) {
        this.ds && Date.now() + e <= this.hs || this.arm(e)
    }
    clear() {
        this.ds && = (clearTimeout(this.ds), void 0)
    }
};

function Vr() {
    return .75 + .5 * Math.random()
}

function Hr(e, t, n, r) {
    let i = e * 2 ** Math.min(Math.max(0, t - 1), 6);
    return Math.round((r === void 0 ? i : Math.min(i, Math.max(r, e))) * n)
}
var Ur = class {
        constructor(e, t, n, r, i, a = () => Promise.resolve(), o, s = () => !1) {
            this._instance = e, this.bo = t, this.R = n, this.fs = r, this.vs = i, this.ps = a, this.gs = o, this.ys = s, this.bs = new Br(() => this._s()), this.ws = null, this.ks = 0, this.Ss = 0, this.xs = null, this.$s = new bt, this.Cs = 0, this.Ts = 1, this.Ms = 0, this.Is = 0, this.Es = !1, this.As = t.maxBufferSize, this.Rs = Math.max(t.maxQueueSize ? ? t.maxBufferSize, t.maxBufferSize), this.Os = t.flushIntervalMs, this.Ps = t.maxBatchRecordsPerPost, this.Fs = t.rateCapWindowMs, this.Ds = t.maxLogsPerInterval
        }
        clearQueue() {
            this.Ss++, this._instance.setPersistedProperty(m.LogsQueue, [])
        }
        get throttled() {
            return this.$s.isOpen()
        }
        reset() {
            this.bs.clear(), this.Ms = 0, this.Is = 0, this.Es = !1, this.Cs = 0, this.Ts = 1, this.$s.reset(), this.Ps = this.bo.maxBatchRecordsPerPost
        }
        onReconnect() {
            this.Cs = 0, this.Ts = 1, this.$s.isOpen() ? this.Ls() && this.Ns() : this._s()
        }
        captureLog(e, t) {
            if (this._instance.isDisabled || this._instance.optedOut || !e ? .body) return;
            let n = this.js(e);
            if (n === null) return;
            if (!n.body) return void this.R.info(`Log was rejected in beforeSend function`);
            if (!this.qs()) return;
            let r = {
                record: Lr(n, t ? .context ? ? this.fs(), this.R, t ? .occurredAtMs)
            };
            this.vs(() => this.Bs(r))
        }
        js(e) {
            let t = this.bo.beforeSend;
            if (!t) return e;
            let n = T(t) ? t : [t],
                r = e;
            for (let e of n) try {
                let t = e(r);
                if (!t) return this.R.info(`Log was rejected in beforeSend function`), null;
                r = t
            } catch (e) {
                return this.R.error(`Error in beforeSend function for log:`, e), null
            }
            return r
        }
        qs() {
            if (this.Ds === void 0) return !0;
            let e = Date.now(),
                t = e - this.Ms;
            return this.Fs > t && t >= 0 || (this.Ms = e, this.Is = 0, this.Es = !1), this.Ds > this.Is ? (this.Is++, !0) : (this.Es || = (this.R.warn(`captureLog dropping logs: exceeded ${this.Ds} logs per ${this.Fs}ms`), !0), !1)
        }
        flush() {
            var e = this;
            return L(function*() {
                if (!e._instance.isDisabled) return e.ws || = e.zs().finally(() => {
                    e.ws = null
                }), e.ws
            })()
        }
        zs() {
            var e = this;
            return L(function*() {
                if (e.bs.clear(), e.Hs()) return;
                let t = e._instance.getPersistedProperty(m.LogsQueue) ? ? [];
                if (t.length === 0) return;
                let n = t.length,
                    r = 0;
                for (; t.length > 0 && n > r;) {
                    if (e.Hs()) return;
                    let n = e.Ss;
                    e.ks = 0;
                    let i = Math.min(t.length, e.Ps),
                        a = t.slice(0, i),
                        o = zr(a.map(e => e.record), e.Us(), e.gs ? ? e._instance.getLibraryId(), e._instance.getLibraryVersion()),
                        s = yield e._instance.Ws(o);
                    if (e.Ss !== n) return;
                    if (s.kind === `too-large` && a.length > 1) e.Ps = Math.max(1, Math.floor(a.length / 2)), e.R.warn(`Logs batch of size ${a.length} was too large for the ingestion endpoint, reducing batch size to ${e.Ps}`);
                    else if (e.$s.record(s), e.bs.pending && e.bs.arm(Math.max(e.Os, e.$s.remainingMs())), s.kind === `retry-later` || (s.kind === `too-large` ? e.R.warn(`Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.`) : s.kind === `ok` && e.bo.maxBatchRecordsPerPost > e.Ps && (e.Ps = Math.min(e.bo.maxBatchRecordsPerPost, e.Ps + 1)), yield e.Vs(a.length), t = e._instance.getPersistedProperty(m.LogsQueue) ? ? [], r += a.length, s.kind === `fatal`)) throw s.error
                }
            })()
        }
        Hs() {
            return !!this.ys() && (this.Ls() && this.clearQueue(), !0)
        }
        Vs(e) {
            var t = this;
            return L(function*() {
                let n = Math.max(0, e - t.ks),
                    r = t._instance.getPersistedProperty(m.LogsQueue) ? ? [];
                t._instance.setPersistedProperty(m.LogsQueue, r.slice(n)), yield t.ps()
            })()
        }
        Us() {
            return Rr(this.bo, this._instance.getLibraryId(), this._instance.getLibraryVersion())
        }
        Bs(e) {
            if (this._instance.optedOut) return;
            let t = this._instance.getPersistedProperty(m.LogsQueue) ? ? [];
            this.Rs > t.length || (t.shift(), this.ks++, this.R.info(`Logs queue is full, dropping oldest record.`)), t.push(e), this._instance.setPersistedProperty(m.LogsQueue, t), this.As > t.length || this.$s.isOpen() ? this.Ns() : this._s()
        }
        Ns() {
            this.bs.pending || this.bs.arm(Math.max(this.Os, this.$s.remainingMs()))
        }
        Gs() {
            return Math.max(Hr(this.Os, this.Cs, this.Ts, 3e4), this.$s.remainingMs())
        }
        Ls() {
            let e = this._instance.getPersistedProperty(m.LogsQueue);
            return !!e && e.length > 0
        }
        shutdown(e) {
            var t = this;
            return L(function*() {
                t.bs.clear();
                let n = t.flush().catch(() => {});
                e === void 0 ? yield n: yield Et(n, e)
            })()
        }
        flushWithTimeout(e) {
            var t = this;
            return L(function*() {
                let n = t.flush();
                yield Et(n, e, () => {
                    n.catch(() => {})
                })
            })()
        }
        flushInBackground() {
            if (this.xs) return this.xs;
            let e = this.flush().then(() => {
                this.Cs = 0, this.Ts = 1
            }, e => {
                this.Cs++, this.Ts = Vr(), this.R.error(`PostHog logs flush failed:`, e)
            }).finally(() => {
                this.xs === e && (this.xs = null), !this._instance.isDisabled && this.Ls() && this.bs.armNoEarlierThan(this.Gs())
            });
            return this.xs = e, e
        }
        _s() {
            this.flushInBackground()
        }
    },
    Wr = /^[0-9a-f]+$/;

function Gr(e, t, n) {
    return typeof e == `string` && e.length === t && e !== n && Wr.test(e)
}
var Kr = /^([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?$/,
    qr = `00`,
    Jr = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

function Yr(e) {
    return String(e) + `000000`
}

function Xr(e, t, n, r) {
    let i = ``;
    return r && (i = Object.keys(r).sort().map(e => `${JSON.stringify(e)}:${JSON.stringify(r[e])}`).join(`,`)), `${e}\0${t}\0${n??``}\0${i}`
}
var Zr = class {
    constructor(e, t, n) {
        this._instance = e, this.bo = t, this.R = n, this.Js = new Map, this.bs = new Br(() => this.flush().catch(e => {
            this.R.error(`Metrics flush failed:`, e)
        })), this.ws = null, this.Qs = null, this.Zs = !1, this.Ks = new Map, this.Ys = new Set, this.Xs = new Map, this.tl = new Set, this.el = !1, this.$s = new bt, this.Cs = 0, this.Ts = 1, this.tt = 0
    }
    count(e, t = 1, n) {
        this.il({
            name: e,
            type: `count`,
            value: t,
            unit: n ? .unit,
            attributes: n ? .attributes
        })
    }
    gauge(e, t, n) {
        this.il({
            name: e,
            type: `gauge`,
            value: t,
            unit: n ? .unit,
            attributes: n ? .attributes
        })
    }
    histogram(e, t, n) {
        this.il({
            name: e,
            type: `histogram`,
            value: t,
            unit: n ? .unit,
            attributes: n ? .attributes,
            bounds: T(n ? .bounds) ? n.bounds.slice() : n ? .bounds
        })
    }
    flush() {
        var e = this;
        let t = this.ws,
            n = function() {
                var n = L(function*() {
                    t && (yield t.catch(() => {})), yield e.nl()
                });
                return function() {
                    return n.apply(this, arguments)
                }
            }()().finally(() => {
                this.ws === n && (this.ws = null)
            });
        return this.ws = n, n
    }
    flushCoalesced() {
        return this.sl() ? this.ws ? ? Promise.resolve() : (this.Qs || = (this.ws ? ? Promise.resolve()).catch(() => {}).then(() => (this.Qs = null, this.sl() ? void 0 : this.flush())), this.Qs)
    }
    sl() {
        return this.Cs > 0 || this.$s.remainingMs() > 0
    }
    drainWindow() {
        if (this.Js.size === 0) return null;
        let e = this.Js;
        return this.rl(), this.ll(e)
    }
    reset() {
        this.tt++, this.$s.reset(), this.Cs = 0, this.Ts = 1, this.bs.clear(), this.ws = null, this.Qs = null, this.rl(), this.Xs = new Map, this.el = !1
    }
    rl() {
        this.Js = new Map, this.Zs = !1, this.Ks = new Map, this.Ys = new Set, this.tl = new Set
    }
    il(e) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        let t = this.js(e);
        if (t === null) return;
        if (!t.name || typeof t.name != `string`) return void this.R.warn(`Dropping metric with empty name`);
        if (typeof t.value != `number` || !Number.isFinite(t.value)) return void this.R.warn(`Dropping metric '${t.name}': value must be a finite number`);
        if (t.type !== `count` && t.type !== `gauge` && t.type !== `histogram`) return void this.R.warn(`Dropping metric '${t.name}': unknown type '${String(t.type)}'`);
        if (t.type === `count` && 0 > t.value) return void this.R.warn(`Dropping count '${t.name}': counters are monotonic, value must be >= 0`);
        let n, r;
        try {
            n = t.attributes ? V({}, t.attributes) : void 0, r = Xr(t.type, t.name, t.unit, n)
        } catch (e) {
            this.R.warn(`Dropping metric '${t.name}': attributes could not be serialized`, e);
            return
        }
        let i, a = this.Js.get(r);
        if (!a && !this.al() || t.type === `histogram` && (i = this.ul(t.name, t.unit, t.bounds), !i)) return;
        a || (a = {
            name: t.name,
            type: t.type,
            unit: t.unit,
            attributes: n,
            windowStartMs: Date.now(),
            hist: i && $r(i)
        }, this.Js.set(r, a));
        let o = this.Ks.get(t.name);
        o === void 0 ? this.Ks.set(t.name, t.type) : o === t.type || this.Ys.has(t.name) || (this.Ys.add(t.name), this.R.warn(`Metric name '${t.name}' is already used as a ${o}; recording it as a ${t.type} too will blend both series in charts. Use a distinct name.`)), this.cl(a, t.value);
        let s = this.hl();
        s && (a.exemplar = V(V({}, s), {}, {
            value: t.value,
            timeMs: Date.now()
        })), this.Ns()
    }
    hl() {
        try {
            var e, t;
            let n = function(e) {
                let t = function(e) {
                    if (typeof e != `string`) return;
                    let t = Kr.exec(e.trim());
                    if (!t) return;
                    let [, n, r, i, a, o] = t;
                    return n === `ff` || n === `00` && o || ! function(e) {
                        return Gr(e, 32, `00000000000000000000000000000000`)
                    }(r) || ! function(e) {
                        return Gr(e, 16, `0000000000000000`)
                    }(i) ? void 0 : {
                        version: n,
                        traceId: r,
                        spanId: i,
                        flags: a
                    }
                }(e);
                return t && {
                    traceId: t.traceId,
                    spanId: t.spanId,
                    flags: (n = t.flags, 1 & parseInt(n, 16) ? `01` : qr)
                };
                var n
            }((e = (t = this._instance).getActiveSpan) == null || (e = e.call(t)) == null ? void 0 : e.traceparent());
            if (n && n.flags === `01`) return {
                traceId: n.traceId,
                spanId: n.spanId
            }
        } catch {}
    }
    al() {
        return this.bo.maxSeriesPerFlush > this.Js.size || (this.Zs || (this.Zs = !0, this.R.warn(`Metric series cap reached (${this.bo.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
    }
    ul(e, t, n) {
        if (n !== void 0 && ! function(e) {
                if (!T(e) || e.length === 0) return !1;
                for (let t = 0; e.length > t; t++)
                    if (!Number.isFinite(e[t]) || t > 0 && e[t - 1] >= e[t]) return !1;
                return !0
            }(n)) return void this.R.warn(`Dropping histogram '${e}': bounds must be a non-empty array of finite, strictly increasing numbers`);
        let r = Xr(`histogram`, e, t, void 0),
            i = this.Xs.get(r);
        if (i) return this.dl(e, r, i, n), i;
        if (this.Xs.size >= this.bo.maxSeriesPerFlush) return this.el || (this.el = !0, this.R.warn(`Histogram bounds limit reached (${this.bo.maxSeriesPerFlush} distinct histograms); new histograms that pass custom bounds are dropped. Reduce histogram name cardinality.`)), n && !Qr(n, Jr) ? void 0 : Jr;
        let a = n ? n.slice() : Jr;
        return this.Xs.set(r, a), a
    }
    dl(e, t, n, r) {
        Qr(n, r ? ? Jr) || this.tl.has(t) || (this.tl.add(t), this.R.warn(`Histogram '${e}' already uses the bounds [${n.join(`, `)}]; samples that pass different bounds are recorded in those buckets.`))
    }
    cl(e, t) {
        switch (e.type) {
            case `count`:
                e.total = (e.total ? ? 0) + t;
                break;
            case `gauge`:
                e.last = t;
                break;
            case `histogram`:
                {
                    let n = e.hist;n.count += 1,
                    n.sum += t,
                    n.min = Math.min(n.min, t),
                    n.max = Math.max(n.max, t),
                    n.bucketCounts[function(e, t) {
                        for (let n = 0; t.length > n; n++)
                            if (t[n] >= e) return n;
                        return t.length
                    }(t, n.bounds)] += 1;
                    break
                }
        }
    }
    js(e) {
        let t = this.bo.beforeSend;
        if (!t) return e;
        let n = T(t) ? t : [t],
            r = e;
        for (let e of n) try {
            let t = e(r);
            if (!t) return this.R.info(`Metric was rejected in beforeSend function`), null;
            r = t
        } catch (e) {
            return this.R.error(`Error in beforeSend function for metric:`, e), null
        }
        return r
    }
    Ns() {
        this.bs.pending || this.bs.arm(this.Gs())
    }
    Gs() {
        return Math.max(Hr(this.bo.flushIntervalMs, this.Cs, this.Ts, 3e4), this.$s.remainingMs())
    }
    nl() {
        var e = this;
        return L(function*() {
            if (e.bs.clear(), e.Js.size === 0) return;
            let t = e.Js;
            e.rl();
            let n = e.tt,
                r = yield e._instance.fl(e.ll(t));
            if (n === e.tt) switch (e.$s.record(r), r.kind === `retry-later` ? (e.Cs++, e.Ts = Vr()) : (e.Cs = 0, e.Ts = 1), e.bs.pending && e.bs.arm(e.Gs()), r.kind) {
                case `ok`:
                    return;
                case `retry-later`:
                    e.vl(t), e.bs.armNoEarlierThan(e.Gs());
                    return;
                case `too-large`:
                    e.R.warn(`Metrics batch exceeded the server size limit and was dropped`);
                    return;
                case `fatal`:
                    e.R.error(`Failed to send metrics batch:`, r.error);
                    return
            }
        })()
    }
    ll(e) {
        return t = this.pl(e), n = function(e, t, n) {
            return Ar(e, t, n)
        }(this.bo, this._instance.getLibraryId(), this._instance.getLibraryVersion()), r = this._instance.getLibraryId(), i = this._instance.getLibraryVersion(), {
            resourceMetrics: [{
                resource: {
                    attributes: Mr(n)
                },
                scopeMetrics: [{
                    scope: {
                        name: r,
                        version: i
                    },
                    metrics: t
                }]
            }]
        };
        var t, n, r, i
    }
    pl(e) {
        let t = Yr(Date.now()),
            n = new Map;
        for (let r of e.values()) {
            let e = Xr(r.type, r.name, r.unit, void 0),
                i = n.get(e);
            i || (i = V({
                name: r.name
            }, r.unit && {
                unit: r.unit
            }), r.type === `count` ? i.sum = {
                aggregationTemporality: 1,
                isMonotonic: !0,
                dataPoints: []
            } : r.type === `gauge` ? i.gauge = {
                dataPoints: []
            } : i.histogram = {
                aggregationTemporality: 1,
                dataPoints: []
            }, n.set(e, i));
            let a = Er(r.attributes ? ? {}, this.R),
                o = Yr(r.windowStartMs),
                s = ei(r.exemplar);
            if (r.type === `count`) {
                let e = V({
                    attributes: a,
                    startTimeUnixNano: o,
                    timeUnixNano: t,
                    asDouble: r.total ? ? 0
                }, s);
                i.sum.dataPoints.push(e)
            } else if (r.type === `gauge`) {
                let e = V({
                    attributes: a,
                    timeUnixNano: t,
                    asDouble: r.last ? ? 0
                }, s);
                i.gauge.dataPoints.push(e)
            } else {
                let e = r.hist,
                    n = V({
                        attributes: a,
                        startTimeUnixNano: o,
                        timeUnixNano: t,
                        count: e.count,
                        sum: e.sum,
                        min: e.min,
                        max: e.max,
                        bucketCounts: e.bucketCounts,
                        explicitBounds: e.bounds
                    }, s);
                i.histogram.dataPoints.push(n)
            }
        }
        return Array.from(n.values())
    }
    vl(e) {
        for (let [t, n] of e) {
            let e = this.Js.get(t);
            if (e) switch (e.windowStartMs = Math.min(e.windowStartMs, n.windowStartMs), e.exemplar = e.exemplar ? ? n.exemplar, e.type) {
                case `count`:
                    e.total = (e.total ? ? 0) + (n.total ? ? 0);
                    break;
                case `gauge`:
                    break;
                case `histogram`:
                    {
                        let t = e.hist,
                            r = n.hist;t.count += r.count,
                        t.sum += r.sum,
                        t.min = Math.min(t.min, r.min),
                        t.max = Math.max(t.max, r.max);
                        for (let e = 0; t.bucketCounts.length > e; e++) t.bucketCounts[e] += r.bucketCounts[e];
                        break
                    }
            } else this.al() && this.Js.set(t, n)
        }
    }
};

function Qr(e, t) {
    if (e === t) return !0;
    if (e.length !== t.length) return !1;
    for (let n = 0; e.length > n; n++)
        if (e[n] !== t[n]) return !1;
    return !0
}

function $r(e) {
    return {
        bounds: e,
        count: 0,
        sum: 0,
        min: 1 / 0,
        max: -1 / 0,
        bucketCounts: Array(e.length + 1).fill(0)
    }
}

function ei(e) {
    return e ? {
        exemplars: [{
            filteredAttributes: [],
            timeUnixNano: Yr(e.timeMs),
            asDouble: e.value,
            traceId: e.traceId,
            spanId: e.spanId
        }]
    } : {}
}
var ti = (e, {
        debugEnabled: t
    } = {}) => {
        let n = {
            N(n, ...r) {
                let i;
                try {
                    i = typeof window > `u` ? void 0 : window
                } catch {
                    return
                }
                i && (p.DEBUG || i.POSTHOG_DEBUG || t) && !k(i.console) && i.console && (`__rrweb_original__` in i.console[n] ? i.console[n].__rrweb_original__ : i.console[n])(e, ...r)
            },
            debug(...e) {
                n.N(`debug`, ...e)
            },
            info(...e) {
                n.N(`log`, ...e)
            },
            warn(...e) {
                n.N(`warn`, ...e)
            },
            error(...e) {
                n.N(`error`, ...e)
            },
            critical(...t) {
                console.error(e, ...t)
            },
            uninitializedWarning(e) {
                n.error(`You must initialize PostHog before calling ${e}`)
            },
            createLogger: (t, n) => ti(`${e} ${t}`, n)
        };
        return n
    },
    H = ti(`[PostHog.js]`),
    U = (e, t) => H.createLogger(e, t),
    ni = {
        "conversations.js": `sha384-S3WFU+lV9GZH9KfPkr2yjr7cYZYW8YdBl3rJzMNbzDwuY7euUPW9OQzqOE9nyk+s`,
        "crisp-chat-integration.js": `sha384-qVSPPiM5PHJlVNpiLPyETnf0VXOGevtCqjm2K8EmWnKpLQnY/TMu+iLJ8wWLW8iA`,
        "dead-clicks-autocapture.js": `sha384-/JEniaNMEPKoRXlPSXPsSBy2EC2QsRknIothiXck56Fewwvsl4HL4GKTRlBGOiaP`,
        "exception-autocapture.js": `sha384-te0ldQNmID1wzJCQYve8Eglf/xCafLC4gu+TnV0BLMram8pq8W4Pplcn/XkzNbaU`,
        "intercom-integration.js": `sha384-gWEoUxf+HEPSZ4GZthxep/3LlEectgXxzj8uWkW7dnvRRV6AKkHXtZEmcb0OqOvn`,
        "lazy-recorder.js": `sha384-NFUyKZc4Krc70M3c4x0xn2xbWHsteVf2Ad14pf4Bl0kx9KzhfoEE+k5w+lNJrVRc`,
        "logs.js": `sha384-avmQKqDR69nDAgaYo4mieXfXQncCAn+qky2Mmrg7eybEMFkggtrldIH65c6UT0j7`,
        "product-tours.js": `sha384-3TwesNFCCvWNdAvGWUzkjjuUWwHmFWyY5g6Xz+xXE91hbA73EMqS8mVSiSigDmO4`,
        "recorder.js": `sha384-hFbNwqwuQ1sZCjl71YlZV3BrTLboMLgaRjMK688JZ1MF53BzRsOabIK2Nbp+QjO+`,
        "surveys.js": `sha384-wRLr6hGiFPpDHlmNwtaalK3VWWCc6R2+y0zS+VVTg+qKeVdQA96D+3JuIYjSdA4F`,
        "tracing-headers.js": `sha384-15MpeAsefevxRbRTRXHK7UF9QZbgZ5/Ljgyavym40pTr5Yx4USfyxPhu/FFR8Dy4`,
        "web-vitals-soft-navs.js": `sha384-recN8i2tLQWaeNtCAnErAmFlgg4+33FAHvs8l84aE+SHr6oqLAPwhFVZdP4SfKT6`,
        "web-vitals-with-attribution-soft-navs.js": `sha384-f9L4YQQre9lKeUzyvy2Kt4dHLIXECipeMmbr7SPQAOqLi+ZCHbh1I1g/OwsK/zrp`,
        "web-vitals-with-attribution.js": `sha384-QVSLDmgzPE1K6g6gBB8QKx/YDQbI2ot0gAcajFIAkGf34SWA3oe6m+WzcmbzpVjD`,
        "web-vitals.js": `sha384-wNvgQ2MIesvfVwpUOblaIO/5weiMjR0Ld1eSNtW14MURV24BwfW8Svo6TsBJ3Bk9`
    },
    ri = /^sha384-[A-Za-z0-9+/]{64}$/,
    ii, ai = e => e ? .config.require_subresource_integrity ? e.__loadExternalDependency : d.__PosthogExtensions__ ? .loadExternalDependency,
    oi = `$early_access_features`,
    si = `$active_feature_flags`,
    ci = `$feature_flag_details`,
    li = `$feature_flag_errors`,
    ui = `$feature_flag_evaluated_at`,
    di = `$feature_flag_request_id`,
    fi = `$minimal_flag_called_events`,
    pi = `$enabled_feature_flags`,
    mi = `$stored_group_properties`,
    hi = `$stored_person_properties`,
    gi = `$flag_call_reported`,
    _i = `$flag_call_reported_session_id`,
    vi = `$feature_flag_payloads`,
    yi = `$override_feature_flags`,
    bi = `$override_feature_flag_payloads`,
    xi = `visibilitychange`,
    Si = `$web_vitals_enabled_server_side`,
    Ci = `$web_vitals_allowed_metrics`,
    wi = `$autocapture_disabled_server_side`,
    Ti = `$exception_capture_enabled_server_side`,
    Ei = e => {
        try {
            return JSON.parse(e())
        } catch {
            return null
        }
    },
    Di = (e, t, n, r) => {
        let i = r.ph_load_toolbar || r.ph_load_editor;
        typeof i == `function` ? i(e, t) : n.warn(`No toolbar load function found`)
    },
    Oi = (t, n, i, a, o) => {
        let s = e;
        if (!s || r ? .getElementById(`__POSTHOG_TOOLBAR__`)) return !1;
        s.localStorage.setItem(`_postHogToolbarParams`, JSON.stringify(V(V({}, t), {}, {
            source: void 0
        })));
        let c = s.ph_toolbar_state ? ? 0;
        if (c === 2) Di(t, n, i, s);
        else if (c === 0) {
            s.ph_toolbar_state = 1, a(e => {
                if (e) return i.error(`Failed to load the toolbar`, e), void(s.ph_toolbar_state = 0);
                s.ph_toolbar_state = 2, Di(t, n, i, s)
            });
            let e = r ? .body;
            o(() => {
                (s.ph_toolbar_state !== 1 || e && e !== r ? .body) && (e = r ? .body, s.ph_toolbar_state = 0, Oi(t, n, i, a, () => {}))
            })
        }
        return !0
    },
    ki = U(`[ExternalScriptsLoader]`),
    Ai = e => {
        let t = r ? .querySelectorAll(`script`);
        if (t) {
            for (let n = 0; t.length > n; n++)
                if (t[n].src === e || t[n].getAttribute(`src`) === e) return t[n]
        }
    },
    ji = (e, t, n) => {
        n ? ki.critical(t) : ki.warn(t), e(t)
    },
    Mi = (e, t, n, i) => {
        if (e.config.disable_external_dependency_loading) return ki.warn(`${t} was requested but loading of external scripts is disabled.`), n(`Loading of external scripts is disabled`);
        let a = () => {
                if (r ? .removeEventListener(`DOMContentLoaded`, a), e.config.disable_external_dependency_loading) return n(`Loading of external scripts is disabled`);
                if (!r) return n(`document not found`);
                let s = r.createElement(`script`);
                if (s.type = `text/javascript`, s.crossOrigin = `anonymous`, i && (s.integrity = i), s.src = t, s.onload = e => {
                        s.__posthog_loading_callback_fired = !0, n(void 0, e)
                    }, s.onerror = e => {
                        s.__posthog_loading_error = e, n(e)
                    }, e.config.prepare_external_dependency_script && (s = e.config.prepare_external_dependency_script(s)), !s) return n(`prepare_external_dependency_script returned null`);
                if (i && (!s.src || s.integrity !== i || s.crossOrigin !== `anonymous`)) return ji(n, `prepare_external_dependency_script must keep src, integrity and crossOrigin 'anonymous' for ${t}`, !0);
                if (e.config.disable_external_dependency_loading) return n(`Loading of external scripts is disabled`);
                let c = Ai(s.src);
                if (c) {
                    if (c.integrity !== s.integrity || c.crossOrigin !== s.crossOrigin || c.nonce !== s.nonce) return n(`Existing script conflicts with prepared script policy`);
                    if (c.__posthog_loading_callback_fired) return n();
                    let e = c.__posthog_loading_error;
                    return e ? n(e) : (c.addEventListener(`load`, e => {
                        c.__posthog_loading_callback_fired = !0, n(void 0, e)
                    }), void c.addEventListener(`error`, e => {
                        c.__posthog_loading_error = e, n(e)
                    }))
                }
                if (!r.body) return o();
                if (e.config.external_scripts_inject_target === `head`) r.head.appendChild(s);
                else {
                    let e = r.querySelectorAll(`body > script`);
                    var l;
                    e.length > 0 ? (l = e[0].parentNode) == null || l.insertBefore(s, e[0]) : r.body.appendChild(s)
                }
            },
            o = () => {
                r ? .addEventListener(`DOMContentLoaded`, a)
            };
        r ? .body || Ai(t) ? a() : o()
    },
    Ni = {},
    Pi = (e, t) => {
        let n = `/static/${t}.js?v=${e.version}`;
        return t === `toolbar` && (n = `${n}&t=${((e=Date.now())=>{let t=3e5;return Math.floor(e/t)*t})()}`), e.requestRouter.endpointFor(`assets`, n)
    };
d.__PosthogExtensions__ = d.__PosthogExtensions__ || {};
var Fi = (e, t, n) => {
    if (e.config.require_subresource_integrity) {
        if (t === `remote-config` || t === `toolbar`) return ji(n, `${t} can't be integrity-verified, so it is not loaded with require_subresource_integrity`);
        if (!r || !(`integrity` in r.createElement(`script`))) return ji(n, `This browser does not support Subresource Integrity`, !0);
        let i = `${t}.js`,
            a = ni[i];
        return A(a) && ri.test(a) ? void Mi(e, e.requestRouter.endpointFor(`assets`, `/static/${e.version}/${i}`), n, a) : ji(n, `No integrity hash for ${i}`, !0)
    }
    if (t === `remote-config`) {
        Mi(e, e.requestRouter.endpointFor(`assets`, `/array/${e.config.token}/config.js`), n);
        return
    }
    let i = e.config.strict_script_versioning;
    if (i) {
        let r = e.requestRouter.endpointFor(`assets`, `/static/${e.version}/${t}.js`),
            a = Ni[r];
        if (i === `fallback` && a) {
            if (Ai(a)) return void Mi(e, a, n);
            delete Ni[r]
        }
        Mi(e, r, i === `fallback` ? (i, a) => {
            if (i) {
                if (typeof i == `string`) n(i);
                else {
                    var o;
                    let i = Pi(e, t);
                    Ni[r] = i;
                    let a = Ai(r);
                    a == null || (o = a.parentNode) == null || o.removeChild(a), Mi(e, i, n)
                }
            } else n(void 0, a)
        } : n)
    } else Mi(e, Pi(e, t), n)
};
ii = Fi, d.__PosthogExtensions__.loadExternalDependency = Fi, d.__PosthogExtensions__.loadSiteApp = (e, t, n) => {
    if (e.config.require_subresource_integrity) return ji(n, `Site apps can't be integrity-verified, so ${t} is not loaded with require_subresource_integrity`);
    Mi(e, e.requestRouter.endpointFor(`api`, t), n)
}, p.DEBUG = !1, p.LIB_VERSION = `1.458.1`, p.LIB_NAME = `web`;
var Ii = p;

function Li(e, t) {
    let n = `$survey_${t}/${e.id}`;
    return e.current_iteration && e.current_iteration > 0 && (n = `$survey_${t}/${e.id}/${e.current_iteration}`), n
}

function Ri(e) {
    var t;
    return !!((t = e.conditions) != null && (t = t.events) != null && (t = t.values) != null && t.length)
}
var zi = (e, t) => {
        let n = e[t];
        if (n === `*`) return {
            length: 1,
            min: 0,
            max: 1 / 0
        };
        if (n === `+`) return {
            length: 1,
            min: 1,
            max: 1 / 0
        };
        if (n === `?`) return {
            length: 1,
            min: 0,
            max: 1
        };
        if (n !== `{`) return null;
        let r = /^\{(\d+)(,(\d*))?\}/.exec(e.slice(t));
        if (!r) return null;
        let i = Number(r[1]),
            a = r[2] ? r[3] === `` ? 1 / 0 : Number(r[3]) : i;
        return {
            length: r[0].length,
            min: i,
            max: a
        }
    },
    Bi = e => ({
        atoms: [],
        variable: !1,
        complex: !1,
        flags: e
    }),
    Vi = /^\(\?([ims]*)(?:-([ims]*))?:/,
    Hi = (e, t, n) => [`i`, `s`].filter(r => 0 > n.indexOf(r) && (e + t).indexOf(r) >= 0).join(``),
    Ui = {
        n: `
`,
        r: `\r`,
        t: `	`,
        f: `\f`,
        v: `\v`
    },
    Wi = (e, t) => t ? [e, e.toUpperCase()] : [e],
    Gi = e => {
        if (e.complex) return !1;
        let t = e.flags.indexOf(`i`) >= 0,
            n = ((e, t) => {
                let n = {
                        delimiterPositions: Object.create(null),
                        optionalLiterals: Object.create(null),
                        literalsBySpelling: Object.create(null),
                        nonLiteralSources: [],
                        variableTermsBefore: [],
                        variableTerms: 0
                    },
                    r = Object.create(null);
                return e.atoms.forEach((e, i) => {
                    var a;
                    n.variableTermsBefore.push(n.variableTerms), e.max > e.min && n.variableTerms++;
                    let o = e.literal;
                    o === void 0 ? e.zeroWidth || r[e.source] || (r[e.source] = !0, n.nonLiteralSources.push(e.source)) : ((e => e.literal !== void 0 && e.min === e.max && e.min > 0)(e) ? ((a = n.delimiterPositions)[o] || (a[o] = [])).push(i) : n.optionalLiterals[o] = !0, Wi(o, t).forEach(e => {
                        let t = n.literalsBySpelling[e];
                        n.literalsBySpelling[e] = t === void 0 || t === o ? o : null
                    }))
                }), n
            })(e, t),
            r = Object.keys(n.delimiterPositions);
        if (r.length === 0 || n.nonLiteralSources.length * r.length > 1e4) return !1;
        let i = (a = e.flags, n.nonLiteralSources.map(e => {
            try {
                return RegExp(`^(?:${e})$`, a)
            } catch {
                return /[^]/
            }
        }));
        var a;
        return r.some(e => ((e, t, n, r) => !t.optionalLiterals[e] && Wi(e, n).every(n => t.literalsBySpelling[n] === e) && !r.some(t => t.test(e)))(e, n, t, i) && ((e, t) => {
            let n = t.variableTermsBefore;
            for (let r = 0; e.length > r; r++)
                if ((e.length > r + 1 ? n[e[r + 1]] : t.variableTerms + n[e[0]]) - n[e[r]] > 1) return !1;
            return !0
        })(n.delimiterPositions[e], n))
    },
    Ki = `invalid`,
    qi = `unsafe`,
    Ji = new Map,
    Yi = new Set,
    Xi = e => {
        if (typeof e != `string`) return Ki;
        let t = Ji.get(e);
        if (t !== void 0) return t;
        let n;
        try {
            n = new RegExp(e)
        } catch {
            n = Ki
        }
        return n !== Ki && (e => {
            let t = [Bi(``)],
                n, r, i = !1;
            for (let a = 0; e.length > a; a++) {
                let o = e[a],
                    s = n,
                    c = r,
                    l = i && o === `?`;
                n = void 0, r = void 0, i = !1;
                let u = t[t.length - 1];
                if (l) continue;
                let d = s || c ? zi(e, a) : null;
                if (d) {
                    if (s && d.max > 1 && s.variable && !Gi(s)) return !0;
                    c && (c.min *= d.min, c.max *= d.max), u.variable || = d.max > d.min, a += d.length - 1, i = !0;
                    continue
                }
                let f;
                if (o === `\\`) {
                    let t = e[a + 1] ? ? ``;
                    a++, /[uxckpP0-9]/.test(t) ? (u.complex = !0, f = {
                        source: `[^]`,
                        min: 1,
                        max: 1
                    }) : f = t === `b` || t === `B` ? {
                        source: ``,
                        zeroWidth: !0,
                        min: 1,
                        max: 1
                    } : /[dDwWsS]/.test(t) ? {
                        source: `\\${t}`,
                        min: 1,
                        max: 1
                    } : {
                        source: `\\${t}`,
                        literal: Ui[t] ? ? t,
                        min: 1,
                        max: 1
                    }
                } else if (o === `[`) {
                    let t = a;
                    for (a++; e.length > a && e[a] !== `]`; a++) e[a] === `\\` && a++;
                    f = {
                        source: e.slice(t, a + 1),
                        min: 1,
                        max: 1
                    }
                } else if (o === `(`) {
                    let n = Bi(u.flags);
                    if (e[a + 1] === `?`) {
                        let t = e.slice(a),
                            r = /^\(\?(?::|=|!|<=|<!|<[^>]*>)/.exec(t),
                            i = r ? null : Vi.exec(t);
                        r ? (a += r[0].length - 1, n.complex = /^\(\?<?[=!]/.test(r[0])) : i ? (a += i[0].length - 1, n.complex = !0, n.flags = Hi(u.flags, i[1], i[2] ? ? ``)) : (a++, n.complex = !0)
                    }
                    t.push(n)
                } else if (o === `)`) {
                    if (t.length > 1) {
                        let e = t.pop(),
                            r = t[t.length - 1];
                        r.variable || = e.variable, r.complex = !0, n = e
                    }
                } else o === `|` ? u.complex = !0 : f = o === `^` || o === `$` ? {
                    source: ``,
                    zeroWidth: !0,
                    min: 1,
                    max: 1
                } : o === `.` ? {
                    source: `.`,
                    min: 1,
                    max: 1
                } : {
                    source: o,
                    literal: o,
                    min: 1,
                    max: 1
                };
                f && (u.atoms.push(f), r = f)
            }
            return !1
        })(e) && (n = qi, !Yi.has(e) && 100 > Yi.size && (Yi.add(e), (e => {
            try {
                let t = `u` > typeof console ? console.warn : void 0;
                for (; typeof t == `function` && `__rrweb_original__` in t;) t = t.__rrweb_original__;
                typeof t == `function` && t.call(console, `[PostHog]`, `Ignoring regex "${e}": a repeated group containing repetition can stall matching, so filters using it never match.`)
            } catch {}
        })(e))), 100 > Ji.size || Ji.clear(), Ji.set(e, n), n
    },
    Zi = e => Xi(e) === qi,
    Qi = (e, t) => {
        let n = Xi(t);
        if (n === Ki || n === qi) return !1;
        try {
            return n.test(e)
        } catch {
            return !1
        }
    },
    $i = e => e.toLowerCase(),
    ea = {
        exact: (e, t) => t.some(t => e.some(e => t === e)),
        is_not: (e, t) => t.every(t => e.every(e => t !== e)),
        regex: (e, t) => t.some(t => e.some(e => Qi(t, e))),
        not_regex: (e, t) => !e.some(Zi) && t.every(t => e.every(e => !Qi(t, e))),
        icontains: (e, t) => t.map($i).some(t => e.map($i).some(e => t.includes(e))),
        not_icontains: (e, t) => t.map($i).every(t => e.map($i).every(e => !t.includes(e))),
        gt: (e, t) => t.some(t => {
            let n = parseFloat(t);
            return !isNaN(n) && e.some(e => n > parseFloat(e))
        }),
        lt: (e, t) => t.some(t => {
            let n = parseFloat(t);
            return !isNaN(n) && e.some(e => n < parseFloat(e))
        })
    };

function ta(e, t) {
    return !e || Object.entries(e).every(([e, n]) => {
        let r = t ? .[e];
        if (r == null) return !1;
        let i = ea[n.operator];
        return !!i && i(n.values.map(String), [String(r)])
    })
}
var na = `$error_tracking_suppression_rules`,
    ra = `$error_tracking_capture_extension_exceptions`,
    ia = `webkit-masked-url:`,
    aa = [{
        value: `isolatedAPI.contexts.topHostname`,
        exact: !1
    }, {
        value: `No response from target`,
        exact: !0
    }],
    oa = [`chrome-extension://`, `moz-extension://`, `safari-extension:`, `safari-web-extension:`, ia],
    sa = [`__firefox__`, `__gCrWeb`];

function ca() {
    return new Lt([new an, new hn, new sn, new on, new pn, new fn, new ln, new mn], function(e, ...t) {
        return (n, r = 0) => {
            let i = [],
                a = n.split(`
`),
                o = Math.min(a.length, r + 1e3),
                s = [];
            for (let n = r; o > n; n++) {
                let r = a[n];
                if (r.length > 1024) continue;
                let o = Xt.test(r) ? r.replace(Xt, `$1`) : r;
                if (!o.match(/\S*Error: /)) {
                    for (let n of t) {
                        let t = n(o, e);
                        if (t) {
                            i.push(t);
                            let e = Qt(i);
                            if (e) {
                                for (let t = s.length - 1; t >= 0; t--) {
                                    let n = s[t];
                                    if (e.start >= n.start + n.length) break;
                                    s.pop()
                                }
                                s.push(e)
                            }
                            break
                        }
                    }
                    if (nn(i, s) >= 50) break
                }
            }
            let c = [...s].sort((e, t) => t.start - e.start),
                l = c[c.length - 1];
            if (l) {
                let e = en(i, l);
                i.splice(l.start - e, e);
                for (let t of c) t.start -= e
            }
            for (let e of c) $t(i, e);
            return s.some(e => e.start === 0 && i.length === e.length) && function(e) {
                    let t = e.map(e => `${e.function}|${e.filename}|${e.lineno}|${e.colno}|${e.module}`),
                        n = 0;
                    for (let e = 1; t.length > e; e++) rn(t, e, n) && (n = e);
                    e.push(...e.splice(0, n))
                }(i),
                function(e) {
                    if (!e.length) return [];
                    let t = Array.from(e);
                    return t.reverse(), t.slice(0, 50).map(e => {
                        return V(V({}, e), {}, {
                            filename: e.filename || (n = t, n[n.length - 1] || {}).filename,
                            function: e.function || `?`
                        });
                        var n
                    })
                }(i)
        }
    }(`web:javascript`, Kt, Yt))
}
var la = e => I(e) && (e.name === `RangeError` && e.message.indexOf(`Maximum call stack size exceeded`) === 0 || e.name === `InternalError` && e.message === `too much recursion`);

function ua(e, t, n, r) {
    try {
        if (!A(t) || t.trim().length === 0) return void r.warn(`Ignoring exception step because message must be a non-empty string`);
        let {
            sanitizedProperties: i,
            droppedKeys: a
        } = function(e) {
            if (!e) return {
                sanitizedProperties: {},
                droppedKeys: []
            };
            let t = [];
            return {
                sanitizedProperties: Object.keys(e).reduce((n, r) => vn.has(r) ? (t.push(r), n) : (n[r] = e[r], n), {}),
                droppedKeys: t
            }
        }(D(n) ? V({}, n) : {});
        a.length > 0 && r.warn(`Ignoring reserved exception step fields`, {
            droppedKeys: a
        }), e.add(V({
            [gn]: t,
            [_n]: new Date().toISOString()
        }, i))
    } catch (e) {
        r.error(`Failed to add exception step. Ignoring breadcrumb.`, e)
    }
}

function da(e, t, n, r) {
    let i = e;
    if (t && N(e.$exception_steps)) try {
        let n = t.getAttachable();
        n.length > 0 && (i = V(V({}, e), {}, {
            $exception_steps: n
        }))
    } catch (e) {
        n.error(`Failed to read buffered exception steps. Capturing exception without steps.`, e)
    }
    if (!r ? .hasExplicitRelease) {
        if (r ? .configuredRelease) return V(V({}, i), r.configuredRelease);
        let e = function() {
            if (`u` > typeof process) {
                let e = {}.POSTHOG_RELEASE_ID ? .trim();
                if (e) return e
            }
            let e = globalThis._posthogReleaseId;
            return typeof e == `string` && e.length > 0 ? e : void 0
        }();
        if (e) return V(V({}, i), {}, {
            $release_id: e
        })
    }
    return i
}
var fa = `$session_recording_remote_config`,
    pa = `$replay_sample_rate`,
    ma = `$replay_override_sampling`,
    ha = `$replay_override_linked_flag`,
    ga = `$replay_override_url_trigger`,
    _a = `$replay_override_event_trigger`,
    va = `$session_is_sampled`,
    ya = `$session_past_minimum_duration`,
    ba = `$session_recording_url_trigger_activated_session`,
    xa = `$session_recording_event_trigger_activated_session`,
    Sa = `$sdk_debug_replay_event_trigger_status`,
    Ca = `$sdk_debug_replay_linked_flag_trigger_status`,
    wa = `$sdk_debug_replay_matched_recording_trigger_groups`,
    Ta = `$sdk_debug_replay_pending_trigger_conditions`,
    Ea = `$sdk_debug_replay_remote_trigger_matching_config`,
    Da = `$sdk_debug_replay_trigger_groups_count`,
    Oa = `$sdk_debug_replay_url_trigger_status`,
    ka = `$session_recording_start_reason`;

function Aa(e) {
    return `ph_replay_pending_buffer_` + JSON.stringify([e.persistence_name || e.token, e.token])
}
var ja = `disabled`,
    Ma = `lazy_loading`,
    Na = `$surveys`,
    Pa = `$surveys_loaded_at`,
    Fa = `PostHog loadExternalDependency extension not found.`,
    Ia = `$surveys_activated`,
    La = `$surveys_activated_session`,
    Ra = `$surveys_activated_timestamps`,
    za = `$people_distinct_id`,
    Ba = `distinct_id`,
    Va = `$device_id`,
    Ha = `$device_model`,
    Ua = `__alias`,
    Wa = `__cmpns`,
    Ga = `$fbc`,
    Ka = `$fbc_persistence`,
    qa = `$fbp`,
    Ja = `$fbp_persistence`,
    Ya = `__timers`,
    Xa = `$heatmaps_enabled_server_side`,
    Za = `$heatmaps_url_allowlist`,
    Qa = `$dead_clicks_enabled_server_side`,
    $a = `$product_tours_enabled_server_side`,
    eo = `$logs_capture_enabled_server_side`,
    to = `$session_recording_enabled_server_side`,
    no = `$sesid`,
    ro = `$debug_first_full_snapshot_timestamp`,
    io = `$sess_rec_flush_size`,
    ao = `$groups`,
    oo = `ph_product_tours`,
    so = `$product_tours_activated`,
    co = `$product_tours_activated_session`,
    lo = `$conversations_widget_session_id`,
    uo = `$conversations_ticket_id`,
    fo = `$conversations_widget_state`,
    po = `$conversations_user_traits`,
    mo = `$user_state`,
    ho = `$user_id`,
    go = `$client_session_props`,
    _o = `$capture_rate_limit`,
    vo = `$initial_campaign_params`,
    yo = `$initial_referrer_info`,
    bo = `$initial_person_info`,
    xo = `$epp`,
    So = `$posthog_cookieless`,
    Co = `$cookieless_mode`,
    wo = `$sdk_debug_extensions_init_method`,
    To = `$sdk_debug_extensions_init_time_ms`,
    Eo = `$sdk_debug_recording_script_not_loaded`,
    Do = `$sdk_debug_replay_stale_config`,
    Oo = `anonymous`,
    ko = `identified`,
    Ao = `identified_only`,
    jo = `beforeunload`,
    Mo = `$pageview`,
    No = `$pageleave`,
    Po = `$identify`,
    Fo = `$groupidentify`;

function Io(e, t) {
    T(e) && e.forEach(t)
}

function W(e, t) {
    if (!N(e)) {
        if (T(e)) e.forEach(t);
        else if ((e => e instanceof FormData)(e)) e.forEach((e, n) => t(e, n));
        else
            for (let n in e) C.call(e, n) && t(e[n], n)
    }
}
var G = function(e, ...t) {
    for (let n of t)
        for (let t in n) n[t] !== void 0 && (e[t] = n[t]);
    return e
};

function Lo(e) {
    let t = Object.keys(e),
        n = t.length,
        r = Array(n);
    for (; n--;) r[n] = [t[n], e[t[n]]];
    return r
}
var Ro = function(e) {
        return function(...t) {
            try {
                return e.apply(this, t)
            } catch (e) {
                H.critical(`Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A.`), H.critical(e)
            }
        }
    },
    zo = function(e) {
        let t = {};
        return W(e, function(e, n) {
            (A(e) && e.length > 0 || P(e)) && (t[n] = e)
        }), t
    };

function Bo(e) {
    let t = V({}, e);
    for (let n of [`name`, `message`, `stack`, `cause`, `errors`]) try {
        n in e && (t[n] = e[n])
    } catch {}
    return t
}
var Vo = [`herokuapp.com`, `vercel.app`, `netlify.app`];

function Ho(e) {
    let t = e ? .hostname;
    if (!A(t)) return !1;
    let n = t.split(`.`).slice(-2).join(`.`);
    for (let e of Vo)
        if (n === e) return !1;
    return !0
}

function K(e, t, n, r) {
    let {
        capture: i = !1,
        passive: a = !0
    } = r ? ? {};
    e ? .addEventListener(t, n, {
        capture: i,
        passive: a
    })
}

function Uo(e) {
    return e.name === `ph_toolbar_internal`
}
var Wo = e => {
        if (r) {
            try {
                let t = e + `=`,
                    n = r.cookie.split(`;`).filter(e => e.length);
                for (let e = 0; n.length > e; e++) {
                    let r = n[e];
                    for (; r.charAt(0) == ` `;) r = r.substring(1, r.length);
                    if (r.indexOf(t) === 0) return decodeURIComponent(r.substring(t.length, r.length))
                }
            } catch {}
            return null
        }
    },
    Go = class e {
        constructor(e) {
            if (this.bytes = e, e.length !== 16) throw TypeError(`not 128-bit length`)
        }
        static fromFieldsV7(t, n, r, i) {
            if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(i) || 0 > t || 0 > n || 0 > r || 0 > i || t > 0xffffffffffff || n > 4095 || r > 1073741823 || i > 4294967295) throw RangeError(`invalid field value`);
            let a = new Uint8Array(16);
            return a[0] = t / 2 ** 40, a[1] = t / 2 ** 32, a[2] = t / 2 ** 24, a[3] = t / 2 ** 16, a[4] = t / 256, a[5] = t, a[6] = 112 | n >>> 8, a[7] = n, a[8] = 128 | r >>> 24, a[9] = r >>> 16, a[10] = r >>> 8, a[11] = r, a[12] = i >>> 24, a[13] = i >>> 16, a[14] = i >>> 8, a[15] = i, new e(a)
        }
        toString() {
            let e = ``;
            for (let t = 0; this.bytes.length > t; t++) e = e + (this.bytes[t] >>> 4).toString(16) + (15 & this.bytes[t]).toString(16), t !== 3 && t !== 5 && t !== 7 && t !== 9 || (e += `-`);
            if (e.length !== 36) throw Error(`Invalid UUIDv7 was generated`);
            return e
        }
        clone() {
            return new e(this.bytes.slice(0))
        }
        equals(e) {
            return this.compareTo(e) === 0
        }
        compareTo(e) {
            for (let t = 0; 16 > t; t++) {
                let n = this.bytes[t] - e.bytes[t];
                if (n !== 0) return Math.sign(n)
            }
            return 0
        }
    },
    Ko = class {
        generate() {
            let e = this.generateOrAbort();
            if (!k(e)) return e; {
                this.$t = 0;
                let e = this.generateOrAbort();
                if (k(e)) throw Error(`Could not generate UUID after timestamp reset`);
                return e
            }
        }
        generateOrAbort() {
            let e = (() => {
                let e = Date.now();
                return P(e) && isFinite(e) ? Math.min(Math.max(Math.floor(e), 0), 0xffffffffffff) : 0
            })();
            if (e > this.$t) this.$t = e, this.Lt();
            else {
                if (this.$t >= e + 1e4) return;
                this.Dt++, this.Dt > 4398046511103 && (this.$t++, this.Lt())
            }
            return Go.fromFieldsV7(this.$t, Math.trunc(this.Dt / 2 ** 30), this.Dt & 2 ** 30 - 1, this.Ft.nextUint32())
        }
        Lt() {
            this.Dt = 1024 * this.Ft.nextUint32() + (1023 & this.Ft.nextUint32())
        }
        constructor() {
            this.$t = 0, this.Dt = 0, this.Ft = new Yo
        }
    },
    qo = e => {
        if (`u` > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw Error(`no cryptographically strong RNG available`);
        for (let t = 0; e.length > t; t++) e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
        return e
    },
    Jo, Yo = class {
        nextUint32() {
            return this.Pt.length > this.Nt || ((Jo ? ? = `u` > typeof window && !k(window.crypto) && crypto.getRandomValues ? e => {
                try {
                    return crypto.getRandomValues(e)
                } catch {
                    return qo(e)
                }
            } : qo)(this.Pt), this.Nt = 0), this.Pt[this.Nt++]
        }
        constructor() {
            this.Pt = new Uint32Array(8), this.Nt = 1 / 0
        }
    },
    Xo, Zo = () => Qo().toString(),
    Qo = () => (Xo || = new Ko).generate(),
    $o = ``,
    es = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i,
    ts = null,
    q = {
        qt() {
            if (!M(ts)) return ts;
            if (ts = !1, r) try {
                let e = `__ph_cookie_support_${Zo()}`;
                q.jt(e, `xyz`), ts = Wo(e) === `"xyz"`, q.zt(e)
            } catch {
                ts = !1
            }
            return ts
        },
        Ut(e) {
            H.error(`cookieStore error: ` + e)
        },
        Bt: Wo,
        Wt(e) {
            let t;
            try {
                t = JSON.parse(q.Bt(e)) || {}
            } catch {}
            return t
        },
        jt(e, t, n, i, a) {
            if (!r) return !1;
            try {
                let o = ``,
                    s = ``,
                    c = function(e, t) {
                        if (t) {
                            let t = function(e, t = r) {
                                if ($o) return $o;
                                if (!t || [`localhost`, `127.0.0.1`].includes(e)) return ``;
                                let n = e.split(`.`),
                                    i = Math.min(n.length, 8),
                                    a = `dmn_chk_` + Zo();
                                for (; !$o && i--;) {
                                    let e = n.slice(i).join(`.`),
                                        r = a + `=1;domain=.` + e + `;path=/`;
                                    t.cookie = r + `;max-age=3`, t.cookie.includes(a) && (t.cookie = r + `;max-age=0`, $o = e)
                                }
                                return $o
                            }(e);
                            if (!t) {
                                let n = (e => {
                                    let t = e.match(es);
                                    return t ? t[0] : ``
                                })(e);
                                n !== t && H.info(`Warning: cookie subdomain discovery mismatch`, n, t), t = n
                            }
                            return t ? `; domain=.` + t : ``
                        }
                        return ``
                    }(r.location.hostname, i);
                if (n) {
                    let e = new Date;
                    e.setTime(e.getTime() + 864e5 * n), o = `; expires=` + e.toUTCString()
                }
                a && (s = `; secure`);
                let l = e + `=` + encodeURIComponent(JSON.stringify(t)) + o + `; SameSite=Lax; path=/` + c + s;
                return l.length > 3686.4 && H.warn(`cookieStore warning: large cookie, len=` + l.length), r.cookie = l, !0
            } catch {
                return !1
            }
        },
        zt(e, t) {
            if (r ? .cookie && (!t || !M(Wo(e)))) try {
                q.jt(e, ``, -1, t)
            } catch {
                return
            }
        }
    },
    ns = null,
    J = {
        qt() {
            if (!M(ns)) return ns;
            let t = !0;
            if (k(e)) t = !1;
            else try {
                let e = `__mplssupport__`;
                J.jt(e, `xyz`), J.Bt(e) !== `"xyz"` && (t = !1), J.zt(e)
            } catch {
                t = !1
            }
            return t || H.error(`localStorage unsupported; falling back to cookie store`), ns = t, t
        },
        Ut(e) {
            H.error(`localStorage error: ` + e)
        },
        Bt(t) {
            try {
                return e ? .localStorage.getItem(t)
            } catch (e) {
                J.Ut(e)
            }
            return null
        },
        Wt(e) {
            try {
                return JSON.parse(J.Bt(e)) || {}
            } catch {}
            return null
        },
        jt(t, n) {
            try {
                return e ? .localStorage.setItem(t, JSON.stringify(n)), !0
            } catch (e) {
                J.Ut(e)
            }
            return !1
        },
        zt(t) {
            try {
                e ? .localStorage.removeItem(t)
            } catch (e) {
                J.Ut(e)
            }
        }
    },
    rs = [hi, si, pi, ci, vi, di, ui, li, gi],
    is = [Va, Ba, no, va, xo, bo, Ka, mo],
    as = e => e + `_cpm`,
    os = [`__proto__`, `constructor`, `prototype`],
    ss = e => {
        if (!D(e)) return {};
        let t = {};
        return Object.keys(e).forEach(n => {
            os.indexOf(n) === -1 && (t[n] = e[n])
        }), t
    },
    cs = (e, t = []) => {
        let n = {};
        return [...is, ...t].forEach(t => {
            let r = e[t];
            k(r) || M(r) || r === `` || (n[t] = r)
        }), n
    },
    ls = e => {
        let t = 5381,
            n = 2166136261;
        for (let r = 0; e.length > r; r++) {
            let i = e.charCodeAt(r);
            t = 33 * t ^ i, n = Math.imul(n ^ i, 16777619)
        }
        return e.length.toString(36) + `.` + (t >>> 0).toString(36) + `.` + (n >>> 0).toString(36)
    },
    us = (e, t) => ({
        p: t,
        f: ls(JSON.stringify(e))
    }),
    ds = (e, t) => {
        if (!t) return {
            properties: [],
            isValid: !1
        };
        try {
            let n = q.Wt(as(e)),
                r = n ? .f === ls(t) && T(n.p);
            return {
                properties: r ? n.p : [],
                isValid: r
            }
        } catch {
            return {
                properties: [],
                isValid: !1
            }
        }
    },
    fs = (e, t) => t + `|` + (q.Bt(as(e)) || ``),
    ps = {},
    ms = {
        qt: () => !0,
        Ut(e) {
            H.error(`memoryStorage error: ` + e)
        },
        Bt: e => e in ps ? ps[e] : null,
        Wt: e => e in ps ? ps[e] : null,
        jt: (e, t) => (ps[e] = t, !0),
        zt(e) {
            delete ps[e]
        }
    },
    hs = null,
    Y = {
        qt() {
            if (!M(hs)) return hs;
            if (hs = !0, k(e)) hs = !1;
            else try {
                let e = `__support__`;
                Y.jt(e, `xyz`), Y.Bt(e) !== `"xyz"` && (hs = !1), Y.zt(e)
            } catch {
                hs = !1
            }
            return hs
        },
        Ut(e) {
            H.error(`sessionStorage error: `, e)
        },
        Bt(t) {
            try {
                return e ? .sessionStorage.getItem(t)
            } catch (e) {
                Y.Ut(e)
            }
            return null
        },
        Wt(e) {
            try {
                return JSON.parse(Y.Bt(e)) || null
            } catch {}
            return null
        },
        jt(t, n) {
            try {
                return e ? .sessionStorage.setItem(t, JSON.stringify(n)), !0
            } catch (e) {
                Y.Ut(e)
            }
            return !1
        },
        zt(t) {
            try {
                e ? .sessionStorage.removeItem(t)
            } catch (e) {
                Y.Ut(e)
            }
        }
    },
    gs = (e, t) => e.cookieless_mode === `always` || e.cookieless_mode === `on_reject` && t.isRejected(),
    _s = class {
        constructor(e) {
            this._instance = e
        }
        get bo() {
            return this._instance.config
        }
        get consent() {
            return this._u() ? 0 : this.wu
        }
        isOptedOut() {
            return this.bo.cookieless_mode === `always` || this.isRejected() || this.consent === -1 && this.bo.cookieless_mode === `on_reject`
        }
        isOptedIn() {
            return !this.isOptedOut()
        }
        isExplicitlyOptedOut() {
            return this.consent === 0
        }
        isRejected() {
            return this.consent === 0 || this.consent === -1 && this.bo.opt_out_capturing_by_default
        }
        optInOut(e) {
            this.ku.jt(this.Su, +!!e, this.bo.cookie_expiration, this.bo.cross_subdomain_cookie, this.bo.secure_cookie)
        }
        reset() {
            this.ku.zt(this.Su, this.bo.cross_subdomain_cookie)
        }
        get Su() {
            let {
                token: e,
                opt_out_capturing_cookie_prefix: t,
                consent_persistence_name: n
            } = this._instance.config;
            return n || (t ? t + e : `__ph_opt_in_out_` + e)
        }
        get wu() {
            let e = this.ku.Bt(this.Su);
            return ce(e) ? 1 : v(le, e) ? 0 : -1
        }
        get ku() {
            let e = this.bo.opt_out_capturing_persistence_type,
                t = e === `localStorage` ? J : q,
                n = t.qt() ? t : ms;
            if (!this.xu || this.xu !== n) {
                this.xu = n;
                let t = e === `localStorage` ? q : J;
                t.Bt(this.Su) && (this.xu.Bt(this.Su) || this.optInOut(ce(t.Bt(this.Su))), t.zt(this.Su, this.bo.cross_subdomain_cookie))
            }
            return this.xu
        }
        _u() {
            return !!this.bo.respect_dnt && [n ? .doNotTrack, n ? .msDoNotTrack, d.doNotTrack, n ? .globalPrivacyControl].some(e => ce(e))
        }
    };

function vs(e, t) {
    var n;
    let r = e == null || (n = e.config) == null ? void 0 : n.get_current_url;
    if (!E(r)) return t;
    try {
        let e = r(t);
        return A(e) && e ? e : t
    } catch (e) {
        return H.error(`Error in get_current_url, falling back to window.location.href`, e), t
    }
}

function ys(e) {
    return e instanceof Element && (e.id === `__POSTHOG_TOOLBAR__` || !!e.closest ? .call(e, `.toolbar-global-fade-container`))
}

function bs(e) {
    return !!e && e.nodeType === 1
}

function xs(e, t) {
    return !!e && !!e.tagName && e.tagName.toLowerCase() === t.toLowerCase()
}

function Ss(e) {
    return !!e && e.nodeType === 3
}

function Cs(e) {
    return !!e && e.nodeType === 11 && bs(e.host)
}

function ws(e) {
    return e ? y(e).split(/\s+/) : []
}

function Ts(e, t) {
    let n = function(e) {
        var t;
        let n = typeof window > `u` ? void 0 : window,
            r = n == null || (t = n.location) == null ? void 0 : t.href;
        return k(r) ? void 0 : vs(e, r)
    }(t);
    return !!(n && e && e.some(e => n.match(e)))
}

function Es(e) {
    let t = ``;
    switch (typeof e.className) {
        case `string`:
            t = e.className;
            break;
        case `object`:
            t = (e.className && `baseVal` in e.className ? e.className.baseVal : null) || e.getAttribute(`class`) || ``;
            break;
        default:
            t = ``
    }
    return ws(t)
}

function Ds(e) {
    if (e.length > dc) return ``;
    let t = bc(y(e).split(/(\s+)/).filter(e => Lc(e)).join(``));
    return Ic(t) ? `` : t.replace(/[\r\n]/g, ` `).replace(/[ ]+/g, ` `).substring(0, 255)
}

function Os(e) {
    return ks(e, Cc())
}

function ks(e, t) {
    return y(Oc(e, As(e, tc), t))
}

function As(e, t) {
    let n = [];
    ec(e) && !t(e) && e.childNodes && e.childNodes.length && W(e.childNodes, function(e) {
        let r = e.assignedSlot;
        !Ss(e) || !e.textContent || r && t(r) || n.push(Ds(e.textContent))
    });
    let r = n.join(` `);
    if (r.length > dc) return ``;
    let i = bc(r);
    return Ic(i) ? `` : i === r ? n.join(``) : i
}

function js(e) {
    return k(e.target) ? e.srcElement || null : e.target ? .shadowRoot ? e.composedPath()[0] || null : e.target || null
}
var Ms = [`a`, `button`, `form`, `input`, `select`, `textarea`, `label`];

function Ns(e, t) {
    let n = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector;
    try {
        return !!n && n.call(e, t)
    } catch {
        return !1
    }
}

function Ps(e, t) {
    if (k(t)) return !0;
    for (let n of e)
        if (t.some(e => Ns(n, e))) return !0;
    return !1
}

function Fs(e) {
    let t = e.parentNode;
    return !(!t || !bs(t)) && t
}
var Is = [`.ph-no-autocapture`, `[data-ph-no-autocapture]`],
    Ls = [`next`, `previous`, `prev`, `>`, `<`, `→`, `←`, `›`, `‹`, `»`, `«`, `▶`, `◀`, `❯`, `❮`],
    Rs = [...Ls, `+`, `-`, `−`, `–`],
    zs = Rs.length + 10,
    Bs = [`button`, `a`, `input`, `select`, `textarea`, `label`],
    Vs = [`button`, `link`, `tab`, `menuitem`, `option`],
    Hs = (e, t) => /[a-z0-9]/i.test(t) ? v(Rs, t) ? RegExp(`\\b${t}\\b`).test(e) : e.includes(t) : e === t,
    Us = e => v(Bs, e.tagName.toLowerCase()) || v(Vs, (e.getAttribute(`role`) || ``).toLowerCase());

function Ws(e) {
    return nc(e) || !0 === Js(e)
}

function Gs(e) {
    let t = ``,
        n = ``,
        r = e => {
            bs(e) && ec(e) && !Ws(e) && (t += ` ${As(e,Ws)}`, n = n || e.getAttribute(`aria-label`) || ``, W(e.childNodes, r))
        };
    r(e), t = t.replace(/\s+/g, ` `), t = y(Oc(e, t, Cc())) || y(t.replace(/[0-9][0-9\s-]*/g, ` `).replace(/\s+/g, ` `));
    let i = (Lc(t) ? t : ``).toLowerCase();
    return {
        safeText: i,
        ariaLabel: y(e.getAttribute(`aria-label`) || (i ? `` : n)).toLowerCase()
    }
}
var Ks = [`.ph-no-rageclick`, `.ph-no-capture`],
    qs = [``, `text`, `search`, `email`, `password`, `url`, `tel`, `number`];

function Js(e) {
    var t;
    let n = (t = e.getAttribute) == null || (t = t.call(e, `contenteditable`)) == null ? void 0 : t.toLowerCase();
    return n === `true` || n === `` || n === `plaintext-only` || n !== `false` && void 0
}

function Ys(e, t = !1) {
    if (e.isContentEditable) return !0;
    let n = new Set,
        r = e;
    for (; r;) {
        if (n.size >= 1e3 || n.has(r)) return !0;
        n.add(r);
        let e = Js(r);
        if (e || !1 === e && t) return e;
        let i = r.assignedSlot || r.parentNode;
        r = Cs(i) ? i.host : i && bs(i) ? i : null
    }
    return !1
}

function Xs(e, t) {
    if (!(typeof window < `u` && window) || Zs(e)) return !1;
    let n, r, i;
    var a;
    if (F(t) ? (n = !!t && Ks, r = void 0, i = !1) : (n = t ? .css_selector_ignorelist ? ? Ks, r = t ? .content_ignorelist, i = (a = t ? .ignore_text_selection) != null && a), !1 === n || i && function(e) {
            if (!e || !bs(e)) return !1;
            if (xs(e, `textarea`)) return !0;
            if (xs(e, `input`)) return v(qs, (e.getAttribute(`type`) || ``).toLowerCase());
            let t = e.isContentEditable;
            return F(t) ? t : Ys(e, !0)
        }(e)) return !1;
    let {
        targetElementList: o,
        isComplete: s
    } = Qs(e, !1);
    return !(!s || r && function(e, {
        safeText: t,
        ariaLabel: n
    }) {
        let r;
        if (!0 === e) r = Ls;
        else {
            if (!T(e)) return !1;
            if (e.length > zs) return H.error(`[PostHog] content_ignorelist array cannot exceed ${zs} items. Use css_selector_ignorelist for more complex matching.`), !1;
            r = e.map(e => e.toLowerCase())
        }
        return r.some(e => Hs(t, e) || Hs(n, e))
    }(r, function(e, t) {
        for (let e of t)
            if (Us(e)) return Gs(e);
        for (let e of t) {
            try {
                if (window ? .getComputedStyle(e).getPropertyValue(`cursor`) !== `pointer`) break
            } catch {
                break
            }
            let t = Gs(e);
            if (t.safeText || t.ariaLabel) return t
        }
        return Gs(e)
    }(e, o)) || Ps(o, n))
}
var Zs = e => !e || xs(e, `html`) || !bs(e),
    Qs = (e, t) => {
        let n = typeof window > `u` ? void 0 : window;
        if (!n || Zs(e)) return {
            parentIsUsefulElement: !1,
            targetElementList: [],
            isComplete: !1
        };
        let r = !1,
            i = [e],
            a = e,
            o = new Set([e]);
        for (; !xs(a, `body`);) {
            let e = a.assignedSlot || a.parentNode,
                s = Cs(e) ? e.host : e && bs(e) ? e : null;
            if (!s) break;
            if (o.has(s) || o.size >= 1e3) return {
                parentIsUsefulElement: r,
                targetElementList: i,
                isComplete: !1
            };
            if (o.add(s), Cs(e)) i.push(s), a = s;
            else {
                if (t || Ms.indexOf(s.tagName.toLowerCase()) > -1) r = !0;
                else try {
                    let e = n.getComputedStyle(s);
                    e && e.getPropertyValue(`cursor`) === `pointer` && (r = !0)
                } catch {}
                i.push(s), a = s
            }
        }
        return {
            parentIsUsefulElement: r,
            targetElementList: i,
            isComplete: !0
        }
    };

function $s(e) {
    let t = new Set,
        n = 0,
        r = e;
    for (; r;) {
        if (n++ >= 1e3 || t.has(r)) return !0;
        t.add(r);
        let e = Es(r);
        if (v(e, `ph-sensitive`) || v(e, `ph-no-capture`)) return !0;
        let i = r.assignedSlot || r.parentNode;
        r = Cs(i) ? i.host : i && bs(i) ? i : null
    }
    return !1
}

function ec(e) {
    if ($s(e)) return !1;
    if (v(Es(e), `ph-include`)) return !0;
    let t = e.type || ``;
    if (A(t)) switch (t.toLowerCase()) {
        case `hidden`:
        case `password`:
            return !1
    }
    let n = e.name || e.id || ``;
    return !A(n) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(n.replace(/[^a-zA-Z0-9]/g, ``))
}

function tc(e) {
    return nc(e) || Ys(e)
}

function nc(e) {
    return xs(e, `input`) && ![`button`, `checkbox`, `submit`, `reset`].includes(e.type) || xs(e, `select`) || xs(e, `textarea`)
}
var rc = RegExp(`^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$`),
    ic = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
    ac = [16, 15, 14, 13],
    oc = /[0-9][0-9\s-]*[0-9]/g,
    sc = /([\s-]+)/,
    cc = 16,
    lc = 1e5,
    uc = 1e4,
    dc = 1e5,
    fc = 4,
    pc = 4096,
    mc = RegExp(`^(\\d{3}-?\\d{2}-?\\d{4})$`),
    hc = RegExp(`(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))`, `g`),
    gc = /[0-9A-Za-z_]/;

function _c(e) {
    let t = 0,
        n = !1;
    for (let r = e.length - 1; r >= 0; r--) {
        let i = e.charCodeAt(r) - 48;
        n && (i *= 2, i > 9 && (i -= 9)), t += i, n = !n
    }
    return t % 10 == 0
}
var vc = 36;

function yc(e, t, n) {
    if (n - t > vc) return !1;
    let r = Math.max(0, t - vc),
        i = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
        a = e.slice(r, n + vc),
        o;
    for (; o = i.exec(a);) {
        let e = r + o.index;
        if (t >= e && e + vc >= n) return !0;
        i.lastIndex = o.index + 1
    }
    return !1
}

function bc(e) {
    return e.replace(oc, (t, n) => {
        let r = n + t.length,
            i = t.split(sc),
            a = -1,
            o = ``;
        for (let t = 0; i.length > t; t++) {
            if (t % 2 == 0) {
                let o = ``,
                    s = Math.min(i.length, t + 10);
                for (let c = t; s > c && cc > o.length; c += 2) o += i[c], rc.test(o) && _c(o) && !yc(e, n, r) && (a = Math.max(a, c))
            }
            t > a && (o += i[t])
        }
        return o
    })
}
var xc = 3,
    Sc = 2,
    Cc = () => ({
        nodes: uc * xc,
        length: lc * xc,
        extraReadingsGranted: !1
    });

function wc(e, t, n) {
    let r = [],
        i = [e],
        a = 0,
        o = 0;
    for (; i.length;) {
        if (++o > uc || 0 > --t.nodes || 0 > t.length) return;
        let e = i.pop();
        if (Ss(e)) {
            r.push(e.textContent || ``);
            let n = r[r.length - 1].length;
            if (a += n, t.length -= n, a > lc || 0 > t.length) return
        } else {
            let r = Tc(e, n);
            if (i.length + r.length > Math.min(uc - o, t.nodes)) return;
            for (let e = r.length - 1; e >= 0; e--) i.push(r[e])
        }
    }
    return r
}

function Tc(e, t) {
    let n = e.shadowRoot;
    if (n && (t.hasShadowHost = !0, t.mode !== `light`)) return n.childNodes;
    if (t.mode === `light`) return e.childNodes || [];
    let r = xs(e, `slot`) ? e.assignedNodes ? .call(e) : void 0;
    return r && r.length && (t.hasAssignedSlot = !0, t.mode === `assigned`) ? r : e.childNodes || []
}
var Ec = e => bc(e) !== e;

function Dc(e) {
    for (let t = 0; e.length > t; t++) {
        let n = ``;
        for (let r = t; e.length > r && cc >= n.length + e[r].length; r++)
            if (n += e[r], rc.test(n) && _c(n)) return !0
    }
    return !1
}

function Oc(e, t, n) {
    let r = bc(t).replace(/[ ]+/g, ` `);
    if (!/[0-9]/.test(r)) return r;
    let i = {
        mode: `assigned`,
        hasAssignedSlot: !1,
        hasShadowHost: !1
    };
    return kc(wc(e, n, i)) ? `` : ((i.hasAssignedSlot || i.hasShadowHost) && function(e) {
        e.extraReadingsGranted || (e.extraReadingsGranted = !0, e.nodes += uc * xc * Sc, e.length += lc * xc * Sc)
    }(n), i.hasAssignedSlot && (i.mode = `fallback`, kc(wc(e, n, i))) || i.hasShadowHost && (i.mode = `light`, kc(wc(e, n, i))) ? `` : r)
}
var kc = e => !e || Pc(e.join(` `)) || Pc(e.join(``)) || function(e) {
    let t = [];
    for (let n = 0; e.length >= n; n++) {
        let r = e[n];
        if (!k(r) && /^\s*[0-9]+\s*$/.test(r)) t.push(r.trim());
        else if (k(r) || /\S/.test(r)) {
            if (Dc(t)) return !0;
            t.length = 0
        }
    }
    return !1
}(e);

function Ac(e) {
    return /[%+]/.test(e) ? Nc(e.replace(/\+/g, ` `)) : e
}
var jc = `(?:%[89ab][0-9a-f])`,
    Mc = new RegExp([`%[0-7][0-9a-f]`, `%c[2-9a-f]${jc}`, `%d[0-9a-f]${jc}`, `%e0%[ab][0-9a-f]${jc}`, `%e[1-9a-cef]${jc}{2}`, `%ed%[89][0-9a-f]${jc}`, `%f0%[9ab][0-9a-f]${jc}{2}`, `%f[1-3]${jc}{3}`, `%f4%8[0-9a-f]${jc}{2}`].join(`|`), `gi`);

function Nc(e) {
    return e.replace(Mc, decodeURIComponent)
}

function Pc(e) {
    return Ec(e) || Ic(e)
}
var Fc = e => rc.test(e.replace(/[- ]/g, ``)) || Ec(e);

function Ic(e) {
    let t = e;
    for (let n = 0;; n++) {
        let r = Ac(t);
        if (r === t) return !1;
        if (n > 0 && Nc(t) !== t && (n >= fc || e.length > pc) || Fc(r)) return !0;
        t = r
    }
}

function Lc(e, t = !0) {
    if (N(e)) return !1;
    if (A(e)) {
        if (t && e.length > dc) return !1;
        let n;
        if (e = y(e), n = t ? Fc(e) || Ic(e) : function(e) {
                let t;
                for (ic.lastIndex = 0; t = ic.exec(e);) {
                    let e = t[2];
                    if (!e) continue;
                    let n = e.replace(/[- ]/g, ``);
                    for (let e = 0; n.length > e; e++)
                        for (let t of ac) {
                            let r = e + t;
                            if (n.length >= r) {
                                let t = n.slice(e, r);
                                if (rc.test(t) && _c(t)) return !0
                            }
                        }
                }
                return !1
            }(e), n || (t ? mc.test(e) : function(e) {
                let t;
                for (hc.lastIndex = 0; t = hc.exec(e);) {
                    let e = t[1],
                        n = t[3];
                    if (!(e && n && gc.test(e) && gc.test(n))) return !0
                }
                return !1
            }(e))) return !1
    }
    return !0
}

function Rc(e) {
    let t = Cc(),
        n = ks(e, t);
    return n = Oc(e, `${n} ${zc(e,t)}`, t).trim(), Lc(n) ? n : ``
}

function zc(e, t) {
    let n = ``;
    return e && e.childNodes && e.childNodes.length && W(e.childNodes, function(e) {
        if (e && e.tagName ? .toLowerCase() === `span`) try {
            let r = ks(e, t);
            n = `${n} ${r}`.trim(), e.childNodes && e.childNodes.length && (n = `${n} ${zc(e,t)}`.trim())
        } catch (e) {
            H.error(`[AutoCapture]`, e)
        }
    }), n
}

function Bc(e) {
    return e.replace(/"|\\"/g, `\\"`)
}

function Vc(e) {
    let t = e.attr__class;
    if (t) return T(t) ? t : ws(t)
}
var Hc = U(`[Dead Clicks]`),
    Uc = () => !0,
    Wc = e => {
        let t = !!e.instance.persistence ? .get_property(Qa),
            n = e.instance.config.capture_dead_clicks;
        return F(n) ? n : !!D(n) || t
    },
    Gc = class {
        get lazyLoadedDeadClicksAutocapture() {
            return this.$u
        }
        constructor(e, t, n) {
            this.instance = e, this.isEnabled = t, this.onCapture = n, this.startIfEnabledOrStop()
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            let t = e.config;
            `captureDeadClicks` in t && (this.instance.persistence && this.instance.persistence.register({
                [Qa]: t.captureDeadClicks
            }), this.startIfEnabledOrStop())
        }
        startIfEnabledOrStop() {
            this.isEnabled(this) ? this.Cu(() => {
                this.Tu()
            }) : this.stop()
        }
        Cu(e) {
            var t;
            d.__PosthogExtensions__ ? .initDeadClicksAutocapture ? e() : (t = ai(this.instance)) == null || t(this.instance, `dead-clicks-autocapture`, t => {
                t ? Hc.error(`failed to load script`, t) : e()
            })
        }
        Tu() {
            if (r) {
                if (!this.$u && d.__PosthogExtensions__ ? .initDeadClicksAutocapture) {
                    let e = D(this.instance.config.capture_dead_clicks) ? V({}, this.instance.config.capture_dead_clicks) : {};
                    e.__onCapture = this.onCapture, this.onCapture && (e.capture_dead_swipes = !1), this.$u = d.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, e), this.$u.start(r), Hc.info(`starting...`)
                }
            } else Hc.error("`document` not found. Cannot start.")
        }
        stop() {
            this.$u && (this.$u.stop(), this.$u = void 0, Hc.info(`stopping...`))
        }
    },
    Kc = U(`[SegmentIntegration]`);

function qc(e, t, n = !0) {
    let r = e.config.segment;
    if (!r) return t();
    let {
        analytics: i,
        filterProperties: a
    } = (e => E(e.register))(o = r) ? {
        analytics: o
    } : o;
    var o;
    (function(e, t, n, r) {
        let i = t => {
                let i = () => t.anonymousId() || Zo();
                e.config.get_device_id = i, r && t.id() && (e.register({
                    distinct_id: t.id(),
                    $device_id: i()
                }), e.persistence.set_property(mo, ko)), n(r ? void 0 : t.anonymousId() || void 0)
            },
            a = t.user();
        `then` in a && E(a.then) ? a.then(i) : i(a)
    })(e, i, n => {
        i.register(((e, t, {
            filterProperties: n
        } = {}) => {
            typeof Promise < `u` && Promise.resolve || Kc.warn(`This browser does not have Promise support, and can not use the segment integration`);
            let r = (r, i) => {
                if (!i) return r;
                let a = !!t && r.event.anonymousId === t && !r.event.userId;
                a || r.event.userId || r.event.anonymousId === e.get_distinct_id() || (Kc.info(`No userId set, resetting PostHog`), e.reset()), a || (t = void 0), r.event.userId && r.event.userId !== e.get_distinct_id() && (Kc.info(`UserId set, identifying with PostHog`), e.identify(r.event.userId));
                let o = e.calculateEventProperties(i, r.event.properties);
                if (!N(n)) {
                    let e = r.event.properties || {},
                        t = {};
                    for (let n of Object.keys(o)) C.call(e, n) || (t[n] = o[n]);
                    let i = ((e, t) => {
                        let n = T(e) ? e : [e],
                            r = V({}, t);
                        for (let e of n) try {
                            if (r = e(r), N(r)) return null
                        } catch (e) {
                            return Kc.error(`Error in Segment filterProperties:`, e), null
                        }
                        return r
                    })(n, t);
                    if (N(i)) return r;
                    o = i
                }
                return r.event.properties = Object.assign({}, o, r.event.properties), r
            };
            return {
                name: `PostHog JS`,
                type: `enrichment`,
                version: `1.0.0`,
                isLoaded() {
                    return !0
                },
                load() {
                    return Promise.resolve()
                },
                track(e) {
                    return r(e, e.event.event)
                },
                page(e) {
                    return r(e, Mo)
                },
                identify(e) {
                    return r(e, Po)
                },
                screen(e) {
                    return r(e, `$screen`)
                }
            }
        })(e, n, {
            filterProperties: a
        })).then(() => {
            t()
        }, e => {
            Kc.error(`Failed to register the Segment integration`, e), t()
        })
    }, n)
}
var Jc = `posthog-js`;

function Yc(e, {
    organization: t,
    projectId: n,
    prefix: r,
    severityAllowList: i = [`error`],
    sendExceptionsToPostHog: a = !0
} = {}) {
    return o => {
        if (i !== `*` && !i.includes(o.level) || !e.__loaded) return o;
        o.tags || = {};
        let s = e.requestRouter.endpointFor(`ui`, `/project/${e.config.token}/person/${e.get_distinct_id()}`);
        o.tags[`PostHog Person URL`] = s,
            function(e) {
                let t = e.get_property(io);
                return D(t) && t.sessionId === e.get_session_id() && P(t.size) && t.size > 0
            }(e) && (o.tags[`PostHog Recording URL`] = e.get_session_replay_url({
                withTimestamp: !0
            }));
        let c = o.exception ? .values || [],
            l = c.map(e => V(V({}, e), {}, {
                stacktrace: e.stacktrace ? V(V({}, e.stacktrace), {}, {
                    type: `raw`,
                    frames: (e.stacktrace.frames || []).map(e => V(V({}, e), {}, {
                        platform: `web:javascript`
                    }))
                }) : void 0
            })),
            u = {
                $exception_message: c[0] ? .value || o.message,
                $exception_type: c[0] ? .type,
                $exception_level: o.level,
                $exception_list: l,
                $sentry_event_id: o.event_id,
                $sentry_exception: o.exception,
                $sentry_exception_message: c[0] ? .value || o.message,
                $sentry_exception_type: c[0] ? .type,
                $sentry_tags: o.tags
            };
        var d;
        return t && n && (u.$sentry_url = (r || `https://sentry.io/organizations/`) + t + `/issues/?project=` + n + `&query=` + o.event_id), a && ((d = e.exceptions) == null || d.sendExceptionEvent(u)), o
    }
}
var Xc = class {
        constructor(e, t, n, r, i, a) {
            this.name = Jc, this.setupOnce = function(o) {
                o(Yc(e, {
                    organization: t,
                    projectId: n,
                    prefix: r,
                    severityAllowList: i,
                    sendExceptionsToPostHog: a == null || a
                }))
            }
        }
    },
    Zc = class {
        constructor(e) {
            this.Mu = (e, t, n) => {
                n && (n.noSessionId || n.activityTimeout || n.sessionPastMaximumLength || n.crossTabAdoption) && (H.info(`[PageViewManager] Session rotated, clearing pageview state`, {
                    sessionId: e,
                    changeReason: n
                }), this.Iu = void 0, this._instance.scrollManager.resetContext())
            }, this._instance = e, this.Eu()
        }
        Eu() {
            this.Au = this._instance.sessionManager ? .onSessionId(this.Mu)
        }
        destroy() {
            var e;
            (e = this.Au) == null || e.call(this), this.Au = void 0
        }
        doPageView(t, n) {
            let r = this.Ru(t, n);
            return this.Iu = {
                pathname: e ? .location.pathname ? ? ``,
                pageViewId: n,
                timestamp: t
            }, this._instance.scrollManager.resetContext(), r
        }
        doPageLeave(e) {
            return this.Ru(e, this.Iu ? .pageViewId)
        }
        doEvent() {
            return {
                $pageview_id: this.Iu ? .pageViewId
            }
        }
        Ru(e, t) {
            let n = this.Iu;
            if (!n) return {
                $pageview_id: t
            };
            let r = {
                    $pageview_id: t,
                    $prev_pageview_id: n.pageViewId
                },
                i = this._instance.scrollManager.getContext();
            if (i && !this._instance.config.disable_scroll_properties) {
                let {
                    maxScrollHeight: e,
                    lastScrollY: t,
                    maxScrollY: n,
                    maxContentHeight: a,
                    lastContentY: o,
                    maxContentY: s
                } = i;
                if (!(k(e) || k(t) || k(n) || k(a) || k(o) || k(s))) {
                    e = Math.ceil(e), t = Math.ceil(t), n = Math.ceil(n), a = Math.ceil(a), o = Math.ceil(o), s = Math.ceil(s);
                    let i = e > 1 ? pe(t / e, 0, 1, H) : 1,
                        c = e > 1 ? pe(n / e, 0, 1, H) : 1,
                        l = a > 1 ? pe(o / a, 0, 1, H) : 1,
                        u = a > 1 ? pe(s / a, 0, 1, H) : 1;
                    r = G(r, {
                        $prev_pageview_last_scroll: t,
                        $prev_pageview_last_scroll_percentage: i,
                        $prev_pageview_max_scroll: n,
                        $prev_pageview_max_scroll_percentage: c,
                        $prev_pageview_last_content: o,
                        $prev_pageview_last_content_percentage: l,
                        $prev_pageview_max_content: s,
                        $prev_pageview_max_content_percentage: u
                    })
                }
            }
            return n.pathname && (r.$prev_pageview_pathname = n.pathname), n.timestamp && (r.$prev_pageview_duration = (e.getTime() - n.timestamp.getTime()) / 1e3), r
        }
    },
    Qc = [`flags`, `surveys`],
    $c = {
        [za]: {
            exposure: `hidden`
        },
        [Ua]: {
            exposure: `hidden`
        },
        [Wa]: {
            exposure: `hidden`
        },
        [Ya]: {
            exposure: `hidden`
        },
        [Ka]: {
            exposure: `hidden`
        },
        [Ja]: {
            exposure: `hidden`
        },
        [wi]: {
            exposure: `event`
        },
        [Xa]: {
            exposure: `hidden`
        },
        [Za]: {
            exposure: `hidden`
        },
        [eo]: {
            exposure: `hidden`
        },
        [Ti]: {
            exposure: `event`
        },
        [na]: {
            exposure: `hidden`
        },
        [ra]: {
            exposure: `event`
        },
        [Si]: {
            exposure: `event`
        },
        [Qa]: {
            exposure: `event`
        },
        [$a]: {
            exposure: `hidden`
        },
        [Ci]: {
            exposure: `event`
        },
        [fa]: {
            exposure: `hidden`
        },
        [to]: {
            exposure: `hidden`
        },
        [no]: {
            exposure: `hidden`
        },
        [va]: {
            exposure: `event`
        },
        [pa]: {
            exposure: `event`,
            shouldSkipFromEventProperties: e => M(e)
        },
        [ya]: {
            exposure: `event`
        },
        [ba]: {
            exposure: `event`
        },
        [xa]: {
            exposure: `event`
        },
        [ro]: {
            exposure: `event`
        },
        [io]: {
            exposure: `hidden`
        },
        [pi]: {
            exposure: `hidden`,
            storageGroup: `flags`
        },
        [si]: {
            exposure: `hidden`,
            storageGroup: `flags`
        },
        [oi]: {
            exposure: `hidden`
        },
        [ci]: {
            exposure: `hidden`,
            storageGroup: `flags`
        },
        [vi]: {
            exposure: `hidden`,
            storageGroup: `flags`
        },
        [di]: {
            exposure: `hidden`,
            storageGroup: `flags`,
            volatile: !0
        },
        [fi]: {
            exposure: `hidden`,
            storageGroup: `flags`
        },
        [yi]: {
            exposure: `hidden`
        },
        [bi]: {
            exposure: `hidden`
        },
        [hi]: {
            exposure: `hidden`
        },
        [mi]: {
            exposure: `hidden`
        },
        [Na]: {
            exposure: `hidden`,
            storageGroup: `surveys`
        },
        [Pa]: {
            exposure: `hidden`,
            storageGroup: `surveys`,
            volatile: !0
        },
        [Ia]: {
            exposure: `event`
        },
        [La]: {
            exposure: `hidden`
        },
        [Ra]: {
            exposure: `hidden`
        },
        [oo]: {
            exposure: `hidden`
        },
        [so]: {
            exposure: `hidden`
        },
        [co]: {
            exposure: `hidden`
        },
        [lo]: {
            exposure: `event`
        },
        [uo]: {
            exposure: `event`
        },
        [fo]: {
            exposure: `event`
        },
        [po]: {
            exposure: `event`
        },
        [gi]: {
            exposure: `hidden`
        },
        [_i]: {
            exposure: `hidden`
        },
        [ao]: {
            exposure: `event`
        },
        [li]: {
            exposure: `hidden`
        },
        [ui]: {
            exposure: `hidden`,
            storageGroup: `flags`,
            volatile: !0
        },
        [mo]: {
            exposure: `hidden`
        },
        [ho]: {
            exposure: `event`
        },
        [go]: {
            exposure: `hidden`
        },
        [_o]: {
            exposure: `hidden`
        },
        [vo]: {
            exposure: `hidden`
        },
        [yo]: {
            exposure: `hidden`
        },
        [bo]: {
            exposure: `hidden`
        },
        [xo]: {
            exposure: `hidden`
        },
        [ma]: {
            exposure: `event`
        },
        [ha]: {
            exposure: `event`
        },
        [ga]: {
            exposure: `event`
        },
        [_a]: {
            exposure: `event`
        },
        [wo]: {
            exposure: `event`
        },
        [To]: {
            exposure: `event`
        },
        [Eo]: {
            exposure: `hidden`
        },
        [Do]: {
            exposure: `hidden`
        },
        [Sa]: {
            exposure: `hidden`
        },
        [Ca]: {
            exposure: `hidden`
        },
        [wa]: {
            exposure: `hidden`
        },
        [Ta]: {
            exposure: `hidden`
        },
        [Ea]: {
            exposure: `hidden`
        },
        [Da]: {
            exposure: `hidden`
        },
        [Oa]: {
            exposure: `hidden`
        },
        [ka]: {
            exposure: `event`
        }
    },
    el = [
        [`$posthog_sr_group_event_trigger_`, {
            exposure: `hidden`
        }],
        [`$posthog_sr_group_url_trigger_`, {
            exposure: `hidden`
        }],
        [`$posthog_sr_group_sampling_`, {
            exposure: `hidden`
        }]
    ],
    tl = e => {
        let t = $c[e];
        if (t) return t;
        for (let [t, n] of el)
            if (e.indexOf(t) === 0) return n
    };

function nl() {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch {
        return
    }
}
var rl = e => {
        let t = (typeof document > `u` ? void 0 : document) ? .createElement(`a`);
        return k(t) ? null : (t.href = e, t)
    },
    il = `<masked>`,
    al = [`gclid`, `gclsrc`, `dclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, `twclid`, `li_fat_id`, `igshid`, `ttclid`, `rdt_cid`, `epik`, `qclid`, `sccid`, `oppref`, `bfcid`, `irclid`, `_kx`],
    ol = [`ScCid`, `SsCid`],
    sl = [...al, ...ol, `sscid`],
    cl = function(e, t, n) {
        if (!(e && t && t.length && e.includes(`?`))) return e;
        let r = e.split(/#(.*)/),
            i = r[1],
            a = (r[0] || ``).split(/\?(.*)/),
            o = a[1];
        if (o == null) return e;
        let s = new Set(t),
            c = e => !!s.has(e) || (e.includes(`%`) || e.includes(`+`)) && s.has((e => {
                let t = e.replace(/\+/g, ` `);
                try {
                    return decodeURIComponent(t)
                } catch {
                    return t.replace(/(?:%[0-9a-fA-F]{2})+/g, e => {
                        try {
                            return decodeURIComponent(e)
                        } catch {
                            return e.replace(/%[0-7][0-9a-fA-F]/g, e => decodeURIComponent(e))
                        }
                    })
                }
            })(e)),
            l = a[0],
            u = o.split(`&`),
            d = [];
        for (let e = 0; u.length > e; e++) {
            let t = u[e].split(`?`),
                r = 0;
            for (; t.length > r && !c(t[r].split(`=`)[0]);) r++;
            d.push(t.length > r ? t.slice(0, r).concat(t[r].split(`=`)[0] + `=` + n).join(`?`) : u[e])
        }
        let f = l + `?` + d.join(`&`);
        return i != null && (f += `#` + i), f
    },
    ll = () => {
        try {
            return `u` > typeof window && !1 !== window.navigator.onLine
        } catch {
            return !1
        }
    },
    ul = (e, t) => e >= t && ll(),
    dl = (e, t, n, r) => {
        if (e === 0) {
            if (ll()) {
                let e = t + 1;
                return e === n && r(), e
            }
            return t
        }
        return 0
    },
    fl = (e, t) => {
        try {
            let n;
            return JSON.stringify(e, (e, t) => I(t) ? (n ? ? = new WeakMap, n.has(t) || n.set(t, Bo(t)), n.get(t)) : typeof t == `bigint` ? t.toString() : t, t)
        } catch {
            return x(e)
        }
    },
    pl = function(e, t) {
        let n = ((e.split(`#`)[0] || ``).split(/\?(.*)/)[1] || ``).replace(/^\?+/g, ``).split(`&`),
            r;
        for (let e = 0; n.length > e; e++) {
            let i = n[e].split(/=(.*)/);
            if (i[0] === t) {
                r = i;
                break
            }
        }
        if (!T(r) || 2 > r.length) return ``; {
            let e = r[1].replace(/\+/g, ` `);
            try {
                e = decodeURIComponent(e)
            } catch {
                H.error(`Skipping decoding for malformed query param: ` + e)
            }
            return e
        }
    },
    ml = function(e, t) {
        let n = e.match(RegExp(t + `=([^&]*)`));
        return n ? n[1] : null
    },
    hl = {
        sccid: ol
    },
    gl = [`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gad_source`, `mc_cid`, ...al],
    _l = [`li_fat_id`];

function vl(e, t, n) {
    if (!r) return {};
    let i = t ? [...sl, ...n || []] : [],
        a = yl(cl(r.URL, i, il), e);
    return G(function() {
        let e = {};
        return W(_l, function(t) {
            let n = Wo(t);
            e[t] = n || null
        }), e
    }(), a)
}

function yl(e, t) {
    let n = gl.concat(t || []),
        r = {};
    return W(n, function(t) {
        let n = pl(e, t);
        !n && C.call(hl, t) && Io(hl[t], function(t) {
            n || = pl(e, t)
        }), r[t] = n || null
    }), r
}

function bl(e) {
    let t = function(e) {
            return e ? e.search(`https?://(.*)google.([^/?]*)`) === 0 ? `google` : e.search(`https?://(.*)bing.com`) === 0 ? `bing` : e.search(`https?://(.*)yahoo.com`) === 0 ? `yahoo` : e.search(`https?://(.*)duckduckgo.com`) === 0 ? `duckduckgo` : null : null
        }(e),
        n = t == `yahoo` ? `p` : `q`,
        i = {};
    if (!M(t)) {
        i.$search_engine = t;
        let e = r ? pl(r.referrer, n) : ``;
        e.length && (i.ph_keyword = e)
    }
    return i
}

function xl() {
    return navigator.language || navigator.userLanguage
}

function Sl() {
    let e = xl();
    return typeof e == `string` ? e.split(`-`)[0] : void 0
}
var Cl = `$direct`;

function wl() {
    return r ? .referrer || Cl
}

function Tl(e, t, n = !1) {
    let r = e ? [...sl, ...t || []] : [],
        a = (n ? wt(i ? .href) : i ? .href) ? .substring(0, 1e3);
    return {
        r: wl().substring(0, 1e3),
        u: a ? cl(a, r, il) : void 0
    }
}

function El(e, t = !1, n, r) {
    let {
        r: i,
        u: a
    } = e, o = t ? wt(a) : a, s = o && n ? cl(o, [...sl, ...r || []], il) : o, c = {
        $referrer: i,
        $referring_domain: i == null ? void 0 : i == Cl ? Cl : rl(i) ? .host
    };
    if (s) {
        c.$current_url = s;
        let e = rl(s);
        c.$host = e ? .host, c.$pathname = e ? .pathname, G(c, yl(s))
    }
    return i && G(c, bl(i)), c
}

function Dl() {
    try {
        return new Date().getTimezoneOffset()
    } catch {
        return
    }
}
var Ol = {
        flags: ui,
        surveys: Pa
    },
    kl = [`cookie`, `localstorage`, `localstorage+cookie`, `sessionstorage`, `memory`],
    Al = e => `${e}_cookie_identity_change_pending`,
    jl = e => {
        let t = ``,
            n = 0;
        for (let r of e) {
            let e = encodeURIComponent(JSON.stringify(r).slice(1, -1)).length;
            if (n + e > 1e3) break;
            t += r, n += e
        }
        return t
    },
    Ml = `main`,
    Nl = [pi, si, ci, vi, di, ui, fi, hi],
    Pl = e => Nl.indexOf(e) !== -1,
    Fl = [Ka, Ja],
    Il = e => Fl.indexOf(e) !== -1,
    Ll = (e, t) => {
        try {
            return JSON.stringify(e) === JSON.stringify(t)
        } catch {
            return e === t
        }
    },
    Rl = e => {
        if (!e) return {};
        let t = JSON.parse(e);
        return D(t) ? t : {}
    },
    zl = e => {
        let t = e[ci];
        return D(t) ? V(V({}, e), {}, {
            [ci]: Object.fromEntries(Object.entries(t).map(([e, t]) => {
                if (!D(t) || !(`value` in t) || t.metadata ? .config_version !== 1) return [e, t];
                let n = V(V({}, t), {}, {
                    metadata: V({}, t.metadata)
                });
                delete n.value;
                for (let e of [`config_version`, `rule_type`, `rule_id`, `variant_key`, `forced_variant`]) delete n.metadata[e];
                return [e, n]
            }))
        }) : e
    },
    Bl = (e, t) => {
        W(e, (n, r) => {
            let i = tl(r);
            i && i.exposure !== `event` || {}.hasOwnProperty.call(t, r) || delete e[r]
        })
    },
    Vl = class {
        constructor(t, n, r = !0, i = !t.cookieless_mode) {
            if (this.Ou = {}, this.Pu = !1, this.Fu = !1, this.Du = !1, this.Lu = !1, this.Nu = !1, this.ju = new Map, this.qu = !1, this.Bu = !1, this.zu = !1, this.Hu = new Set, this.Uu = new Set, this.bo = t, this.Wu = r, this.props = {}, this.Vu = void 0, this.Gu = (e => {
                    let t = ``;
                    return e.token && (t = e.token.replace(/\+/g, `PL`).replace(/\//g, `SL`).replace(/=/g, `EQ`)), e.persistence_name ? `ph_` + e.persistence_name : `ph_` + t + `_posthog`
                })(t), this.Zi = t.disable_persistence || !!n, this.ku = this.Ju(t), this.Du = this.Qu(t), this.load(i), this.Zu(), t.debug && H.info(`Persistence loaded`, t.persistence, V({}, this.props)), this.update_config(t, t, n), this.save(), e) {
                let t = () => this.flush();
                K(e, `beforeunload`, t, {
                    capture: !1
                }), K(e, `pagehide`, t, {
                    capture: !1
                }), this.Ku = t => {
                    if (this.Pu && (!t.storageArea || t.storageArea === e ? .localStorage) && t.key) {
                        if (t.key !== this.Gu) {
                            if (this.Du) {
                                let e = Qc.find(e => t.key === this.Yu(e));
                                e && this.Xu(t.key, e)
                            }
                        } else this.Xu(t.key, Ml)
                    }
                }, K(e, `storage`, this.Ku)
            }
        }
        reconcileFeatureFlagsBeforeMerge() {
            return !(this.Zi || this.Nu || this.qu) && this.tc()
        }
        markCrossTabFeatureFlagChanges(e) {
            Object.entries(e).forEach(([e, t]) => {
                let n = this.ju.get(e);
                if (!Pl(e) || !0 === n) return;
                if (!0 === t) return void this.ec(e, !0);
                let r = new Set(n || []);
                t.forEach(e => r.add(e)), r.size && this.ec(e, r)
            })
        }
        onCrossTabFeatureFlagChange(e) {
            return this.Uu.add(e), () => this.Uu.delete(e)
        }
        destroy() {
            this.Ku && e && (e.removeEventListener(`storage`, this.Ku), this.Ku = void 0), this.Uu.clear()
        }
        Xu(e, t, n = !0) {
            if (this.Zi) return !1;
            let r, i;
            try {
                if (i = J.Bt(e), M(i)) {
                    let e = this.nc(t);
                    return e.storageValue = null, t === Ml ? this.sc({}) : e.persisted = !1, !1
                }
                r = Rl(i)
            } catch {
                return !1
            }
            t === Ml && this.sc(r);
            let a = t === Ml ? r : J.Wt(this.Gu);
            if (a && this.rc(a)) return !1;
            let o = this.oc(r, t, n);
            return t === Ml && this.Du && !Ll(this.lc().main, r) || this.ac(r, t, !0, i), o
        }
        rc(e) {
            let t = this.props[Ba],
                n = e[Ba];
            return !k(t) && !k(n) && t !== n
        }
        ac(e, t, n, r) {
            let i = this.nc(t);
            i.storageValue = r, t !== Ml && (i.persisted = n);
            try {
                i.fingerprint = this.uc(e, t)
            } catch {
                i.fingerprint = void 0
            }
        }
        oc(e, t, n) {
            let r = !1;
            return Nl.forEach(n => {
                let i = tl(n) ? .storageGroup;
                if (t === Ml && this.Du && i || t !== Ml && i !== t) return;
                let a = n in e,
                    o = this.cc(n, a ? e[n] : void 0),
                    s = this.ju.has(n) ? n in this.props : a;
                s === n in this.props && Ll(o, this.props[n]) || (s ? this.hc(n, o, !1) : this.dc(n, !1), r = !0)
            }), r && n && this.Uu.forEach(e => e()), r
        }
        sc(e) {
            let t = this.Fu && this.bo.cookieWinsOnConflict ? [...is, ...this.bo.cookie_persisted_properties || []] : [];
            Fl.forEach(n => {
                this.Hu.has(n) || t.indexOf(n) !== -1 || (n in e ? Ll(e[n], this.props[n]) || this.hc(n, e[n], !1) : n in this.props && this.dc(n, !1))
            })
        }
        fc() {
            return this.Fu && this.Pu && !this.bo.cookieWinsOnConflict
        }
        vc() {
            if (!this.fc()) return;
            let e, t;
            try {
                e = q.Bt(this.Gu) || void 0
            } catch {
                return
            }
            if (e && e !== this.gc) {
                this.gc = e;
                try {
                    t = ss(JSON.parse(e))
                } catch {
                    return
                }
                Fl.forEach(e => {
                    !(e in t) || e in this.props || this.Hu.has(e) || this.hc(e, t[e], !1)
                })
            }
        }
        mc(e) {
            if (this.fc()) try {
                let t = JSON.stringify(cs(e, this.bo.cookie_persisted_properties || [])),
                    n = q.Bt(this.Gu) || void 0;
                n === t && (this.gc = n)
            } catch {}
        }
        tc() {
            if (!this.Pu) return !1;
            try {
                this.zu = !1;
                let e = J.Bt(this.Gu),
                    t = this.nc(Ml),
                    n, r = !1,
                    i = !1;
                if (e !== t.storageValue) {
                    if (M(e)) A(t.storageValue) && this.sc({}), t.storageValue = null;
                    else {
                        if (n = Rl(e), this.sc(n), this.zu = !this.Bu && this.rc(n), this.zu) return !1;
                        i = this.oc(n, Ml, !1), !this.Du || Ll(this.lc().main, n) ? this.ac(n, Ml, !0, e) : t.storageValue = e, r = !0
                    }
                }
                return this.Du && Qc.forEach(e => {
                    let t = J.Bt(this.Yu(e)),
                        a = this.nc(e),
                        o = n || {},
                        s = r && Nl.some(t => tl(t) ? .storageGroup === e && t in o);
                    if (t === a.storageValue && !s) return;
                    if (M(t)) return a.storageValue = null, a.persisted = !1, void(s && (i = this.oc(o, e, !1) || i));
                    let c = Rl(t);
                    i = this.oc(c, e, !1) || i, this.ac(c, e, !0, t)
                }), i
            } catch {
                return !1
            }
        }
        ec(e, t) {
            this.ju.set(e, t);
            let n = tl(e);
            n != null && n.volatile || (this.nc((this.Du ? n ? .storageGroup : void 0) || Ml).fingerprint = void 0, this.yc(e))
        }
        bc() {
            Nl.forEach(e => this.ju.set(e, !0))
        }
        Zu() {
            if (this.Pu) try {
                let e = J.Bt(this.Gu),
                    t = Rl(e);
                this.nc(Ml).storageValue = e, Nl.forEach(e => {
                    let n = this.Du ? tl(e) ? .storageGroup : void 0,
                        r = n ? J.Bt(this.Yu(n)) : null;
                    if (n) {
                        let e = this.nc(n);
                        e.storageValue = r, e.persisted = !M(r)
                    }
                    let i = n && !M(r) ? Rl(r) : t;
                    e in this.props ? this._c(e, i[e], this.props[e]) : e in i && this.ec(e, !0)
                })
            } catch {}
        }
        cc(e, t) {
            let n = this.ju.get(e);
            if (!n) return t;
            if (!0 === n) return this.props[e];
            if (e === `$active_feature_flags`) {
                let r = new Set(T(t) ? t : []),
                    i = new Set(T(this.props[e]) ? this.props[e] : []);
                return n.forEach(e => i.has(e) ? r.add(e) : r.delete(e)), Array.from(r)
            }
            let r = D(t) ? V({}, t) : {},
                i = D(this.props[e]) ? this.props[e] : {};
            return n.forEach(e => {
                e in i ? r[e] = i[e] : delete r[e]
            }), r
        }
        _c(e, t, n) {
            if (!Pl(e)) return;
            let r = this.ju.get(e);
            if (!0 === r) return;
            let i = t;
            if (this.Pu) try {
                let t = this.Du ? tl(e) ? .storageGroup : void 0,
                    n = t ? this.Yu(t) : this.Gu;
                i = Rl(J.Bt(n))[e]
            } catch {}
            let a = new Set(r || []);
            if (e === `$active_feature_flags`) {
                if (!k(t) && !T(t) || !k(i) && !T(i) || !T(n)) return void this.ec(e, !0);
                let r = new Set(t || []),
                    o = new Set(i || []),
                    s = new Set(n);
                new Set([...r, ...s]).forEach(e => {
                    r.has(e) !== s.has(e) && a.add(e)
                }), a.forEach(e => {
                    o.has(e) === s.has(e) && a.delete(e)
                })
            } else {
                if (!D(n)) return void(Ll(i, n) ? this.ju.delete(e) : this.ec(e, !0)); {
                    if (!k(t) && !D(t) || k(t) && O(n) && k(i)) return void this.ec(e, !0);
                    let r = D(t) ? t : {},
                        o = D(i) ? i : {};
                    new Set([...Object.keys(r), ...Object.keys(n)]).forEach(e => {
                        e in r == e in n && Ll(r[e], n[e]) || a.add(e)
                    }), a.forEach(e => {
                        e in o == e in n && Ll(o[e], n[e]) && a.delete(e)
                    })
                }
            }
            a.size ? this.ec(e, a) : this.ju.delete(e)
        }
        wc() {
            let e = this.bo ? .persistence_save_debounce_ms;
            return P(e) && e > 0 ? e : 0
        }
        kc(e) {
            if (this.bo.cookieWinsOnConflict && this.bo.persistence.toLowerCase() === `localstorage+cookie`) {
                if (e) try {
                    let t = cs(e, this.bo.cookie_persisted_properties || []),
                        n = us(t, this.bo.cookie_persisted_properties || []),
                        r = JSON.stringify(t) + `|` + JSON.stringify(n),
                        i = q.Bt(this.Gu) || void 0;
                    i && fs(this.Gu, i) === r && (this.Sc = r, this.xc = i)
                } catch {} else try {
                    let e = q.Bt(this.Gu) || void 0;
                    this.Sc = e ? fs(this.Gu, e) : void 0, this.xc = e
                } catch {}
            }
        }
        syncCookieProperties() {
            return this.$c(this.bo)
        }
        $c(e, t = !1) {
            if (this.Zi && !t || this.Nu || !e.cookieWinsOnConflict || e.persistence.toLowerCase() !== `localstorage+cookie`) return !1;
            let n;
            try {
                n = q.Bt(this.Gu) || void 0
            } catch {}
            if (!n || n === this.xc) return !1;
            let r = fs(this.Gu, n),
                i;
            try {
                i = ss(JSON.parse(n))
            } catch {
                return !1
            }
            if ((q.Bt(this.Gu) || void 0) !== n) return !1;
            this.Sc = r, this.xc = n;
            let a = ds(this.Gu, n),
                o = [...is, ...a.properties],
                s = {};
            if (Object.keys(i).forEach(e => {
                    let t = i[e];
                    (k(t) || M(t) || t === `` || e === `$user_state` && t !== `anonymous` && t !== `identified`) && (s[e] = !0, delete i[e])
                }), O(i)) return !1;
            let c = `distinct_id` in i || i.$user_state === `anonymous` || i.$user_state === `identified`,
                l = this.props,
                u = l[Ba],
                d = l[mo],
                f = G({}, l);
            [...is, ...e.cookie_persisted_properties || []].forEach(e => {
                if (o.indexOf(e) !== -1 && !(e in i) && !s[e] && (c || e !== `distinct_id` && e !== `$user_state`)) {
                    let t = f[e];
                    (a.isValid || is.indexOf(e) === -1 || !1 !== t && t !== 0) && delete f[e]
                }
            }), this.props = G(f, i), Nl.forEach(e => {
                let t = e in this.props;
                e in l === t && Ll(l[e], this.props[e]) || (t ? this._c(e, l[e], this.props[e]) : this.ec(e, !0))
            }), !c || `$user_state` in i || `$user_state` in this.props || this.hc(mo, Oo);
            let p = this.props[Ba],
                m = this.props[mo];
            return !c || p === u && m === d || (this.Bu = !0, this.Lu = !0, Y.jt(Al(this.Gu), !0), this.dc(hi), this.dc(si), this.dc(pi), this.dc(ci), this.dc(vi), this.dc(di), this.dc(ui), this.dc(li), this.dc(gi), m !== `anonymous` || d !== `identified` && i.$user_state !== `anonymous` && (k(u) || p === u) || (Bl(this.props, i), this.dc(mi)), m === `identified` ? this.props.$user_id = p : delete this.props.$user_id, this.dc(Ua)), !0
        }
        consumeCookieIdentityChange() {
            let e = Al(this.Gu),
                t = this.Lu || !!Y.Bt(e);
            return this.Lu = !1, t && Y.zt(e), t
        }
        Cc(e = !1) {
            return !(this.Nu || this.Zi && !e || !this.bo.cookieWinsOnConflict || this.bo.persistence.toLowerCase() !== `localstorage+cookie` || (this.Nu = !0, 0))
        }
        Tc() {
            this.Nu && (k(this.Mc) || (clearTimeout(this.Mc), this.Mc = void 0), delete this.Ou[Ml], this.Ic(!0))
        }
        Ec(e = !0) {
            if (this.Nu) try {
                e ? this.Tc() : k(this.Mc) || (clearTimeout(this.Mc), this.Mc = void 0)
            } finally {
                this.Nu = !1
            }
        }
        isDisabled() {
            return !!this.Zi
        }
        Ju(t) {
            kl.indexOf(t.persistence.toLowerCase()) === -1 && (H.critical(`Unknown persistence type ` + t.persistence + `; falling back to localStorage+cookie`), t.persistence = `localStorage+cookie`);
            let n = ((t = [], n = !1, r = () => !1) => {
                    let i = [...is, ...t];
                    return V(V({}, J), {}, {
                        Wt(e) {
                            try {
                                let t, a = {};
                                try {
                                    t = q.Bt(e) || void 0, a = t ? ss(JSON.parse(t)) : {}
                                } catch {}
                                let o = JSON.parse(J.Bt(e) || `{}`),
                                    s;
                                if (n) {
                                    let n = ds(e, t),
                                        r = [...is, ...n.properties],
                                        c = {};
                                    Object.keys(a).forEach(e => {
                                        let t = a[e];
                                        M(t) || t === `` || e === `$user_state` && t !== `anonymous` && t !== `identified` || (c[e] = t)
                                    });
                                    let l = `distinct_id` in c || c.$user_state === `anonymous` || c.$user_state === `identified`;
                                    if (Object.keys(c).length > 0) {
                                        let e = o[Ba],
                                            t = o.$user_state ? ? Oo;
                                        i.forEach(e => {
                                            if (r.indexOf(e) !== -1 && !(e in a) && (l || e !== `distinct_id` && e !== `$user_state`)) {
                                                let t = o[e];
                                                (n.isValid || is.indexOf(e) === -1 || !1 !== t && t !== 0) && delete o[e]
                                            }
                                        }), !l || `$user_state` in a || `$user_state` in o || (o[mo] = Oo), !l || (`distinct_id` in c ? c[Ba] : o[Ba]) === e && (`$user_state` in c ? c[mo] : o[mo]) === t || (rs.forEach(e => delete o[e]), c.$user_state === `identified` && `distinct_id` in c ? o.$user_id = c[Ba] : delete o.$user_id, c.$user_state !== `identified` && (delete o[ao], delete o[mi]), delete o.__alias)
                                    }
                                    s = G(o, c)
                                } else s = G(a, o);
                                return r() || J.jt(e, s), s
                            } catch {}
                            return null
                        },
                        jt(e, r, i, a, o, s) {
                            let c = J.jt(e, r, void 0, void 0, s);
                            try {
                                let l = cs(r, t);
                                if (Object.keys(l).length) {
                                    if (n) {
                                        let n = as(e),
                                            u = us(l, t);
                                        if (q.jt(n, u, i, a, o, s), q.Bt(n) !== JSON.stringify(u)) {
                                            q.zt(n, a);
                                            let t = cs(r);
                                            return q.jt(e, t, i, a, o, s), c
                                        }
                                    }
                                    q.jt(e, l, i, a, o, s)
                                }
                            } catch (e) {
                                J.Ut(e)
                            }
                            return c
                        },
                        zt(t, n) {
                            try {
                                e ? .localStorage.removeItem(t), q.zt(t, n), q.zt(as(t), n)
                            } catch (e) {
                                J.Ut(e)
                            }
                        }
                    })
                })(t.cookie_persisted_properties || [], t.cookieWinsOnConflict, () => !!this.Zi),
                r, i = !1,
                a = !1,
                o = t.persistence.toLowerCase();
            return o === `localstorage` && J.qt() ? (r = J, a = !0) : o === `localstorage+cookie` && n.qt() ? (r = n, a = !0, i = !0) : o === `sessionstorage` && Y.qt() ? r = Y : o === `memory` ? r = ms : o === `cookie` && q.qt() ? (r = q, i = !0) : n.qt() ? (r = n, a = !0, i = !0) : q.qt() ? (r = q, i = !0) : r = ms, this.Pu = a, this.Fu = i, r
        }
        Yu(e) {
            return `${this.Gu}__${e}`
        }
        Qu(e) {
            return this.Pu && !!e.split_storage
        }
        Ac() {
            return this.ku === q
        }
        properties() {
            let e = {};
            return W(this.props, (t, n) => {
                let r = tl(n);
                if (!r || r.exposure === `event`) {
                    var i;
                    if (r != null && (i = r.shouldSkipFromEventProperties) != null && i.call(r, t)) return;
                    e[n] = t
                }
            }), e
        }
        load(e = !1) {
            if (this.Zi && !e) return;
            let t = this.bo.cookieWinsOnConflict && this.bo.persistence.toLowerCase() === `localstorage+cookie`,
                n = t ? J.Wt(this.Gu) : null,
                r = {};
            if (t) try {
                r = ss(q.Wt(this.Gu)), W(r, (e, t) => {
                    (k(e) || M(e) || e === ``) && delete r[t]
                })
            } catch {}
            let i = this.ku.Wt(this.Gu);
            if (i && (this.props = G({}, i)), this.Du && this.Rc(), t && i) {
                let e = n ? .[Ba],
                    t = n ? .$user_state ? ? Oo,
                    a = i[Ba],
                    o = i.$user_state ? ? Oo,
                    s = Y.Wt(this.Gu),
                    c = !k(e) || !k(n ? .$user_state) || !!s && !O(s);
                if (a !== e || o !== t) {
                    c && (this.Lu = !0, this.Zi || Y.jt(Al(this.Gu), !0));
                    let n = G({}, this.props);
                    rs.forEach(e => delete n[e]), c && o === `anonymous` && (t === `identified` || r.$user_state === `anonymous` || !k(e) && a !== e) && (Bl(n, r), delete n[mi]), this.props = n;
                    let i = new Set;
                    rs.forEach(e => {
                        let t = tl(e) ? .storageGroup;
                        t && i.add(t)
                    }), i.forEach(e => {
                        if (this.Zi) return;
                        let t = {};
                        W(this.props, (n, r) => {
                            tl(r) ? .storageGroup === e && (t[r] = n)
                        });
                        let n = zl(t);
                        O(t) ? (J.zt(this.Yu(e)), this.Ou[e] = {}) : J.jt(this.Yu(e), n) && (this.Ou[e] = {
                            persisted: !0,
                            fingerprint: this.uc(n, e)
                        })
                    })
                }
            }
            Y.Bt(Al(this.Gu)) && (this.Lu = !0)
        }
        Rc() {
            for (let e of Qc) {
                let t = J.Wt(this.Yu(e));
                if (t && !O(t)) {
                    let n = this.nc(e);
                    n.persisted = !0, this.Oc(e) || (n.fingerprint = this.uc(t, e)), this.Pc(e, t) || G(this.props, t)
                }
            }
        }
        Oc(e) {
            return Object.keys(this.props).some(t => tl(t) ? .storageGroup === e)
        }
        Pc(e, t) {
            let n = Ol[e];
            if (!n) return !1;
            let r = t[n],
                i = this.props[n];
            return P(r) && P(i) && i > r
        }
        refreshKey(e) {
            this.Fc([e])
        }
        Fc(e) {
            if (this.Zi) return;
            let t, n = !1,
                r = () => (n || = (t = this.ku.Wt(this.Gu), !0), t);
            e.forEach(e => {
                if (this.Hu.has(e)) return;
                let t = this.Du ? tl(e) ? .storageGroup : void 0,
                    n = t ? J.Wt(this.Yu(t)) : r();
                if (n && e in n) this.hc(e, n[e], !1);
                else {
                    if (t) {
                        let t = r();
                        if (t && e in t) return void this.hc(e, t[e], !1)
                    }
                    this.dc(e, !1)
                }
            })
        }
        refreshMetaIdentifiers() {
            this.Zi || (this.Dc() ? this.Lc() : this.Fc(Fl))
        }
        Lc() {
            let e = this.Nc();
            (k(e) || e !== this.jc) && (this.Fc(Fl), this.qc(e))
        }
        qc(e = this.Nc()) {
            this.jc = this.Hu.size === 0 ? e : void 0
        }
        refreshMetaIdentifiersBeforeCapture() {
            this.Zi || this.Nu || (this.Dc() || this.vc(), this.Lc())
        }
        Dc() {
            return this.ku === q || this.ku === Y || this.ku === ms
        }
        Nc() {
            let e = this.ku.Bt(this.Gu);
            return A(e) ? e : void 0
        }
        save() {
            if (this.Zi) return;
            let e = this.wc();
            e > 0 ? k(this.Mc) && (this.Mc = setTimeout(() => {
                this.Mc = void 0, this.Ic()
            }, e)) : this.Ic()
        }
        flush() {
            k(this.Mc) || (clearTimeout(this.Mc), this.Mc = void 0, this.Ic())
        }
        Ic(e = !1) {
            if (this.Zi || this.Nu && !e) return;
            e || (this.syncCookieProperties(), this.Dc() && this.refreshMetaIdentifiers());
            let t = !e && !this.qu;
            t || (this.zu = !1);
            let n = !!t && this.tc();
            if (this.zu) return void(this.bo.debug && H.warn(`skipping persistence write because storage belongs to a different distinct ID`));
            if (e || this.vc(), this.Du) return this.Bc(), void(n && this.Uu.forEach(e => e()));
            let r = this.zc(this.ku, this.Gu, this.props, Ml);
            r === `written` && (this.kc(this.props), this.mc(this.props)), r !== `failed` && (this.ju.clear(), this.Bu = !1, this.Hu.clear()), r === `written` && this.qc(), n && this.Uu.forEach(e => e())
        }
        Bc() {
            let {
                main: e,
                groups: t
            } = this.lc(), n = this.zc(this.ku, this.Gu, e, Ml);
            n === `written` && (this.kc(e), this.mc(e)), n !== `failed` && (this.Bu = !1, this.Hu.clear(), Nl.forEach(e => {
                var t;
                (t = tl(e)) != null && t.storageGroup || this.ju.delete(e)
            })), n === `written` && this.qc();
            for (let e of Qc) {
                let n = t[e];
                if (O(n) && !this.Ou[e] ? .persisted) {
                    Nl.forEach(t => {
                        tl(t) ? .storageGroup === e && this.ju.delete(t)
                    });
                    continue
                }
                let r = this.zc(J, this.Yu(e), n, e);
                r !== `failed` && Nl.forEach(t => {
                    let n = tl(t);
                    n ? .storageGroup !== e || r !== `written` && n.volatile || this.ju.delete(t)
                })
            }
        }
        lc() {
            let e = {},
                t = {
                    flags: {},
                    surveys: {}
                };
            return W(this.props, (n, r) => {
                let i = tl(r) ? .storageGroup;
                i ? t[i][r] = n : e[r] = n
            }), {
                main: e,
                groups: t
            }
        }
        uc(e, t) {
            if (t === Ml) return JSON.stringify(e) + `|` + this.Hc + `|` + this.Uc + `|` + this.Wc;
            let n = {};
            return W(e, (e, t) => {
                n[t] = tl(t) ? .volatile ? `__volatile__` : e
            }), JSON.stringify(n)
        }
        zc(e, t, n, r) {
            let i = this.nc(r);
            if (r !== Ml && !i.dirty && !k(i.fingerprint)) return `skipped`;
            let a, o = n;
            try {
                if (o = zl(n), a = this.uc(o, r), a === i.fingerprint) return i.dirty = !1, `skipped`
            } catch {
                a = void 0
            }
            return e.jt(t, o, this.Hc, this.Uc, this.Wc, this.bo.debug) ? (i.dirty = !1, r !== Ml && (i.persisted = !0), k(a) || (i.fingerprint = a), this.Pu && (i.storageValue = J.Bt(t)), `written`) : (this.bo.debug && H.warn(`failed to persist storage entry "${t}"; will retry on next save`), `failed`)
        }
        remove({
            keepGroupEntries: e = !1
        } = {}) {
            if (this.bc(), k(this.Mc) || (clearTimeout(this.Mc), this.Mc = void 0), this.ku.zt(this.Gu, !1), this.ku.zt(this.Gu, !0), !e && this.Wu)
                for (let e of Qc) J.zt(this.Yu(e));
            e ? delete this.Ou[Ml] : this.Ou = {}, this.Sc = void 0, this.xc = void 0, this.gc = void 0
        }
        clear() {
            this.remove(), this.props = {}, this.Vu = void 0
        }
        register_once(e, t, n) {
            if (D(e)) {
                this.syncCookieProperties(), k(t) && (t = `None`), this.Hc = k(n) ? this.Vc : n;
                let r = !1;
                if (W(e, (e, n) => {
                        this.props.hasOwnProperty(n) && this.props[n] !== t || (this.hc(n, e), r = !0)
                    }), r) return this.save(), !0
            }
            return !1
        }
        register(e, t) {
            if (D(e)) {
                this.syncCookieProperties(), this.Hc = k(t) ? this.Vc : t;
                let n = !1;
                if (W(e, (t, r) => {
                        e.hasOwnProperty(r) && (this.props[r] !== t || D(t) || T(t)) && (this.hc(r, t), n = !0)
                    }), n) return this.save(), !0
            }
            return !1
        }
        unregister(e) {
            this.syncCookieProperties();
            let t = typeof e == `string` ? [e] : e,
                n = !1;
            for (let e of t) e in this.props && (this.dc(e), n = !0);
            n && this.save()
        }
        update_campaign_params() {
            let e = r ? .URL;
            if (e === this.Vu) return;
            let t = vl(this.bo.custom_campaign_params, this.bo.mask_personal_data_properties, this.bo.custom_personal_data_properties),
                n = !O(zo(t));
            return n && this.register(t), this.Vu = e, n ? t : void 0
        }
        update_search_keyword() {
            this.register(function() {
                let e = r ? .referrer;
                return e ? bl(e) : {}
            }())
        }
        update_referrer_info() {
            this.register_once({
                $referrer: wl(),
                $referring_domain: r ? .referrer && rl(r.referrer) ? .host || Cl
            }, void 0)
        }
        set_initial_person_info() {
            if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
            let e = Tl(this.bo.mask_personal_data_properties, this.bo.custom_personal_data_properties, this.bo.disable_capture_url_hashes);
            this.register_once({
                [bo]: this.Fu ? {
                    r: jl(e.r),
                    u: e.u ? jl(e.u) : void 0
                } : e
            }, void 0)
        }
        get_initial_props() {
            let e = {};
            W([yo, vo], t => {
                let n = this.props[t];
                n && W(n, function(t, n) {
                    e[`$initial_` + b(n)] = t
                })
            });
            let t = this.props[bo];
            return t && G(e, function(e, t = !1, n, r) {
                let i = El(e, t, n, r),
                    a = {};
                return W(i, function(e, t) {
                    a[`$initial_${b(t)}`] = e
                }), a
            }(t, this.bo.disable_capture_url_hashes, this.bo.mask_personal_data_properties, this.bo.custom_personal_data_properties)), e
        }
        safe_merge(e) {
            return W(this.props, function(t, n) {
                n in e || (e[n] = t)
            }), e
        }
        update_config(e, t, n) {
            let r = e.persistence !== t.persistence,
                i = !((e, t) => {
                    if (e.length !== t.length) return !1;
                    let n = [...e].sort(),
                        r = [...t].sort();
                    return n.every((e, t) => e === r[t])
                })(e.cookie_persisted_properties || [], t.cookie_persisted_properties || []),
                a = r || i,
                o = e.cookieWinsOnConflict !== t.cookieWinsOnConflict,
                s = e.disable_persistence || !!n,
                c = !!this.Zi && !s;
            s || this.$c(t, c), this.bo = e, !s && (r || i || o) && (this.Sc = void 0, this.xc = void 0, this.gc = void 0, this.$c(V(V({}, e), {}, {
                cookie_persisted_properties: t.cookie_persisted_properties
            }), c));
            let l = a || o ? this.Ju(e) : this.ku;
            this.Gc();
            let u = this.Qu(e),
                d = a || u !== this.Du,
                f = !s && (d || e.cross_subdomain_cookie !== this.Uc || e.secure_cookie !== this.Wc) && this.Cc(c);
            this.qu = d;
            try {
                if (this.Vc = this.Hc = e.cookie_expiration, this.set_disabled(s), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), d) {
                    let e = this.props;
                    this.clear(), this.ku = l, this.Du = u, this.props = e, this.save()
                } else o && (this.ku = l, s || (delete this.Ou[Ml], this.Ic()))
            } finally {
                this.qu = !1, f && this.Ec()
            }
        }
        Gc() {
            let e = this.props[bo];
            if (!this.Fu || !D(e) || typeof e.r != `string`) return;
            let t = jl(e.r),
                n = typeof e.u == `string` ? jl(e.u) : e.u;
            t === e.r && n === e.u || this.hc(bo, V(V({}, e), {}, {
                r: t,
                u: n
            }))
        }
        set_disabled(e) {
            this.Zi = e, this.Zi ? this.remove() : this.save()
        }
        set_cross_subdomain(e) {
            e !== this.Uc && (this.Uc = e, this.remove({
                keepGroupEntries: !0
            }), this.save())
        }
        set_secure(e) {
            e !== this.Wc && (this.Wc = e, this.remove({
                keepGroupEntries: !0
            }), this.save())
        }
        set_event_timer(e, t) {
            let n = this.props.__timers || {};
            n[e] = t, this.hc(Ya, n), this.save()
        }
        remove_event_timer(e) {
            let t = this.props.__timers || {},
                n = t[e];
            return k(n) || (delete t[e], this.hc(Ya, t), this.save()), n
        }
        get_property(e) {
            return this.props[e]
        }
        set_property(e, t) {
            this.hc(e, t), this.save()
        }
        hc(e, t, n = !0) {
            var r;
            let i = this.props[e];
            this.props[e] = t, n && (e !== `distinct_id` && e !== `$user_state` || i === t || (this.Bu = !0), Il(e) && !Ll(i, t) && this.Hu.add(e), this._c(e, i, t), (r = tl(e)) != null && r.volatile || this.yc(e))
        }
        dc(e, t = !0) {
            delete this.props[e], t && (Pl(e) && this.ec(e, !0), Il(e) && this.Hu.add(e), this.yc(e))
        }
        yc(e) {
            let t = tl(e) ? .storageGroup;
            t && (this.nc(t).dirty = !0)
        }
        nc(e) {
            return this.Ou[e] || (this.Ou[e] = {})
        }
    },
    Hl = {
        GZipJS: `gzip-js`,
        Base64: `base64`
    },
    Ul = {
        Activation: `events`,
        Cancellation: `cancelEvents`
    },
    Wl = {
        Popover: `popover`,
        API: `api`,
        Widget: `widget`,
        ExternalSurvey: `external_survey`
    },
    Gl = {
        SHOWN: `survey shown`,
        DISMISSED: `survey dismissed`,
        SENT: `survey sent`,
        ABANDONED: `survey abandoned`
    },
    Kl = {
        SURVEY_ID: `$survey_id`,
        SURVEY_NAME: `$survey_name`,
        SURVEY_RESPONSE: `$survey_response`,
        SURVEY_ITERATION: `$survey_iteration`,
        SURVEY_ITERATION_START_DATE: `$survey_iteration_start_date`,
        SURVEY_PARTIALLY_COMPLETED: `$survey_partially_completed`,
        SURVEY_SUBMISSION_ID: `$survey_submission_id`,
        SURVEY_QUESTIONS: `$survey_questions`,
        SURVEY_COMPLETED: `$survey_completed`,
        PRODUCT_TOUR_ID: `$product_tour_id`,
        SURVEY_LAST_SEEN_DATE: `$survey_last_seen_date`,
        SURVEY_LANGUAGE: `$survey_language`
    },
    ql = {
        Popover: `popover`,
        Inline: `inline`
    };

function Jl(e) {
    let t = !0;
    return {
        dispose() {
            if (t) {
                t = !1;
                let n = e();
                n && E(n.then) && n.then(void 0, () => {})
            }
        }
    }
}
var Yl = {
        SHOWN: `product tour shown`,
        DISMISSED: `product tour dismissed`,
        COMPLETED: `product tour completed`,
        STEP_SHOWN: `product tour step shown`,
        STEP_COMPLETED: `product tour step completed`,
        BUTTON_CLICKED: `product tour button clicked`,
        STEP_SELECTOR_FAILED: `product tour step selector failed`,
        BANNER_CONTAINER_SELECTOR_FAILED: `product tour banner container selector failed`,
        BANNER_ACTION_CLICKED: `product tour banner action clicked`
    },
    Xl = {
        TOUR_ID: `$product_tour_id`,
        TOUR_NAME: `$product_tour_name`,
        TOUR_ITERATION: `$product_tour_iteration`,
        TOUR_RENDER_REASON: `$product_tour_render_reason`,
        TOUR_STEP_ID: `$product_tour_step_id`,
        TOUR_STEP_ORDER: `$product_tour_step_order`,
        TOUR_STEP_TYPE: `$product_tour_step_type`,
        TOUR_DISMISS_REASON: `$product_tour_dismiss_reason`,
        TOUR_BUTTON_TEXT: `$product_tour_button_text`,
        TOUR_BUTTON_ACTION: `$product_tour_button_action`,
        TOUR_BUTTON_LINK: `$product_tour_button_link`,
        TOUR_BUTTON_TOUR_ID: `$product_tour_button_tour_id`,
        TOUR_STEPS_COUNT: `$product_tour_steps_count`,
        TOUR_STEP_SELECTOR: `$product_tour_step_selector`,
        TOUR_STEP_SELECTOR_FOUND: `$product_tour_step_selector_found`,
        TOUR_STEP_ELEMENT_TAG: `$product_tour_step_element_tag`,
        TOUR_STEP_ELEMENT_ID: `$product_tour_step_element_id`,
        TOUR_STEP_ELEMENT_CLASSES: `$product_tour_step_element_classes`,
        TOUR_STEP_ELEMENT_TEXT: `$product_tour_step_element_text`,
        TOUR_ERROR: `$product_tour_error`,
        TOUR_MATCHES_COUNT: `$product_tour_matches_count`,
        TOUR_FAILURE_PHASE: `$product_tour_failure_phase`,
        TOUR_WAITED_FOR_ELEMENT: `$product_tour_waited_for_element`,
        TOUR_WAIT_DURATION_MS: `$product_tour_wait_duration_ms`,
        TOUR_BANNER_SELECTOR: `$product_tour_banner_selector`,
        TOUR_LINKED_SURVEY_ID: `$product_tour_linked_survey_id`,
        USE_MANUAL_SELECTOR: `$use_manual_selector`,
        INFERENCE_DATA_PRESENT: `$inference_data_present`,
        TOUR_LAST_SEEN_DATE: `$product_tour_last_seen_date`,
        TOUR_TYPE: `$product_tour_type`
    },
    Zl = U(`[RateLimiter]`),
    Ql = class {
        constructor(e) {
            this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = e => {
                let t = e.text;
                if (t && t.length) try {
                    (JSON.parse(t).quota_limited || []).forEach(e => {
                        Zl.info(`${e||`events`} is quota limited.`), this.serverLimits[e] = new Date().getTime() + 6e4
                    })
                } catch (e) {
                    Zl.warn(`could not rate limit - continuing. Error: "${e?.message}"`, {
                        text: t
                    });
                    return
                }
            }, this.instance = e, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
        }
        get captureEventsPerSecond() {
            return this.instance.config.rate_limiting ? .events_per_second || 10
        }
        get captureEventsBurstLimit() {
            return Math.max(this.instance.config.rate_limiting ? .events_burst_limit || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
        }
        get isClientRateLimited() {
            return 1 > this.Jc().tokens
        }
        clientRateLimitContext(e = !1) {
            var t;
            let n = this.Jc(),
                r = 1 > n.tokens;
            if (r || e || (n.tokens = Math.max(0, n.tokens - 1)), r && !e) {
                let e = (P(n.dropped) ? n.dropped : 0) + 1;
                n.dropped = e, !this.lastEventRateLimited && this.Qc(e) && (n.dropped = 0)
            }
            return this.lastEventRateLimited = r, (t = this.instance.persistence) == null || t.set_property(`$capture_rate_limit`, n), {
                isRateLimited: r,
                remainingTokens: n.tokens
            }
        }
        Jc() {
            let {
                captureEventsBurstLimit: e,
                captureEventsPerSecond: t
            } = this, n = new Date().getTime(), r = this.instance.persistence ? .get_property(_o), i = r ? V({}, r) : {
                tokens: e,
                last: n
            };
            return i.tokens += Math.max(0, n - i.last) / 1e3 * t, i.last = Math.max(i.last, n), i.tokens > e && (i.tokens = e), i
        }
        Zc(e) {
            let t = this.instance.config.property_denylist;
            return !T(t) || !t.includes(e)
        }
        Kc() {
            if (this.Zc(`$current_url`) && this.Zc(`$pathname`) && i ? .pathname) return `${i.origin??``}${i.pathname}`
        }
        Qc(e) {
            var t;
            let {
                captureEventsBurstLimit: n,
                captureEventsPerSecond: r
            } = this, i = this.Kc(), a = this.Zc(`$session_id`) ? (t = this.instance).get_session_id ? .call(t) : void 0, o = [`${e} event(s) dropped since the last warning`, i ? `triggered on ${i}` : void 0, a ? `session ${a}` : void 0].filter(Boolean).join(`, `);
            return !!this.instance.capture(`$$client_ingestion_warning`, {
                $$client_ingestion_warning_message: `posthog-js client rate limited: ${o}. Config is set to ${r} events per second and ${n} events burst limit.`
            }, {
                skip_client_rate_limiting: !0
            })
        }
        isServerRateLimited(e) {
            let t = this.serverLimits[e || `events`] || !1;
            return !1 !== t && new Date().getTime() < t
        }
    },
    $l = U(`[RemoteConfig]`),
    eu = class {
        constructor(e) {
            this._instance = e
        }
        get remoteConfig() {
            var e;
            return (e = d._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.config
        }
        Yc(e) {
            let t = ai(this._instance);
            t ? t(this._instance, `remote-config`, () => e(this.remoteConfig)) : e()
        }
        Xc(e) {
            let t = this._instance.__pending_remote_config_callbacks;
            if (t) return void t.push(e);
            let n = [e];
            this._instance.__pending_remote_config_callbacks = n;
            try {
                this._instance._send_request({
                    method: `GET`,
                    url: this._instance.requestRouter.endpointFor(`assets`, `/array/${this._instance.config.token}/config`),
                    batchKey: `remote_config`,
                    fireCallbackOnDrop: !0,
                    callback: e => {
                        this._instance.__pending_remote_config_callbacks = void 0, n.forEach(t => t(e))
                    }
                })
            } catch (e) {
                throw this._instance.__pending_remote_config_callbacks = void 0, e
            }
        }
        load() {
            try {
                if (this.remoteConfig) return $l.info(`Using preloaded remote config`, this.remoteConfig), void this.eh(this.remoteConfig);
                if (this._instance.ih()) return void $l.warn(`Remote config is disabled. Falling back to local config.`);
                if (!this._instance.config.opt_in_site_apps) return void this.Xc(e => {
                    this.eh(e.json, e)
                });
                this.Yc(e => {
                    if (!e) return $l.info(`No config found after loading remote JS config. Falling back to JSON.`), void this.Xc(e => {
                        this.eh(e.json, e)
                    });
                    this.eh(e)
                })
            } catch (e) {
                $l.error(`Error loading remote config`, e), this.eh()
            }
        }
        eh(e, t) {
            !e && t && (t.statusCode === 0 ? t.error || $l.warn(`Failed to fetch remote config from PostHog.`) : $l.error(`Failed to fetch remote config from PostHog.`));
            try {
                this._instance.eh(e ? {
                    ok: !0,
                    config: e
                } : {
                    ok: !1
                })
            } catch (e) {
                $l.error(`Error applying remote config`, e)
            }
            if (!1 !== e ? .hasFeatureFlags && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
                var n;
                (n = this._instance.featureFlags) == null || n.ensureFlagsLoaded()
            } catch (e) {
                $l.error(`Error loading feature flags`, e)
            }
        }
    },
    tu = Uint8Array,
    nu = Uint16Array,
    ru = Uint32Array,
    iu = new tu([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
    au = new tu([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
    ou = new tu([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    su = function(e, t) {
        for (var n = new nu(31), r = 0; 31 > r; ++r) n[r] = t += 1 << e[r - 1];
        var i = new ru(n[30]);
        for (r = 1; 30 > r; ++r)
            for (var a = n[r]; n[r + 1] > a; ++a) i[a] = a - n[r] << 5 | r;
        return [n, i]
    },
    cu = su(iu, 2),
    lu = cu[1];
cu[0][28] = 258, lu[258] = 28;
for (var uu = su(au, 0)[1], du = new nu(32768), X = 0; 32768 > X; ++X) {
    var fu = (43690 & X) >>> 1 | (21845 & X) << 1;
    du[X] = ((65280 & (fu = (61680 & (fu = (52428 & fu) >>> 2 | (13107 & fu) << 2)) >>> 4 | (3855 & fu) << 4)) >>> 8 | (255 & fu) << 8) >>> 1
}
var pu = function(e, t, n) {
        for (var r = e.length, i = 0, a = new nu(t); r > i; ++i) ++a[e[i] - 1];
        var o, s = new nu(t);
        for (i = 0; t > i; ++i) s[i] = s[i - 1] + a[i - 1] << 1;
        if (n) {
            o = new nu(1 << t);
            var c = 15 - t;
            for (i = 0; r > i; ++i)
                if (e[i])
                    for (var l = i << 4 | e[i], u = t - e[i], d = s[e[i] - 1]++ << u, f = d | (1 << u) - 1; f >= d; ++d) o[du[d] >>> c] = l
        } else
            for (o = new nu(r), i = 0; r > i; ++i) o[i] = du[s[e[i] - 1]++] >>> 15 - e[i];
        return o
    },
    mu = new tu(288);
for (X = 0; 144 > X; ++X) mu[X] = 8;
for (X = 144; 256 > X; ++X) mu[X] = 9;
for (X = 256; 280 > X; ++X) mu[X] = 7;
for (X = 280; 288 > X; ++X) mu[X] = 8;
var hu = new tu(32);
for (X = 0; 32 > X; ++X) hu[X] = 5;
var gu = pu(mu, 9, 0),
    _u = pu(hu, 5, 0),
    vu = function(e) {
        return (e / 8 | 0) + (7 & e && 1)
    },
    yu = function(e, t, n) {
        (t == null || 0 > t) && (t = 0), (n == null || n > e.length) && (n = e.length);
        var r = new(e instanceof nu ? nu : e instanceof ru ? ru : tu)(n - t);
        return r.set(e.subarray(t, n)), r
    },
    bu = function(e, t, n) {
        var r = t / 8 | 0;
        e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8
    },
    xu = function(e, t, n) {
        var r = t / 8 | 0;
        e[r] |= n <<= 7 & t, e[r + 1] |= n >>> 8, e[r + 2] |= n >>> 16
    },
    Su = function(e, t) {
        for (var n = [], r = 0; e.length > r; ++r) e[r] && n.push({
            s: r,
            f: e[r]
        });
        var i = n.length,
            a = n.slice();
        if (!i) return [new tu(0), 0];
        if (i == 1) {
            var o = new tu(n[0].s + 1);
            return o[n[0].s] = 1, [o, 1]
        }
        n.sort(function(e, t) {
            return e.f - t.f
        }), n.push({
            s: -1,
            f: 25001
        });
        var s = n[0],
            c = n[1],
            l = 0,
            u = 1,
            d = 2;
        for (n[0] = {
                s: -1,
                f: s.f + c.f,
                l: s,
                r: c
            }; u != i - 1;) s = n[n[d].f > n[l].f ? l++ : d++], c = n[l != u && n[d].f > n[l].f ? l++ : d++], n[u++] = {
            s: -1,
            f: s.f + c.f,
            l: s,
            r: c
        };
        var f = a[0].s;
        for (r = 1; i > r; ++r) a[r].s > f && (f = a[r].s);
        var p = new nu(f + 1),
            m = Cu(n[u - 1], p, 0);
        if (m > t) {
            r = 0;
            var h = 0,
                g = m - t,
                _ = 1 << g;
            for (a.sort(function(e, t) {
                    return p[t.s] - p[e.s] || e.f - t.f
                }); i > r; ++r) {
                var v = a[r].s;
                if (t >= p[v]) break;
                h += _ - (1 << m - p[v]), p[v] = t
            }
            for (h >>>= g; h > 0;) {
                var y = a[r].s;
                t > p[y] ? h -= 1 << t - p[y]++ - 1 : ++r
            }
            for (; r >= 0 && h; --r) {
                var b = a[r].s;
                p[b] == t && (--p[b], ++h)
            }
            m = t
        }
        return [new tu(p), m]
    },
    Cu = function(e, t, n) {
        return e.s == -1 ? Math.max(Cu(e.l, t, n + 1), Cu(e.r, t, n + 1)) : t[e.s] = n
    },
    wu = function(e) {
        for (var t = e.length; t && !e[--t];);
        for (var n = new nu(++t), r = 0, i = e[0], a = 1, o = function(e) {
                n[r++] = e
            }, s = 1; t >= s; ++s)
            if (e[s] == i && s != t) ++a;
            else {
                if (!i && a > 2) {
                    for (; a > 138; a -= 138) o(32754);
                    a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0)
                } else if (a > 3) {
                    for (o(i), --a; a > 6; a -= 6) o(8304);
                    a > 2 && (o(a - 3 << 5 | 8208), a = 0)
                }
                for (; a--;) o(i);
                a = 1, i = e[s]
            }
        return [n.subarray(0, r), t]
    },
    Tu = function(e, t) {
        for (var n = 0, r = 0; t.length > r; ++r) n += e[r] * t[r];
        return n
    },
    Eu = function(e, t, n) {
        var r = n.length,
            i = vu(t + 2);
        e[i] = 255 & r, e[i + 1] = r >>> 8, e[i + 2] = 255 ^ e[i], e[i + 3] = 255 ^ e[i + 1];
        for (var a = 0; r > a; ++a) e[i + a + 4] = n[a];
        return 8 * (i + 4 + r)
    },
    Du = function(e, t, n, r, i, a, o, s, c, l, u) {
        bu(t, u++, n), ++i[256];
        for (var d = Su(i, 15), f = d[0], p = d[1], m = Su(a, 15), h = m[0], g = m[1], _ = wu(f), v = _[0], y = _[1], b = wu(h), x = b[0], S = b[1], C = new nu(19), w = 0; v.length > w; ++w) C[31 & v[w]]++;
        for (w = 0; x.length > w; ++w) C[31 & x[w]]++;
        for (var T = Su(C, 7), E = T[0], D = T[1], O = 19; O > 4 && !E[ou[O - 1]]; --O);
        var k, A, j, M, N = l + 5 << 3,
            P = Tu(i, mu) + Tu(a, hu) + o,
            ee = Tu(i, f) + Tu(a, h) + o + 14 + 3 * O + Tu(C, E) + (2 * C[16] + 3 * C[17] + 7 * C[18]);
        if (P >= N && ee >= N) return Eu(t, u, e.subarray(c, c + l));
        if (bu(t, u, 1 + (P > ee)), u += 2, P > ee) {
            k = pu(f, p, 0), A = f, j = pu(h, g, 0), M = h;
            var F = pu(E, D, 0);
            for (bu(t, u, y - 257), bu(t, u + 5, S - 1), bu(t, u + 10, O - 4), u += 14, w = 0; O > w; ++w) bu(t, u + 3 * w, E[ou[w]]);
            u += 3 * O;
            for (var te = [v, x], ne = 0; 2 > ne; ++ne) {
                var re = te[ne];
                for (w = 0; re.length > w; ++w) bu(t, u, F[ie = 31 & re[w]]), u += E[ie], ie > 15 && (bu(t, u, re[w] >>> 5 & 127), u += re[w] >>> 12)
            }
        } else k = gu, A = mu, j = _u, M = hu;
        for (w = 0; s > w; ++w)
            if (r[w] > 255) {
                var ie;
                xu(t, u, k[257 + (ie = r[w] >>> 18 & 31)]), u += A[ie + 257], ie > 7 && (bu(t, u, r[w] >>> 23 & 31), u += iu[ie]);
                var I = 31 & r[w];
                xu(t, u, j[I]), u += M[I], I > 3 && (xu(t, u, r[w] >>> 5 & 8191), u += au[I])
            } else xu(t, u, k[r[w]]), u += A[r[w]];
        return xu(t, u, k[256]), u + A[256]
    },
    Ou = new ru([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
    ku = new tu(0),
    Au = function() {
        for (var e = new ru(256), t = 0; 256 > t; ++t) {
            for (var n = t, r = 9; --r;) n = (1 & n && 3988292384) ^ n >>> 1;
            e[t] = n
        }
        return e
    }(),
    ju = function(e, t, n) {
        for (; n; ++t) e[t] = n, n >>>= 8
    };

function Mu(e, t) {
    t === void 0 && (t = {});
    var n = function() {
            var e = 4294967295;
            return {
                p(t) {
                    for (var n = e, r = 0; t.length > r; ++r) n = Au[255 & n ^ t[r]] ^ n >>> 8;
                    e = n
                },
                d() {
                    return 4294967295 ^ e
                }
            }
        }(),
        r = e.length;
    n.p(e);
    var i, a, o, s, c, l, u = (s = 10 + ((i = t).filename && i.filename.length + 1 || 0), c = 8, function(e, t, n, r, i, a) {
            var o = e.length,
                s = new tu(r + o + 5 * (1 + Math.floor(o / 7e3)) + i),
                c = s.subarray(r, s.length - i),
                l = 0;
            if (!t || 8 > o)
                for (var u = 0; o >= u; u += 65535) {
                    var d = u + 65535;
                    o > d ? l = Eu(c, l, e.subarray(u, d)) : (c[u] = a, l = Eu(c, l, e.subarray(u, o)))
                } else {
                    for (var f = Ou[t - 1], p = f >>> 13, m = 8191 & f, h = (1 << n) - 1, g = new nu(32768), _ = new nu(h + 1), v = Math.ceil(n / 3), y = 2 * v, b = function(t) {
                            return (e[t] ^ e[t + 1] << v ^ e[t + 2] << y) & h
                        }, x = new ru(25e3), S = new nu(288), C = new nu(32), w = 0, T = 0, E = (u = 0, 0), D = 0, O = 0; o > u; ++u) {
                        var k = b(u),
                            A = 32767 & u,
                            j = _[k];
                        if (g[A] = j, _[k] = A, u >= D) {
                            var M = o - u;
                            if ((w > 7e3 || E > 24576) && M > 423) {
                                l = Du(e, c, 0, x, S, C, T, E, O, u - O, l), E = w = T = 0, O = u;
                                for (var N = 0; 286 > N; ++N) S[N] = 0;
                                for (N = 0; 30 > N; ++N) C[N] = 0
                            }
                            var P = 2,
                                ee = 0,
                                F = m,
                                te = A - j & 32767;
                            if (M > 2 && k == b(u - te))
                                for (var ne = Math.min(p, M) - 1, re = Math.min(32767, u), ie = Math.min(258, M); re >= te && --F && A != j;) {
                                    if (e[u + P] == e[u + P - te]) {
                                        for (var I = 0; ie > I && e[u + I] == e[u + I - te]; ++I);
                                        if (I > P) {
                                            if (P = I, ee = te, I > ne) break;
                                            var ae = Math.min(te, I - 2),
                                                oe = 0;
                                            for (N = 0; ae > N; ++N) {
                                                var se = u - te + N + 32768 & 32767,
                                                    ce = se - g[se] + 32768 & 32767;
                                                ce > oe && (oe = ce, j = se)
                                            }
                                        }
                                    }
                                    te += (A = j) - (j = g[A]) + 32768 & 32767
                                }
                            if (ee) {
                                x[E++] = 268435456 | lu[P] << 18 | uu[ee];
                                var le = 31 & lu[P],
                                    ue = 31 & uu[ee];
                                T += iu[le] + au[ue], ++S[257 + le], ++C[ue], D = u + P, ++w
                            } else x[E++] = e[u], ++S[e[u]]
                        }
                    }
                    l = Du(e, c, a, x, S, C, T, E, O, u - O, l), a || (l = Eu(c, l, ku))
                }
            return yu(s, 0, r + vu(l) + i)
        }(a = e, (o = t).level == null ? 6 : o.level, o.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(a.length)))) : 12 + o.mem, s, c, !l)),
        d = u.length;
    return function(e, t) {
        var n = t.filename;
        if (e[0] = 31, e[1] = 139, e[2] = 8, e[8] = 2 > t.level ? 4 : t.level == 9 ? 2 : 0, e[9] = 3, t.mtime != 0 && ju(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)), n) {
            e[3] = 8;
            for (var r = 0; n.length >= r; ++r) e[r + 10] = n.charCodeAt(r)
        }
    }(u, t), ju(u, d - 8, n.d()), ju(u, d - 4, r), u
}
var Nu = !!o || !!a,
    Pu = new WeakMap,
    Fu = `text/plain`,
    Iu = 0,
    Lu = !1,
    Ru = (e, t) => {
        let [n, r] = e.split(`#`), [i, a] = n.split(`?`);
        if (!a) return e;
        let o = a.split(`&`).filter(e => e.split(`=`)[0] !== t).join(`&`);
        return `${i}${o?`?${o}`:``}${r?`#${r}`:``}`
    },
    zu = (e, t, n = !0) => {
        let r = e.indexOf(`#`),
            i = r === -1 ? `` : e.slice(r),
            a = r === -1 ? e : e.slice(0, r),
            o = a.indexOf(`?`),
            s = o === -1 ? a : a.slice(0, o),
            c = o === -1 ? `` : a.slice(o + 1),
            l = V({}, t),
            u = c.split(`&`).filter(e => e !== ``).map(e => {
                let t = e.indexOf(`=`),
                    r = t === -1 ? e : e.slice(0, t),
                    i = n ? l[r] : void 0;
                return delete l[r], N(i) ? e : `${r}=${i}`
            }),
            d = function(e, t = `&`) {
                let n, r, i = [];
                return W(e, function(e, t) {
                    k(e) || k(t) || t === `undefined` || (n = encodeURIComponent((e => e instanceof File)(e) ? e.name : e.toString()), r = encodeURIComponent(t), i[i.length] = r + `=` + n)
                }), i.join(t)
            }(l);
        return d && u.push(d), `${u.length>0?`${s}?${u.join(`&`)}`:s}${i}`
    },
    Bu = e => {
        if (e.Gr) return e.Gr;
        let {
            data: t,
            compression: n
        } = e;
        if (!t) return;
        if (n === Hl.GZipJS) {
            let e = Mu(function(e) {
                var t = e.length;
                if (typeof TextEncoder < `u`) return new TextEncoder().encode(e);
                for (var n = new tu(e.length + (e.length >>> 1)), r = 0, i = function(e) {
                        n[r++] = e
                    }, a = 0; t > a; ++a) {
                    if (r + 5 > n.length) {
                        var o = new tu(r + 8 + (t - a << 1));
                        o.set(n), n = o
                    }
                    var s = e.charCodeAt(a);
                    128 > s ? i(s) : 2048 > s ? (i(192 | s >>> 6), i(128 | 63 & s)) : s > 55295 && 57344 > s ? (i(240 | (s = 65536 + (1047552 & s) | 1023 & e.charCodeAt(++a)) >>> 18), i(128 | s >>> 12 & 63), i(128 | s >>> 6 & 63), i(128 | 63 & s)) : (i(224 | s >>> 12), i(128 | s >>> 6 & 63), i(128 | 63 & s))
                }
                return yu(n, 0, r)
            }(fl(t)), {
                mtime: 0
            });
            return {
                contentType: Fu,
                body: e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength),
                estimatedSize: e.byteLength
            }
        }
        if (n === Hl.Base64) {
            let n = function(e) {
                    return e && btoa(encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16))))
                }(fl(t)),
                r = e.transport === `sendBeacon`,
                i = r ? n : (e => `data=` + encodeURIComponent(typeof e == `string` ? e : fl(e)))(n);
            return {
                contentType: r ? Fu : `application/x-www-form-urlencoded`,
                body: i,
                estimatedSize: new Blob([i]).size
            }
        }
        let r = fl(t);
        return {
            contentType: `application/json`,
            body: r,
            estimatedSize: new Blob([r]).size
        }
    },
    Vu = e => {
        let t = () => e.transport === `sendBeacon` ? {
                url: zu(e.url, {
                    compression: Hl.Base64
                }),
                encodedBody: Bu(V(V({}, e), {}, {
                    compression: Hl.Base64,
                    Gr: void 0
                }))
            } : {
                url: Ru(e.url, `compression`),
                encodedBody: Bu(V(V({}, e), {}, {
                    compression: void 0,
                    Gr: void 0
                }))
            },
            n;
        try {
            n = Bu(e)
        } catch (n) {
            if (kn(e.compression, pl(e.url, `compression`))) return H.error(`Failed to gzip request body, sending uncompressed payload`, n), t();
            throw n
        }
        return n && kn(e.compression, pl(e.url, `compression`)) && !((r = n.body) instanceof ArrayBuffer ? On(new Uint8Array(r)) : ArrayBuffer.isView(r) && On(new Uint8Array(r.buffer, r.byteOffset, r.byteLength))) ? (Lu = !0, t()) : {
            url: e.url,
            encodedBody: n
        };
        var r
    },
    Hu = e => {
        try {
            return Vu(e)
        } catch (n) {
            var t;
            H.error(n), (t = e.callback) == null || t.call(e, {
                statusCode: 0,
                error: n
            });
            return
        }
    },
    Uu = function() {
        var e = L(function*(e) {
            let t = yield function(e) {
                return In.apply(this, arguments)
            }(fl(e.data), Ii.DEBUG, {
                rethrow: !0
            });
            if (!t) return e;
            let n = yield t.arrayBuffer();
            return V(V({}, e), {}, {
                Gr: {
                    contentType: Fu,
                    body: n,
                    estimatedSize: n.byteLength
                }
            })
        });
        return function(t) {
            return e.apply(this, arguments)
        }
    }(),
    Wu = e => Ct(`AbortError`, `PostHog request timed out` + (e ? ` after ${e}ms` : ``)),
    Gu = /Failed to fetch|NetworkError|Load failed/i,
    Ku = e => e ? .name === `TypeError` && Gu.test(e ? .message || ``),
    qu = e => {
        try {
            let t = function(e, t = Date.now(), n = 3e5) {
                if (typeof e != `string` || !e) return;
                let r = e.trim(),
                    i = /^\d+\s*,/.test(r) ? r.slice(0, r.indexOf(`,`)).trim() : r;
                if (/^\d+$/.test(i)) {
                    let e = 1e3 * Math.min(Number(i), n / 1e3);
                    return e > 0 ? e : void 0
                }
                if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(i)) return;
                let a = /^\w{3} \w{3} /.test(i) ? i + ` GMT` : i,
                    o = Date.parse(a) - t;
                return Number.isFinite(o) && o > 0 ? Math.min(o, n) : void 0
            }(e());
            return k(t) ? void 0 : Math.min(t, 3e4)
        } catch {
            return
        }
    },
    Ju = e => {
        var t;
        let n = Hu(e);
        if (!n) return;
        let r = new o;
        Pu.set(r, !0);
        let {
            url: i,
            encodedBody: a
        } = n;
        r.open(e.method || `GET`, i, !0);
        let {
            contentType: s,
            body: c
        } = a ? ? {};
        W(e.headers, function(e, t) {
            r.setRequestHeader(t, e)
        }), s && r.setRequestHeader(`Content-Type`, s), e.timeout && (r.timeout = e.timeout);
        let l = !1;
        r.ontimeout = () => {
            l = !0
        }, r.onloadend = () => {
            var t;
            if (l) {
                var n;
                let t = Wu(e.timeout);
                H.warn(t), (n = e.callback) == null || n.call(e, {
                    statusCode: 0,
                    error: t
                });
                return
            }
            let i = {
                statusCode: r.status,
                text: r.responseText
            };
            if (r.status === 200) try {
                i.json = JSON.parse(r.responseText)
            } catch {}(t = e.callback) == null || t.call(e, i, qu(() => r.getResponseHeader(`Retry-After`)))
        }, (t = e.onSend) == null || t.call(e, i), r.send(c)
    },
    Yu = e => {
        let t = Hu(e);
        if (!t) return;
        let {
            url: n,
            encodedBody: r
        } = t, {
            contentType: i,
            body: o,
            estimatedSize: c
        } = r ? ? {}, l = new Headers;
        W(e.headers, function(e, t) {
            l.append(t, e)
        }), i && l.append(`Content-Type`, i);
        let u = null,
            d = !1;
        if (s) {
            let t = new s;
            u = {
                signal: t.signal,
                timeout: setTimeout(() => {
                    d = !0;
                    try {
                        t.abort(Wu(e.timeout))
                    } catch (e) {
                        p(e)
                    }
                }, e.timeout)
            }
        }
        let f = !1,
            p = t => {
                var n;
                f || (f = !0, d && t ? .name === `AbortError` || Ku(t) ? H.warn(t) : H.error(t), (n = e.callback) == null || n.call(e, {
                    statusCode: 0,
                    error: t
                }))
            },
            m = 0,
            h = () => {
                Iu -= m, m = 0, u && clearTimeout(u.timeout)
            };
        try {
            var g;
            let t = V({
                method: e ? .method || `GET`,
                headers: l,
                referrerPolicy: `strict-origin`,
                body: o,
                signal: u ? .signal
            }, e.fetchOptions);
            (g = e.onSend) == null || g.call(e, n);
            let r = c ? ? (k(o) ? 0 : void 0);
            t.keepalive = t.method === `POST` && !e.bu && !1 !== t.keepalive && t.body === o && !k(r) && r >= 0 && 52428.8 > Iu + r, t.keepalive && (m = r, Iu += m), a(n, t).then(t => t.text().then(n => {
                var r;
                if (f) return;
                let i = {
                    statusCode: t.status,
                    text: n
                };
                if (t.status === 200) try {
                    i.json = JSON.parse(n)
                } catch (e) {
                    H.error(e)
                }
                f = !0, h(), (r = e.callback) == null || r.call(e, i, qu(() => t.headers.get(`Retry-After`)))
            })).catch(e => {
                h(), p(e)
            }).finally(h)
        } catch (e) {
            h(), p(e)
        }
    },
    Xu = e => {
        try {
            let {
                url: t,
                encodedBody: r
            } = Vu(e), {
                contentType: i,
                body: o,
                estimatedSize: s
            } = r ? ? {};
            if (!o) return;
            let c = o instanceof Blob ? o : new Blob([o], {
                type: i
            });
            if (n.sendBeacon(t, c)) return;
            let l = T(e.data) ? e.data : e.data ? .batch;
            if (T(l) && l.length > 1 && (s ? ? 0) > 16384) {
                let t = Math.ceil(l.length / 2),
                    n = t => T(e.data) ? t : V(V({}, e.data), {}, {
                        batch: t
                    });
                Xu(V(V({}, e), {}, {
                    data: n(l.slice(0, t))
                })), Xu(V(V({}, e), {}, {
                    data: n(l.slice(t))
                }));
                return
            }
            H.warn(`Beacon of ~${s??0} bytes was rejected by the browser, falling back to ${a?`fetch`:`XHR`}`), a ? Yu(V(V({}, e), {}, {
                bu: !0
            })) : Ju(e)
        } catch (e) {
            H.warn(`Beacon send failed`, e)
        }
    },
    Zu = (e, t, n, r) => {
        let i = r === `query` ? t === `POST` ? `sent_at` : `_` : void 0;
        return zu(n === Hl.GZipJS ? Ru(e, `compression`) : e, V(V({}, i ? {
            [i]: Date.now().toString()
        } : {}), n === Hl.GZipJS ? {} : {
            compression: n
        }))
    },
    Qu = (() => {
        let e = [];
        return a && e.push({
            transport: `fetch`,
            method: Yu
        }), o && e.push({
            transport: `XHR`,
            method: Ju
        }), n != null && n.sendBeacon && e.push({
            transport: `sendBeacon`,
            method: Xu
        }), e
    })(),
    $u = !Nu && l ? .indexOf(`MSIE`) === -1 && l ? .indexOf(`Mozilla`) === -1;

function ed(e, t, n) {
    var r, i, a;
    n && (t = V(V({}, t), {}, {
        callback: e => n(e)
    })), e.__loaded ? $u ? e.__request_queue.push(t) : e.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && ((i = t.callback) == null || i.call(t, {
        statusCode: 429
    })) : (t.transport = t.transport || e.config.api_transport, t.headers = V(V({}, e.config.request_headers), t.headers), t.compression = t.compression === `best-available` ? e.compression ? ? t.compressionFallback : t.compression, (k(e.config.disable_beacon) ? e.config.__preview_disable_beacon : e.config.disable_beacon) && (t.disableTransport = [`sendBeacon`]), t.fetchOptions = t.fetchOptions || e.config.fetch_options, (r = t.onDispatch) == null || r.call(t), ((e, t) => {
        let n = V(V({}, e), {}, {
            callback: t ? ? (t => e.callback ? .call(e, t))
        });
        n.timeout = n.timeout || 6e4;
        let r = n.transport ? ? `fetch`;
        r === `sendBeacon` && k(n.compression) && n.data && (n.compression = Hl.Base64), n.method === `POST` && n.data && (n.timestampMode === `capture-body` ? n.data = (e => {
            var t;
            let n = (T(e) ? e : [e]).map(e => V(V({}, e), e.timestamp instanceof Date && !isNaN(e.timestamp.getTime()) ? {
                    timestamp: e.timestamp.toISOString()
                } : {})),
                r = n[0];
            return {
                api_key: (r == null || (t = r.properties) == null ? void 0 : t.token) ? ? r ? .token,
                batch: n,
                sent_at: new Date().toISOString()
            }
        })(n.data) : n.timestampMode === `body` && (n.data = ((e, t = new Date().toISOString()) => T(e) ? e.map(e => V(V({}, e), {}, {
            sent_at: t
        })) : V(V({}, e), {}, {
            sent_at: t
        }))(n.data))), n.url = Zu(n.url, n.method, n.compression, n.timestampMode);
        let i = Qu.filter(e => !n.disableTransport || !e.transport || !n.disableTransport.includes(e.transport)),
            a = function(e, t) {
                for (let n = 0; e.length > n; n++)
                    if (t(e[n])) return e[n]
            }(i, e => e.transport === r) ? .method ? ? i[0].method;
        if (!a) throw Error(`No available transport method`);
        let o = e => {
            try {
                a(e)
            } catch (e) {
                var t;
                Ku(e) ? H.warn(e) : H.error(e), (t = n.callback) == null || t.call(n, {
                    statusCode: 0,
                    error: e
                })
            }
        };
        r !== `sendBeacon` && !n.preferSyncCompression && n.data && n.compression === Hl.GZipJS && c && typeof Promise < `u` && !Lu ? Uu(n).then(e => {
            o(e)
        }).catch(t => {
            if (An(t)) return Lu = !0, void o(V(V({}, n), {}, {
                compression: void 0,
                url: Zu(e.url, e.method, void 0, e.timestampMode)
            }));
            (e => {
                if (!e || typeof e != `object`) return !1;
                let t = `name` in e ? String(e.name) : ``;
                return An(e) || t === Dn
            })(t) && (Lu = !0), o(n)
        }) : o(n)
    })(t, (r, i) => {
        var a, o, s;
        e.rateLimiter.checkForLimiting(r), 400 > r.statusCode || (a = (o = e.config).on_request_error) == null || a.call(o, r), n ? n(r, i) : (s = t.callback) == null || s.call(t, r)
    })) : t.fireCallbackOnDrop && ((a = t.callback) == null || a.call(t, {
        statusCode: 0
    }))
}
var td = class {
        constructor(e, t) {
            this.nh = !0, this.sh = [], this.rh = pe(t ? .flush_interval_ms || 3e3, 250, 5e3, H.createLogger(`flush interval`), 3e3), this.oh = e
        }
        enqueue(e) {
            this.sh.push(e), this.ah || this.uh()
        }
        unload() {
            this.hh();
            let e = this.sh.length > 0 ? this.dh() : {},
                t = Object.values(e);
            [...t.filter(e => e.url.indexOf(`/e`) === 0), ...t.filter(e => e.url.indexOf(`/e`) !== 0)].map(e => {
                this.fh(V(V({}, e), {}, {
                    callback: void 0
                }), `sendBeacon`)
            })
        }
        enable() {
            this.nh = !1, this.uh()
        }
        uh() {
            this.nh || (this.ah = setTimeout(() => {
                this.hh(), this.ph()
            }, this.rh))
        }
        ph() {
            if (this.sh.length > 0) {
                let e = this.dh();
                for (let t in e) this.fh(e[t])
            }
        }
        fh(e, t) {
            try {
                this.oh(e, t)
            } catch (e) {
                H.error(e)
            }
        }
        hh() {
            clearTimeout(this.ah), this.ah = void 0
        }
        dh() {
            let e = {},
                t = {};
            W(this.sh, n => {
                var r;
                let i = n,
                    a = ((i ? i.batchKey : null) || i.url) + (i.batchGroup ? `:${i.batchGroup}` : ``);
                k(e[a]) && (e[a] = V(V({}, i), {}, {
                    data: [],
                    callback: void 0,
                    fireCallbackOnDrop: void 0
                }), t[a] = []), (r = e[a].data) == null || r.push(i.data), i.callback && t[a].push(i.callback)
            });
            for (let n in t) {
                let r = t[n];
                r.length && (e[n].callback = e => {
                    for (let t of r) t(e)
                })
            }
            return this.sh = [], e
        }
    },
    nd = [`retriesPerformedSoFar`],
    rd = class {
        constructor(e) {
            this._instance = e, this.gh = !1, this.mh = 3e3, this.sh = [], this.sh = [], this.yh = !0, this.resume()
        }
        resume() {
            if (!k(e) && `onLine` in e.navigator) {
                if (this.yh = e.navigator.onLine, this.bh) return;
                this.bh = () => {
                    this.yh = !0, this.ph()
                }, this._h = () => {
                    this.yh = !1
                }, K(e, `online`, this.bh), K(e, `offline`, this._h)
            }
        }
        get length() {
            return this.sh.length
        }
        retriableRequest(e, t) {
            let {
                retriesPerformedSoFar: n
            } = e, r = Ln(e, nd);
            ee(n) && (r.url = zu(r.url, {
                retry_count: n
            })), ed(this._instance, t ? V(V({}, r), {}, {
                transport: t
            }) : r, (e, t) => {
                var i;
                if (e.statusCode !== 200 && (400 > e.statusCode || e.statusCode >= 500)) {
                    if ((e.statusCode === 0 ? 3 : 10) > (n ? ? 0)) return void this.Bs(V({
                        retriesPerformedSoFar: n
                    }, r), t);
                    e.statusCode === 0 && H.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${n??0} retries.`)
                }(i = r.callback) == null || i.call(r, e)
            })
        }
        Bs(e, t) {
            let n = e.retriesPerformedSoFar || 0;
            e.retriesPerformedSoFar = n + 1;
            let r = Math.max(function(e) {
                    let t = 3e3 * 2 ** e,
                        n = t / 2,
                        r = Math.min(18e5, t),
                        i = (Math.random() - .5) * (r - n);
                    return Math.ceil(r + i)
                }(n), t ? ? 0),
                i = Date.now() + r;
            this.sh.push({
                retryAt: i,
                requestOptions: e
            });
            let a = `Enqueued failed request for retry in ${r}`;
            navigator.onLine || (a += ` (Browser is offline)`), H.warn(a), this.gh || (this.gh = !0, this.wh())
        }
        wh() {
            if (this.kh && clearTimeout(this.kh), this.sh.length === 0) return this.gh = !1, void(this.kh = void 0);
            this.kh = setTimeout(() => {
                this.yh && this.sh.length > 0 && this.ph(), this.wh()
            }, this.mh)
        }
        ph() {
            let e = Date.now(),
                t = [],
                n = this.sh.filter(n => e > n.retryAt || (t.push(n), !1));
            if (this.sh = t, n.length > 0)
                for (let {
                        requestOptions: e
                    } of n) this.retriableRequest(e)
        }
        unload() {
            this.kh && = (clearTimeout(this.kh), void 0), this.gh = !1, k(e) || (this.bh && = (e.removeEventListener(`online`, this.bh), void 0), this._h && = (e.removeEventListener(`offline`, this._h), void 0));
            for (let {
                    requestOptions: e
                } of this.sh) try {
                this._instance._send_request(V(V({}, e), {}, {
                    callback: T(e.data) ? void 0 : e.callback,
                    transport: `sendBeacon`
                }))
            } catch (e) {
                H.error(e)
            }
            this.sh = []
        }
    },
    id = class {
        constructor(e) {
            this._instance = e, this.Sh = () => {
                this.xh || = {};
                let e = this.scrollElement(),
                    t = this.scrollY(),
                    n = e ? Math.max(0, e.scrollHeight - e.clientHeight) : 0,
                    r = t + (e ? .clientHeight || 0),
                    i = e ? .scrollHeight || 0;
                this.xh.lastScrollY = Math.ceil(t), this.xh.maxScrollY = Math.max(t, this.xh.maxScrollY ? ? 0), this.xh.maxScrollHeight = Math.max(n, this.xh.maxScrollHeight ? ? 0), this.xh.lastContentY = r, this.xh.maxContentY = Math.max(r, this.xh.maxContentY ? ? 0), this.xh.maxContentHeight = Math.max(i, this.xh.maxContentHeight ? ? 0)
            }
        }
        get $h() {
            return this._instance.config.scroll_root_selector
        }
        getContext() {
            return this.xh
        }
        resetContext() {
            let e = this.xh;
            return this.xh = void 0, setTimeout(this.Sh, 0), e
        }
        startMeasuringScrollPosition() {
            K(e, `scroll`, this.Sh, {
                capture: !0
            }), K(e, `scrollend`, this.Sh, {
                capture: !0
            }), K(e, `resize`, this.Sh)
        }
        scrollElement() {
            if (this.$h) {
                let n = T(this.$h) ? this.$h : [this.$h];
                for (let r of n) {
                    var t;
                    let n = e == null || (t = e.document) == null ? void 0 : t.querySelector(r);
                    if (n) return n
                }
            } else {
                var n;
                return e == null || (n = e.document) == null ? void 0 : n.documentElement
            }
        }
        Ch(t) {
            var n, r;
            let i = t === `y` ? `scrollTop` : `scrollLeft`;
            if (this.$h) {
                let e = this.scrollElement();
                return e && e[i] || 0
            }
            return e ? t === `y` ? e.scrollY || e.pageYOffset || ((n = e.document) == null || (n = n.documentElement) == null ? void 0 : n.scrollTop) || 0 : e.scrollX || e.pageXOffset || ((r = e.document) == null || (r = r.documentElement) == null ? void 0 : r.scrollLeft) || 0 : 0
        }
        scrollY() {
            return this.Ch(`y`)
        }
        scrollX() {
            return this.Ch(`x`)
        }
    },
    ad = e => Tl(e ? .config.mask_personal_data_properties, e ? .config.custom_personal_data_properties, e ? .config.disable_capture_url_hashes),
    od = class {
        constructor(e, t, n, r) {
            this.un = e => {
                let t = this.Th();
                if (t && t.sessionId === e) return;
                let n = {
                    sessionId: e,
                    props: this.Mh(this._instance)
                };
                this.Ih.register({
                    [go]: n
                })
            }, this._instance = e, this.Eh = t, this.Ih = n, this.Mh = r || ad, this.Eh.onSessionId(this.un)
        }
        Th() {
            return this.Ih.props[go]
        }
        getSetOnceProps() {
            let e = this.Th() ? .props;
            return e ? `r` in e ? El(e, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : {
                $referring_domain: e.referringDomain,
                $pathname: e.initialPathName,
                utm_source: e.utm_source,
                utm_campaign: e.utm_campaign,
                utm_medium: e.utm_medium,
                utm_content: e.utm_content,
                utm_term: e.utm_term
            } : {}
        }
        getSessionProps() {
            let e = {};
            return W(zo(this.getSetOnceProps()), (t, n) => {
                n === `$current_url` && (n = `url`), e[`$session_entry_${b(n)}`] = t
            }), e
        }
    },
    sd = class {
        on(e, t) {
            return this.gl[e] || (this.gl[e] = []), this.gl[e].push(t), () => {
                this.gl[e] = this.gl[e].filter(e => e !== t)
            }
        }
        emit(e, t) {
            for (let n of this.gl[e] || []) n(t);
            for (let n of this.gl[`*`] || []) n(e, t)
        }
        constructor() {
            this.gl = {}
        }
    },
    cd = U(`[SessionId]`),
    ld = 864e5,
    ud = class {
        on(e, t) {
            return this.Ah.on(e, t)
        }
        constructor(e, t, n) {
            var r;
            if (this.Rh = null, this.Oh = null, this.Ph = [], this.Fh = void 0, this.Dh = !1, this.Ah = new sd, this.Lh = (e, t) => !(!ee(e) || !ee(t)) && Math.abs(e - t) > this.sessionTimeoutMs, !e.persistence) throw Error(`SessionIdManager requires a PostHogPersistence instance`);
            if (e.config.cookieless_mode === `always`) throw Error(`SessionIdManager cannot be used with cookieless_mode="always"`);
            this.bo = e.config, this.Ih = e.persistence, this.cn = void 0, this.se = void 0, this._sessionStartTimestamp = null, this.Nh = void 0, this._sessionActivityTimestamp = null, this.jh = t || Zo, this.qh = n || Zo;
            let i = this.bo.persistence_name || this.bo.token;
            if (this._sessionTimeoutMs = 1e3 * pe(this.bo.session_idle_timeout_seconds || 1800, 60, 36e3, cd.createLogger(`session_idle_timeout_seconds`), 1800), e.register({
                    $configured_session_timeout_ms: this._sessionTimeoutMs
                }), this.Bh(), this.zh = `ph_` + i + `_window_id`, this.Hh = `ph_` + i + `_primary_window_exists`, this.Uh()) {
                let e = Y.Wt(this.zh),
                    t = Y.Wt(this.Hh);
                e && !t ? this.cn = e : Y.zt(this.zh), Y.jt(this.Hh, !0)
            }(r = this.bo.bootstrap) != null && r.sessionID && this.setBootstrapSessionId(this.bo.bootstrap.sessionID), this.Wh()
        }
        get sessionTimeoutMs() {
            return this._sessionTimeoutMs
        }
        onSessionId(e) {
            return k(this.Ph) && (this.Ph = []), this.Ph.push(e), this.se && e(this.se, this.cn), () => {
                this.Ph = this.Ph.filter(t => t !== e)
            }
        }
        Uh() {
            return this.bo.persistence !== `memory` && !this.Ih.Zi && Y.qt()
        }
        Vh(e) {
            e !== this.cn && (this.cn = e, this.Uh() && Y.jt(this.zh, e))
        }
        Gh() {
            return this.cn ? this.cn : this.Uh() ? Y.Wt(this.zh) : null
        }
        Jh(e) {
            let t = this.Rh;
            return !M(t) && !M(e) && 5e3 > Math.abs(e - t)
        }
        Qh(e, t, n) {
            let r = t !== this._sessionActivityTimestamp,
                i = e === this.se && n === this._sessionStartTimestamp;
            this._sessionStartTimestamp = n, this._sessionActivityTimestamp = t, this.se = e, i && !r || i && this.Jh(t) || (this.Rh = t, this.Ih.register({
                [no]: [t, e, n]
            }))
        }
        Zh() {
            let e = this.bo ? .persistence_save_debounce_ms;
            return ee(e) && e > 0
        }
        Kh() {
            this.Zh() ? this.Ih.refreshKey(no) : (this.Ih.flush(), this.Ih.load())
        }
        Yh() {
            if (M(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this.Rh) return;
            this.Kh();
            let [, e, t] = this.Xh();
            e === this.se && t === this._sessionStartTimestamp && (this.Rh = this._sessionActivityTimestamp, this.Ih.register({
                [no]: [this._sessionActivityTimestamp, this.se ? ? null, this._sessionStartTimestamp]
            }), this.Ih.flush())
        }
        ed() {
            let [e] = this.Xh(), t = ee(e) ? e : 0, n = ee(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
            return Math.max(t, n)
        }
        nd(e) {
            return this.Kh(), this.Lh(e, this.ed())
        }
        Xh() {
            let e = this.Ih.props[no];
            return T(e) && e.length === 2 && e.push(e[0]), e || [0, null, 0]
        }
        resetSessionId() {
            this.Rh = null, this.Nh = void 0, clearTimeout(this.sd), this.sd = void 0, this.Qh(null, null, null)
        }
        setBootstrapSessionId(e, t = !1) {
            let n = ((e, t = new Date().getTime()) => {
                try {
                    let n = (e => {
                        let t = e.replace(/-/g, ``);
                        if (t.length !== 32) throw Error(`Not a valid UUID`);
                        if (t[12] !== `7`) throw Error(`Not a UUIDv7`);
                        return parseInt(t.substring(0, 12), 16)
                    })(e);
                    return n > t + 6e4 ? void cd.error(`Bootstrap sessionID cannot be in the future`) : n
                } catch (e) {
                    cd.error(`Invalid sessionID in bootstrap`, e);
                    return
                }
            })(e);
            return !k(n) && (t ? this.Nh = {
                sessionId: e,
                sessionStartTimestamp: n
            } : this.Qh(e, new Date().getTime(), n), !0)
        }
        destroy() {
            this.Dh = !0, this.Yh(), clearTimeout(this.sd), this.sd = void 0, this.Fh && e && (e.removeEventListener(jo, this.Fh, {
                capture: !1
            }), this.Fh = void 0), this.Ph = []
        }
        Wh() {
            this.Fh = () => {
                this.Yh(), this.Uh() && Y.zt(this.Hh)
            }, K(e, jo, this.Fh, {
                capture: !1
            })
        }
        checkAndGetSessionAndWindowId(e = !1, t = null, n = !1) {
            if (this.bo.cookieless_mode === `always`) throw Error(`checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"`);
            let r = t || new Date().getTime(),
                i = this.se;
            if (n) this.Oh = r;
            else if (M(this.Oh) || this.Oh > r || r - this.Oh >= 1e3) {
                var a, o;
                (a = (o = this.Ih).syncCookieProperties) == null || a.call(o), this.Oh = r
            }
            let [, s, c] = this.Xh(), l = !k(i) && s !== i, u = this.ed(), d = this.Gh(), f = this.Nh, p = !!f && (f.sessionStartTimestamp > r + 6e4 || r - f.sessionStartTimestamp > ld), m = f ? p : ee(c) && Math.abs(r - c) > ld, h = !1, g = l, _ = !s || !!f, v = s, y = !_ && !e && this.Lh(r, u);
            if (y && (y = this.nd(r), y || cd.info(`cross-tab refresh kept the session alive`, {
                    sessionId: s
                }), [, s, c] = this.Xh(), y || (_ = !s || !!f)), _ || y || m) {
                g = !1;
                let e = f && !p;
                s = e ? f.sessionId : this.jh(), d = this.qh(), cd.info(`new session ID assigned`, {
                    sessionId: s,
                    windowId: d,
                    bootstrapped: !!e,
                    changeReason: {
                        noSessionId: _,
                        activityTimeout: y,
                        sessionPastMaximumLength: m
                    }
                }), c = e ? f.sessionStartTimestamp : r, this.Nh = void 0, h = !0
            } else d || (d = this.qh(), h = !0), g || = s !== v, g && (cd.info(`adopted cross-tab session id`, {
                sessionId: s,
                windowId: d
            }), h = !0);
            let b = ee(u) && e && !m ? u : r,
                x = ee(c) ? c : new Date().getTime();
            this.Vh(d), this.Qh(s, b, x), e || this.Bh();
            let S = {
                noSessionId: _,
                activityTimeout: y,
                sessionPastMaximumLength: m,
                crossTabAdoption: g
            };
            return h && this.Ph.forEach(e => e(s, d, S)), {
                sessionId: s,
                windowId: d,
                sessionStartTimestamp: x,
                changeReason: h ? S : void 0,
                lastActivityTimestamp: u
            }
        }
        Bh() {
            this.Dh || (clearTimeout(this.sd), this.sd = setTimeout(() => {
                if (!this.Dh) {
                    if (this.nd(new Date().getTime())) {
                        let e = this.se;
                        this.resetSessionId(), this.Ah.emit(`forcedIdleReset`, {
                            idleSessionId: e
                        })
                    } else this.Bh()
                }
            }, 1.1 * this.sessionTimeoutMs))
        }
    },
    dd = Object.freeze([`2026-08-30`, `2026-08-29`, `2026-06-25`, `2026-05-30`, `2026-01-30`, `2025-11-30`, `2025-05-24`]),
    fd = function(e, t) {
        if (!e) return !1;
        let n = e.userAgent;
        if (n && R(n, t)) return !0;
        try {
            let n = e ? .userAgentData;
            if (n ? .brands && n.brands.some(e => R(e ? .brand, t))) return !0
        } catch {}
        return !!e.webdriver
    };

function pd() {
    return (pd = L(function*() {
        let e = n ? .userAgentData;
        if (e ? .getHighEntropyValues) try {
            let t = (yield e.getHighEntropyValues([`model`])) ? .model;
            return A(t) && t.length > 0 ? t : void 0
        } catch (e) {
            H.info(`Unable to resolve $device_model from userAgentData.getHighEntropyValues`, e);
            return
        }
    })).apply(this, arguments)
}

function md(e, t, n) {
    return fl({
        distinct_id: e,
        userPropertiesToSet: t,
        userPropertiesToSetOnce: n
    })
}
var hd = `custom`,
    gd = `i.posthog.com`,
    _d = /^\/static\//,
    vd = [`/s/`, `/e/`, `/i/`],
    yd = class {
        constructor(e) {
            this.rd = {}, this.instance = e
        }
        get apiHost() {
            let e = this.instance.config.api_host.trim().replace(/\/$/, ``);
            return e === `https://app.posthog.com` ? `https://us.i.posthog.com` : e
        }
        get flagsApiHost() {
            let e = this.instance.config.flags_api_host;
            return e ? e.trim().replace(/\/$/, ``) : this.apiHost
        }
        get uiHost() {
            let e = this.instance.config.ui_host ? .replace(/\/$/, ``);
            return e || = this.apiHost.replace(`.${gd}`, `.posthog.com`), e === `https://app.posthog.com` ? `https://us.posthog.com` : e
        }
        get region() {
            return this.rd[this.apiHost] || (this.rd[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? `us` : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? `eu` : hd), this.rd[this.apiHost]
        }
        od(e) {
            if (!_d.test(e)) return;
            let t = this.instance.config.asset_host;
            return typeof t == `string` && t.trim().replace(/\/$/, ``) || void 0
        }
        ld(e) {
            let t = rl(e);
            return t ? t.protocol + `//` + t.host + t.pathname : void 0
        }
        ad(e, t, n) {
            if (e === `ui`) return n;
            let r = n,
                i = this.instance.config.rewriteRequestPath;
            if (i) {
                let e = rl(n) ? .href || n;
                r = i(new URL(e)).toString()
            }
            if (i && e === `api` && vd.some(e => t.indexOf(e) === 0)) {
                let e = this.ld(r);
                if (e) {
                    let t = this.apiHost,
                        n = this.ud;
                    n ? .apiHost === t && n.rewriteRequestPath === i || (n = {
                        apiHost: t,
                        rewriteRequestPath: i,
                        urls: new Set
                    }, this.ud = n), n.urls.add(e)
                }
            }
            return r
        }
        isIngestionEndpoint(e) {
            let t = this.ud,
                n = this.ld(e);
            return t ? .apiHost === this.apiHost && t.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!n && t.urls.has(n)
        }
        endpointFor(e, t = ``) {
            if (t && = t[0] === `/` ? t : `/${t}`, e === `ui`) return this.ad(e, t, this.uiHost + t);
            if (e === `flags`) return this.ad(e, t, this.flagsApiHost + t);
            if (e === `assets`) {
                let n = this.od(t);
                if (n) return this.ad(e, t, `${n}${t}`)
            }
            if (this.region === hd) return this.ad(e, t, this.apiHost + t);
            let n = gd + t;
            switch (e) {
                case `assets`:
                    return this.ad(e, t, `https://${this.region}-assets.${n}`);
                case `api`:
                    return this.ad(e, t, `https://${this.region}.${n}`)
            }
        }
    },
    Z = U(`[Surveys]`),
    bd = e => {
        try {
            let t = (e => ((e, t) => `seenSurvey_${function(e){return e.current_iteration&&e.current_iteration>0?`${e.id}_${e.current_iteration}`:e.id}(t)}`)(0, e))(e);
            if (localStorage.getItem(t)) return;
            localStorage.setItem(t, `true`)
        } catch (e) {
            Z.error(`Failed to persist survey seen state`, e)
        }
    },
    xd = [Wl.Popover, Wl.Widget, Wl.API],
    Sd = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: ql.Popover
    },
    Cd = U(`[PostHog ExternalIntegrations]`),
    wd = {
        intercom: `intercom-integration`,
        crispChat: `crisp-chat-integration`
    },
    Td = class {
        constructor(e) {
            this._instance = e
        }
        Cu(e, t) {
            var n;
            (n = ai(this._instance)) == null || n(this._instance, e, e => {
                if (e) return Cd.error(`failed to load script`, e);
                t()
            })
        }
        startIfEnabledOrStop() {
            for (let [r, i] of Object.entries(this._instance.config.integrations ? ? {})) {
                var e, t, n;
                i && !((e = d.__PosthogExtensions__) != null && (e = e.integrations) != null && e[r]) && this.Cu(wd[r], () => {
                    var e;
                    (e = d.__PosthogExtensions__) == null || (e = e.integrations) == null || (e = e[r]) == null || e.start(this._instance)
                }), !i && (t = d.__PosthogExtensions__) != null && (t = t.integrations) != null && t[r] && ((n = d.__PosthogExtensions__) == null || (n = n.integrations) == null || (n = n[r]) == null || n.stop())
            }
        }
    },
    Ed = class {
        constructor(e) {
            this.disabled = !1 === e;
            let t = D(e) ? e : {};
            this.thresholdPx = t.threshold_px || 30, this.timeoutMs = t.timeout_ms || 1e3, this.clickCount = t.click_count || 3, this.clicks = [], this.lastTarget = null, this.lastTimestamp = 0
        }
        isRageClick(e, t, n, r) {
            if (this.disabled) return !1;
            let i = function(e) {
                    if (typeof Node > `u` || !(e instanceof Element)) return null;
                    let t = Object.getOwnPropertyDescriptor(Node.prototype, `parentNode`) ? .get;
                    if (!t) return null;
                    let n = e;
                    for (; n && n.nodeType === 1;) {
                        if (n.localName === `label`) return n;
                        n = t.call(n)
                    }
                    return null
                }(this.lastTarget),
                a = !!i && !!r && i.control === r && 50 > n - this.lastTimestamp;
            if (this.lastTarget = r ? ? null, this.lastTimestamp = n, a) return !1;
            let o = this.clicks[this.clicks.length - 1];
            if (o && Math.abs(e - o.x) + Math.abs(t - o.y) < this.thresholdPx && this.timeoutMs > n - o.timestamp) {
                if (this.clicks.push({
                        x: e,
                        y: t,
                        timestamp: n
                    }), this.clicks.length === this.clickCount) return !0
            } else this.clicks = [{
                x: e,
                y: t,
                timestamp: n
            }];
            return !1
        }
    },
    Dd = () => typeof window > `u` ? void 0 : window,
    Od = () => typeof document > `u` ? void 0 : document,
    kd = `$copy_autocapture`,
    Ad = [`password`, `hidden`, `file`, `checkbox`, `button`, `submit`, `reset`, `image`],
    jd = U(`[AutoCapture]`);

function Md(e, t) {
    return t.length > e ? t.slice(0, e) + `...` : t
}

function Nd(e) {
    if (e.previousElementSibling) return e.previousElementSibling;
    let t = e;
    do t = t.previousSibling; while (t && !bs(t));
    return t
}

function Pd(e, {
    e: t,
    maskAllElementAttributes: n,
    maskAllText: r,
    elementAttributeIgnoreList: i,
    elementsChainAsString: a,
    disableCaptureUrlHashes: o
}) {
    if (!bs(e)) return {
        props: {}
    };
    let s = [e],
        c = new Set([e]),
        l = e;
    for (; !xs(l, `body`) && 1e3 > s.length;) {
        let e = l.assignedSlot || l.parentNode,
            t = Cs(e) ? e.host : e && bs(e) ? e : null;
        if (!t || c.has(t)) break;
        c.add(t), s.push(t), l = t
    }
    let u = t.type === `click` && e.namespaceURI === `http://www.w3.org/2000/svg` ? s.findIndex(e => xs(e, `button`) || xs(e, `a`)) : -1;
    u > 0 && (r || = s.slice(0, u + 1).some(e => !ec(e) || tc(e)));
    let d = [],
        f = {},
        p, m = !1,
        h = !1;
    if (W(s, e => {
            let t = ec(e);
            if (t && xs(e, `a`) && !tc(e) && !n && !i ? .includes(`href`)) {
                let n = e.getAttribute(`href`);
                m = !!(t && n && Lc(n)) && (o ? wt(n) : n)
            }
            v(Es(e), `ph-no-capture`) && (h = !0), d.push(function(e, t, n, r, i = !1) {
                let a = e.tagName.toLowerCase(),
                    o = {
                        tag_name: a
                    };
                Ms.indexOf(a) > -1 && !n && (o.$el_text = a.toLowerCase() === `a` || a.toLowerCase() === `button` ? Md(1024, Rc(e)) : Md(1024, Os(e)));
                let s = Es(e);
                !t && !(r != null && r.includes(`class`)) && s.length > 0 && Lc(e.getAttribute(`class`) ? ? ``) && (o.classes = s.filter(function(e) {
                    return e !== ``
                }));
                let c = tc(e);
                W($s(e) ? [] : e.attributes, function(e) {
                    var n;
                    if ((!c || [`name`, `id`, `class`, `aria-label`].indexOf(e.name) !== -1) && !r ? .includes(e.name) && !t && Lc(e.value) && (!A(n = e.name) || n.substring(0, 10) !== `_ngcontent` && n.substring(0, 7) !== `_nghost`)) {
                        let t = e.value;
                        e.name === `class` && (t = ws(t).join(` `)), o[`attr__` + e.name] = Md(1024, e.name === `href` && i ? wt(t) : t)
                    }
                });
                let l = 1,
                    u = 1,
                    d = e;
                for (; d = Nd(d);) l++, d.tagName === e.tagName && u++;
                return o.nth_child = l, o.nth_of_type = u, o
            }(e, n, r, i, o)), W(function(e) {
                if (!ec(e)) return {};
                let t = {};
                return W(e.attributes, function(e) {
                    if (e.name && e.name.indexOf(`data-ph-capture-attribute`) === 0) {
                        let n = e.name.replace(`data-ph-capture-attribute-`, ``),
                            r = e.value;
                        n && r && Lc(r) && (t[n] = r)
                    }
                }), t
            }(e), (e, t) => {
                ({}).hasOwnProperty.call(f, t) || (f[t] = e)
            })
        }), h) return {
        props: {},
        explicitNoCapture: h
    };
    if (u > 0 && (e = s[u], d.splice(0, u)), r || (d[0].$el_text = xs(e, `a`) || xs(e, `button`) ? Rc(e) : Os(e)), m) {
        var g;
        d[0].attr__href = m;
        let e = rl(m) ? .host,
            t = (g = Dd()) == null || (g = g.location) == null ? void 0 : g.host;
        e && t && e !== t && (p = m)
    }
    return {
        props: G((y = t.type, {
            $event_type: y,
            $ce_version: 1
        }), a ? {} : {
            $elements: d
        }, {
            $elements_chain: (_ = d, T(_) ? function(e) {
                return e.map(e => {
                    let t = ``;
                    if (e.tag_name && (t += e.tag_name), e.attr_class) {
                        e.attr_class.sort();
                        for (let n of e.attr_class) t += `.${n.replace(/"/g,``)}`
                    }
                    let n = V(V(V(V({}, e.text ? {
                            text: e.text
                        } : {}), {}, {
                            "nth-child": e.nth_child ? ? 0,
                            "nth-of-type": e.nth_of_type ? ? 0
                        }, e.href ? {
                            href: e.href
                        } : {}), e.attr_id ? {
                            attr_id: e.attr_id
                        } : {}), e.attributes),
                        r = {};
                    return Lo(n).sort(([e], [t]) => function(e, t) {
                        return t > e ? -1 : +(e > t)
                    }(e, t)).forEach(([e, t]) => r[Bc(e.toString())] = Bc(t.toString())), t += `:`, t += Lo(r).map(([e, t]) => `${e}="${t}"`).join(``), t
                }).join(`;`)
            }(function(e) {
                return e.map(e => {
                    let t = {
                        text: e.$el_text ? .slice(0, 400),
                        tag_name: e.tag_name,
                        href: e.attr__href ? .slice(0, 2048),
                        attr_class: Vc(e),
                        attr_id: e.attr__id,
                        nth_child: e.nth_child,
                        nth_of_type: e.nth_of_type,
                        attributes: {}
                    };
                    return Lo(e).filter(([e]) => e.indexOf(`attr__`) === 0).forEach(([e, n]) => t.attributes[e] = n), t
                })
            }(_)) : ``)
        }, d[0] ? .$el_text ? {
            $el_text: d[0] ? .$el_text
        } : {}, p && t.type === `click` ? {
            $external_click_url: p
        } : {}, f),
        target: e
    };
    var _, y
}
var Fd = `autocapture`,
    Id = class {
        Ya() {
            this.Xa = void 0, clearTimeout(this.tu), this.tu = void 0
        }
        eu(e) {
            if (!ec(e)) return !0;
            let t = this.iu().css_selector_ignorelist ? ? Is,
                n = new Set,
                r = e;
            for (; r;) {
                if (n.size >= 1e3 || n.has(r)) return !0;
                n.add(r);
                let e = r,
                    i = Es(e);
                if (v(i, `ph-no-capture`) || v(i, `ph-sensitive`) || tc(e) || t.some(t => Ns(e, t))) return !0;
                let a = r.assignedSlot || r.parentNode;
                r = Cs(a) ? a.host : a && bs(a) ? a : null
            }
            return !1
        }
        nu(e) {
            if (!this.isEnabled || e.type === `pointercancel`) return void this.Ya();
            if (e.type === `pointerdown`) {
                this.Ya();
                let t = js(e);
                e.isPrimary && e.button === 0 && !e.ctrlKey && t && bs(t) && (this.Xa = {
                    target: t,
                    excluded: this.eu(t),
                    id: e.pointerId,
                    x: e.clientX,
                    y: e.clientY,
                    released: !1,
                    distinctId: this.wa ? .distinctId
                });
                return
            }
            let t = this.Xa;
            t && (e.pointerId !== t.id || Math.abs(e.clientX - t.x) > 5 || Math.abs(e.clientY - t.y) > 5 ? this.Ya() : e.type === `pointerup` && (t.released = !0, this.tu = setTimeout(() => this.Ya(), 0)))
        }
        su(e) {
            let t = this.Xa;
            this.Ya();
            let n = js(e);
            if (t ? .released && t.target.isConnected && t.distinctId === this.wa ? .distinctId && e.pointerId === t.id && (e.detail > 0 || e.pointerType === `touch` || e.pointerType === `pen`) && e.button === 0 && 5 >= Math.abs(e.clientX - t.x) && 5 >= Math.abs(e.clientY - t.y) && n && (xs(n, `html`) || xs(n, `body`))) {
                if (t.excluded) return null;
                let e = this.iu().css_selector_ignorelist ? ? Is;
                return [n, Od() ? .documentElement, Od() ? .body].some(t => {
                    if (!t) return !1;
                    let n = Es(t);
                    return v(n, `ph-no-capture`) || v(n, `ph-sensitive`) || !ec(t) || tc(t) || e.some(e => Ns(t, e))
                }) ? null : t.target
            }
        }
        constructor(e) {
            this.xa = e, this.name = Fd, this.ru = !1, this.ou = null, this.lu = !1, this.au = new Map, this.uu = !1, this.bo = {
                enabled: !1,
                rageclick: !1,
                maskAllElementAttributes: !1,
                maskAllText: !1,
                disableCaptureUrlHashes: !1,
                remoteRequestsDisabled: !1
            }, this.ar = !1, this.xa.refresh(this.bo), this.rageclicks = new Ed(this.bo.rageclick), this.cu = null
        }
        setup(e) {
            this.hu(), this.wa = e;
            let t = e.onRemoteConfig(this.onRemoteConfig.bind(this));
            this.ar ? t.dispose() : (this.Da = t, this.startIfEnabled())
        }
        dispose() {
            var e;
            this.ar || (this.ar = !0, this.wa = void 0, (e = this.Da) == null || e.dispose(), this.Da = void 0, this.au.clear(), this.cu = null, this.du())
        }
        iu() {
            return this.xa.refresh(this.bo), this.bo
        }
        hu() {
            return this.iu(), this.bo.url_allowlist = this.bo.url_allowlist ? .map(e => new RegExp(e)), this.bo.url_ignorelist = this.bo.url_ignorelist ? .map(e => new RegExp(e)), this.bo
        }
        fu() {
            let e = Dd(),
                t = Od();
            if (!this.isBrowserSupported()) return void jd.info(`Disabling Automatic Event Collection because this browser is not supported`);
            if (!e || !t) return;
            this.vu = e, this.pu = t;
            let n = this.gu = t => {
                t || = e ? .event;
                try {
                    if (t.type === `blur`) return void this.Ya();
                    if (t.type.indexOf(`pointer`) === 0) return void this.nu(t);
                    let e = t.type === `click` ? this.su(t) : void 0;
                    if (M(e)) return;
                    this.mu(t, `$autocapture`, e)
                } catch (e) {
                    jd.error(`Failed to capture event`, e)
                }
            };
            if (K(e, `blur`, n), K(t, `submit`, n, {
                    capture: !0
                }), K(t, `change`, n, {
                    capture: !0
                }), K(t, `click`, n, {
                    capture: !0
                }), W([`pointerdown`, `pointermove`, `pointerup`, `pointercancel`], e => {
                    K(t, e, n, {
                        capture: !0
                    })
                }), this.iu().capture_copied_text) {
                let n = this.yu = t => {
                    t || = e ? .event;
                    try {
                        this.mu(t, kd)
                    } catch (e) {
                        jd.error(`Failed to capture clipboard event`, e)
                    }
                };
                K(t, `copy`, n, {
                    capture: !0
                }), K(t, `cut`, n, {
                    capture: !0
                }), K(t, `paste`, n, {
                    capture: !0
                })
            }
        }
        du() {
            let e = this.vu,
                t = this.pu;
            this.Ya(), this.gu && = (e ? .removeEventListener(`blur`, this.gu), W([`pointerdown`, `pointermove`, `pointerup`, `pointercancel`], e => {
                t ? .removeEventListener(e, this.gu, !0)
            }), t ? .removeEventListener(`submit`, this.gu, !0), t ? .removeEventListener(`change`, this.gu, !0), t ? .removeEventListener(`click`, this.gu, !0), void 0), this.yu && = (t ? .removeEventListener(`copy`, this.yu, !0), t ? .removeEventListener(`cut`, this.yu, !0), t ? .removeEventListener(`paste`, this.yu, !0), void 0), this.vu = void 0, this.pu = void 0, this.ru = !1
        }
        startIfEnabled() {
            this.isEnabled || this.Ya(), !this.ar && this.wa && this.isEnabled && !this.ru && (this.fu(), this.ru = !0)
        }
        onRemoteConfig(e) {
            if (this.ar) return;
            if (this.lu = !0, !e.ok) return void this.startIfEnabled();
            let t = e.config;
            t.elementsChainAsString && (this.uu = t.elementsChainAsString);
            let n = t.autocapture_opt_out;
            var r;
            F(n) && ((r = this.wa) == null || r.kv.set(`$autocapture_disabled_server_side`, n), this.ou = n), this.startIfEnabled()
        }
        setElementSelectors(e, t = this) {
            if (this.ar) return;
            e.size ? this.au.set(t, new Set(e)) : this.au.delete(t);
            let n = new Set;
            this.au.forEach(e => {
                e.forEach(e => n.add(e))
            }), this.cu = n
        }
        getElementSelectors(e, t) {
            var n;
            let r = [];
            return (n = this.cu) == null || n.forEach(n => {
                (Od() ? .querySelectorAll(n)) ? .forEach(i => {
                    e !== i && t !== i || v(r, n) || r.push(n)
                })
            }), r
        }
        get isEnabled() {
            if (this.ar) return !1;
            let e = this.wa ? .kv.get(wi),
                t = this.ou,
                n = this.iu();
            if (!n.remoteRequestsDisabled && !this.lu) return !1;
            let r = n.remoteRequestsDisabled && !this.lu;
            if (M(t) && !F(e) && !r) return !1;
            let i = this.ou ? ? !!e;
            return !!n.enabled && !i
        }
        mu(e, t = `$autocapture`, n) {
            if (!this.isEnabled) return void this.Ya();
            let r = n || js(e);
            Ss(r) && (r = r.parentNode || null);
            let i = this.hu();
            var a;
            t === `$autocapture` && e.type === `click` && e instanceof MouseEvent && i.rageclick && (a = this.rageclicks) != null && a.isRageClick(e.clientX, e.clientY, e.timeStamp || new Date().getTime(), r) && Xs(r, i.rageclick) && this.mu(e, `$rageclick`, n);
            let o = t === kd,
                s = o ? V(V({}, i), {}, {
                    dom_event_allowlist: void 0
                }) : i;
            if (r && function(e, t, n, r, i, a) {
                    let o = typeof window > `u` ? void 0 : window;
                    if (!o || Zs(e) || n ? .url_allowlist && !Ts(n.url_allowlist, a) || n ? .url_ignorelist && Ts(n.url_ignorelist, a)) return !1;
                    if (n ? .dom_event_allowlist) {
                        let e = n.dom_event_allowlist;
                        if (e && !e.some(e => t.type === e)) return !1
                    }
                    let {
                        parentIsUsefulElement: s,
                        targetElementList: c,
                        isComplete: l
                    } = Qs(e, r);
                    if (!l || ! function(e, t) {
                            let n = t ? .element_allowlist;
                            if (k(n)) return !0;
                            for (let t of e)
                                if (n.some(e => t.tagName.toLowerCase() === e)) return !0;
                            return !1
                        }(c, n) || !Ps(c, n ? .css_selector_allowlist) || Ps(c, n ? .css_selector_ignorelist ? ? Is)) return !1;
                    try {
                        let n = o.getComputedStyle(e);
                        if (n && n.getPropertyValue(`cursor`) === `pointer` && t.type === `click`) return !0
                    } catch {}
                    let u = e.tagName.toLowerCase();
                    switch (u) {
                        case `html`:
                            return !1;
                        case `form`:
                            return (i || [`submit`]).indexOf(t.type) >= 0;
                        case `input`:
                        case `select`:
                        case `textarea`:
                            return (i || [`change`, `click`]).indexOf(t.type) >= 0;
                        default:
                            return s ? (i || [`click`]).indexOf(t.type) >= 0 : (i || [`click`]).indexOf(t.type) >= 0 && (Ms.indexOf(u) > -1 || e.getAttribute(`contenteditable`) === `true`)
                    }
                }(r, e, s, o, o ? [`copy`, `cut`, `paste`] : void 0, {
                    config: {
                        get_current_url: i.getCurrentUrl
                    }
                })) {
                var c;
                let {
                    props: n,
                    explicitNoCapture: a,
                    target: o
                } = Pd(r, {
                    e,
                    maskAllElementAttributes: i.maskAllElementAttributes,
                    maskAllText: i.maskAllText,
                    elementAttributeIgnoreList: i.element_attribute_ignorelist,
                    elementsChainAsString: this.uu,
                    disableCaptureUrlHashes: i.disableCaptureUrlHashes
                });
                if (a) return !1;
                let s = this.getElementSelectors(r, o);
                if (s && s.length > 0 && (n.$element_selectors = s), t === kd) {
                    let t = e.type || `clipboard`;
                    if (t !== `paste`) {
                        var l;
                        let e = (l = Dd()) == null || (l = l.getSelection()) == null ? void 0 : l.toString(),
                            t = N(d = e) ? null : Ds(d).trim();
                        if (!t) return !1;
                        n.$selected_content = t, n.$clipboard_text_length = e ? .length ? ? 0
                    }
                    n.$copy_type = t
                }
                if (t === `$autocapture` && e.type === `change` && i.capture_value_css_selector_allowlist && !i.maskAllText && (xs(u = r, `input`) ? !v(Ad, u.type) : xs(u, `textarea`) || xs(u, `select`) && !u.multiple) && function(e, t) {
                        if (!ec(e)) return !1;
                        let n = t.css_selector_ignorelist ? ? Is,
                            r = new Set,
                            i = e;
                        for (xs(e, `select`) && (i = e.options[e.selectedIndex] || e); i;) {
                            let e = i,
                                t = Es(e);
                            if (r.size >= 1e3 || r.has(i) || v(t, `ph-sensitive`) || v(t, `ph-no-capture`) || n.some(t => Ns(e, t))) return !1;
                            r.add(i);
                            let a = i.assignedSlot || i.parentNode;
                            i = Cs(a) ? a.host : a && bs(a) ? a : null
                        }
                        return !0
                    }(r, i) && !r.querySelector(`.ph-no-capture, .ph-sensitive`)) {
                    let e = i.capture_value_css_selector_allowlist,
                        t = !1;
                    try {
                        t = E(e) ? !!e(r) : T(e) && e.some(e => Ns(r, e))
                    } catch (e) {
                        jd.error(`capture_value_css_selector_allowlist threw`, e)
                    }
                    t && (n.$input_value = r.value)
                }
                return (c = this.wa) == null || c.capture(t, n), !0
            }
            var u, d
        }
        isBrowserSupported() {
            return E(Od() ? .querySelectorAll)
        }
    },
    Ld = `featureFlags`,
    Rd = `logs`,
    zd = () => {
        var t;
        return e != null && (t = e.performance) != null && t.now ? e.performance.now() : Date.now()
    },
    Bd = [],
    Vd = [50, 75, 100, 150, 200, 300, 400, 500, 750, 1e3, 1500, 2e3, 3e3, 5e3, 1e4],
    Hd = [5, 10, 25, ...Vd],
    Ud = class {
        constructor(e) {
            this._instance = e
        }
        initialize() {}
        get(e) {
            let t = this._instance.persistence;
            if (typeof e == `string`) return t ? .get_property(e);
            let n = {};
            for (let r of e) {
                let e = t ? .get_property(r);
                k(e) || (n[r] = e)
            }
            return n
        }
        set(e, t) {
            var n;
            (n = this._instance.persistence) == null || n.register(typeof e == `string` ? {
                [e]: t
            } : e)
        }
        remove(e) {
            var t;
            (t = this._instance.persistence) == null || t.unregister(e)
        }
    },
    Wd = class {
        constructor(e) {
            this.instance = e, this.R = H, this.kv = new Ud(e), this.onSession = e => Jl(this.instance.onSessionId(t => {
                try {
                    e(t)
                } catch (e) {
                    this.R.error(`Browser extension session listener failed`, e)
                }
            })), this.onEvent = e => Jl(this.instance._addCaptureHook((t, n) => {
                if (n) try {
                    e({
                        event: t,
                        properties: n.properties
                    })
                } catch (e) {
                    this.R.error(`Browser extension event listener failed`, e)
                }
            })), this.onRemoteConfig = e => {
                let t = t => {
                        try {
                            e(t)
                        } catch (e) {
                            this.R.error(`Browser extension remote config listener failed`, e)
                        }
                    },
                    n = this.instance.Vr.on(`extensionsRemoteConfig`, t);
                return this.instance.Qr && t(this.instance.Qr), Jl(n)
            }
        }
        get logger() {
            return this.R
        }
        get distinctId() {
            return this.instance.get_distinct_id()
        }
        get anonymousId() {
            return this.instance.get_property(`$device_id`) ? ? this.distinctId
        }
        get deviceId() {
            let e = this.instance.get_property(Va);
            return typeof e == `string` ? e : void 0
        }
        get library() {
            return {
                name: Ii.LIB_NAME,
                version: Ii.LIB_VERSION
            }
        }
        get initialPersonProperties() {
            return this.instance.persistence ? .get_initial_props() ? ? {}
        }
        get groups() {
            return this.instance.getGroups()
        }
        get session() {
            try {
                let e = this.instance.sessionManager ? .checkAndGetSessionAndWindowId(!0);
                return {
                    sessionId: e ? .sessionId ? ? ``,
                    windowId: e ? .windowId ? ? ``,
                    sessionStartTimestamp: e ? .sessionStartTimestamp ? ? 0,
                    lastActivityTimestamp: e ? .lastActivityTimestamp ? ? 0
                }
            } catch {
                return {
                    sessionId: ``,
                    windowId: ``,
                    sessionStartTimestamp: 0,
                    lastActivityTimestamp: 0
                }
            }
        }
        get isOptedOut() {
            return this.instance.has_opted_out_capturing()
        }
        get canCapture() {
            return E(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get isRateLimited() {
            return !!this.instance.rateLimiter ? .isClientRateLimited
        }
        get projectToken() {
            return this.instance.config.token
        }
        getExtension(e) {
            let t;
            switch (e) {
                case Ld:
                case `featureFlagsCommon`:
                    t = this.instance.featureFlags;
                    break;
                case Rd:
                    t = this.instance.logs;
                    break;
                case `surveys`:
                    t = this.instance.surveys;
                    break;
                case Fd:
                    t = this.instance.autocapture
            }
            return t
        }
        capture(e, t, n) {
            if (!n) return this.Zr(this.instance.capture(e, t));
            let r = V(V({
                timestamp: n.timestamp,
                uuid: n.uuid,
                $set: n.set,
                $set_once: n.setOnce
            }, n.delivery === `unload` ? {
                transport: `sendBeacon`,
                send_instantly: !0
            } : {}), n.delivery === `immediate` ? {
                send_instantly: !0
            } : {});
            return this.Zr(this.instance.capture(e, t, r))
        }
        Zr(e) {
            return !k(e) || !this.instance.rateLimiter ? .lastEventRateLimited
        }
        registerDynamicEventProperties(e) {
            return Jl(this.instance.Jr(e))
        }
        sendRequest(t) {
            var n = this;
            return L(function*(t, r = {}) {
                let i = r.target ? ? `api`,
                    a = r.query ? zu(t, r.query) : t,
                    o = n.instance.requestRouter.endpointFor(i, a),
                    s = {
                        method: r.method,
                        url: o,
                        data: r.body,
                        headers: r.headers,
                        timeout: r.timeoutMs,
                        fireCallbackOnDrop: !0,
                        transport: r.transport,
                        compression: r.compression,
                        compressionFallback: r.target === `flags` && r.compression === `best-available` ? h.Base64 : void 0,
                        timestampMode: r.sentAt
                    };
                return i === `api` && t === `/i/v1/logs` && (s.batchKey = `logs`), r.transport === `sendBeacon` ? (n.instance._send_request(s), {
                    statusCode: 202
                }) : new Promise(t => {
                    if (s.callback = t, i === `flags` && n.instance.config.metrics ? .flags) {
                        let r, i;
                        s.onDispatch = () => {
                            r = zd()
                        }, s.onSend = t => {
                            i = (t => {
                                try {
                                    return (t => {
                                        let n = e ? .PerformanceObserver,
                                            r = rl(t) ? .href;
                                        if (!n || !r) return;
                                        let i = zd(),
                                            a = {
                                                name: r,
                                                before: 1 / 0,
                                                inFlight: !0
                                            },
                                            o, s, c, l = 1 / 0,
                                            u = !1,
                                            d = () => {
                                                u || (u = !0, clearTimeout(c), m.disconnect(), Bd.splice(Bd.indexOf(a), 1))
                                            },
                                            f = !1,
                                            p = e => {
                                                for (let t of e) {
                                                    let e = t.startTime;
                                                    t.name !== r || (f ? i >= e : i > e) || e >= a.before || o && e >= o.startTime || (o = t)
                                                }
                                                if (o && s && l >= o.startTime) {
                                                    let e = s;
                                                    d(), e(o)
                                                }
                                            },
                                            m = new n(e => p(e.getEntriesByName(r, `resource`)));
                                        m.observe({
                                            entryTypes: [`resource`]
                                        });
                                        for (let e of Bd) e.name === r && (e.before = Math.min(e.before, i), f || = e.inFlight);
                                        return Bd.push(a), {
                                            take(e, t) {
                                                u || (l = e, a.inFlight = !1, s = t, c = setTimeout(d, 5e3), E(m.takeRecords) && p(m.takeRecords()))
                                            },
                                            stop: d
                                        }
                                    })(t)
                                } catch {
                                    return
                                }
                            })(t)
                        }, s.callback = e => {
                            if (t(e), k(r)) return;
                            let a = r,
                                s = zd();
                            try {
                                let t = ((e, t) => {
                                    let n = t.statusCode || void 0,
                                        r = {
                                            "server.address": (rl(e) ? .hostname ? ? e).replace(/^\[(.*)\]$/, `$1`)
                                        };
                                    n && (r[`http.response.status_code`] = n);
                                    let i = ((e, t) => e ? 400 > e ? void 0 : String(e) : t ? .name === `AbortError` ? `timeout` : `_OTHER`)(n, t.error);
                                    i && (r[`error.type`] = i);
                                    let a = nl();
                                    return a && (r[`client.timezone`] = a), r
                                })(o, e);
                                if (n.Yr(`posthog.flags.request.duration`, s - a, Vd, t), e.statusCode && i) return void i.take(s, e => n.Kr(e, a, s, t))
                            } catch (e) {
                                H.error(`Failed to record the /flags request timing`, e)
                            }
                            i ? .stop()
                        }
                    }
                    n.instance._send_request(s)
                })
            }).apply(this, arguments)
        }
        Kr(e, t, n, r) {
            if (e.responseEnd >= e.startTime) try {
                let i = Math.min(e.responseEnd, n);
                this.Yr(`posthog.flags.request.pre_send_duration`, e.startTime - t, Hd, r), this.Yr(`posthog.flags.request.network_duration`, i - e.startTime, Vd, r), this.Yr(`posthog.flags.request.main_thread_duration`, n - i, Hd, r)
            } catch (e) {
                H.error(`Failed to record the /flags request timing split`, e)
            }
        }
        Yr(e, t, n, r) {
            var i;
            (i = this.instance.metrics) == null || i.histogram(e, t, {
                unit: `ms`,
                attributes: V({}, r),
                bounds: n
            })
        }
    },
    Gd = {},
    Kd = 0,
    qd = () => {},
    Jd = e => v([`distinct_id`, `distinctid`], e.toLowerCase()) || v([`undefined`, `null`], e.toLowerCase()),
    Yd = `Consent opt in/out is not valid with cookieless_mode="always" and will be ignored`,
    Xd = `Surveys module not available`,
    Zd = [ho, ao, mi, xo, Ua],
    Qd = `sanitize_properties is deprecated. Use before_send instead`,
    $d = `Invalid value for property_denylist config: `,
    ef = [`$recording_status`, `$sdk_debug_recording_script_not_loaded`, `$sdk_debug_replay_url_trigger_status`, `$sdk_debug_replay_event_trigger_status`, `$sdk_debug_replay_linked_flag_trigger_status`, `$sdk_debug_replay_rrweb_error`, `$sdk_debug_replay_internal_buffer_length`, `$sdk_debug_replay_flushed_size`],
    tf = [`$feature_flag_called`, `$$heatmap`, `$snapshot`],
    nf = e => e.charAt(0) === `$` && !v(tf, e),
    rf = /^[A-Za-z0-9_-]{1,400}$/,
    af = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
    of = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
    sf = [`token`, `distinct_id`, Co],
    cf = `posthog`,
    lf = [...dd].sort()[dd.length - 1],
    uf = e => {
        let t = {};
        return e && e !== `unset` && (`2025-11-30` > e || (t.strictMinimumDuration = !0), `2026-05-30` > e || (t.canvasCapture = {
            resolutionScale: .6
        }), `2026-06-25` > e || (t.streamNetworkBody = !0), `2026-08-30` > e || (t.captureJsonLd = !0)), t
    },
    df = t => {
        var n;
        return V({
            api_host: `https://us.i.posthog.com`,
            flags_api_host: null,
            ui_host: null,
            asset_host: null,
            token: ``,
            autocapture: !0,
            cross_subdomain_cookie: Ho(r ? .location),
            persistence: `localStorage+cookie`,
            persistence_name: ``,
            cookie_persisted_properties: [],
            loaded: qd,
            save_campaign_params: !0,
            custom_campaign_params: [],
            custom_blocked_useragents: [],
            save_referrer: !0,
            capture_pageleave: `if_capture_pageview`,
            defaults: t ? ? `unset`,
            __preview_deferred_init_extensions: !1,
            __preview_replay_sync_fetch: !0,
            __preview_external_dependency_versioned_paths: !1,
            __preview_cookie_wins_on_conflict: !1,
            debug: i && A(i ? .search) && i.search.indexOf(`__posthog_debug=true`) !== -1 || !1,
            cookie_expiration: 365,
            upgrade: !1,
            disable_session_recording: !1,
            disable_persistence: !1,
            disable_web_experiments: !0,
            disable_surveys: !1,
            disable_surveys_automatic_display: !1,
            disable_conversations: !1,
            disable_product_tours: !1,
            disableDeviceModel: !1,
            reuseAnonymousId: !1,
            disable_external_dependency_loading: !1,
            strict_script_versioning: `fallback`,
            enable_recording_console_log: void 0,
            secure_cookie: (e == null || (n = e.location) == null ? void 0 : n.protocol) === `https:`,
            ip: !1,
            opt_out_capturing_by_default: !1,
            opt_out_persistence_by_default: !1,
            opt_out_useragent_filter: !1,
            opt_out_capturing_persistence_type: `localStorage`,
            consent_persistence_name: null,
            opt_out_capturing_cookie_prefix: null,
            opt_in_site_apps: !1,
            property_denylist: [],
            respect_dnt: !1,
            sanitize_properties: null,
            request_headers: {},
            request_batching: !0,
            properties_string_max_length: 65535,
            mask_all_element_attributes: !1,
            mask_all_text: !1,
            mask_personal_data_properties: !1,
            custom_personal_data_properties: [],
            advanced_disable_flags: !1,
            advanced_disable_decide: !1,
            advanced_disable_feature_flags: !1,
            advanced_disable_feature_flags_on_first_load: !1,
            advanced_only_evaluate_survey_feature_flags: !1,
            advanced_feature_flags_dedup_per_session: !1,
            advanced_enable_surveys: !1,
            advanced_disable_toolbar_metrics: !1,
            feature_flag_request_timeout_ms: 3e3,
            feature_flag_request_max_retries: 1,
            surveys_request_timeout_ms: 1e4,
            on_request_error(e) {
                H.error(`Bad HTTP status: ` + e.statusCode + ` ` + e.text)
            },
            get_device_id: e => e,
            capture_performance: void 0,
            name: `posthog`,
            bootstrap: {},
            disable_compression: !1,
            session_idle_timeout_seconds: 1800,
            person_profiles: Ao,
            before_send: void 0,
            get_current_url: void 0,
            request_queue_config: {
                flush_interval_ms: 3e3
            },
            error_tracking: {},
            _onCapture: qd
        }, (e => ({
            rageclick: e && e >= `2026-05-30` ? {
                content_ignorelist: Rs,
                ignore_text_selection: !0
            } : !e || `2025-11-30` > e || {
                content_ignorelist: !0
            },
            capture_pageview: !e || `2025-05-24` > e || `history_change`,
            session_recording: uf(e),
            external_scripts_inject_target: e && e >= `2026-01-30` ? `head` : `body`,
            internal_or_test_user_hostname: e && e >= `2026-01-30` ? /^(localhost|127\.0\.0\.1)$/ : void 0,
            persistence_save_debounce_ms: e && e >= `2026-05-30` ? 250 : 0,
            split_storage: !(!e || `2026-05-30` > e),
            detect_google_search_app: !(!e || `2026-05-30` > e),
            disable_capture_url_hashes: !(!e || `2026-06-25` > e),
            cookieWinsOnConflict: !(!e || e === `unset` || `2026-08-29` > e)
        }))(t))
    },
    ff = [
        [`process_person`, `person_profiles`],
        [`xhr_headers`, `request_headers`],
        [`cookie_name`, `persistence_name`],
        [`disable_cookie`, `disable_persistence`],
        [`__preview_disable_beacon`, `disable_beacon`],
        [`store_google`, `save_campaign_params`],
        [`verbose`, `debug`],
        [`__preview_cookie_wins_on_conflict`, `cookieWinsOnConflict`]
    ],
    pf = e => {
        let t = {};
        for (let [n, r] of ff) k(e[n]) || (t[r] = e[n]);
        let n = G({}, t, e),
            r = e.__preview_external_dependency_versioned_paths;
        return k(r) || (k(e.strict_script_versioning) && (n.strict_script_versioning = !!r), A(r) && k(e.asset_host) && (n.asset_host = r)), T(e.property_blacklist) && (k(e.property_denylist) ? n.property_denylist = e.property_blacklist : T(e.property_denylist) ? n.property_denylist = [...e.property_blacklist, ...e.property_denylist] : H.error($d + e.property_denylist)), n
    },
    mf = class {
        constructor() {
            this.__forceAllowLocalhost = !1
        }
        get hd() {
            return this.__forceAllowLocalhost
        }
        set hd(e) {
            H.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e
        }
    },
    hf = class t {
        dd(e) {
            if (!e) return;
            let t = this.fd.indexOf(e);
            t !== -1 && this.fd.splice(t, 1)
        }
        vd(e, t) {
            var n;
            return this.dd(e), this.fd.push(t), (n = t.initialize) == null || n.call(t), t
        }
        pd() {
            return gs(this.config, this.consent)
        }
        gd() {
            if (this.md || !this.yd || !(`capture_pageview` in this.yd) || V(V({}, t.__defaultExtensionClasses), this.config.__extensionClasses).historyAutocapture) return;
            let e = this.config.capture_pageview;
            (e === `history_change` || D(e) && (e.path || e.search || e.hash && !this.config.disable_capture_url_hashes)) && (this.md = !0, H.warn(`capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass __extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only.`))
        }
        bd() {
            if (this._d || this.config.reuseAnonymousId || this.config.segment || this.pd()) return;
            let e = this.config.persistence === `memory` || this.config.persistence === `sessionStorage`;
            if (!e && !this.config.disable_persistence || this.wd) return;
            let t, n, r;
            e ? (t = `persistence is set to '${this.config.persistence}'`, n = this.config.persistence === `memory` ? `on every page load` : `for every new browser tab or window`, r = `Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.`) : (t = `persistence is disabled (disable_persistence is true)`, n = `on every page load`, r = `Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.`), this._d = !0, console.warn(`[PostHog.js]`, `${t} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${n}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${r}`)
        }
        kd() {
            let e = this.persistence;
            if (!e || this.Sd) return;
            if (this.pd()) return void(this.config.cookieless_mode === `on_reject` && this.get_distinct_id() !== `$posthog_cookieless` && (this.xd(), this.$d()));
            if (this.get_distinct_id() !== `$posthog_cookieless`) return;
            this.Cd() || e.load(!0);
            let t = this.get_distinct_id();
            if (!t || t === `$posthog_cookieless`) {
                let t = this.config.get_device_id(Zo());
                this.register({
                    distinct_id: t,
                    $device_id: t
                }), e.set_property(mo, Oo)
            }
            this.xd()
        }
        get decideEndpointWasHit() {
            var e;
            return (e = this.featureFlags ? .hasLoadedFlags) != null && e
        }
        get flagsEndpointWasHit() {
            var e;
            return (e = this.featureFlags ? .hasLoadedFlags) != null && e
        }
        constructor() {
            this.Td = !1, this.Md = !1, this.Id = !1, this.webPerformance = new mf, this.Ed = !1, this.version = Ii.LIB_VERSION, this.__loadExternalDependency = ii, this.Ad = new Set, this.Rd = !1, this.Od = ``, this.Vr = new sd, this.fd = [], this.Pd = [], this.Fd = !1, this.wd = !1, this._d = !1, this.md = !1, this.Sd = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = df(), this.SentryIntegration = Xc, this.sentryIntegration = e => function(e, t) {
                let n = Yc(e, t);
                return {
                    name: Jc,
                    processEvent: e => n(e)
                }
            }(this, e), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = `/e/`, this.Dd = !1, this.Ld = null, this.Nd = null, this.jd = null, this.scrollManager = new id(this), this.pageViewManager = new Zc(this), this.rateLimiter = new Ql(this), this.requestRouter = new yd(this), this.consent = new _s(this), this.externalIntegrations = new Td(this);
            let e = t.__defaultExtensionClasses ? ? {};
            this.featureFlags = e.featureFlags && new e.featureFlags(this), this.toolbar = e.toolbar && new e.toolbar(this), this.surveys = e.surveys && new e.surveys(this), this.conversations = e.conversations && new e.conversations(this), this.logs = e.logs && new e.logs(this), this.metrics = e.metrics && new e.metrics(this), this.experiments = e.experiments && new e.experiments(this), this.exceptions = e.exceptions && new e.exceptions(this), this.people = {
                set: (e, t, n) => {
                    let r = A(e) ? {
                        [e]: t
                    } : e;
                    this.setPersonProperties(r), n ? .({})
                },
                set_once: (e, t, n) => {
                    let r = A(e) ? {
                        [e]: t
                    } : e;
                    this.setPersonProperties(void 0, r), n ? .({})
                }
            }, this.on(`eventCaptured`, e => H.info(`send "${e?.event}"`, e))
        }
        init(e, n, r) {
            if (r && r !== cf) {
                let i = Gd[r] ? ? new t;
                return i._init(e, n, r), Gd[r] = i, Gd[cf][r] = i, i
            }
            return this._init(e, n, r)
        }
        _init(n, r = {}, i) {
            var a;
            let o = A(n) ? n.trim() : ``;
            if (!o) return H.critical(`PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()`), this;
            if (this.__loaded) return o === this.config ? .token ? console.warn(`[PostHog.js]`, `You have already initialized PostHog! Re-initializing is a no-op`) : console.warn(`[PostHog.js]`, `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${o}', { ... }, 'project2')`), this;
            this.__loaded = !0, this.config = df(r.defaults), r.debug = this.qd(r.debug), this.yd = r, this.Bd = [], r.person_profiles ? this.Nd = r.person_profiles : r.process_person && (this.Nd = r.process_person);
            let s = df(r.defaults),
                c = pf(r),
                l = G({}, s, c, {
                    name: i,
                    token: o
                });
            D(s.rageclick) && D(c.rageclick) && (l.rageclick = G({}, s.rageclick, c.rageclick)), D(s.session_recording) && D(c.session_recording) && (l.session_recording = G({}, s.session_recording, c.session_recording)), this.set_config(l), this.config.on_xhr_error && H.error(`on_xhr_error is deprecated. Use on_request_error instead`), this.compression = r.disable_compression ? void 0 : Hl.GZipJS;
            let u = this.Cd(),
                d = !this.pd();
            if (this.persistence = new Vl(this.config, u, !0, d), this.sessionPersistence = this.config.persistence === `sessionStorage` || this.config.persistence === `memory` ? this.persistence : new Vl(V(V({}, this.config), {}, {
                    persistence: `sessionStorage`
                }), u, !1, d), this.Od = `ph_` + (this.config.persistence_name || this.config.token) + `_session_registered_properties`, this.config.persistence !== `memory` && !u && Y.qt()) {
                let e = Y.Wt(this.Od);
                T(e) && e.forEach(e => {
                    A(e) && this.Ad.add(e)
                })
            } else Y.zt(this.Od);
            let f = V({}, this.persistence.props),
                p = V({}, this.sessionPersistence.props);
            this.register({
                $initialization_time: new Date().toISOString()
            }), this.zd = new td((e, t) => this.Hd(e, t), this.config.request_queue_config), this.Ud = new rd(this), this.__request_queue = [];
            let m = this.pd();
            m || (this.sessionManager = new ud(this), this.sessionPropsManager = new od(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((e, t, n) => {
                (n != null && n.activityTimeout || n != null && n.sessionPastMaximumLength || n != null && n.crossTabAdoption) && this.Wd()
            })), k(this.get_distinct_id()) || this.Vd() || (this.persistence.syncCookieProperties(), this.Vd() || (this.persistence.unregister(rs), this.persistence.unregister(Zd))), this.Gd(), this.config.__preview_deferred_init_extensions ? (H.info(`Deferring extension initialization to improve startup performance`), this.Jd = setTimeout(() => {
                this.Jd = void 0, this.Qd(m)
            }, 0)) : (H.info(`Initializing extensions synchronously`), this.Qd(m)), Ii.DEBUG = Ii.DEBUG || this.config.debug, Ii.DEBUG && H.info(`Starting in debug mode`, {
                this: this,
                config: r,
                thisC: V({}, this.config),
                p: f,
                s: p
            }), this.config.identity_distinct_id && !((a = r.bootstrap) != null && a.distinctID) && (r.bootstrap = V(V({}, r.bootstrap), {}, {
                distinctID: this.config.identity_distinct_id,
                isIdentifiedID: !0
            }));
            let h = r.bootstrap ? .distinctID;
            if (this.wd = !!h && !j(h), r.bootstrap ? .distinctID) {
                let e = r.bootstrap.distinctID,
                    t = !k(this.get_distinct_id()) && !this.Vd(),
                    n = t ? void 0 : this.get_distinct_id(),
                    i = this.persistence.get_property(mo);
                if (r.bootstrap.isIdentifiedID && n != null && n !== e && i === `anonymous`) this.identify(e);
                else if (r.bootstrap.isIdentifiedID && n != null && n !== e && i === `identified`) H.warn(`Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.`);
                else {
                    let n = this.config.get_device_id(Zo()),
                        i = t ? this.Zd() : void 0,
                        a = r.bootstrap.isIdentifiedID ? i ? ? n : e;
                    this.persistence.set_property(mo, r.bootstrap.isIdentifiedID ? ko : Oo), this.register({
                        distinct_id: e,
                        $device_id: a
                    })
                }
            }
            if (m) this.register_once({
                distinct_id: So,
                $device_id: null
            }, ``);
            else if (!this.Vd()) {
                let e = this.get_distinct_id();
                k(e) || j(e) || H.warn(`Replacing invalid persisted distinct_id of type ${typeof e} with a new anonymous ID`);
                let t = this.config.get_device_id(Zo());
                this.persistence.syncCookieProperties(), this.Vd() || this.register({
                    distinct_id: t,
                    $device_id: this.Zd() ? ? t,
                    [mo]: Oo
                })
            }
            let g = V(V({}, t.__defaultExtensionClasses), this.config.__extensionClasses);
            var _, v;
            return g.exceptions && (this.exceptions = this.exceptions ? ? new g.exceptions(this), (_ = (v = this.exceptions).Kd) == null || _.call(v), this.fd.push(this.exceptions)), g.exceptionObserver && this.fd.push(this.exceptionObserver = new g.exceptionObserver(this)), K(e, `onpagehide` in self ? `pagehide` : `unload`, this._handle_unload.bind(this), {
                passive: !1
            }), K(e, `pageshow`, e => {
                if (this.Md = !1, !this.Id) {
                    var t;
                    if (e.persisted && this.persistence) {
                        let e = this.persistence.get_property(Ba),
                            t = this.persistence.get_property(mo);
                        this.persistence.load(), this.Yd() || e === this.persistence.get_property(`distinct_id`) && t === this.persistence.get_property(`$user_state`) || this.Xd()
                    }(t = this.Ud) == null || t.resume()
                }
            }), r.segment ? qc(this, () => this.tf()) : this.tf(), E(this.config._onCapture) && this.config._onCapture !== qd && (H.warn("onCapture is deprecated. Please use `before_send` instead"), this.on(`eventCaptured`, e => this.config._onCapture(e.event, e))), this.config.ip && H.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
                return pd.apply(this, arguments)
            }().then(e => {
                e && this.register({
                    [Ha]: e
                })
            }).catch(qd), this
        }
        ef(e) {
            let t = e;
            return A(t.name) && E(t.setup)
        }
        if (e, t) {
            var n = this;
            this.ef(e) ? t.push(L(function*() {
                try {
                    yield e.setup(n.nf())
                } catch (t) {
                    H.error(`Failed to set up extension "${e.name}"`, t);
                    try {
                        yield e.dispose ? .call(e)
                    } catch (t) {
                        H.error(`Failed to dispose extension "${e.name}"`, t)
                    }
                }
            })) : this.fd.push(e)
        }
        Gd() {
            var e = this;
            let n = this.config.__extensionClasses ? .featureFlags ? ? t.__defaultExtensionClasses ? .featureFlags;
            var r, i, a;
            if (n) {
                if (this.featureFlags && this.featureFlags instanceof n || ((r = this.sf) == null || r.call(this), this.sf = void 0, this.featureFlags = new n(this)), E(this.featureFlags.onReloading) && E(this.featureFlags.setup)) {
                    if (!this.sf) {
                        this.sf = this.featureFlags.onReloading(() => {
                            this.Vr.emit(`featureFlagsReloading`, !0)
                        });
                        let t = this.featureFlags;
                        L(function*() {
                            try {
                                yield t.setup(e.nf())
                            } catch (n) {
                                H.error(`Failed to set up feature flags`, n);
                                let r = e.sf;
                                e.sf = void 0;
                                try {
                                    r ? .()
                                } catch (e) {
                                    H.error(`Failed to unsubscribe feature flag reloading`, e)
                                }
                                try {
                                    yield t.dispose()
                                } catch (e) {
                                    H.error(`Failed to dispose feature flags`, e)
                                }
                            }
                        })()
                    }
                } else(i = (a = this.featureFlags).initialize) == null || i.call(a)
            }
        }
        Qd(e) {
            let n = performance.now(),
                r = V(V({}, t.__defaultExtensionClasses), this.config.__extensionClasses),
                i = [];
            r.historyAutocapture && this.fd.push(this.historyAutocapture = new r.historyAutocapture(this)), this.gd(), r.tracingHeaders && this.fd.push(this.tracingHeaders = new r.tracingHeaders(this)), r.siteApps && this.fd.push(this.siteApps = new r.siteApps(this)), r.sessionRecording && !e && this.fd.push(this.sessionRecording = new r.sessionRecording(this)), r.autocapture && this.if(this.autocapture = new r.autocapture(this), i), r.surveys && this.if(this.surveys = this.surveys ? ? new r.surveys(this), i), r.logs && this.if(this.logs = this.logs ? ? new r.logs(this), i), r.metrics && this.fd.push(this.metrics = this.metrics ? ? new r.metrics(this)), r.conversations && this.fd.push(this.conversations = this.conversations ? ? new r.conversations(this)), r.productTours && this.fd.push(this.productTours = new r.productTours(this)), r.heatmaps && this.fd.push(this.heatmaps = new r.heatmaps(this)), r.webVitalsAutocapture && this.if(this.webVitalsAutocapture = new r.webVitalsAutocapture(this), i), r.deadClicksAutocapture && this.fd.push(this.deadClicksAutocapture = new r.deadClicksAutocapture(this, Wc)), r.toolbar && this.fd.push(this.toolbar = this.toolbar ? ? new r.toolbar(this)), r.experiments && this.fd.push(this.experiments = this.experiments ? ? new r.experiments(this)), r.webMCP && this.fd.push(this.webMCP = this.webMCP ? ? new r.webMCP(this));
            let a = this.fd.length > 0 || i.length > 0;
            this.config.disable_scroll_properties || i.unshift(() => {
                this.scrollManager.startMeasuringScrollPosition()
            }), this.fd.forEach(e => {
                e.initialize && i.push(() => {
                    var t;
                    (t = e.initialize) == null || t.call(e)
                })
            }), i.push(() => {
                if (this.rf) {
                    let e = this.rf;
                    this.rf = void 0, this.fd.forEach(t => t.onRemoteConfig ? .call(t, e))
                }
            }), this.lf(i, n, a)
        }
        lf(e, t, n) {
            for (; e.length > 0;) {
                if (this.config.__preview_deferred_init_extensions && performance.now() - t >= 30 && e.length > 0) return void(this.Jd = setTimeout(() => {
                    this.Jd = void 0, this.lf(e, t, n)
                }, 0));
                let r = e.shift();
                if (r) try {
                    r()
                } catch (e) {
                    H.error(`Error initializing extension:`, e)
                }
            }
            let r = Math.round(performance.now() - t);
            n && r > 0 ? this.register_for_session({
                [wo]: this.config.__preview_deferred_init_extensions ? `deferred` : `synchronous`,
                [To]: r
            }) : k(this.sessionPersistence ? .props.$sdk_debug_extensions_init_method) && k(this.sessionPersistence ? .props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(wo), this.unregister_for_session(To)), this.config.__preview_deferred_init_extensions && H.info(`PostHog extensions initialized (${r}ms)`)
        }
        eh(e) {
            if (!r || !r.body) return H.info(`document not ready yet, trying again in 500 milliseconds...`), void setTimeout(() => {
                this.eh(e)
            }, 500);
            if (this.config.__preview_deferred_init_extensions && (this.rf = e), this.Qr = e, this.compression = void 0, e.ok) {
                var t;
                let n = e.config;
                n.supportedCompression && !this.config.disable_compression && (this.compression = v(n.supportedCompression, Hl.GZipJS) ? Hl.GZipJS : v(n.supportedCompression, Hl.Base64) ? Hl.Base64 : void 0), (t = n.analytics) != null && t.endpoint && (this.analyticsDefaultEndpoint = n.analytics.endpoint)
            }
            this.set_config({
                person_profiles: this.Nd ? this.Nd : Ao
            }), this.Vr.emit(`extensionsRemoteConfig`, e), this.fd.forEach(t => t.onRemoteConfig ? .call(t, e))
        }
        tf() {
            try {
                this.config.loaded(this)
            } catch (e) {
                H.critical("`loaded` function failed", e)
            }
            if (this.af(), this.config.internal_or_test_user_hostname && i ? .hostname) {
                let e = i.hostname,
                    t = this.config.internal_or_test_user_hostname;
                (typeof t == `string` ? e === t : t.test(e)) && this.setInternalOrTestUser()
            }
            this.config.capture_pageview && setTimeout(() => {
                (this.consent.isOptedIn() || this.pd()) && this.uf()
            }, 1), this.cf = new eu(this), this.cf.load()
        }
        af() {
            var e;
            this.is_capturing() && this.config.request_batching && ((e = this.zd) == null || e.enable())
        }
        _dom_loaded() {
            this.is_capturing() && Io(this.__request_queue, e => this.Hd(e)), this.__request_queue = [], this.af()
        }
        _handle_unload() {
            var e, t, n, r, i, a;
            this.Md = !0, (e = this.surveys) == null || (t = e.handlePageUnload) == null || t.call(e), (n = this.metrics) == null || n.flush(`sendBeacon`), this.config.request_batching ? (this.hf() && this.capture(No), (r = this.logs) == null || r.flushLogs(`sendBeacon`), (i = this.zd) == null || i.unload(), (a = this.Ud) == null || a.unload()) : this.hf() && this.capture(No, null, {
                transport: `sendBeacon`
            })
        }
        _send_request(e) {
            ed(this, e)
        }
        Hd(e, t) {
            this.Ud ? this.Ud.retriableRequest(e, t) : this._send_request(t ? V(V({}, e), {}, {
                transport: t
            }) : e)
        }
        _execute_array(e) {
            Kd++;
            try {
                let t, n = [],
                    r = [],
                    i = [];
                Io(e, e => {
                    if (e) {
                        if (t = e[0], T(t)) i.push(e);
                        else if (E(e)) try {
                            e.call(this)
                        } catch (t) {
                            H.error(`Error executing queued PostHog call`, e, t)
                        } else T(e) && t === `alias` ? n.push(e) : T(e) && t.indexOf(`capture`) !== -1 && E(this[t]) ? i.push(e) : r.push(e)
                    }
                });
                let a = function(e, t) {
                    Io(e, function(e) {
                        try {
                            if (T(e[0])) {
                                let n = t;
                                W(e, function(e) {
                                    n = n[e[0]].apply(n, e.slice(1))
                                })
                            } else t[e[0]].apply(t, e.slice(1))
                        } catch (t) {
                            H.error(`Error executing queued PostHog call`, e, t)
                        }
                    })
                };
                a(n, this), a(r, this), a(i, this)
            } finally {
                Kd--
            }
        }
        push(e) {
            if (Kd > 0 && T(e) && A(e[0])) {
                let n = t.prototype[e[0]];
                E(n) && n.apply(this, e.slice(1))
            } else this._execute_array([e])
        }
        get df() {
            return {
                property: Ga,
                persistenceKey: Ka,
                cookieName: `_fbc`,
                pattern: af,
                register: (e, t) => this.persistence ? .register({
                    [Ka]: {
                        value: e,
                        delivered: t
                    }
                }),
                unregister: () => this.persistence ? .unregister(Ka)
            }
        }
        get ff() {
            return {
                property: qa,
                persistenceKey: Ja,
                cookieName: `_fbp`,
                pattern: of ,
                register: (e, t) => this.persistence ? .register({
                    [Ja]: {
                        value: e,
                        delivered: t
                    }
                }),
                unregister: () => this.persistence ? .unregister(Ja)
            }
        }
        vf(e) {
            let t = this.persistence ? .get_property(e.persistenceKey);
            return A(t) && e.pattern.test(t) ? {
                value: t,
                delivered: !1
            } : D(t) && A(t.value) && e.pattern.test(t.value) ? {
                value: t.value,
                delivered: !0 === t.delivered
            } : void 0
        }
        pf(e, t, n) {
            return t === n ? .value ? {
                value: t,
                pending: !n.delivered
            } : (e.register(t, !1), {
                value: t,
                pending: !0
            })
        }
        gf(e) {
            if (!this.config.save_campaign_params || this.pd()) return;
            let t = Wo(e.cookieName);
            return A(t) && e.pattern.test(t) ? t : void 0
        }
        mf(e, t, n, r) {
            if (!this.persistence) return;
            let i = this.df,
                a = this.vf(i);
            if (r) return void i.unregister();
            if (n) return A(t) && af.test(t) ? this.pf(i, t, a) : void i.unregister();
            let o = A(e) && rf.test(e) ? e : void 0,
                s = this.gf(i);
            return s && ((e, t, n) => {
                let r = e.split(`.`);
                if (t) return r[3] === t;
                if (!n) return !0;
                let i = n.value.split(`.`);
                return r[3] === i[3] || Number(r[2]) > Number(i[2])
            })(s, o, a) ? this.pf(i, s, a) : o ? a ? .value.split(`.`)[3] === o ? {
                value: a.value,
                pending: !a.delivered
            } : this.pf(i, `fb.1.${Date.now()}.${o}`, a) : a ? {
                value: a.value,
                pending: !a.delivered
            } : void 0
        }
        yf(e, t, n) {
            if (!this.persistence) return;
            let r = this.ff,
                i = this.vf(r);
            if (n) return void r.unregister();
            if (t) return A(e) && of .test(e) ? this.pf(r, e, i) : void r.unregister();
            let a = this.gf(r);
            return a ? this.pf(r, a, i) : i ? {
                value: i.value,
                pending: !i.delivered
            } : void 0
        }
        bf(e) {
            if (!this.persistence) return;
            let t = ({
                    channel: e,
                    value: t
                }) => {
                    let n = this.vf(e);
                    return n ? .value === t && !n.delivered
                },
                n = e.filter(t);
            n.length && (this.persistence.refreshMetaIdentifiers(), n.filter(t).forEach(({
                channel: e,
                value: t
            }) => e.register(t, !0)))
        }
        capture(e, t, n) {
            return this.mu(e, t, n)
        }
        mu(e, t, n, r) {
            var i, a, o;
            if (!(this.__loaded && this.persistence && this.sessionPersistence && this.zd)) return void H.uninitializedWarning(`posthog.capture`);
            if (!this.is_capturing()) return void H.info(`Event "${e}" was not captured because capturing is disabled (opted out or consent pending).`);
            if (k(e) || !A(e)) return void H.error(`No event name provided to posthog.capture`);
            if (this.kd(), e === `$snapshot` && this.pd()) return;
            let s = !this.config.opt_out_useragent_filter && this._is_bot();
            if (s && !this.config.__preview_capture_bot_pageviews) return this.Td || (this.Td = !0, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void H.info(`Event "${e}" was not captured because the user agent looks like a bot. Set \`opt_out_useragent_filter: true\` to capture it.`);
            let c = n ? .skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
            if (c ? .isRateLimited) return void H.critical(`This capture call is ignored due to client rate limiting.`);
            t != null && t.$current_url && !A(t ? .$current_url) && (H.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), t == null || delete t.$current_url), e !== `$exception` || n != null && n._f || H.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.persistence.syncCookieProperties();
            let l = this.Yd();
            if (r && l && this.persistence.get_property(`$user_state`) === `anonymous`) return;
            let u;
            this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (u = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
            let d = new Date,
                f = n ? .timestamp || d,
                p = St(n ? .uuid, Zo);
            r && !0 === r.$process_person_profile && this.wf() && this.kf(`_calculate_event_properties`);
            let m = {
                    uuid: p,
                    event: e,
                    properties: r ? ? this.Sf(e, t || {}, f, p, !1, !0)
                },
                h = (i = this.featureFlags) == null || (a = i.flagEventCapture) == null ? void 0 : a.call(i, t);
            if (h && (W(h.omit, e => {
                    delete m.properties[e]
                }), !1 === h.resolved ? .call(h, m.properties))) return;
            e === `$pageview` && this.config.__preview_capture_bot_pageviews && s && (m.event = `$bot_pageview`, m.properties.$browser_type = `bot`), c && (m.properties.$lib_rate_limit_remaining_tokens = c.remainingTokens);
            let g = e === `$feature_flag_called` && !1 === m.properties.$feature_flag_has_experiment && !0 === this.get_property(`$minimal_flag_called_events`);
            n != null && n.$set && !g && (m.$set = n ? .$set);
            let _ = D(t ? .$set) ? t.$set : void 0,
                v = T(t ? .$unset) ? t.$unset : [],
                y = n ? .$unset || [],
                b = e => {
                    var t;
                    let r = !!n ? .$set && e in n.$set;
                    return {
                        hasProvided: r || !!_ && e in _,
                        provided: r ? n == null || (t = n.$set) == null ? void 0 : t[e] : _ ? .[e],
                        unset: v.indexOf(e) !== -1 || y.indexOf(e) !== -1
                    }
                };
            this.persistence.refreshMetaIdentifiersBeforeCapture();
            let x = b(Ga),
                S = b(qa),
                C = [{
                    channel: this.df,
                    hasProvided: x.hasProvided,
                    update: this.mf(u ? .fbclid, x.provided, x.hasProvided, x.unset)
                }, {
                    channel: this.ff,
                    hasProvided: S.hasProvided,
                    update: this.yf(S.provided, S.hasProvided, S.unset)
                }];
            for (let {
                    channel: e,
                    hasProvided: t,
                    update: n
                } of C) n && !0 === m.properties.$process_person_profile && n.pending && !t && !g && (m.$set = V({
                [e.property]: n.value
            }, m.$set));
            let w = n ? .$unset;
            w && (m.$unset = w);
            let E = g || r && !1 === m.properties.$process_person_profile ? void 0 : this.xf(n ? .$set_once, e !== Fo, e === Po);
            if (E && (m.$set_once = E), n != null && n._noTruncate || (j = this.config.properties_string_max_length, m = function(e, t) {
                    let n = new Set;
                    return function e(r, i) {
                        if (r !== Object(r)) return t ? t(r) : r;
                        if (n.has(r)) return;
                        let a;
                        if (n.add(r), T(r)) a = [], Io(r, t => {
                            a.push(e(t))
                        });
                        else {
                            let t = {};
                            W(I(r) ? Bo(r) : r, (r, i) => {
                                n.has(r) || (t[i] = e(r, i))
                            }), a = t
                        }
                        return a
                    }(e)
                }(m, e => A(e) ? e.slice(0, j) : e)), m.timestamp = f, k(n ? .timestamp) || (m.properties.$event_time_override_provided = !0, m.properties.$event_time_override_system_time = d), g && (m.properties = ((e, t = []) => {
                    let n = {},
                        r = t => {
                            e[t] !== void 0 && (n[t] = e[t])
                        };
                    return En.forEach(r), t.forEach(r), n
                })(m.properties, h ? sf.concat(h.keep) : sf)), e === Gl.DISMISSED || e === Gl.SENT) {
                let n = t ? .[Kl.SURVEY_ID],
                    r = t ? .[Kl.SURVEY_ITERATION];
                bd({
                    id: n,
                    current_iteration: r
                }), m.$set = V(V({}, m.$set), {}, {
                    [Li({
                        id: n,
                        current_iteration: r
                    }, e === Gl.SENT ? `responded` : `dismissed`)]: !0
                })
            } else e === Gl.SHOWN && (m.$set = V(V({}, m.$set), {}, {
                [Kl.SURVEY_LAST_SEEN_DATE]: new Date().toISOString()
            }));
            var j;
            if (e === Yl.SHOWN) {
                let e = t ? .[Xl.TOUR_TYPE];
                e && (m.$set = V(V({}, m.$set), {}, {
                    [`${Xl.TOUR_LAST_SEEN_DATE}/${e}`]: new Date().toISOString()
                }))
            }
            let M = V(V({}, m.properties.$set), m.$set),
                P = this.persistence.get_property(`$stored_person_properties`) || {};
            if (Object.keys(M).some(e => P[e] !== M[e]) && this.setPersonPropertiesForFlags(M), !N(this.config.before_send)) {
                let e = this.js(m, h ? .failed);
                if (!e) return;
                m = e, m.uuid = St(m.uuid, Zo)
            }
            if (e === `$$heatmap` && this.heatmaps ? .filterHeatmapEvent) {
                let e = this.heatmaps.filterHeatmapEvent(m);
                if (!e) return;
                m = e
            }
            this.sessionRecording && !this.sessionRecording.isReplayOff && !this.Fd && nf(e) && (this.Fd = !0, setTimeout(() => this.Fd = !1, 3e4));
            let ee = [];
            C.forEach(({
                channel: e,
                update: t
            }) => {
                let n = m.$set ? .[e.property] ? ? (D(m.properties ? .$set) ? m.properties.$set[e.property] : void 0);
                t != null && t.pending && n === t.value && ee.push({
                    channel: e,
                    value: t.value
                })
            }), this.Vr.emit(`eventCaptured`, m);
            let F = n ? ._url ? ? this.requestRouter.endpointFor(`api`, this.analyticsDefaultEndpoint),
                te = n ? ._batchKey === `recordings` || /\/s\/(?:\?|$)/.test(F),
                ne = V(V(V({
                    method: `POST`,
                    url: F,
                    data: m,
                    compression: `best-available`,
                    preferSyncCompression: n ? .send_instantly,
                    timestampMode: te ? `body` : `capture-body`,
                    batchKey: n ? ._batchKey
                }, te && m.properties ? .$session_id ? {
                    batchGroup: m.properties.$session_id + (m.properties.$window_id ? `-${m.properties.$window_id}` : ``)
                } : {}), n ? .transport ? {
                    transport: n.transport
                } : {}), ee.length ? {
                    fireCallbackOnDrop: !0,
                    callback: e => {
                        e.statusCode >= 200 && 300 > e.statusCode && this.bf(ee)
                    }
                } : {});
            if (!this.config.request_batching || n && !n ? ._batchKey || n ? .send_instantly) {
                let e;
                !ne.transport && !ne.callback && O(this.config.request_headers ? ? {}) && this.Md && (e = `sendBeacon`), this.Hd(ne, e)
            } else this.zd.enqueue(ne);
            return (o = this.featureFlags) == null || o.sendFlagCallsPendingCapture(), m
        }
        _addCaptureHook(e) {
            return this.on(`eventCaptured`, t => e(t.event, t))
        }
        getExtension(e) {
            return this.$f ? .getExtension(e)
        }
        nf() {
            return this.$f ? ? = new Wd(this)
        }
        Jr(e) {
            this.Pd.push(e);
            let t = !0;
            return () => {
                if (!t) return;
                t = !1;
                let n = this.Pd.indexOf(e);
                n !== -1 && this.Pd.splice(n, 1)
            }
        }
        Yd(e = !0) {
            return !!this.persistence ? .consumeCookieIdentityChange() && (this.Xd(e), !0)
        }
        Xd(e = !0) {
            var t, n, r;
            this.jd = null, this.persistence ? .get_property(`$user_state`) === `anonymous` && ((n = this.sessionPersistence) == null || n.clear(), (r = this.exceptionObserver) == null || r.reset(), this.Ad.clear(), this.Cf()), (t = this.featureFlags) == null || t.reset(), e && this.reloadFeatureFlags()
        }
        calculateEventProperties(e, t, n, r, i) {
            return this.Sf(e, t, n, r, i, !1)
        }
        Sf(t, n, a, o, s, c = !1) {
            if (a || = new Date, !this.persistence || !this.sessionPersistence) return n;
            this.kd(), c || (this.persistence.syncCookieProperties(), this.Yd());
            let u = s ? void 0 : this.persistence.remove_event_timer(t),
                d = V({}, n);
            if (d.token = this.config.token, d.$config_defaults = this.config.defaults === `latest` ? lf : this.config.defaults, this.pd() && (d[Co] = !0), t === `$snapshot`) {
                let e = V(V({}, this.persistence.properties()), this.sessionPersistence.properties());
                return d.distinct_id = e.distinct_id, (!A(d.distinct_id) && !P(d.distinct_id) || j(d.distinct_id)) && H.error(`Invalid distinct_id for replay event. This indicates a bug in your implementation`), d
            }
            let f = function(t, n, r, a = !1) {
                var o, s, c;
                if (!l) return {};
                let u = t ? [...sl, ...n || []] : [],
                    [d, f] = ut(l),
                    [m, h] = function(e) {
                        for (let t = 0; mt.length > t; t++) {
                            let [n, r, i] = mt[t], a = e.match(n);
                            if (a) return [r, (i && e.match(i) || a) ? .[1] || ``]
                        }
                        return [``, ``]
                    }(l),
                    g = function() {
                        return (`u` > typeof navigator ? navigator : void 0) ? .brave ? {
                            brave: !0
                        } : {}
                    }(),
                    _ = {};
                k(r) || (_.detectGoogleSearchApp = r);
                let v = {},
                    y = (o = navigator) == null || (o = o.userAgentData) == null ? void 0 : o.platform,
                    b = navigator ? .maxTouchPoints,
                    x = e == null || (s = e.screen) == null ? void 0 : s.width,
                    S = e == null || (c = e.screen) == null ? void 0 : c.height,
                    C = e ? .devicePixelRatio;
                k(y) || (v.userAgentDataPlatform = y), k(b) || (v.maxTouchPoints = b), k(x) || (v.screenWidth = x), k(S) || (v.screenHeight = S), k(C) || (v.devicePixelRatio = C);
                let w = G(zo({
                    $os: d,
                    $os_version: f,
                    $browser: st(l, navigator.vendor, g, _),
                    $webview_app: m,
                    $webview_app_version: h,
                    $device: dt(l),
                    $device_type: ft(l, v),
                    $timezone: nl(),
                    $timezone_offset: Dl()
                }), {
                    $current_url: cl(a ? wt(i ? .href) : i ? .href, u, il),
                    $host: i ? .host,
                    $pathname: i ? .pathname,
                    $raw_user_agent: l.length > 1e3 ? l.substring(0, 997) + `...` : l,
                    $browser_version: ct(l, navigator.vendor, g, _),
                    $browser_language: xl(),
                    $browser_language_prefix: Sl(),
                    $screen_height: e ? .screen.height,
                    $screen_width: e ? .screen.width,
                    $viewport_height: e ? .innerHeight,
                    $viewport_width: e ? .innerWidth,
                    $lib: p.LIB_NAME,
                    $lib_version: p.LIB_VERSION,
                    $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
                    $time: Date.now() / 1e3
                });
                return p.SDK_DIST_CHANNEL && (w.$sdk_dist_channel = p.SDK_DIST_CHANNEL), w
            }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
            if (this.sessionManager) {
                let {
                    sessionId: e,
                    windowId: t
                } = this.sessionManager.checkAndGetSessionAndWindowId(s, a.getTime(), !0);
                d.$session_id = e, d.$window_id = t
            }
            let m, h;
            this.sessionPropsManager && G(d, this.sessionPropsManager.getSessionProps());
            try {
                if (this.sessionRecording) {
                    let e = this.sessionRecording.sdkDebugProperties,
                        n = !this.Fd && nf(t);
                    for (let t in e)(n || v(ef, t)) && (d[t] = e[t])
                }
                m = this.Ud ? .length
            } catch (e) {
                d.$sdk_debug_error_capturing_properties = String(e)
            }
            if (this.requestRouter.region === hd && (d.$lib_custom_api_host = this.config.api_host), h = t !== `$pageview` || s ? t !== `$pageleave` || s ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(a) : this.pageViewManager.doPageView(a, o), d = G(d, h), t === `$pageview` && r && (d.title = r.title), !k(u)) {
                let e = a.getTime() - u;
                d.$duration = parseFloat((e / 1e3).toFixed(3))
            }
            l && this.config.opt_out_useragent_filter && (d.$browser_type = this._is_bot() ? `bot` : `browser`);
            let g = this.persistence.properties(),
                _ = this.sessionPersistence.properties(),
                y = d.$groups,
                b = g.$groups;
            D(y) && !O(y) && (d.$groups = V(V({}, D(b) ? b : {}), y)), W([`$referrer`, `$referring_domain`], e => {
                e in g && delete _[e]
            });
            let x = {};
            if (this.Pd.length > 0)
                for (let e of this.Pd.slice()) try {
                    G(x, e())
                } catch (e) {
                    H.error(`Failed to produce browser extension event properties`, e)
                }
            d = G({}, f, g, _, V(V({}, x), d)), m ? d.$sdk_debug_retry_queue_size = m : delete d.$sdk_debug_retry_queue_size, d.$is_identified = this._isIdentified(), T(this.config.property_denylist) ? W(this.config.property_denylist, function(e) {
                delete d[e]
            }) : H.error($d + this.config.property_denylist + ` or property_blacklist config: ` + this.config.property_blacklist);
            let S = this.config.sanitize_properties;
            S && (H.error(Qd), d = S(d, t));
            let C = this.wf();
            return d.$process_person_profile = C, C && !s && this.kf(`_calculate_event_properties`), d
        }
        xf(e, t = !0, n = !1) {
            if (!this.persistence || !this.wf() || this.Ed && !n) return e;
            let r = this.persistence.get_initial_props(),
                i = this.sessionPropsManager ? .getSetOnceProps(),
                a = G({}, r, i || {}, e || {}),
                o = this.config.sanitize_properties;
            return o && (H.error(Qd), a = o(a, `$set_once`)), t && (this.Ed = !0), O(a) ? void 0 : a
        }
        register(e, t) {
            var n;
            (n = this.persistence) == null || n.register(e, t)
        }
        register_once(e, t, n) {
            var r;
            (r = this.persistence) == null || r.register_once(e, t, n)
        }
        register_for_session(e) {
            var t;
            (t = this.persistence) == null || t.syncCookieProperties(), this.Yd();
            let n = this.sessionPersistence ? .register(e),
                r = this.Ad.size;
            Object.keys(e).forEach(e => this.Ad.add(e)), (n || this.Rd || this.Ad.size !== r) && this.Cf()
        }
        unregister(e) {
            var t;
            (t = this.persistence) == null || t.unregister(e)
        }
        unregister_for_session(e) {
            var t;
            (t = this.sessionPersistence) == null || t.unregister(e), this.Ad.delete(e), this.Cf()
        }
        Tf(e, t) {
            this.register({
                [e]: t
            })
        }
        Wd() {
            this.Ad.forEach(e => {
                var t;
                (t = this.sessionPersistence) == null || t.unregister(e)
            }), this.Ad.clear(), this.Cf()
        }
        Cf() {
            if (this.Rd = !1, !this.Od) return;
            if (this.config.persistence === `memory` || this.sessionPersistence ? .Zi || !Y.qt()) return void Y.zt(this.Od);
            let e = [];
            this.Ad.forEach(t => e.push(t)), e.length > 0 ? this.Rd = !Y.jt(this.Od, e) : Y.zt(this.Od)
        }
        getFeatureFlag(e, t) {
            return this.featureFlags ? .getFeatureFlag(e, t)
        }
        getFeatureFlagPayload(e) {
            return this.featureFlags ? .getFeatureFlagPayload(e)
        }
        getFeatureFlagResult(e, t) {
            return this.featureFlags ? .getFeatureFlagResult(e, t)
        }
        getAllFeatureFlags() {
            return this.featureFlags ? .getAllFeatureFlags() ? ? []
        }
        isFeatureEnabled(e, t) {
            return this.featureFlags ? .isFeatureEnabled(e, t) ? ? t ? .defaultValue
        }
        reloadFeatureFlags() {
            var e;
            (e = this.featureFlags) == null || e.reloadFeatureFlags()
        }
        updateFlags(e, t, n) {
            var r;
            (r = this.featureFlags) == null || r.updateFlags(e, t, n)
        }
        updateEarlyAccessFeatureEnrollment(e, t, n) {
            var r;
            (r = this.featureFlags) == null || r.updateEarlyAccessFeatureEnrollment(e, t, n)
        }
        getEarlyAccessFeatures(e, t = !1, n) {
            return this.featureFlags ? .getEarlyAccessFeatures(e, t, n)
        }
        on(e, t) {
            return this.Vr.on(e, t)
        }
        onFeatureFlags(e) {
            return this.featureFlags ? this.featureFlags.onFeatureFlags(e) : (e([], {}, {
                errorsLoading: !0
            }), () => {})
        }
        onSurveysLoaded(e) {
            return this.surveys ? this.surveys.onSurveysLoaded(e) : (e([], {
                isLoaded: !1,
                error: Xd
            }), () => {})
        }
        onSessionId(e) {
            return this.sessionManager ? .onSessionId(e) ? ? (() => {})
        }
        getSurveys(e, t = !1) {
            this.surveys ? this.surveys.getSurveys(e, t) : e([], {
                isLoaded: !1,
                error: Xd
            })
        }
        getActiveMatchingSurveys(e, t = !1) {
            this.surveys ? this.surveys.getActiveMatchingSurveys(e, t) : e([], {
                isLoaded: !1,
                error: Xd
            })
        }
        onActiveMatchingSurveysChanged(e) {
            return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(e) : (e([], {
                isLoaded: !1,
                error: Xd
            }), () => {})
        }
        renderSurvey(e, t) {
            var n;
            (n = this.surveys) == null || n.renderSurvey(e, t)
        }
        displaySurvey(e, t = Sd) {
            var n;
            (n = this.surveys) == null || n.displaySurvey(e, t)
        }
        cancelPendingSurvey(e) {
            var t;
            (t = this.surveys) == null || t.cancelPendingSurvey(e)
        }
        canRenderSurvey(e) {
            return this.surveys ? .canRenderSurvey(e) ? ? {
                visible: !1,
                disabledReason: Xd
            }
        }
        canRenderSurveyAsync(e, t = !1) {
            return this.surveys ? .canRenderSurveyAsync(e, t) ? ? Promise.resolve({
                visible: !1,
                disabledReason: Xd
            })
        }
        Vd() {
            let e = this.get_distinct_id();
            return P(e) ? isFinite(e) : !(!A(e) || j(e)) && (e === `$posthog_cookieless` ? this.pd() : !Jd(e))
        }
        Zd() {
            let e = this.get_property(`$device_id`);
            return A(e) && !j(e) ? e : void 0
        }
        Mf(e) {
            return !e || j(e) ? (H.critical(`Unique user id has not been set in posthog.identify`), !1) : e === `$posthog_cookieless` ? (H.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !Jd(e) || (H.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(e, t, n) {
            if (!this.__loaded || !this.persistence) return H.uninitializedWarning(`posthog.identify`);
            if (P(e) && (e = e.toString(), H.warn(`The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.`)), !this.Mf(e) || !this.kf(`posthog.identify`)) return;
            this.kd();
            let r = this.get_distinct_id(),
                i = this.persistence.syncCookieProperties() && this.get_distinct_id() !== r,
                a = this.Yd(!1),
                o = this.persistence.Cc(),
                s = !1;
            try {
                let r = this.get_distinct_id();
                this.register({
                    $user_id: e
                }), this.get_property(`$device_id`) || this.register_once({
                    $had_persisted_distinct_id: !0,
                    $device_id: r
                }, ``), e !== r && e !== this.get_property(`__alias`) && (this.unregister(Ua), this.register({
                    distinct_id: e
                }));
                let o = (this.persistence.get_property(`$user_state`) || `anonymous`) === Oo,
                    u = e !== r,
                    d = !u && o;
                var c;
                if (u && !o && ((c = this.sessionRecording) == null || c.discardHeldDataOnStop()), u && o) {
                    var l;
                    let i = this.config.reuseAnonymousId ? {
                        distinct_id: e
                    } : {
                        distinct_id: e,
                        $anon_distinct_id: r
                    };
                    this.persistence.set_property(mo, ko), this.setPersonPropertiesForFlags({
                        $set: t || {},
                        $set_once: n || {}
                    }, !1), this.config.cookieWinsOnConflict && this.persistence.Tc(), this.capture(`$identify`, i, {
                        $set: t || {},
                        $set_once: n || {}
                    }) && (this.jd = md(e, t, n)), (l = this.featureFlags) == null || l.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : r)
                } else if (d) {
                    this.persistence.set_property(mo, ko);
                    let r = t || {},
                        i = n || {};
                    this.setPersonPropertiesForFlags({
                        $set: r,
                        $set_once: i
                    }, !1), this.config.cookieWinsOnConflict && this.persistence.Tc(), this.capture(`$set`, {
                        $set: r,
                        $set_once: i
                    }) && (this.jd = md(e, t, n))
                } else(t || n) && this.setPersonProperties(t, n);
                u || i || a ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(gi)) : d && (t || n) && this.reloadFeatureFlags(), s = !0
            } finally {
                o && this.persistence.Ec(s)
            }
        }
        setPersonProperties(e, t) {
            if (!e && !t || !this.kf(`posthog.setPersonProperties`)) return;
            let n = md(this.get_distinct_id(), e, t);
            this.jd === n ? H.info(`A duplicate setPersonProperties call was made with the same properties. It has been ignored.`) : (this.setPersonPropertiesForFlags({
                $set: e || {},
                $set_once: t || {}
            }, !0), this.capture(`$set`, {
                $set: e || {},
                $set_once: t || {}
            }) && (this.jd = n))
        }
        unsetPersonProperties(e) {
            var t;
            let n = (T(e) ? e : [e]).filter(e => A(e) && e.length > 0);
            n.length !== 0 && this.kf(`posthog.unsetPersonProperties`) && ((t = this.featureFlags) == null || t.unsetPersonPropertiesForFlags(n, !0), this.capture(`$set`, {
                $unset: n
            }), this.jd = null)
        }
        group(e, t, n) {
            var r;
            if (!e || !t) return void H.error(`posthog.group requires a group type and group key`);
            (r = this.persistence) == null || r.syncCookieProperties(), this.Yd();
            let i = this.getGroups(),
                a = i[e] !== t;
            if (a && this.resetGroupPropertiesForFlags(e), this.register({
                    $groups: V(V({}, i), {}, {
                        [e]: t
                    })
                }), (a || n) && this.wf()) {
                let r = {
                    $group_type: e,
                    $group_key: t
                };
                n && (r.$group_set = n), this.capture(Fo, r)
            }
            n && this.setGroupPropertiesForFlags({
                [e]: n
            }), a && !n && this.reloadFeatureFlags()
        }
        resetGroups() {
            this.register({
                $groups: {}
            }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(e, t = !0) {
            var n;
            (n = this.featureFlags) == null || n.setPersonPropertiesForFlags(e, t)
        }
        resetPersonPropertiesForFlags(e = !0) {
            var t;
            (t = this.featureFlags) == null || t.resetPersonPropertiesForFlags(e)
        }
        setGroupPropertiesForFlags(e, t = !0) {
            var n;
            this.kf(`posthog.setGroupPropertiesForFlags`) && ((n = this.featureFlags) == null || n.setGroupPropertiesForFlags(e, t))
        }
        resetGroupPropertiesForFlags(e) {
            var t;
            (t = this.featureFlags) == null || t.resetGroupPropertiesForFlags(e)
        }
        reset(e) {
            let t = F(e) ? e : e ? .resetDeviceID,
                n = F(e) || e == null ? void 0 : e.bootstrap;
            this.If(t, !1, n)
        }
        If(e, t = !1, n) {
            var r, i, a, o, s, c;
            if (H.info(`reset`), !this.__loaded) return H.uninitializedWarning(`posthog.reset`);
            let l = n ? .sessionID;
            this.config.bootstrap = n || this.yd ? .bootstrap || {}, (r = this.featureFlags) == null || (i = r.updateConfig) == null || i.call(r, this.config, this.ih());
            let u = this.get_property(Va),
                d = this.get_property(Ha),
                f = this.get_property(fa);
            (a = this.sessionRecording) == null || a.flushBeforeIdentityReset();
            let p = this.is_capturing();
            (o = this.exceptionObserver) == null || o.reset(), t || this.consent.reset(), t || !p || this.is_capturing() || console.warn(`[PostHog.js]`, "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
            let m = (s = this.persistence) == null || (c = s.Cc) == null ? void 0 : c.call(s),
                h = this.Sd;
            this.Sd = h || t;
            let g = !1;
            try {
                var _, v, y, b, x, S, C, w, T, E, D, O;
                if ((_ = this.persistence) == null || _.clear(), (v = this.sessionPersistence) == null || v.clear(), this.Ad.clear(), this.Cf(), k(f) || (E = this.persistence) == null || E.register({
                        $session_recording_remote_config: f
                    }), (y = this.surveys) == null || y.reset(), (b = this.featureFlags) == null || b.reset(), (x = this.conversations) == null || x.reset(), (S = this.logs) == null || S.reset(), (C = this.metrics) == null || C.reset(), (w = this.persistence) == null || w.set_property(`$user_state`, `anonymous`), (T = this.sessionManager) == null || T.resetSessionId(), this.jd = null, this.config.cookieless_mode === `always`) this.register_once({
                    distinct_id: So,
                    $device_id: null
                }, ``);
                else {
                    let t = this.config.get_device_id(Zo());
                    this.register_once({
                        distinct_id: t,
                        $device_id: e ? t : u
                    }, ``), e || k(d) || this.register({
                        [Ha]: d
                    })
                }
                if (this.register({
                        $last_posthog_reset: new Date().toISOString()
                    }, 1), n && (n.distinctID && !this.pd() && ((O = this.persistence) == null || O.set_property(`$user_state`, n.isIdentifiedID ? `identified` : `anonymous`), this.register({
                        distinct_id: n.distinctID
                    })), (D = this.featureFlags) == null || D.initialize(), !N(l) && !this.sessionManager ? .setBootstrapSessionId(l, !0))) {
                    let e = V({}, n);
                    delete e.sessionID, this.config.bootstrap = e
                }
                delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, g = !0
            } finally {
                var A, j;
                this.Sd = h, m && ((A = this.persistence) == null || (j = A.Ec) == null || j.call(A, g))
            }
            var M;
            this.Qr && ((M = this.conversations) == null || M.onRemoteConfig(this.Qr)), this.reloadFeatureFlags()
        }
        shutdown(e) {
            var t = this;
            return L(function*() {
                if (!t.__loaded) return void H.uninitializedWarning(`posthog.shutdown`);
                t.Id = !0, clearTimeout(t.Jd), t.Jd = void 0;
                let e = t.sf;
                t.sf = void 0;
                for (let n of [() => t.sessionRecording ? .dispose(), () => t.logs ? .flushLogs(`sendBeacon`), () => t.metrics ? .flush(`sendBeacon`), () => t.metrics ? .dispose(), () => t.logs ? .dispose(), () => t.exceptionObserver ? .dispose(), () => t.surveys ? .dispose(), () => t.autocapture ? .dispose(), () => t.webVitalsAutocapture ? .dispose(), () => e ? .(), () => t.zd ? .unload(), () => t.Ud ? .unload(), () => t.featureFlags ? .destroy(), () => t.persistence ? .destroy(), () => t.sessionPersistence ? .destroy()]) try {
                    let e = n();
                    e && E(e.then) && e.then(void 0, e => {
                        H.error(`Error during shutdown`, e)
                    })
                } catch (e) {
                    H.error(`Error during shutdown`, e)
                }
            })()
        }
        setIdentity(e, t) {
            var n;
            delete this.config.identity_claims, this.config.identity_distinct_id = e, this.config.identity_hash = t, this.alias(e), (n = this.conversations) == null || n.Ef()
        }
        clearIdentity() {
            var e;
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, (e = this.conversations) == null || e.Af()
        }
        get_distinct_id() {
            return this.get_property(`distinct_id`)
        }
        getGroups() {
            return this.get_property(`$groups`) || {}
        }
        get_session_id() {
            return this.sessionManager ? .checkAndGetSessionAndWindowId(!0).sessionId ? ? ``
        }
        get_session_replay_url(e) {
            if (!this.sessionManager) return ``;
            let {
                sessionId: t,
                sessionStartTimestamp: n
            } = this.sessionManager.checkAndGetSessionAndWindowId(!0), r = this.requestRouter.endpointFor(`ui`, `/project/${this.config.token}/replay/${t}`);
            if (e ? .withTimestamp && n) {
                let t = e.timestampLookBack ? ? 10;
                if (!n) return r;
                r += `?t=${Math.max(Math.floor((new Date().getTime()-n)/1e3)-t,0)}`
            }
            return r
        }
        alias(e, t) {
            return e === this.get_property(`$people_distinct_id`) ? (H.critical(`Attempting to create alias for existing People user - aborting.`), -2) : this.kf(`posthog.alias`) ? (k(t) && (t = this.get_distinct_id()), e === t ? (H.warn(`alias matches current distinct_id - skipping api call.`), this.identify(e), -1) : (this.Tf(Ua, e), this.capture(`$create_alias`, {
                alias: e,
                distinct_id: t
            }))) : void 0
        }
        set_config(e) {
            let t = V({}, this.config);
            if (D(e)) {
                var n, r, i, a, o, s, c, l, u, d, f, p, m, h;
                let b = pf(e);
                G(this.config, b);
                let x = this.Cd();
                if (this.persistence) {
                    let e = this.config.persistence === `sessionStorage` || this.config.persistence === `memory`;
                    var g, _;
                    if (e && this.sessionPersistence !== this.persistence && ((g = this.sessionPersistence) == null || g.remove(), (_ = this.sessionPersistence) == null || _.destroy()), this.persistence.update_config(this.config, t, x), e) this.sessionPersistence = this.persistence;
                    else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Vl(V(V({}, this.config), {}, {
                        persistence: `sessionStorage`
                    }), x, !1);
                    else {
                        var v;
                        (v = this.sessionPersistence) == null || v.update_config(V(V({}, this.config), {}, {
                            persistence: `sessionStorage`
                        }), V(V({}, t), {}, {
                            persistence: `sessionStorage`
                        }), x)
                    }
                }
                let S = this.qd(this.config.debug);
                var y;
                F(S) && (this.config.debug = S), F(this.config.debug) && (this.config.debug ? (Ii.DEBUG = !0, J.qt() && J.jt(`ph_debug`, !0), H.info(`set_config`, {
                    config: e,
                    oldConfig: t,
                    newConfig: V({}, this.config)
                })) : (Ii.DEBUG = !1, J.qt() && J.zt(`ph_debug`))), (n = this.featureFlags) == null || (r = n.updateConfig) == null || r.call(n, this.config, this.ih()), (i = this.exceptionObserver) == null || i.onConfigChange(b, t), (a = this.exceptions) == null || a.onConfigChange(), (o = this.metrics) == null || o.onConfigChange(), (s = this.webMCP) == null || s.startIfEnabled(), (c = this.sessionRecording) == null || c.startIfEnabledOrStop(), (l = this.tracingHeaders) == null || l.startIfEnabledOrStop(), (u = this.autocapture) == null || u.startIfEnabled(), (d = this.heatmaps) == null || d.startIfEnabled(), (`capture_pageview` in e || `disable_capture_url_hashes` in e) && ((y = this.historyAutocapture) == null || y.startIfEnabledOrStop()), (f = this.exceptionObserver) == null || f.startIfEnabledOrStop(), (p = this.deadClicksAutocapture) == null || p.startIfEnabledOrStop(), (m = this.surveys) == null || m.loadIfEnabled(), this.xd(), (h = this.externalIntegrations) == null || h.startIfEnabledOrStop(), !t.segment && this.config.segment && this.persistence && qc(this, qd, !1)
            }
        }
        _overrideSDKInfo(e, t) {
            Ii.LIB_NAME = e, Ii.LIB_VERSION = t
        }
        startSessionRecording(e) {
            let t = !0 === e,
                n = {
                    sampling: t || !!e ? .sampling,
                    linked_flag: t || !!e ? .linked_flag,
                    url_trigger: t || !!e ? .url_trigger,
                    event_trigger: t || !!e ? .event_trigger
                };
            var r, i, a, o, s;
            Object.values(n).some(Boolean) && ((r = this.sessionManager) == null || r.checkAndGetSessionAndWindowId(), n.sampling && ((i = this.sessionRecording) == null || i.overrideSampling()), n.linked_flag && ((a = this.sessionRecording) == null || a.overrideLinkedFlag()), n.url_trigger && ((o = this.sessionRecording) == null || o.overrideTrigger(`url`)), n.event_trigger && ((s = this.sessionRecording) == null || s.overrideTrigger(`event`))), this.set_config({
                disable_session_recording: !1
            })
        }
        stopSessionRecording() {
            this.set_config({
                disable_session_recording: !0
            })
        }
        sessionRecordingStarted() {
            return !!this.sessionRecording ? .started
        }
        captureException(e, t) {
            try {
                if (!this.exceptions) return;
                let n = this.exceptions.buildProperties(e, {
                    handled: !0,
                    syntheticException: Error(`PostHog syntheticException`)
                });
                return this.exceptions.sendExceptionEvent(V(V({}, n), t))
            } catch {
                return
            }
        }
        addExceptionStep(e, t) {
            var n;
            (n = this.exceptions) == null || n.addExceptionStep(e, t)
        }
        captureLog(e) {
            var t;
            (t = this.logs) == null || t.captureLog(e)
        }
        get logger() {
            return this.logs ? .logger ? ? t.Rf
        }
        startExceptionAutocapture(e) {
            this.set_config({
                capture_exceptions: e == null || e
            })
        }
        stopExceptionAutocapture() {
            this.set_config({
                capture_exceptions: !1
            })
        }
        loadToolbar(e) {
            var t;
            return (t = this.toolbar ? .loadToolbar(e)) != null && t
        }
        get_property(e) {
            return this.persistence ? .props[e]
        }
        getSessionProperty(e) {
            return this.sessionPersistence ? .props[e]
        }
        toString() {
            let e = this.config.name ? ? cf;
            return e !== cf && (e = `posthog.` + e), e
        }
        _isIdentified() {
            return this.persistence ? .get_property(`$user_state`) === `identified` || this.sessionPersistence ? .get_property(`$user_state`) === `identified`
        }
        wf() {
            var e, t;
            return !(this.config.person_profiles === `never` || this.config.person_profiles === `identified_only` && !this._isIdentified() && O(this.getGroups()) && !((e = this.persistence) != null && (e = e.props) != null && e.__alias) && !((t = this.persistence) != null && (t = t.props) != null && t.$epp))
        }
        hf() {
            return !0 === this.config.capture_pageleave || this.config.capture_pageleave === `if_capture_pageview` && !!this.config.capture_pageview
        }
        createPersonProfile() {
            this.wf() || this.kf(`posthog.createPersonProfile`) && this.setPersonProperties({}, {})
        }
        setInternalOrTestUser() {
            this.kf(`posthog.setInternalOrTestUser`) && this.setPersonProperties({
                $internal_or_test_user: !0
            })
        }
        kf(e) {
            return this.config.person_profiles === `never` ? (H.error(e + ` was called, but process_person is set to "never". This call will be ignored.`), !1) : (this.bd(), this.Tf(xo, !0), !0)
        }
        Cd() {
            if (this.config.cookieless_mode === `always`) return !0;
            let e = this.consent.isOptedOut();
            return this.config.disable_persistence || e && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== `on_reject`)
        }
        xd() {
            let e = this.Cd();
            var t, n, r, i, a, o;
            return this.is_capturing() || ((t = this.logs) == null || t.Of(), (n = this.heatmaps) == null || n.discardPending(), (r = this.sessionRecording) == null || r.discardHeldDataOnStop(), (i = this.exceptionObserver) == null || i.reset()), this.persistence ? .Zi !== e && ((a = this.persistence) == null || a.set_disabled(e)), this.sessionPersistence ? .Zi !== e && ((o = this.sessionPersistence) == null || o.set_disabled(e)), this.Cf(), e
        }
        opt_in_capturing(e) {
            var n, r, i;
            if (this.config.cookieless_mode === `always`) return void H.warn(Yd);
            if (this.pd()) {
                var a, o, s;
                (a = this.sessionRecording) == null || a.dispose({
                    discardBufferedEvents: !0
                }), this.If(!0, !0), (o = this.sessionManager) == null || o.destroy(), (s = this.pageViewManager) == null || s.destroy(), this.sessionManager = new ud(this), this.pageViewManager = new Zc(this), this.persistence && (this.sessionPropsManager = new od(this, this.sessionManager, this.persistence));
                let e = this.config.__extensionClasses ? .sessionRecording ? ? t.__defaultExtensionClasses ? .sessionRecording;
                var c, l;
                e && (this.sessionRecording = this.vd(this.sessionRecording, new e(this)), this.Qr && ((c = this.sessionRecording) == null || (l = c.onRemoteConfig) == null || l.call(c, this.Qr)))
            }
            let u = this.consent.consent === 1;
            var d, f, p;
            u ? this.kd() : (d = this.heatmaps) == null || d.discardPending(), this.consent.optInOut(!0), this.xd(), this.af(), (n = this.sessionRecording) == null || n.startIfEnabledOrStop(), this.config.cookieless_mode == `on_reject` && ((f = this.surveys) == null || f.loadIfEnabled(), (p = this.conversations) == null || p.loadIfEnabled()), u || !k(e ? .captureEventName) && !(e != null && e.captureEventName) || this.capture(e ? .captureEventName ? ? `$opt_in`, e ? .captureProperties, {
                send_instantly: !0
            }), (r = this.persistence) == null || r.syncCookieProperties(), this.Yd(), (i = this.featureFlags) == null || i.sendFlagCallsPendingCapture(), this.config.capture_pageview && this.uf()
        }
        opt_out_capturing() {
            var e;
            this.config.cookieless_mode === `always` ? H.warn(Yd) : ((e = this.exceptionObserver) == null || e.reset(), this.consent.optInOut(!1), this.xd(), this.config.cookieless_mode === `on_reject` && this.$d())
        }
        $d() {
            var e, t, n;
            let r = this.sessionRecording;
            r ? .dispose({
                discardBufferedEvents: !0
            }), (e = this.heatmaps) == null || e.discardPending(), this.get_distinct_id() !== `$posthog_cookieless` && this.If(!0, !0), this.register({
                distinct_id: So,
                $device_id: null
            }), this.dd(r), this.sessionRecording = void 0, (t = this.sessionManager) == null || t.destroy(), (n = this.pageViewManager) == null || n.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this.uf(), this.af()
        }
        has_opted_in_capturing() {
            return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
            return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
            let e = this.consent.consent;
            return e === 1 ? `granted` : e === 0 ? `denied` : `pending`
        }
        is_capturing() {
            return !this.Sd && (this.config.cookieless_mode === `always` || (this.config.cookieless_mode === `on_reject` ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
            this.consent.reset(), this.xd()
        }
        _is_bot() {
            return n ? fd(n, this.config.custom_blocked_useragents) : void 0
        }
        uf() {
            r && (r.visibilityState === `visible` ? this.Dd || (this.Dd = !0, this.capture(Mo, {
                title: r.title
            }, {
                send_instantly: !0
            }), this.Ld && = (r.removeEventListener(xi, this.Ld), null)) : this.Ld || (this.Ld = this.uf.bind(this), K(r, xi, this.Ld)))
        }
        debug(t) {
            !1 === t ? (e ? .console.log(`You've disabled debug mode.`), this.set_config({
                debug: !1
            })) : (e ? .console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
                debug: !0
            }))
        }
        ih() {
            let e = this.yd || {};
            return `advanced_disable_flags` in e ? !!e.advanced_disable_flags : !1 === this.config.advanced_disable_flags ? !0 === this.config.advanced_disable_decide ? (H.warn(`Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version.`), !0) : function(e, t, n, r, i) {
                let a = t in e && !N(e[t]),
                    o = n in e && !N(e[n]);
                return a ? e[t] : !!o && (i && i.warn(`Config field '${n}' is deprecated. Please use '${t}' instead. The old field will be removed in a future major version.`), e[n])
            }(e, `advanced_disable_flags`, `advanced_disable_decide`, 0, H) : !!this.config.advanced_disable_flags
        }
        js(e, t) {
            if (N(this.config.before_send)) return e;
            let n = Object.keys(e.properties ? ? {}).filter(ne),
                r = T(this.config.before_send) ? this.config.before_send : [this.config.before_send],
                i = e;
            for (let n of r) try {
                if (i = n(i), N(i)) {
                    let t = `Event '${e.event}' was rejected in beforeSend function`;
                    return te(e.event) ? H.warn(`${t}. This can cause unexpected behavior.`) : H.info(t), null
                }
                i.properties && !O(i.properties) || H.warn(`Event '${e.event}' has no properties after beforeSend function, this is likely an error.`)
            } catch (n) {
                return H.error(`Error in beforeSend function for event '${e.event}':`, n), t ? .(), null
            }
            for (let t of n)
                if (i.properties && N(i.properties[t])) return H.warn(`Event '${e.event}' had its '${t}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
            return i
        }
        getPageViewId() {
            return this.pageViewManager.Iu ? .pageViewId
        }
        captureTraceFeedback(e, t) {
            this.capture(`$ai_feedback`, {
                $ai_trace_id: String(e),
                $ai_feedback_text: t
            })
        }
        captureTraceMetric(e, t, n) {
            this.capture(`$ai_metric`, {
                $ai_trace_id: String(e),
                $ai_metric_name: t,
                $ai_metric_value: String(n)
            })
        }
        qd(e) {
            let t = F(e) && !e,
                n = J.qt() && J.Bt(`ph_debug`) === `true`;
            return !t && (!!n || e)
        }
    };
hf.__defaultExtensionClasses = {}, hf.Rf = (() => {
        let e = () => {};
        return {
            trace: e,
            debug: e,
            info: e,
            warn: e,
            error: e,
            fatal: e
        }
    })(),
    function(e, t) {
        for (let n = 0; t.length > n; n++) e.prototype[t[n]] = Ro(e.prototype[t[n]])
    }(hf, [`identify`]);
var gf = [`[data-ph-capture-value]`],
    _f = class {
        constructor(e) {
            this._instance = e
        }
        refresh(e) {
            let t = this._instance.config,
                n = D(t.autocapture) ? t.autocapture : void 0;
            e.enabled = !!t.autocapture, e.rageclick = t.rageclick, e.maskAllElementAttributes = t.mask_all_element_attributes, e.maskAllText = t.mask_all_text, e.disableCaptureUrlHashes = t.disable_capture_url_hashes, e.getCurrentUrl = t.get_current_url, e.remoteRequestsDisabled = this._instance.ih(), e.url_allowlist = n ? .url_allowlist, e.url_ignorelist = n ? .url_ignorelist, e.dom_event_allowlist = n ? .dom_event_allowlist, e.element_allowlist = n ? .element_allowlist, e.css_selector_allowlist = n ? .css_selector_allowlist, e.css_selector_ignorelist = n ? .css_selector_ignorelist, e.element_attribute_ignorelist = n ? .element_attribute_ignorelist, e.capture_copied_text = n ? .capture_copied_text, e.capture_value_css_selector_allowlist = n ? .capture_value_css_selector_allowlist ? ? gf
        }
    },
    vf = e => {
        for (; e ? .__rrweb_original__;) e = e.__rrweb_original__;
        return e
    },
    yf = e => E(e) ? e.__posthog_layer__ ? ? e.__rrweb_layer__ : void 0,
    bf = (e, t) => {
        try {
            return e()
        } catch {
            return t
        }
    },
    xf = (e, t) => bf(() => e(t()), void 0),
    Sf = e => bf(() => E(e) && E(e.call), !1),
    Cf = (e, t) => bf(() => {
        e.__POSTHOG_INSTRUMENTED__ = !0, Object.defineProperty(e, "__posthog_layer__", {
            enumerable: !1,
            value: t
        })
    }, void 0),
    wf = (e, t, n, r) => {
        bf(() => {
            delete n.__POSTHOG_INSTRUMENTED__
        }, void 0), bf(() => {
            let i = e[t];
            if (i === n) return void(e[t] = r.next);
            let a = [],
                o = yf(i);
            for (; o && a.indexOf(o) === -1;) {
                if (o.next === n) return void((o.checksNext || Sf(r.next)) && (o.next = r.next));
                a.push(o), o = yf(o.next)
            }
        }, void 0)
    },
    Tf = U(`[ExceptionAutocapture]`),
    Ef, Df = () => {},
    Of = e => {
        if (typeof e == `function`) return e.__posthog_layer__ ? ? e.__rrweb_layer__
    };

function kf(e, t, n) {
    try {
        if (!(t in e)) return Df;
        let r = {
                next: e[t]
            },
            i = n(function(...e) {
                return r.next.apply(this, e)
            });
        return typeof i == `function` && (i.prototype = i.prototype || {}, Object.defineProperties(i, {
            __posthog_wrapped__: {
                enumerable: !1,
                value: !0
            },
            __posthog_layer__: {
                enumerable: !1,
                value: r
            }
        })), e[t] = i, () => {
            if (e[t] === i) return void(e[t] = r.next);
            let n = e[t],
                a = Of(n);
            for (; a;) {
                if (a.next === i) return void(a.next = r.next);
                n = a.next, a = Of(n)
            }
        }
    } catch {
        return Df
    }
}
var Af = U(`[TracingHeaders]`),
    jf = (e, t) => e ? .then ? e.then(t) : t(e),
    Mf = () => typeof window > `u` ? void 0 : window,
    Nf = 9e5,
    Pf = [`CLS`, `FCP`, `INP`, `LCP`],
    Ff = [`INP`, `LCP`],
    If = [`interactionTarget`, `interactionType`, `inputDelay`, `processingDuration`, `presentationDelay`, `loadState`, `target`, `url`, `timeToFirstByte`, `resourceLoadDelay`, `resourceLoadDuration`, `elementRenderDelay`, `largestShiftTarget`, `largestShiftTime`, `largestShiftValue`, `firstByteToFCP`],
    Lf = class {
        constructor(e) {
            this.ft = e, this.name = `webVitalsAutocapture`, this.ar = !1, this.Pf = !1, this.ru = !1, this.Ff = 0, this.Pt = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
            }, this.Df = (e = !1) => {
                var t;
                let n = this.Pt;
                this.xn(), n.metrics.length !== 0 && ((t = this.wa) == null || t.capture(`$web_vitals`, V({
                    $current_url: n.url
                }, n.metrics.reduce((e, t) => V(V({}, e), {}, {
                    [`$web_vitals_${t.name}_event`]: V({}, t),
                    [`$web_vitals_${t.name}_value`]: t.value
                }), {})), e ? {
                    delivery: `unload`
                } : void 0))
            }, this.Lf = e => {
                if (!this.wa || this.ar) return;
                if (this.Pt = this.Pt || {
                        navigationKey: void 0,
                        url: void 0,
                        metrics: [],
                        firstMetricTimestamp: void 0
                    }, N(e ? .name) || N(e ? .value)) return void this.wa.logger.error(`[Web Vitals] Invalid metric received`, e);
                let t = typeof e.navigationURL == `string` ? e.navigationURL : void 0,
                    n = this.Nf(t);
                if (k(n)) return;
                let r = P(e.navigationId) || typeof e.navigationId == `string` ? `navigation:${e.navigationId}` : `url:${n}`;
                if (this.jf && e.value >= this.jf) return void this.wa.logger.error(`[Web Vitals] Ignoring metric with value >= ` + this.jf, e);
                if (this.Pt.navigationKey !== r) {
                    if (this.Df(), this.ar) return;
                    this.qf = setTimeout(this.Df, this.flushToCaptureTimeoutMs)
                }
                k(this.Pt.navigationKey) && (this.Pt.navigationKey = r, this.Pt.url = n), this.Pt.firstMetricTimestamp = k(this.Pt.firstMetricTimestamp) ? Date.now() : this.Pt.firstMetricTimestamp;
                let i = this.wa.session,
                    a = V(V(V({}, e), t ? {
                        navigationURL: n
                    } : {}), {}, {
                        $current_url: n,
                        timestamp: Date.now()
                    });
                if (delete a.entries, D(e.attribution) && this.attributionMetrics.indexOf(e.name) > -1) {
                    let t = {};
                    for (let n of If) {
                        let r = n === `url` && typeof e.attribution[n] == `string` ? this.Nf(e.attribution[n]) : e.attribution[n];
                        k(r) || (t[n] = r)
                    }
                    a.attribution = t
                } else delete a.attribution;
                i != null && i.sessionId && i.windowId && (a.$session_id = i.sessionId, a.$window_id = i.windowId), this.Pt.metrics.push(a), this.Pt.metrics.length === this.allowedMetrics.length && this.Df()
            }, this.In = () => {
                Mf() ? .document.visibilityState === `hidden` && this.Df(!0)
            }, this.Cn = () => this.Df(!0), this.Bf = e => {
                var t;
                if (this.ar || this.ru || !this.isEnabled) return;
                let n, r, i, a, o = !1;
                if (!k(e)) {
                    let t = e.withoutAttribution,
                        s = this.attributionMetrics;
                    o = !k(t), n = s.indexOf(`LCP`) > -1 ? e.onLCP : t ? .onLCP || e.onLCP, r = s.indexOf(`CLS`) > -1 ? e.onCLS : t ? .onCLS || e.onCLS, i = s.indexOf(`FCP`) > -1 ? e.onFCP : t ? .onFCP || e.onFCP, a = s.indexOf(`INP`) > -1 ? e.onINP : t ? .onINP || e.onINP
                }
                if (!(n && r && i && a)) return void((t = this.wa) == null || t.logger.error(`[Web Vitals] callbacks not loaded - not starting`));
                let s = {
                        reportSoftNavs: this.useSoftNavs
                    },
                    c = o && this.attributionMetrics.indexOf(`INP`) > -1 ? V(V({}, s), {}, {
                        includeProcessedEventEntries: !1
                    }) : s;
                if (this.allowedMetrics.indexOf(`LCP`) > -1 && n(this.Lf.bind(this), s), this.allowedMetrics.indexOf(`CLS`) > -1 && r(this.Lf.bind(this), s), this.allowedMetrics.indexOf(`FCP`) > -1 && i(this.Lf.bind(this), s), this.allowedMetrics.indexOf(`INP`) > -1 && a(this.Lf.bind(this), c), this.ar) return;
                let l = Mf();
                K(l ? .document, xi, this.In), K(l, `pagehide`, this.Cn), this.ru = !0
            }
        }
        setup(e) {
            if (!this.ar) return this.wa = e, jf(e.kv.initialize(), () => {
                if (this.ar) return;
                this.Pf = !!e.kv.get(Si);
                let t = this.Ff,
                    n = e.onRemoteConfig(e => this.onRemoteConfig(e));
                this.ar ? n.dispose() : (this.Da = n, this.Ff === t && this.startIfEnabled())
            })
        }
        dispose() {
            var e;
            if (this.ar) return;
            this.ar = !0, (e = this.Da) == null || e.dispose();
            let t = Mf();
            t ? .document.removeEventListener(`visibilitychange`, this.In), t ? .removeEventListener(`pagehide`, this.Cn), this.xn(), this.wa = void 0
        }
        clearPendingMetrics() {
            this.xn()
        }
        get zf() {
            return this.ft.getConfig().capture_performance
        }
        get allowedMetrics() {
            let e = D(this.zf) ? this.zf ? .web_vitals_allowed_metrics : void 0;
            return N(e) ? this.wa ? .kv.get(`$web_vitals_allowed_metrics`) || Pf : e
        }
        get flushToCaptureTimeoutMs() {
            return (D(this.zf) ? this.zf.web_vitals_delayed_flush_ms : void 0) || 5e3
        }
        get attributionMetrics() {
            let e = D(this.zf) ? this.zf.web_vitals_attribution : void 0;
            return F(e) ? e ? Pf : [] : T(e) ? e : Ff
        }
        get useAttribution() {
            return this.attributionMetrics.length > 0
        }
        get useSoftNavs() {
            let e = D(this.zf) ? this.zf.__preview_web_vitals_soft_navs : void 0;
            return e != null && e
        }
        get jf() {
            let e = D(this.zf) && P(this.zf.__web_vitals_max_value) ? this.zf.__web_vitals_max_value : Nf;
            return e > 0 && 6e4 >= e ? Nf : e
        }
        get isEnabled() {
            let e = (typeof location > `u` ? void 0 : location) ? .protocol;
            var t;
            if (e !== `http:` && e !== `https:`) return (t = this.wa) == null || t.logger.info(`[Web Vitals] disabled on non-http/https protocols`), !1;
            let n = D(this.zf) ? this.zf.web_vitals : F(this.zf) ? this.zf : void 0;
            return F(n) ? n : this.Pf
        }
        startIfEnabled() {
            this.wa && !this.ar && this.isEnabled && !this.ru && (this.Ff++, this.wa.logger.info(`[Web Vitals] enabled, starting...`), this.ft.loadObservers(() => this.Hf, this.Bf))
        }
        onRemoteConfig(e) {
            if (!this.wa || this.ar || !e.ok) return;
            let t = e.config;
            if (!(`capturePerformance` in t)) return;
            let n = D(t.capturePerformance) && !!t.capturePerformance.web_vitals,
                r = D(t.capturePerformance) ? t.capturePerformance.web_vitals_allowed_metrics : void 0;
            this.wa.kv.set({
                [Si]: n,
                [Ci]: r
            }), this.Pf = n, this.startIfEnabled()
        }
        get Hf() {
            return this.useSoftNavs ? this.useAttribution ? `web-vitals-with-attribution-soft-navs` : `web-vitals-soft-navs` : this.useAttribution ? `web-vitals-with-attribution` : `web-vitals`
        }
        Nf(e) {
            var t;
            let n = e || Mf() ? .location.href;
            if (!n) return void((t = this.wa) == null || t.logger.error(`[Web Vitals] Could not determine current URL`));
            let r = this.ft.getConfig(),
                i = r.disable_capture_url_hashes ? wt(n) : n,
                a = r.custom_personal_data_properties;
            return cl(i, r.mask_personal_data_properties ? [...sl, ...a || []] : [], il)
        }
        xn() {
            clearTimeout(this.qf), this.qf = void 0, this.Pt = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
            }
        }
    },
    Rf = U(`[SessionRecording]`),
    zf = [Eo, Do, Sa, Ca, wa, Ta, Ea, Da, Oa];

function Bf(e, t) {
    return t.some(t => function(e, t) {
        let n = t.split(`*`);
        if (n.length === 1) return e === t;
        let r = n[0],
            i = n[n.length - 1];
        if (r.length + i.length > e.length || e.slice(0, r.length) !== r) return !1;
        let a = e.length - i.length;
        if (e.slice(a) !== i) return !1;
        let o = r.length;
        for (let t = 1; n.length - 1 > t; t++) {
            let r = n[t],
                i = e.indexOf(r, o);
            if (i === -1 || i + r.length > a) return !1;
            o = i + r.length
        }
        return !0
    }(e, t))
}
var Vf = [`$current_url`, `$pathname`, `$referrer`, `$referring_domain`, `$session_entry_url`, `$session_entry_pathname`, `$session_entry_referrer`, `$session_entry_referring_domain`],
    Hf = U(`[Heatmaps]`);

function Uf(e) {
    return D(e) && `clientX` in e && `clientY` in e && P(e.clientX) && P(e.clientY)
}

function Wf(e) {
    return T(e) && e.every(e => A(e) && e.length > 0)
}
var Gf = U(`[Product Tours]`),
    Kf = e => !e.config.disable_product_tours && !!e.persistence ? .get_property($a),
    qf = [`$set_once`, `$set`],
    Jf = U(`[SiteApps]`),
    Yf = `Error while initializing PostHog app with config id `;

function Xf(e, t, n) {
    if (N(e)) return !1;
    switch (n) {
        case `exact`:
            return e === t;
        case `contains`:
            {
                let n = t.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`).replace(/_/g, `.`).replace(/%/g, `.*`);
                return new RegExp(n, `i`).test(e)
            }
        case `regex`:
            return Qi(e, t);
        default:
            return !1
    }
}
var Zf = class {
        constructor(e) {
            this.mr = e, this.ml = new Set, this.yl = new Set, this.bl = new sd, this._l = (e, t) => this.wl(e, t) && this.kl(e, t) && this.Sl(e, t) && this.xl(e, t), this.wl = (e, t) => !t ? .event || e ? .event === t ? .event
        }
        init() {
            k(this.mr ? .subscribeCapture) || (this.$l = this.mr ? .subscribeCapture((e, t) => {
                this.on(e, t)
            }))
        }
        dispose() {
            var e, t, n;
            (e = this.$l) == null || e.call(this), this.$l = void 0, (t = this.mr) == null || (n = t.setElementSelectors) == null || n.call(t, new Set, this), this.bl = new sd
        }
        register(e) {
            if (!k(this.mr ? .subscribeCapture) && (e.forEach(e => {
                    var t;
                    this.ml.add(e), (t = e.steps) == null || t.forEach(e => {
                        this.yl.add(e ? .event || ``)
                    })
                }), this.mr ? .setElementSelectors)) {
                let e = new Set;
                this.ml.forEach(t => {
                    var n;
                    (n = t.steps) == null || n.forEach(t => {
                        t != null && t.selector && e.add(t.selector)
                    })
                }), this.mr.setElementSelectors(e, this)
            }
        }
        replace(e) {
            this.ml.clear(), this.yl.clear(), this.register(e)
        }
        on(e, t) {
            t != null && e.length != 0 && (this.yl.has(e) || this.yl.has(t.event)) && this.ml.forEach(e => {
                this.Cl(t, e) && this.bl.emit(`actionCaptured`, e.name)
            })
        }
        Tl(e) {
            this.onAction(`actionCaptured`, t => e(t))
        }
        Cl(e, t) {
            if (t ? .steps == null) return !1;
            for (let n of t.steps)
                if (this._l(e, n)) return !0;
            return !1
        }
        onAction(e, t) {
            return this.bl.on(e, t)
        }
        kl(e, t) {
            if (t ? .url) {
                var n;
                let a = e == null || (n = e.properties) == null ? void 0 : n.$current_url;
                if (!e ? .properties || !(`$current_url` in e.properties)) try {
                    var r, i;
                    a = (r = this.mr) == null || (i = r.getActionUrl) == null ? void 0 : i.call(r)
                } catch {
                    return !1
                }
                if (!a || typeof a != `string` || !Xf(a, t.url, t.url_matching || `contains`)) return !1
            }
            return !0
        }
        Sl(e, t) {
            return !!this.Ml(e, t) && !!this.Il(e, t) && !!this.El(e, t)
        }
        Ml(e, t) {
            var n;
            if (!t ? .href) return !0;
            let r = this.Al(e);
            if (r.length > 0) return r.some(e => Xf(e.href, t.href, t.href_matching || `exact`));
            let i = (e == null || (n = e.properties) == null ? void 0 : n.$elements_chain) || ``;
            return !!i && Xf(function(e) {
                let t = e.match(/(?::|")href="(.*?)"/);
                return t ? t[1] : ``
            }(i), t.href, t.href_matching || `exact`)
        }
        Il(e, t) {
            var n;
            if (!t ? .text) return !0;
            let r = this.Al(e);
            if (r.length > 0) return r.some(e => Xf(e.text, t.text, t.text_matching || `exact`) || Xf(e.$el_text, t.text, t.text_matching || `exact`));
            let i = (e == null || (n = e.properties) == null ? void 0 : n.$elements_chain) || ``;
            return !!i && (a = function(e) {
                let t = [],
                    n = /(?::|")text="(.*?)"/g,
                    r;
                for (; !N(r = n.exec(e));) t.includes(r[1]) || t.push(r[1]);
                return t
            }(i), o = t.text, s = t.text_matching || `exact`, a.some(e => Xf(e, o, s)));
            var a, o, s
        }
        El(e, t) {
            var n, r;
            if (!t ? .selector || (e == null || (n = e.properties) == null ? void 0 : n.$element_selectors) ? .includes(t.selector)) return !0;
            let i = (e == null || (r = e.properties) == null ? void 0 : r.$elements_chain) || ``;
            if (t.selector_regex && i) try {
                return new RegExp(t.selector_regex).test(i)
            } catch {}
            return !1
        }
        Al(e) {
            var t;
            return (e == null || (t = e.properties) == null ? void 0 : t.$elements) == null ? [] : e ? .properties.$elements
        }
        xl(e, t) {
            return !t ? .properties || t.properties.length === 0 || ta(t.properties.reduce((e, t) => {
                let n = T(t.value) ? t.value.map(String) : t.value == null ? [] : [String(t.value)];
                return e[t.key] = {
                    values: n,
                    operator: t.operator || `exact`
                }, e
            }, {}), e ? .properties)
        }
    },
    Qf = class {
        constructor(e, t) {
            this.Rl = t, this.Ol = [], this.mr = e, this.Pl = new Map, this.Fl = new Map, this.Dl = new Map
        }
        Ll() {
            var e;
            this.Nl = (e = this.mr).subscribeSession ? .call(e, e => this.jl(e))
        }
        ql(e) {
            return !1
        }
        Bl() {
            return null
        }
        zl(e) {}
        Hl() {}
        Ul(e, t) {
            return !!e && ta(e.propertyFilters, t ? .properties)
        }
        Wl(e, t) {
            let n = new Map;
            return e.forEach(e => {
                var r;
                (r = e.conditions) == null || (r = r[t]) == null || (r = r.values) == null || r.forEach(t => {
                    if (t ? .name) {
                        let r = n.get(t.name) || [];
                        r.push(e.id), n.set(t.name, r)
                    }
                })
            }), n
        }
        Vl(e, t, n) {
            let r = (n === Ul.Activation ? this.Pl : this.Fl).get(e),
                i = [];
            return this.Gl(e => {
                i = e.filter(e => r ? .includes(e.id))
            }), i.filter(r => {
                var i;
                let a = (i = r.conditions) == null || (i = i[n]) == null || (i = i.values) == null ? void 0 : i.find(t => t.name === e);
                return this.Ul(a, t)
            })
        }
        register(e) {
            this.Jl(e, !1)
        }
        replace(e) {
            this.Jl(e, !0)
        }
        Jl(e, t) {
            k(this.mr.subscribeCapture) || (this.Ql(e, t), this.Zl(e, t))
        }
        Zl(e, t) {
            let n = e.filter(e => {
                var t;
                return (t = e.conditions) == null || (t = t.actions) == null || (t = t.values) == null ? void 0 : t.length
            });
            var r;
            if (t && this.Dl.clear(), n.length === 0) return void(t && ((r = this.Kl) == null || r.replace([])));
            this.Kl || (this.Kl = new Zf(this.mr), this.Kl.init(), this.Kl.Tl(e => this.onAction(e)));
            let i = [];
            n.forEach(e => {
                var t;
                (t = e.conditions) == null || (t = t.actions) == null || t.values.forEach(t => {
                    if (i.push(t), t.name) {
                        let n = this.Dl.get(t.name) ? ? [];
                        n.includes(e.id) || n.push(e.id), this.Dl.set(t.name, n)
                    }
                })
            }), t ? this.Kl.replace(i) : this.Kl.register(i)
        }
        Yl(e, t) {
            t.forEach((t, n) => {
                let r = e.get(n) ? ? [];
                t.forEach(e => {
                    r.includes(e) || r.push(e)
                }), e.set(n, r)
            })
        }
        Ql(e, t) {
            var n;
            let r = e.filter(e => {
                    var t;
                    return e.conditions ? .events && ((t = e.conditions) == null || (t = t.events) == null || (t = t.values) == null ? void 0 : t.length) > 0
                }),
                i = e.filter(e => {
                    var t;
                    return e.conditions ? .cancelEvents && ((t = e.conditions) == null || (t = t.cancelEvents) == null || (t = t.values) == null ? void 0 : t.length) > 0
                }),
                a = this.Wl(e, Ul.Activation),
                o = this.Wl(e, Ul.Cancellation);
            t ? (this.Pl = a, this.Fl = o) : (this.Yl(this.Pl, a), this.Yl(this.Fl, o)), (r.length !== 0 || i.length !== 0 || e.some(e => {
                var t;
                return (t = e.conditions) == null || (t = t.actions) == null || (t = t.values) == null ? void 0 : t.length
            })) && (this.$l ? ? = (n = this.mr).subscribeCapture ? .call(n, (e, t) => {
                this.onEvent(e, t)
            }))
        }
        onEvent(e, t) {
            var n, r;
            let i = this.Xl(),
                a = (t == null || (n = t.properties) == null ? void 0 : n.$survey_id) || (t == null || (r = t.properties) == null ? void 0 : r.$product_tour_id);
            if (a && this.getActivatedIds().includes(a)) {
                let n = this.ta(e, a, t);
                if (n === `consume`) return i.info(`event consumed activated item, removing it`, {
                    event: e,
                    itemId: a
                }), void this.ea([a]);
                if (n === `persist`) return i.info(`shown item promoted to persisted activation`, {
                    event: e,
                    itemId: a
                }), this.ia(a), void this.na([a])
            }
            if (this.Fl.has(e)) {
                let n = this.Vl(e, t, Ul.Cancellation);
                n.length > 0 && (i.info(`cancel event matched, cancelling items`, {
                    event: e,
                    itemsToCancel: n.map(e => e.id)
                }), this.ea(n.map(e => e.id)), n.forEach(e => this.sa(e.id)))
            }
            if (!this.Pl.has(e)) return;
            i.info(`event name matched`, {
                event: e,
                eventPayload: t,
                items: this.Pl.get(e)
            });
            let o = this.Vl(e, t, Ul.Activation);
            this.ra(o.map(e => e.id))
        }
        onAction(e) {
            this.Dl.has(e) && this.ra(this.Dl.get(e) || [])
        }
        ra(e) {
            if (e.length === 0) return;
            let t = !!this.mr.getSessionId(),
                n = [];
            for (let r of e) t && this.ql(r) ? this.ia(r) && this.oa(r) : n.push(r);
            n.length > 0 && (this.Ol = [...new Set([...this.Ol, ...n])]), this.Xl().info(`updating activated items`, {
                activatedItems: this.getActivatedIds()
            }), this.la()
        }
        ia(e) {
            this.Ol = this.Ol.filter(t => t !== e);
            let t = this.aa();
            return !t.includes(e) && (this.ua([...t, e]), this.ca(), !0)
        }
        ea(e) {
            let t = new Set(e);
            this.Ol = this.Ol.filter(e => !t.has(e));
            let n = this.ha(),
                r = n.filter(e => !t.has(e));
            r.length !== n.length && (this.ua(r), r.length === 0 && this.da()), this.na(e), this.la()
        }
        la() {
            try {
                var e;
                (e = this.Rl) == null || e.call(this)
            } catch (e) {
                this.Xl().error(`Error while handling activated items change`, e)
            }
        }
        fa() {
            let e = this.Bl();
            if (!e) return {};
            let t = this.mr.getProperty(e);
            return t && typeof t == `object` ? t : {}
        }
        oa(e) {
            if (!this.Bl()) return;
            let t = this.fa();
            this.zl(V(V({}, t), {}, {
                [e]: Date.now()
            }))
        }
        na(e) {
            if (!this.Bl()) return;
            let t = this.fa(),
                n = {},
                r = !1;
            for (let [i, a] of Object.entries(t)) e.includes(i) ? r = !0 : n[i] = a;
            r && (O(n) ? this.Hl() : this.zl(n))
        }
        va() {
            this.Bl() && this.Hl()
        }
        getActivationTimestamp(e) {
            if (!this.aa().includes(e)) return;
            let t = this.fa()[e];
            return P(t) ? t : void 0
        }
        ha() {
            let e = this.pa();
            return this.mr.getProperty(e) || []
        }
        aa() {
            let e = this.ha();
            if (e.length === 0) return [];
            let t = this.mr.getProperty(this.ga()),
                n = this.mr.getSessionId();
            return n && t === n ? e : []
        }
        ca() {
            let e = this.mr.getSessionId();
            e && this.ma(e)
        }
        da() {
            this.ya()
        }
        jl(e) {
            let t = this.mr.getProperty(this.ga());
            if (t && t !== e) {
                let e = this.ha(),
                    t = this.fa();
                e.length > 0 && (this.ua([]), e.filter(e => P(t[e])).forEach(e => this.sa(e))), this.da(), this.va(), e.length > 0 && this.la()
            }
        }
        getActivatedIds() {
            return [...new Set([...this.aa(), ...this.Ol])].filter(e => !this.ba(e))
        }
        dispose() {
            var e, t, n;
            (e = this.Nl) == null || e.call(this), this.Nl = void 0, (t = this.$l) == null || t.call(this), this.$l = void 0, (n = this.Kl) == null || n.dispose(), this.Kl = void 0
        }
        reset() {
            this.Ol = [], this.ha().length > 0 && this.ua([]), this.da(), this.va(), this.la()
        }
        getEventToItemsMap() {
            return this.Pl
        }
        _a() {
            return this.Kl
        }
    },
    $f = class extends Qf {
        constructor(e, t, n, r) {
            super({
                subscribeCapture(t) {
                    let n = e.onEvent(e => t(e.event, e));
                    return () => n.dispose()
                },
                subscribeSession(t) {
                    let n = e.onSession(t);
                    return () => n.dispose()
                },
                getSessionId() {
                    return e.session ? .sessionId
                },
                getProperty: t => e.kv.get(t),
                getActionUrl: n ? .getActionUrl,
                setElementSelectors: n ? .setElementSelectors ? ? ((t, n) => e.getExtension(`autocapture`) ? .setElementSelectors(t, n))
            }, r), this.wa = e, this.ka = t, this.Ll()
        }
        pa() {
            return Ia
        }
        ga() {
            return La
        }
        Bl() {
            return Ra
        }
        zl(e) {
            this.wa.kv.set({
                [Ra]: e
            })
        }
        Hl() {
            this.wa.kv.remove(Ra)
        }
        ql(e) {
            var t;
            let n;
            this.Gl(t => {
                n = t.find(t => t.id === e)
            });
            let r = n == null || (t = n.appearance) == null ? void 0 : t.surveyPopupDelaySeconds;
            return P(r) && r > 0
        }
        Sa() {
            return Gl.SHOWN
        }
        Gl(e) {
            this.ka.getSurveys(e)
        }
        sa(e) {
            this.ka.cancelPendingSurvey(e)
        }
        Xl() {
            return Z
        }
        ua(e) {
            this.wa.kv.set({
                [Ia]: e
            })
        }
        ma(e) {
            this.wa.kv.set({
                [La]: e
            })
        }
        ya() {
            this.wa.kv.remove(La)
        }
        ba() {
            return !1
        }
        ta(e, t, n) {
            var r;
            if (e === Gl.SENT && !1 === (n == null || (r = n.properties) == null ? void 0 : r.$survey_completed)) return `ignore`;
            let i;
            return this.Gl(e => {
                i = e.find(e => e.id === t)
            }), !i || function(e) {
                var t;
                return Ri(e) && !!((t = e.conditions) != null && (t = t.events) != null && t.repeatedActivation) || e.schedule === `always`
            }(i) ? e === Gl.SHOWN ? `consume` : `ignore` : e === Gl.SHOWN ? `persist` : e === Gl.DISMISSED || e === Gl.SENT ? `consume` : `ignore`
        }
        getSurveys() {
            return this.getActivatedIds()
        }
        getEventToSurveys() {
            return this.getEventToItemsMap()
        }
    },
    ep = `SDK is not enabled or survey functionality is not yet loaded`,
    tp = `Disabled. Not loading surveys.`,
    np = class {
        constructor(e) {
            this.xa = e, this.name = `surveys`, this._surveyEventReceiver = null, this._surveyManager = null, this.$a = !1, this.Ca = !1, this.Ta = [], this.Ma = [], this.Ia = null, this.Ea = null, this.ar = !1, this.Aa = new Set, this.onRemoteConfig = e => {
                if (this.ar || this.bo.disableSurveys) return;
                if (!e.ok) return this.Ca = !0, this.Ra({
                    isLoaded: !1,
                    error: `Remote config unavailable. Not loading surveys.`
                }), Z.warn(`Remote config unavailable. Not loading surveys.`);
                let t = e.config.surveys;
                if (N(t)) return Z.warn(`Flags not loaded yet. Not loading surveys.`);
                this.Oa = F(t) ? t : t.length > 0, Z.info(`flags response received, isSurveysEnabled: ${this.Oa}`), this.loadIfEnabled()
            }, this.Ra = e => {
                this.Ma.slice().forEach(t => this.Pa(t, e))
            }
        }
        setup(e) {
            if (!this.ar) return this.Fa = e, jf(e.kv.initialize(), () => {
                if (this.Fa !== e || this.ar) return;
                this.Fa = void 0, this.wa = e;
                let t = e.onRemoteConfig(this.onRemoteConfig);
                this.ar ? t.dispose() : (this.Da = t, this.loadIfEnabled())
            })
        }
        dispose() {
            var e, t, n, r, i;
            this.ar || (this.ar = !0, this.Fa = void 0, this.wa = void 0, (e = this.Da) == null || e.dispose(), this.Da = void 0, (t = this._surveyEventReceiver) == null || t.dispose(), this._surveyEventReceiver = null, (n = this._surveyManager) == null || (r = n.dispose) == null || r.call(n), this._surveyManager = null, this.Ta = [], this.Ma.forEach(e => {
                e.active = !1
            }), this.Ma = [], (i = this.La) == null || i.call(this), this.La = void 0, this.Ia = null, this.Aa.forEach(e => clearTimeout(e)), this.Aa.clear())
        }
        get bo() {
            return this.xa.get()
        }
        getRenderContext() {
            if (!this.wa) return;
            let e = this;
            return {
                client: this.wa,
                get config() {
                    return e.bo
                },
                surveys: e
            }
        }
        initialize() {
            this.loadIfEnabled()
        }
        reset() {
            var e, t;
            (e = this._surveyManager) == null || (t = e.clearInMemoryInProgressSurveyState) == null || t.call(e);
            try {
                var n;
                (n = this._surveyEventReceiver) == null || n.reset(), localStorage.removeItem(`lastSeenSurveyDate`);
                let e = [];
                for (let t = 0; t < localStorage.length; t++) {
                    let n = localStorage.key(t);
                    (n != null && n.startsWith(`seenSurvey_`) || n != null && n.startsWith(`inProgressSurvey_`)) && e.push(n)
                }
                e.forEach(e => localStorage.removeItem(e))
            } catch {}
            this.Ra()
        }
        loadIfEnabled() {
            if (this.ar || !this.wa) return;
            let e = this.bo;
            if (this._surveyManager) return;
            if (this.$a) return void Z.info(`Already initializing surveys, skipping...`);
            if (e.disableSurveys) return void Z.info(tp);
            if (e.cookielessMode && this.wa.isOptedOut) return void Z.info(`Not loading surveys in cookieless mode without consent.`);
            let t = this.xa.getExtensions();
            if (!t) return void this.Na(`PostHog Extensions not found.`);
            if (k(this.Oa) && !e.advancedEnableSurveys) return;
            let n = this.Oa || e.advancedEnableSurveys;
            this.$a = !0, this.Ca = !1;
            try {
                let e = t.generateSurveys;
                if (e) return this.ja(e, n), void(this.$a = !1);
                let r = t.loadExternalDependency;
                if (!r) return this.Na(Fa), void(this.$a = !1);
                r(e => {
                    try {
                        if (this.ar) return;
                        let t = this.xa.getExtensions();
                        e || !t ? .generateSurveys ? this.Na(`Could not load surveys script`, e) : this.ja(t.generateSurveys, n)
                    } finally {
                        this.$a = !1
                    }
                })
            } catch (e) {
                throw this.$a = !1, this.Na(`Error initializing surveys`, e), e
            }
        }
        ja(e, t) {
            if (this.ar) return;
            this._surveyManager = e(t), this._surveyEventReceiver = this.qa(this.wa, this.Ra);
            let n = this.wa ? .kv.get(Na);
            n && this.Ba(n), Z.info(`Surveys loaded successfully`), this.za(), this.Ra(), this.Ha({
                isLoaded: !0
            })
        }
        qa(e, t) {
            return new $f(e, this, void 0, t)
        }
        Na(e, t) {
            this.Ca = !0, Z.error(e, t), this.Ra({
                isLoaded: !1,
                error: e
            }), this.Ha({
                isLoaded: !1,
                error: e
            })
        }
        onSurveysLoaded(e) {
            return this.Ta.push(e), this._surveyManager && this.Ha({
                isLoaded: !0
            }), () => {
                this.Ta = this.Ta.filter(t => t !== e)
            }
        }
        getSurveys(e, t = !1) {
            if (this.ar) return;
            let n = this.wa;
            if (!n) return e([], {
                isLoaded: !1,
                error: ep
            });
            if (this.bo.disableSurveys) return Z.info(tp), e([]);
            let r = n.kv.get(Na);
            if (r && !t) return e(r, {
                isLoaded: !0
            }), void(this.Ua() && this.getSurveys(() => {}, !0));
            if (this.Ia) return void this.Ia.then(({
                surveys: t,
                context: n
            }) => {
                this.ar || e(t, n)
            }).catch(e => Z.error(`Error in survey callback`, e));
            let i = n.sendRequest(`/api/surveys/`, {
                method: `GET`,
                query: {
                    token: n.projectToken
                },
                sentAt: `query`,
                timeoutMs: this.bo.requestTimeoutMs
            }).then(e => {
                try {
                    return this.Wa(n, e)
                } catch (e) {
                    return Z.error(`Error processing surveys response`, e), this.Wa(n, {
                        statusCode: 0,
                        error: e
                    })
                }
            }, e => this.Wa(n, {
                statusCode: 0,
                error: e
            }));
            this.Ia = i;
            let a = () => {
                this.Ia === i && (this.Ia = null)
            };
            i.then(t => {
                a(), this.ar || (this.Ra(t.context), e(t.surveys, t.context))
            }, a).catch(e => Z.error(`Error in survey callback`, e))
        }
        Wa(e, t) {
            if (this.ar) return {
                surveys: [],
                context: {
                    isLoaded: !1,
                    error: ep
                }
            };
            let n = t.statusCode;
            if (n !== 200 || !t.json) {
                let e = `Surveys API could not be loaded, status: ${n}`;
                return n === 0 ? t.error || Z.warn(e) : Z.error(e), this.Ea = Date.now(), {
                    surveys: [],
                    context: {
                        isLoaded: !1,
                        error: e
                    }
                }
            }
            this.Ea = null;
            let r = t.json.surveys || [];
            return e.kv.set({
                [Na]: r,
                [Pa]: Date.now()
            }), this.Ba(r), {
                surveys: r,
                context: {
                    isLoaded: !0
                }
            }
        }
        Ba(e) {
            let t = e.filter(e => function(e) {
                return !(!e.start_date || e.end_date)
            }(e) && (Ri(e) || function(e) {
                var t;
                return !!((t = e.conditions) != null && (t = t.actions) != null && (t = t.values) != null && t.length)
            }(e)));
            this.Va(t)
        }
        Va(e) {
            var t;
            (t = this._surveyEventReceiver) == null || t.replace(e)
        }
        Ua() {
            return this.Ga() && !this.Ia && !this.Ja()
        }
        Ga() {
            let e = this.wa ? .kv.get(Pa);
            return P(e) && Date.now() - e > 3e5
        }
        Ja() {
            return P(this.Ea) && 3e5 > Date.now() - this.Ea
        }
        markSurveyAsSeen(e, t) {
            bd({
                id: e,
                current_iteration: t ? .iteration ? ? null
            });
            try {
                localStorage.setItem(`lastSeenSurveyDate`, new Date().toISOString())
            } catch {}
            this.Ra()
        }
        Ha(e) {
            for (let t of this.Ta) {
                if (this.ar) return;
                try {
                    e.isLoaded ? this.getSurveys(t) : t([], e)
                } catch (e) {
                    Z.error(`Error in survey callback`, e)
                }
            }
        }
        getActiveMatchingSurveys(e, t = !1) {
            if (!N(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(e, t);
            Z.warn(`init was not called`)
        }
        onActiveMatchingSurveysChanged(e) {
            if (this.ar) return () => {};
            let t = {
                callback: e,
                active: !0,
                revision: 0
            };
            this.Ma.push(t), this.za();
            let n = this.wa ? .kv.get(Na);
            return this.bo.disableSurveys || !this._surveyManager && this.Ca && !this.$a || !n && !N(this.Ea) && !this.Ia ? this.Pa(t, {
                isLoaded: !1
            }) : this._surveyManager && this.Pa(t), () => {
                var e;
                t.active = !1, this.Ma = this.Ma.filter(e => e !== t), this.Ma.length === 0 && ((e = this.La) == null || e.call(this), this.La = void 0)
            }
        }
        za() {
            var e;
            this._surveyManager && this.Ma.length > 0 && (this.La ? ? = (e = this.xa).onMatchingConditionsChanged ? .call(e, this.Ra))
        }
        Pa(e, t) {
            if (this.ar || !e.active) return;
            let n = ++e.revision,
                r = r => {
                    if (!this.ar && e.active && n === e.revision) try {
                        let n = t ? ? {
                                isLoaded: !0
                            },
                            i = JSON.stringify([r, n]);
                        if (i === e.lastResult) return;
                        e.lastResult = i, e.callback(r, n)
                    } catch (e) {
                        Z.error(`Error in active matching surveys callback`, e)
                    }
                };
            try {
                t && !t.isLoaded ? r([]) : this.getActiveMatchingSurveys(r)
            } catch (e) {
                Z.error(`Error in active matching surveys callback`, e)
            }
        }
        Qa(e) {
            let t = null;
            return this.getSurveys(n => {
                t = n.find(t => t.id === e) ? ? null
            }), t
        }
        Za(e) {
            if (N(this._surveyManager)) return {
                eligible: !1,
                reason: ep
            };
            let t = typeof e == `string` ? this.Qa(e) : e;
            return t ? this._surveyManager.checkSurveyEligibility(t) : {
                eligible: !1,
                reason: `Survey not found`
            }
        }
        Ka(e) {
            if (!this.wa ? .canCapture) return {
                eligible: !1,
                reason: `PostHog is not capturing, so a survey response cannot be recorded`
            };
            if (N(this._surveyManager)) return {
                eligible: !1,
                reason: ep
            };
            let t = typeof e == `string` ? this.Qa(e) : e;
            return t ? this._surveyManager.checkSurveyRenderability(t) : {
                eligible: !1,
                reason: `Survey not found`
            }
        }
        canRenderSurvey(e) {
            if (N(this._surveyManager)) return Z.warn(`init was not called`), {
                visible: !1,
                disabledReason: ep
            };
            let t = this.Ka(e);
            return {
                visible: t.eligible,
                disabledReason: t.reason
            }
        }
        canRenderSurveyAsync(e, t) {
            return N(this._surveyManager) ? (Z.warn(`init was not called`), Promise.resolve({
                visible: !1,
                disabledReason: ep
            })) : new Promise(n => {
                this.getSurveys(t => {
                    let r = t.find(t => t.id === e) ? ? null;
                    if (r) {
                        let e = this.Ka(r);
                        n({
                            visible: e.eligible,
                            disabledReason: e.reason
                        })
                    } else n({
                        visible: !1,
                        disabledReason: `Survey not found`
                    })
                }, t)
            })
        }
        renderSurvey(e, t, n) {
            if (!this.wa ? .canCapture) return;
            if (N(this._surveyManager)) return void Z.warn(`init was not called`);
            let r = typeof e == `string` ? this.Qa(e) : e;
            if (!r ? .id) return void Z.warn(`Survey not found`);
            if (!xd.includes(r.type)) return void Z.warn(`Surveys of type ${r.type} cannot be rendered in the app`);
            let i = (typeof document > `u` ? void 0 : document) ? .querySelector(t);
            if (i) {
                if (r.appearance ? .surveyPopupDelaySeconds) {
                    Z.info(`Rendering survey ${r.id} with delay of ${r.appearance.surveyPopupDelaySeconds} seconds`);
                    let e = setTimeout(() => {
                        var t, a;
                        this.Aa.delete(e), !this.ar && (t = this.wa) != null && t.canCapture && (Z.info(`Rendering survey ${r.id} with delay of ${r.appearance?.surveyPopupDelaySeconds} seconds`), (a = this._surveyManager) == null || a.renderSurvey(r, i, n), Z.info(`Survey ${r.id} rendered`))
                    }, 1e3 * r.appearance.surveyPopupDelaySeconds);
                    this.Aa.add(e);
                    return
                }
                this._surveyManager.renderSurvey(r, i, n)
            } else Z.warn(`Survey element not found`)
        }
        displaySurvey(e, t) {
            var n;
            if (!this.wa ? .canCapture) return;
            if (N(this._surveyManager)) return void Z.warn(`init was not called`);
            let r = this.Qa(e);
            if (!r) return void Z.warn(`Survey not found`);
            let i = r;
            if ((n = r.appearance) != null && n.surveyPopupDelaySeconds && t.ignoreDelay && (i = V(V({}, r), {}, {
                    appearance: V(V({}, r.appearance), {}, {
                        surveyPopupDelaySeconds: 0
                    })
                })), t.displayType !== ql.Popover && t.initialResponses && Z.warn(`initialResponses is only supported for popover surveys. prefill will not be applied.`), !1 === t.ignoreConditions) {
                let e = this.Za(r);
                if (!e.eligible) return void Z.warn(`Survey is not eligible to be displayed: `, e.reason)
            }
            t.displayType === ql.Inline ? this.renderSurvey(i, t.selector, t.properties) : this._surveyManager.handlePopoverSurvey(i, t)
        }
        cancelPendingSurvey(e) {
            N(this._surveyManager) ? Z.warn(`init was not called`) : this._surveyManager.cancelSurvey(e)
        }
        handlePageUnload() {
            var e, t;
            (e = this._surveyManager) == null || (t = e.handlePageUnload) == null || t.call(e)
        }
    },
    rp = class {
        constructor(e) {
            this._instance = e
        }
        get() {
            var e, t;
            let n = this._instance ? .config;
            return {
                disableSurveys: !!n ? .disable_surveys,
                cookielessMode: !!n ? .cookieless_mode,
                advancedEnableSurveys: !!n ? .advanced_enable_surveys,
                requestTimeoutMs: n ? .surveys_request_timeout_ms ? ? 1e4,
                prefillFromUrl: !!(n != null && (e = n.surveys) != null && e.prefillFromUrl),
                automaticDisplay: !n ? .disable_surveys_automatic_display,
                featureFlagEvaluation: !n ? .advanced_disable_feature_flags,
                overrideLanguage: n ? .override_display_language,
                prepareStylesheet: n ? .prepare_external_dependency_stylesheet,
                get_current_url: n ? .get_current_url,
                uiHost: (t = this._instance) == null || (t = t.requestRouter) == null ? void 0 : t.endpointFor(`ui`, ``)
            }
        }
        getExtensions() {
            let e = d ? .__PosthogExtensions__;
            if (!e || !this._instance) return;
            let t = this._instance,
                {
                    generateSurveys: n
                } = e,
                r = ai(t);
            return {
                generateSurveys: n ? e => n(t, e) : void 0,
                loadExternalDependency: r ? e => r(t, `surveys`, e) : void 0
            }
        }
        onMatchingConditionsChanged(t) {
            let n = this._instance ? ._addCaptureHook(e => {
                    e !== `$pageview` && e !== Gl.SHOWN && e !== Gl.DISMISSED && e !== Gl.SENT || t()
                }),
                r = () => t();
            K(e, `PHSurveyShown`, r);
            let i = !1,
                a = this._instance ? .onFeatureFlags(() => {
                    i && t()
                });
            return i = !0, () => {
                i = !1, n ? .(), a ? .(), e ? .removeEventListener(`PHSurveyShown`, r)
            }
        }
    },
    ip = e ? .location ? ml(e.location.hash, `__posthog`) || ml(location.hash, `state`) : null,
    ap = U(`[Toolbar]`),
    op = U(`[FeatureFlags]`),
    sp = U(`[FeatureFlags]`, {
        debugEnabled: !0
    }),
    cp = `" failed. Feature flags didn't load in time.`,
    lp = [502, 504],
    up = [`click`, `keydown`, `wheel`, `touchstart`, `pointerdown`],
    dp = `connection_error`,
    fp = (e, t) => {
        let n = Object.keys(t || {}).filter(e => {
            var n;
            return t == null || (n = t[e]) == null ? void 0 : n.failed
        });
        if (!n.length) return e || {};
        let r = V({}, e);
        return n.forEach(e => delete r[e]), r
    },
    pp = (e, t) => {
        let n = V({}, e);
        return t.forEach(e => {
            var t;
            (t = n[e]) != null && t.failed && delete n[e]
        }), n
    },
    mp = (e, t) => !!t ? .partialResponse || !!e.errorsWhileComputingFlags,
    hp = e => {
        let t = {};
        for (let n = 0; e.length > n; n++) t[e[n]] = !0;
        return t
    },
    gp = e => {
        let t = {};
        for (let [n, r] of Lo(e || {})) r && (t[n] = r);
        return t
    },
    _p = (e, t) => {
        let n = e.flags;
        if (n) {
            let t = Object.fromEntries(Object.keys(n).filter(e => !n[e].failed).map(e => [e, n[e].variant ? ? n[e].enabled])),
                r = Object.fromEntries(Object.keys(n).filter(e => !n[e].failed && n[e].enabled).filter(e => !k(n[e].metadata ? .payload)).map(e => [e, n[e].metadata ? .payload]));
            return V(V({}, e), {}, {
                featureFlags: t,
                featureFlagPayloads: r
            })
        }
        return e.featureFlags && t.warn(`Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version`), e
    },
    vp = {
        version: 2
    },
    yp = (e, t) => e.distinctId === t.distinctId && e.sessionId === t.sessionId && ((e, t) => {
        let n = Object.keys(e);
        return n.length === Object.keys(t).length && n.every(n => e[n] === t[n])
    })(e.groups, t.groups),
    bp = class {
        constructor(e) {
            this.name = `featureFlags`, this.Uf = !1, this.featureFlagEventHandlers = [], this.R = op, this.Wf = {}, this.Vf = {}, this.Gf = [], this.Jf = new Set, this.Qf = new Set, this.Zf = !1, this.Kf = !1, this.Yf = 0, this.Xf = !1, this.tv = !1, this.ev = !1, this.iv = new Map, this.nv = !1, this.sv = !1, this.rv = !1, this.ov = 0, this.lv = !1, this.av = !1, this.uv = new WeakMap, this.hv = new Map, this.Tn = () => {
                let e = this.dv();
                this.ov = 0, e && this.reloadFeatureFlags()
            }, this.fv = () => {
                let e = this.vv,
                    t = this.pv ? ? e;
                k(e) || k(t) || this.bo.remoteRequestsDisabled || !this.gv || this.gv.visibilityState === `hidden` || Date.now() - (this.mv ? ? 0) < t || (this.pv = this.lv || !this.bo.idleRefreshBackoff ? e : Math.min(2 * t, 36e5), this.lv = !1, this.reloadFeatureFlags(), this.yv())
            }, this.bv = () => {
                this.lv && this.pv === this.vv || this._v()
            }, this.In = () => {
                this.gv ? .visibilityState === `visible` && this._v()
            }, this.xa = e
        }
        get wv() {
            return vp
        }
        get Sv() {}
        xv() {
            this.$v(), this.wa && this.Cv()
        }
        setup(e) {
            try {
                this.Tv = typeof window > `u` ? void 0 : window, this.gv = typeof document > `u` ? void 0 : document
            } catch {
                this.Tv = void 0, this.gv = void 0
            }
            return this.Fa = e, this.R = e.logger.createLogger(`[FeatureFlags]`), jf(e.kv.initialize(), () => {
                this.Fa === e && (this.Fa = void 0, this.wa = e, this.Mv(e))
            })
        }
        Mv(e) {
            if (this.wa === e) return this.Tv && K(this.Tv, `online`, this.Tn), this.Cv(), this.Iv = e.registerDynamicEventProperties(() => this.Ev() ? this.Wf : this.Vf), this.Av = this.Sv ? .onCrossTabFeatureFlagChange(() => {
                this.Rv(), this.$v(), this.Ov(), this.Pv()
            }), this.Ov(), this.initialize()
        }
        _v() {
            this.lv = !0, this.pv = this.vv, this.fv()
        }
        Cv() {
            var e;
            let t = this.bo.refreshIntervalMs,
                n = !this.bo.remoteRequestsDisabled && this.gv && !k(t) && t > 0 ? t : void 0;
            this.bo.idleRefreshBackoff || (this.pv = n), n !== this.vv && (this.Fv(), k(n) || (this.vv = n, this.pv = n, this.yv(), (e = this.gv) != null && e.addEventListener && (K(this.gv, xi, this.In), Io(up, e => {
                K(this.gv, e, this.bv, {
                    capture: !0
                })
            }))))
        }
        yv() {
            k(this.vv) || (k(this.Dv) || clearInterval(this.Dv), this.mv = Date.now(), this.Dv = setInterval(this.fv, this.vv))
        }
        Fv() {
            var e, t;
            k(this.Dv) || (clearInterval(this.Dv), this.Dv = void 0, (e = this.gv) == null || (t = e.removeEventListener) == null || t.call(e, `visibilitychange`, this.In), Io(up, e => {
                var t, n;
                (t = this.gv) == null || (n = t.removeEventListener) == null || n.call(t, e, this.bv, {
                    capture: !0
                })
            })), this.vv = void 0, this.pv = void 0, this.lv = !1, this.mv = void 0
        }
        destroy() {
            this.Lv()
        }
        dispose() {
            this.Lv()
        }
        Lv() {
            var e, t, n;
            this.Fv(), this.Yf++, this.tv = !1, this.Fa = void 0, this.Nv(this.Jf, `cancelled`), this.Nv(this.Qf, `cancelled`), this.wa && = (this.jv(), (e = this.Iv) == null || e.dispose(), this.Iv = void 0, (t = this.Av) == null || t.call(this), this.Av = void 0, this.Gf = [], (n = this.Tv) == null || n.removeEventListener(`online`, this.Tn), void 0)
        }
        get bo() {
            return this.xa.get()
        }
        qv(e) {
            return this.Bv && e in this.Bv ? this.Bv[e] : this.wa ? .kv.get(e)
        }
        Rv() {
            return !!this.Bv && (this.Bv = void 0, !0)
        }
        zv() {
            return !k(this.wa ? .kv.get(`$enabled_feature_flags`)) && this.Rv()
        }
        jt(e) {
            this.Hv(() => this.wa ? .kv.set(e))
        }
        Uv(e, t, n) {
            if (!this.Sv || !e.$enabled_feature_flags) return;
            let r = this.qv(`$enabled_feature_flags`) || {},
                i = e.$enabled_feature_flags || {},
                a = t.flags || t.featureFlags,
                o = t.flags ? Object.entries(t.flags).filter(([, e]) => !e ? .failed).map(([e]) => e) : [],
                s = !!t.errorsWhileComputingFlags && !!t.flags,
                c = s || n && t.flags ? o : n && !T(a) ? Object.keys(a || {}) : Array.from(new Set([...Object.keys(r), ...Object.keys(i)])),
                l = this.qv(`$feature_flag_payloads`) || {},
                u = e.$feature_flag_payloads || {},
                d = s || n ? c : Array.from(new Set([...Object.keys(l), ...Object.keys(u)])),
                f = !s && !n,
                p = !!f || c,
                m = !!f || d,
                h = {
                    [si]: p,
                    [pi]: p,
                    [vi]: m
                };
            e.$feature_flag_details && (h[ci] = p);
            for (let t of [di, ui, fi]) k(e[t]) || (h[t] = !0);
            this.Sv.markCrossTabFeatureFlagChanges(h)
        }
        zt(e) {
            this.Hv(() => this.wa ? .kv.remove(e))
        }
        Hv(e) {
            try {
                e()
            } catch (e) {
                this.R.error(`Failed to update feature flag persistence`, e)
            }
        }
        Ov() {
            let e = {},
                t = this.qv(ci);
            for (let t of [di, yi]) {
                let n = this.qv(t);
                k(n) || (e[t] = n)
            }
            let n = this.qv(si);
            n && (e[si] = n.filter(e => {
                var n;
                return !(t != null && (n = t[e]) != null && n.failed)
            }));
            let r = this.qv(vi);
            r && (e[vi] = fp(r, t)), this.Wf = e;
            let i = V({}, e),
                a = fp(this.qv(pi), t);
            if (a)
                for (let [e, t] of Object.entries(a)) i[`$feature/${e}`] = t;
            this.Vf = i
        }
        Ev() {
            let e = this.bo.cacheTtlMs;
            if (!e || 0 >= e) return !1;
            let t = this.qv(ui);
            return typeof t != `number` || Date.now() - t > e
        }
        $v() {
            this.Ev() || (this.rv = !1)
        }
        Wv() {
            return this.Ev() ? (this.rv || this.Kf || this.ev || (this.rv = !0, this.R.warn(`Feature flag cache is stale, triggering refresh...`), this.reloadFeatureFlags()), !0) : (this.rv = !1, !1)
        }
        Vv() {
            let e = this.bo.evaluationContexts;
            return e ? .length ? e.filter(e => {
                let t = e && typeof e == `string` && e.trim().length > 0;
                return t || this.R.error(`Invalid evaluation context found:`, e, `Expected non-empty string`), t
            }) : []
        }
        Gv() {
            let e = this.bo.flagKeys;
            if (!k(e)) return e.filter(e => {
                let t = e && typeof e == `string` && e.trim().length > 0;
                return t || this.R.error(`Invalid flag key found:`, e, `Expected non-empty string`), t
            })
        }
        initialize() {
            let e = this.bo,
                t = e.bootstrap ? .featureFlags ? ? {};
            if (Object.keys(t).length) {
                let n = e.bootstrap ? .featureFlagPayloads ? ? {},
                    r = Object.keys(t).filter(e => !k(t[e])).reduce((e, n) => (e[n] = t[n], e), {}),
                    i = Object.keys(n).filter(e => r[e]).reduce((t, r) => (t[r] = e.encodeBootstrapPayloads ? JSON.stringify(n[r]) : n[r], t), {});
                return this.Jv({
                    featureFlags: r,
                    featureFlagPayloads: i
                }, void 0, {
                    persist: !1
                })
            }
        }
        updateFlags(e, t, n) {
            let r = n ? .merge ? fp(this.qv(pi), this.qv(ci)) : {},
                i = n ? .merge ? fp(this.qv(vi), this.qv(ci)) : {},
                a = V(V({}, r), e),
                o = V(V({}, i), t),
                s = {};
            for (let [e, t] of Object.entries(a)) s[e] = {
                key: e,
                enabled: wn(t),
                variant: Tn(t),
                reason: void 0,
                metadata: k(o ? .[e]) ? void 0 : {
                    id: 0,
                    version: void 0,
                    description: void 0,
                    payload: o[e]
                }
            };
            this.Jv({
                flags: s
            })
        }
        get hasLoadedFlags() {
            return this.Zf
        }
        getFlags() {
            return Object.keys(this.getFlagVariants())
        }
        getFlagsWithDetails() {
            let e = this.Qv(),
                t = this.wv.publicDetail;
            return t ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, t(n)])) : e
        }
        Qv() {
            let e = this.qv(ci),
                t = this.qv(yi),
                n = this.qv(bi);
            if (!n && !t) return e || {};
            let r = G({}, e || {}),
                i = [...new Set([...Object.keys(n || {}), ...Object.keys(t || {})])];
            for (let e of i) {
                var a, o;
                let i = r[e],
                    s = t ? .[e],
                    c = k(s) ? (a = i ? .enabled) != null && a : !!s,
                    l = k(s) ? i ? .variant : typeof s == `string` ? s : void 0,
                    u = n ? .[e],
                    d = V(V({}, i), {}, {
                        enabled: c,
                        variant: c ? l ? ? i ? .variant : void 0
                    });
                c !== i ? .enabled && (d.original_enabled = i ? .enabled), l !== i ? .variant && (d.original_variant = i ? .variant), u && (d.metadata = V(V({}, i ? .metadata), {}, {
                    payload: u,
                    original_payload: i == null || (o = i.metadata) == null ? void 0 : o.payload
                })), r[e] = d
            }
            return this.Uf || = (this.R.warn(` Overriding feature flag details!`, {
                flagDetails: e,
                overriddenPayloads: n,
                finalDetails: r
            }), !0), r
        }
        getAllFeatureFlags() {
            let e = this.getFlagVariants(),
                t = this.getFlagPayloads();
            return Object.keys(e).map(n => {
                let r = e[n];
                return {
                    key: n,
                    enabled: wn(r),
                    variant: Tn(r),
                    payload: Cn(t[n])
                }
            })
        }
        getFlagVariants() {
            let e = fp(this.qv(pi), this.qv(ci)),
                t = this.qv(yi);
            if (!t) return e || {};
            let n = G({}, e || {}),
                r = Object.keys(t);
            for (let e = 0; r.length > e; e++) n[r[e]] = t[r[e]];
            return this.Uf || = (this.R.warn(` Overriding feature flags!`, {
                enabledFlags: e,
                overriddenFlags: t,
                finalFlags: n
            }), !0), n
        }
        getFlagPayloads() {
            let e = fp(this.qv(vi), this.qv(ci)),
                t = this.qv(bi);
            if (!t) return e || {};
            let n = G({}, e || {}),
                r = Object.keys(t);
            for (let e = 0; r.length > e; e++) n[r[e]] = t[r[e]];
            return this.Uf || = (this.R.warn(` Overriding feature flag payloads!`, {
                flagPayloads: e,
                overriddenPayloads: t,
                finalPayloads: n
            }), !0), n
        }
        reloadFeatureFlags() {
            this.Xf || this.bo.featureFlagsDisabled || this.dv() || (this.ev && this.R.warn(`reloadFeatureFlags() was called inside an onFeatureFlags callback. This callback also runs when flags change in other tabs, so this can cause a request loop.`), this.Kf && (this.tv = !0), this.Zv || (this.Zv = setTimeout(() => {
                this.Kv()
            }, 5), this.Gf.slice().forEach(e => {
                try {
                    e()
                } catch (e) {
                    this.R.error(`Error while running feature flags reloading callback`, e)
                }
            })))
        }
        reloadFeatureFlagsAsync() {
            return !this.wa || this.Xf || this.bo.featureFlagsDisabled || this.bo.remoteRequestsDisabled || this.dv() ? Promise.resolve({
                status: `skipped`
            }) : new Promise(e => {
                this.Jf.add(e), this.reloadFeatureFlags()
            })
        }
        Nv(e, t) {
            e.forEach(e => e({
                status: t
            })), e.clear()
        }
        jv() {
            clearTimeout(this.Zv), this.Zv = void 0
        }
        onReloading(e) {
            return this.Gf.push(e), () => {
                this.Gf = this.Gf.filter(t => t !== e)
            }
        }
        ensureFlagsLoaded() {
            this.Zf || this.Kf || this.Zv || this.reloadFeatureFlags()
        }
        setAnonymousDistinctId(e) {
            this.$anon_distinct_id = e
        }
        setReloadingPaused(e) {
            this.Xf = e
        }
        resetFlagCallReported() {
            this.zt(gi), this.iv = new Map, this.hv = new Map
        }
        sendFlagCallsPendingCapture() {
            if (this.iv.size !== 0 && !this.nv && this.wa ? .canCapture && !this.wa.isRateLimited) {
                this.nv = !0;
                try {
                    let e = this.getFlagVariants();
                    for (let t of Array.from(this.iv.keys())) {
                        let n = this.iv.get(t);
                        if (!n) continue;
                        let r = this.Yv(t, e[t]) ? .calledKey;
                        if (n.value !== String(e[t]) || n.calledKey && n.calledKey !== r || !yp(n.context, this.Xv())) this.iv.delete(t);
                        else if (this.getFeatureFlagResult(t), this.iv.has(t)) break
                    }
                } finally {
                    this.nv = !1
                }
            }
        }
        Kv(e) {
            this.jv();
            let t = this.wa;
            if (!t || this.bo.remoteRequestsDisabled || this.dv()) return void this.Nv(this.Jf, `skipped`);
            if (this.Kf) return void(this.tv = !0);
            let n = {
                token: t.projectToken,
                distinct_id: t.distinctId,
                groups: t.groups,
                $anon_distinct_id: this.$anon_distinct_id,
                person_properties: V(V(V({}, t.initialPersonProperties), this.qv(`$stored_person_properties`) || {}), {}, {
                    $lib: t.library.name,
                    $lib_version: t.library.version
                }),
                group_properties: this.qv(mi),
                timezone: nl()
            };
            k(t.deviceId) || (n.$device_id = t.deviceId), (e != null && e.disableFlags || this.bo.featureFlagsDisabled) && (n.disable_flags = !0);
            let r = this.Vv();
            r.length && (n.evaluation_contexts = r);
            let i = this.Gv();
            k(i) || (n.flag_keys = i);
            let a = this.bo.onlyEvaluateSurveyFeatureFlags,
                o = `/flags/?v=${this.wv.version}${a?`&only_evaluate_survey_feature_flags=true`:``}`,
                s = this.Yf,
                c = this.Jf;
            this.Jf = new Set, this.Qf = c, this.Kf = !0;
            let l = () => {
                    this.tv && (this.tv = !1, this.Kv())
                },
                u = e => {
                    let t = this.tp(e.json),
                        r = e.statusCode !== 200;
                    if (this.Kf = !1, s !== this.Yf) return void l();
                    if (this.ep(e.statusCode), r || this.tv || (this.$anon_distinct_id = void 0), n.disable_flags && !this.tv) return void this.Nv(c, `skipped`);
                    this.sv = !r;
                    let i = [];
                    e.error ? i.push(e.error instanceof Error && e.error.name === `AbortError` ? `timeout` : e.error instanceof Error ? dp : `unknown_error`) : e.statusCode !== 200 && i.push(`api_error_${e.statusCode}`), t.errorsWhileComputingFlags && i.push(`errors_while_computing_flags`);
                    let o = !!t.quotaLimited ? .includes(`feature_flags`);
                    o && i.push(`quota_limited`), this.jt({
                        [li]: i
                    }), o ? this.R.warn(`You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.`) : n.disable_flags || this.Jv(t, r, {
                        partialResponse: a
                    }), this.Nv(c, n.disable_flags ? `skipped` : i.length || !t.flags && !t.featureFlags ? `error` : `loaded`), l()
                },
                d = e => {
                    this.Kf = !1, s === this.Yf && (this.jt({
                        [li]: [dp]
                    }), this.R.error(`Feature flag request failed`, e), this.zv() && this.Pv(!0), this.Nv(c, `error`)), l()
                },
                f = this.bo.requestMaxRetries ? ? 1,
                p = () => f > 0 && s === this.Yf,
                m = () => {
                    if (s !== this.Yf || !this.wa || this.bo.remoteRequestsDisabled) return this.Kf = !1, this.Nv(c, `skipped`), void l();
                    try {
                        t.sendRequest(o, {
                            target: `flags`,
                            method: `POST`,
                            body: n,
                            compression: this.bo.compression,
                            sentAt: `body`,
                            timeoutMs: this.bo.requestTimeoutMs
                        }).then(e => {
                            if ((e => lp.includes(e.statusCode) || (e => e.statusCode === 0 && e.error instanceof Error && e.error.name === `AbortError`)(e))(e) && p()) return f--, void setTimeout(m, 500);
                            u(e)
                        }).catch(d)
                    } catch (e) {
                        d(e)
                    }
                };
            m()
        }
        tp(e) {
            let t = e ? ? {},
                n = this.wv.read;
            if (!n) return t;
            let {
                body: r,
                withoutTypedValues: i
            } = n(t);
            return i && !this.av && (this.av = !0, this.R.info(`The /flags response has no typed flag values. Its flags are read as before.`)), r
        }
        dv() {
            return ul(this.ov, 3)
        }
        ep(e) {
            this.ov = dl(e, this.ov, 3, () => this.R.warn(`Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.`))
        }
        np(e) {
            return !this.Zf && !this.getFlags().length && !this.getFeatureFlagDetails(e) ? .failed
        }
        getFeatureFlag(e, t = {}) {
            if (t.fresh && !this.sv) return;
            if (this.np(e)) return void this.R.warn(`getFeatureFlag for key "` + e + cp);
            if (this.Wv()) return;
            let n = this.getFeatureFlagResult(e, t);
            return n ? .variant ? ? n ? .enabled
        }
        getFeatureFlagDetails(e) {
            let t = this.Qv()[e],
                n = this.wv.publicDetail;
            return t && n ? n(t) : t
        }
        getFeatureFlagPayload(e) {
            return this.getFeatureFlagResult(e, {
                send_event: !1
            }) ? .payload
        }
        getFeatureFlagResult(e, t = {}) {
            var n;
            if (t.fresh && !this.sv) return;
            if (this.np(e)) return void this.R.warn(`getFeatureFlagResult for key "` + e + cp);
            if (this.Wv()) return;
            let r = (n = this.qv(`$feature_flag_details`)) == null || (n = n[e]) == null ? void 0 : n.failed,
                i = r ? void 0 : this.qv(pi),
                a = r ? void 0 : this.qv(vi),
                o = this.qv(yi),
                s = !!o && {}.hasOwnProperty.call(o, e),
                c = s || !!i && e in i,
                l = s ? o[e] : i ? .[e],
                u = this.qv(bi),
                d = u && {}.hasOwnProperty.call(u, e) ? u[e] : a ? .[e],
                f = String(l),
                p = this.qv(`$feature_flag_request_id`) || void 0,
                m = this.qv(`$feature_flag_evaluated_at`) || void 0,
                h, g = this.qv(`$flag_call_reported`) || {};
            if (this.bo.deduplicateCallsPerSession) {
                var _;
                let e = (_ = this.wa) == null || (_ = _.session) == null ? void 0 : _.sessionId,
                    t = this.qv(_i);
                e && e !== t && (g = {}, h = e)
            }
            if (!t.send_event && `send_event` in t) h && this.jt({
                [gi]: g,
                [_i]: h
            });
            else {
                let t = !this.wa ? .canCapture,
                    n = !t && !this.wa ? .isRateLimited,
                    r = this.Yv(e, l),
                    i = r ? r.calledKey : f,
                    a = r ? .exposureKey,
                    o = () => this.sp(e, f, r ? .calledKey);
                var v, y;
                n ? this.iv.delete(e) : (t && Object.keys(g).length > 0 && (g = {}, this.jt({
                    [gi]: g
                })), (!((v = g[e]) != null && v.includes(i)) || a && !((y = g[e]) != null && y.includes(a))) && o());
                let s = !g[e] ? .includes(i),
                    c = !!a && !g[e] ? .includes(a);
                if (n && r && (s || c)) {
                    h && this.jt({
                        [gi]: g,
                        [_i]: h
                    });
                    let t = r.build(this.rp(e, l, d, p, m)),
                        n = s ? this.op(e, i, t.called, o) : void 0;
                    c && t.exposure && this.op(e, a, t.exposure, o, n)
                } else if (n && s) {
                    T(g[e]) ? g[e].push(f) : g[e] = [f], this.jt(V({
                        [gi]: g
                    }, h ? {
                        [_i]: h
                    } : {}));
                    let t = this.rp(e, l, d, p, m);
                    this.lp(t) || (this.ap(e, f), o())
                } else h && this.jt({
                    [gi]: g,
                    [_i]: h
                })
            }
            return c ? {
                key: e,
                enabled: !!l,
                variant: typeof l == `string` ? l : void 0,
                payload: Cn(d)
            } : void 0
        }
        rp(e, t, n, r, i) {
            var a, o, s, c, l, u, d, f, p;
            let m = this.Qv()[e],
                h = [...this.qv(`$feature_flag_errors`) ? ? []];
            k(t) && h.push(m ? .failed ? `evaluation_failed` : `flag_missing`);
            let g = {
                $feature_flag: e,
                $feature_flag_response: t,
                $feature_flag_payload: n ? ? null,
                $feature_flag_request_id: r,
                $feature_flag_evaluated_at: i,
                $feature_flag_bootstrapped_response: ((a = this.bo.bootstrap) == null || (a = a.featureFlags) == null ? void 0 : a[e]) ? ? null,
                $feature_flag_bootstrapped_payload: ((o = this.bo.bootstrap) == null || (o = o.featureFlagPayloads) == null ? void 0 : o[e]) ? ? null,
                $used_bootstrap_value: !this.sv
            };
            k(m == null || (s = m.metadata) == null ? void 0 : s.has_experiment) || (g.$feature_flag_has_experiment = m.metadata.has_experiment), k(m == null || (c = m.metadata) == null ? void 0 : c.version) || (g.$feature_flag_version = m.metadata.version);
            let _ = (m == null || (l = m.reason) == null ? void 0 : l.description) ? ? (m == null || (u = m.reason) == null ? void 0 : u.code);
            return _ && (g.$feature_flag_reason = _), m != null && (d = m.metadata) != null && d.id && (g.$feature_flag_id = m.metadata.id), k(m ? .original_variant) && k(m ? .original_enabled) || (g.$feature_flag_original_response = k(m.original_variant) ? m.original_enabled : m.original_variant), m != null && (f = m.metadata) != null && f.original_payload && (g.$feature_flag_original_payload = m == null || (p = m.metadata) == null ? void 0 : p.original_payload), h.length && (g.$feature_flag_error = h.join(`,`)), g
        }
        Yv(e, t) {
            let n = this.wv.flagEvents,
                r = this.qv(yi);
            if (!(!n || D(r) && C.call(r, e))) return n({
                key: e,
                response: t,
                groups: this.wa ? .groups ? ? {},
                record: this.qv(`$feature_flag_details`) ? .[e]
            })
        }
        op(e, t, n, r, i) {
            let a = this.qv(`$flag_call_reported`) || {},
                o = e + t,
                s = this.hv.get(o) || 0;
            if (a[e] ? .includes(t) || s > 1) return;
            this.jt({
                [gi]: V(V({}, a), {}, {
                    [e]: [...a[e] || [], t].slice(-10)
                })
            });
            let c, l, u = !1,
                d = !1;
            this.uv.set(n.properties, V(V({}, n.capture), {}, {
                failed() {
                    u = !0
                },
                resolved: e => (l = e.$session_id, c = JSON.stringify([e.distinct_id, e.$groups, l, e.$process_person_profile]), d = !!i && c !== i, !d)
            }));
            let f = !1;
            try {
                f = !1 !== this.wa ? .capture(n.event, n.properties) && !!this.wa ? .canCapture, f || r()
            } catch (e) {
                u = !0, this.R.error(`Failed to capture ` + n.event, e)
            }
            u && this.hv.set(o, s + 1);
            let p = f && !u && !d;
            return p || this.ap(e, t), this.bo.deduplicateCallsPerSession && l && l !== this.qv(`$flag_call_reported_session_id`) && this.jt({
                [gi]: p ? {
                    [e]: [t]
                } : {},
                [_i]: l
            }), c
        }
        flagEventCapture(e) {
            return e ? this.uv.get(e) : void 0
        }
        lp(e) {
            try {
                return !1 !== this.wa ? .capture(`$feature_flag_called`, e)
            } catch (e) {
                return this.R.error(`Failed to capture feature flag call`, e), !0
            }
        }
        sp(e, t, n) {
            this.iv.set(e, {
                value: t,
                calledKey: n,
                context: this.Xv()
            })
        }
        Xv() {
            var e;
            return {
                distinctId: this.wa ? .distinctId,
                groups: V({}, this.wa ? .groups),
                sessionId: this.bo.deduplicateCallsPerSession ? (e = this.wa) == null || (e = e.session) == null ? void 0 : e.sessionId : void 0
            }
        }
        ap(e, t) {
            let n = this.qv(`$flag_call_reported`) || {},
                r = n[e];
            T(r) && r.includes(t) && (n[e] = r.filter(e => e !== t), this.jt({
                [gi]: n
            }))
        }
        getRemoteConfigPayload(e, t) {
            this.up(e, t)
        }
        up(e, t) {
            var n = this;
            return L(function*() {
                let r = n.wa;
                if (!r) return;
                let i = {
                        distinct_id: r.distinctId,
                        token: r.projectToken,
                        person_properties: {
                            $lib: r.library.name,
                            $lib_version: r.library.version
                        }
                    },
                    a = n.Vv();
                a.length && (i.evaluation_contexts = a);
                let o = n.Gv(),
                    s;
                k(o) || (i.flag_keys = o);
                try {
                    let t = (yield r.sendRequest(`/flags/?v=2`, {
                            target: `flags`,
                            method: `POST`,
                            body: i,
                            compression: n.bo.compression,
                            sentAt: `body`,
                            timeoutMs: n.bo.requestTimeoutMs
                        })).json,
                        a = t ? _p(t, n.R).featureFlagPayloads : void 0;
                    s = a && C.call(a, e) ? Cn(a[e] || void 0) : void 0
                } catch (e) {
                    n.R.error(`Remote config feature flag request failed`, e);
                    return
                }
                try {
                    t(s)
                } catch (e) {
                    n.R.error(`Remote config feature flag callback failed`, e)
                }
            })()
        }
        isFeatureEnabled(e, t = {}) {
            if (t.fresh && !this.sv) return t.defaultValue;
            if (this.np(e)) return this.R.warn(`isFeatureEnabled for key "` + e + cp), t.defaultValue;
            let n = this.getFeatureFlag(e, t);
            return k(n) ? t.defaultValue : !!n
        }
        addFeatureFlagsHandler(e) {
            this.featureFlagEventHandlers.push(e)
        }
        removeFeatureFlagsHandler(e) {
            this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter(t => t !== e)
        }
        receivedFeatureFlags(e, t, n) {
            this.Jv(e, t, n)
        }
        Jv(e, t, n) {
            if (!this.wa) return;
            var r, i;
            this.Zf = !0, !1 !== n ? .persist && mp(e, n) && (r = this.Sv) != null && (i = r.reconcileFeatureFlagsBeforeMerge) != null && i.call(r) && this.Rv();
            let a = this.getFlagVariants(),
                o = !e.flags && T(e.featureFlags),
                s = ((e, t = {}, n = {}, r = {}, i, a = op) => {
                    let o = _p(e, a),
                        s = o.flags,
                        c = o.featureFlags,
                        l = o.featureFlagPayloads;
                    if (!c) return;
                    let u = e.requestId,
                        d = e.evaluatedAt;
                    if (T(c)) {
                        a.warn(`v1 of the feature flags endpoint is deprecated. Please use the latest version.`);
                        let e = {};
                        if (c)
                            for (let t = 0; c.length > t; t++) e[c[t]] = !0;
                        return {
                            [si]: c,
                            [pi]: e,
                            [ci]: pp(r, c),
                            [vi]: fp(n, r),
                            [fi]: !1
                        }
                    }
                    let f = c,
                        p = l,
                        m = s;
                    if (mp(e, i)) {
                        let e = e => ({}).hasOwnProperty.call(t, e) && !k(t[e]),
                            a = Object.keys(f),
                            o = p || {};
                        f = V(V({}, t), f), p = V(V({}, n), o), (i != null && i.partialResponse || s) && a.forEach(e => {
                            e in o || p == null || delete p[e]
                        }), m = s ? V(V({}, r), Object.fromEntries(Object.entries(s).filter(([t, n]) => !n.failed || !e(t)))) : pp(r, a)
                    }
                    return V(V({
                        [si]: Object.keys(gp(f)),
                        [pi]: f || {},
                        [vi]: p || {},
                        [ci]: m || {},
                        [fi]: !0 === e.minimalFlagCalledEvents
                    }, u ? {
                        [di]: u
                    } : {}), d ? {
                        [ui]: d
                    } : {})
                })(e, a, o ? this.qv(`$feature_flag_payloads`) || {} : this.getFlagPayloads(), o ? this.qv(`$feature_flag_details`) || {} : this.Qv(), n, this.R);
            if (s) {
                if (!1 === n ? .persist) {
                    let e = !k(this.wa.kv.get(pi));
                    this.Bv = s, e || this.jt(s)
                } else this.Rv(), this.Uv(s, e, !!n ? .partialResponse), this.jt(s)
            } else t && this.zv();
            t || this.Ev() || (this.rv = !1), this.Pv(t)
        }
        override(e, t = !1) {
            this.R.warn(`override is deprecated. Please use overrideFeatureFlags instead.`), this.overrideFeatureFlags({
                flags: e,
                suppressWarning: t
            })
        }
        overrideFeatureFlags(e) {
            this.cp(e)
        }
        cp(e) {
            if (this.wa) {
                if (!1 === e) return this.zt([yi, bi]), this.Pv(), void sp.info(`All overrides cleared`);
                if (T(e)) return this.jt({
                    [yi]: hp(e)
                }), this.Pv(), void sp.info(`Flag overrides set`, {
                    flags: e
                });
                if (e && typeof e == `object` && (`flags` in e || `payloads` in e)) {
                    var t;
                    let n = e;
                    this.Uf = !!((t = n.suppressWarning) != null && t);
                    let r = {},
                        i = n.flags,
                        a = n.payloads;
                    i && (r[yi] = T(i) ? hp(i) : i), a && (r[bi] = a), Object.keys(r).length && this.jt(r), !1 === i && !1 === a ? this.zt([yi, bi]) : !1 === i ? this.zt(yi) : !1 === a && this.zt(bi), this.Pv(), !1 === i ? sp.info(`Flag overrides cleared`) : i && sp.info(`Flag overrides set`, {
                        flags: i
                    }), !1 === a ? sp.info(`Payload overrides cleared`) : a && sp.info(`Payload overrides set`, {
                        payloads: a
                    });
                    return
                }
                if (e && typeof e == `object`) return this.jt({
                    [yi]: e
                }), this.Pv(), void sp.info(`Flag overrides set`, {
                    flags: e
                });
                this.R.warn(`Invalid overrideOptions provided to overrideFeatureFlags`, {
                    overrideOptions: e
                })
            } else this.R.warn(`posthog.featureFlags.overrideFeatureFlags called before feature flags were ready`)
        }
        onFeatureFlags(e) {
            if (this.addFeatureFlagsHandler(e), this.Zf) {
                let {
                    flags: t,
                    flagVariants: n
                } = this.hp();
                try {
                    e(t, n)
                } catch (e) {
                    this.R.error(`Error while running feature flags callback`, e)
                }
            }
            return () => this.removeFeatureFlagsHandler(e)
        }
        updateEarlyAccessFeatureEnrollment(e, t, n) {
            var r;
            let i = (this.qv(`$early_access_features`) || []).find(t => t.flagKey === e),
                a = {
                    [`$feature_enrollment/${e}`]: t
                },
                o = {
                    $feature_flag: e,
                    $feature_enrollment: t,
                    $set: a
                };
            i && (o.$early_access_feature_name = i.name), n && (o.$feature_enrollment_stage = n);
            let s = V(V({}, this.getFlagVariants()), {}, {
                    [e]: t
                }),
                c = V({}, this.qv(ci)),
                l = c[e] ? .failed,
                u = V({}, this.qv(vi));
            l && (delete c[e], delete u[e]), (r = this.Sv) == null || r.markCrossTabFeatureFlagChanges(V(V({
                $active_feature_flags: [e],
                $enabled_feature_flags: [e]
            }, l ? {
                $feature_flag_details: [e],
                $feature_flag_payloads: [e]
            } : {}), {}, {
                $stored_person_properties: Object.keys(a)
            })), this.jt(V(V({
                [si]: Object.keys(gp(s)),
                [pi]: s
            }, l ? {
                [ci]: c,
                [vi]: u
            } : {}), {}, {
                [hi]: V(V({}, this.qv(`$stored_person_properties`) || {}), a)
            })), this.Pv();
            try {
                var d;
                (d = this.wa) == null || d.capture(`$feature_enrollment_update`, o)
            } catch (e) {
                this.R.error(`Failed to capture early access feature enrollment`, e)
            }
        }
        getEarlyAccessFeatures(e, t = !1, n) {
            let r = this.qv(oi);
            !r || t ? this.dp(e, n) : e(r)
        }
        dp(e, t) {
            var n = this;
            return L(function*() {
                let r = n.wa;
                if (!r) return;
                let i = t ? `&${t.map(e=>`stage=${e}`).join(`&`)}` : ``,
                    a;
                try {
                    let e = yield r.sendRequest(`/api/early_access_features/?token=${r.projectToken}${i}`, {
                        target: `api`,
                        method: `GET`,
                        sentAt: `query`
                    });
                    if (!e.json) return;
                    a = e.json.earlyAccessFeatures, n.jt({
                        [oi]: a
                    })
                } catch (e) {
                    n.R.error(`Early access feature request failed`, e);
                    return
                }
                try {
                    e(a)
                } catch (e) {
                    n.R.error(`Early access feature callback failed`, e)
                }
            })()
        }
        hp() {
            let e = this.getFlags(),
                t = this.getFlagVariants();
            return {
                flags: e.filter(e => t[e]),
                flagVariants: Object.keys(t).filter(e => t[e]).reduce((e, n) => (e[n] = t[n], e), {})
            }
        }
        Pv(e) {
            this.Ov();
            let {
                flags: t,
                flagVariants: n
            } = this.hp(), r = this.ev;
            this.ev = !0, this.featureFlagEventHandlers.forEach(r => {
                try {
                    r(t, n, {
                        errorsLoading: e
                    })
                } catch (e) {
                    this.R.error(`Error while running feature flags callback`, e)
                }
            }), this.ev = r
        }
        setPersonPropertiesForFlags(e, t = !0) {
            this.fp(e, t)
        }
        fp(e, t = !0) {
            let n = this.qv(`$stored_person_properties`) || {},
                r = e ? .$set || (e ? .$set_once ? {} : e),
                i = e ? .$set_once,
                a = {};
            if (i)
                for (let e in i)({}).hasOwnProperty.call(i, e) && (e in n || (a[e] = i[e]));
            this.jt({
                [hi]: V(V(V({}, n), a), r)
            }), t && this.reloadFeatureFlags()
        }
        unsetPersonPropertiesForFlags(e, t = !0) {
            let n = V({}, this.qv(`$stored_person_properties`) || {});
            e.forEach(e => {
                delete n[e]
            }), this.jt({
                [hi]: n
            }), t && this.reloadFeatureFlags()
        }
        resetPersonPropertiesForFlags(e = !0) {
            this.zt(hi), e && this.reloadFeatureFlags()
        }
        setGroupPropertiesForFlags(e, t = !0) {
            let n = this.qv(`$stored_group_properties`) || {},
                r = V({}, n);
            for (let t of Object.keys(e)) r[t] = V(V({}, n[t]), e[t]);
            this.jt({
                [mi]: r
            }), t && this.reloadFeatureFlags()
        }
        resetGroupPropertiesForFlags(e) {
            if (e) {
                let t = this.qv(`$stored_group_properties`) || {};
                this.jt({
                    [mi]: V(V({}, t), {}, {
                        [e]: {}
                    })
                })
            } else this.zt(mi)
        }
        reset() {
            this.Yf++, this.Nv(this.Jf, `cancelled`), this.Nv(this.Qf, `cancelled`), this.tv = !1, this.Wf = {}, this.Vf = {}, this.Bv = void 0, this.Zf = !1, this.Xf = !1, this.sv = !1, this.$anon_distinct_id = void 0, this.jv(), this.Uf = !1, this.ov = 0, this.rv = !1, this.iv = new Map, this.hv = new Map
        }
    },
    xp = e => D(e) && `value` in e ? e : void 0,
    Sp = e => A(e) ? e : P(e) || D(e) || !0 === e,
    Cp = `$experiment_exposure`,
    wp = `experiment_split`,
    Tp = `experiment`,
    Ep = {
        targeting_match: [`targeted_release`, `percentage_rollout`],
        [wp]: [Tp],
        rollout_miss: [`percentage_rollout`, Tp],
        experiment_paused: [Tp],
        holdout: [Tp]
    },
    Dp = `$feature_flag_config_version`,
    Op = `$feature_flag_reason_code`,
    kp = `$feature_flag_rule_id`,
    Ap = `$feature_flag_rule_type`,
    jp = `$feature_flag_variant_key`,
    Mp = `$feature_flag_experiment_id`,
    Np = `$feature_flag_forced_variant`,
    Pp = [Dp, Op, kp, Ap, jp],
    Fp = [...Pp, `$feature_flag_reason`, Np, Mp],
    Ip = [Dp, Op, Ap, `$experiment_exposure_source`, Mp, Np],
    Lp = [`$feature_flag_id`, `$feature_flag_version`, `$feature_flag_request_id`, `$feature_flag_evaluated_at`],
    Rp = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    zp = e => A(e) ? e : void 0,
    Bp = {},
    Vp = e => P(e) && e % 1 == 0,
    Hp = [
        [`key`, A],
        [`failed`, F]
    ],
    Up = [
        [`code`, A],
        [`condition_index`, Vp],
        [`description`, A]
    ],
    Wp = [
        [`id`, Vp],
        [`version`, Vp],
        [`description`, A],
        [`has_experiment`, F],
        [`config_version`, Vp],
        [`rule_type`, A],
        [`rule_id`, A],
        [`variant_key`, A],
        [`forced_variant`, F],
        [`experiment_id`, Vp]
    ],
    Gp = (e, t) => {
        if (N(e)) return;
        if (!D(e)) throw Bp;
        let n = {};
        for (let [r, i] of t) {
            let t = e[r];
            if (!N(t)) {
                if (!i(t)) throw Bp;
                n[r] = t
            }
        }
        return n
    },
    Kp = (e, t) => {
        let n = Gp(t, Hp),
            r = t ? .value;
        if (!n || !(M(r) || F(r) || A(r) || D(r) || P(r) && isFinite(r))) throw Bp;
        let i = t.metadata,
            a = Gp(i, Wp),
            o = !0 === n.failed,
            s = o ? null : r,
            c = P(s) || D(s),
            l = Sp(s);
        return {
            key: e,
            enabled: !1 !== l,
            variant: A(l) ? l : null,
            value: s,
            reason: Gp(t.reason, Up),
            metadata: a || c ? V(V({}, a), {}, {
                payload: o ? null : c ? JSON.stringify(s) : i ? .payload,
                experiment_id: void 0
            }) : void 0,
            failed: o || void 0
        }
    },
    qp = [`config_version`, `rule_type`, `rule_id`, `variant_key`, `forced_variant`],
    Jp = {
        version: 4,
        read(e) {
            let t = D(e) ? e.flags : void 0,
                n = !1;
            if (!D(t)) {
                let t = D(e) ? e.featureFlags : void 0;
                return {
                    body: e,
                    withoutTypedValues: D(t) && Object.keys(t).length > 0
                }
            }
            let r = Object.fromEntries(Object.keys(t).map(e => {
                let r = t[e];
                if (D(r) && !(`value` in r)) return n = !0, [e, r];
                try {
                    return [e, Kp(e, r)]
                } catch {
                    return [e, {
                        key: e,
                        enabled: !1
                    }]
                }
            }));
            return {
                body: V(V({}, e), {}, {
                    flags: r
                }),
                withoutTypedValues: n
            }
        },
        publicDetail(e) {
            if (!xp(e)) return e;
            let t = V({}, e);
            if (delete t.value, D(t.metadata)) {
                let e = t.metadata = V({}, t.metadata);
                for (let t of qp) delete e[t]
            }
            return t
        },
        flagEvents(e) {
            let {
                key: t,
                response: n,
                record: r
            } = e, i = (e => {
                let t = xp(e),
                    n = t ? .metadata;
                if (!t || n ? .config_version !== 2) return;
                let r = zp(t.reason ? .code) || void 0,
                    i, a, o, s = r && C.call(Ep, r) ? Ep[r] : void 0,
                    c = zp(n.rule_id),
                    l = zp(n.rule_type);
                return !t.failed && s && c && Rp.test(c) && l && s.indexOf(l) !== -1 && (r === wp ? A(n.variant_key) && (i = c, a = l, o = n.variant_key) : (i = c, a = l)), {
                    reasonCode: r,
                    ruleId: i,
                    ruleType: a,
                    variantKey: o
                }
            })(r), a = xp(r);
            if (!i || !a || (a.failed ? !k(n) : Sp(a.value) !== n)) return;
            let {
                reasonCode: o,
                ruleId: s,
                ruleType: c,
                variantKey: l
            } = i, u = Object.keys(e.groups).sort().map(t => [t, e.groups[t]]), d = {
                [Dp]: 2
            };
            o && (d[Op] = o), s && (d[kp] = s, d[Ap] = c);
            let f = A(l);
            return f && (d[jp] = l), {
                calledKey: JSON.stringify([n, u, 2, o || null, s || null, c || null, f ? l : null]),
                exposureKey: f ? JSON.stringify([Cp, u, 2, s, l]) : void 0,
                build(e) {
                    let r = V(V({}, e), d);
                    delete r.$feature_flag_reason;
                    let i = {
                        event: `$feature_flag_called`,
                        properties: r,
                        capture: {
                            omit: Fp.filter(e => !(e in r)),
                            keep: Pp
                        }
                    };
                    if (!f) return {
                        called: i,
                        exposure: void 0
                    };
                    let a = {};
                    for (let e of Lp) k(r[e]) || (a[e] = r[e]);
                    return a.$feature_flag = t, a.$feature_flag_response = n, a[jp] = l, a[kp] = s, a.locally_evaluated = !1, {
                        called: i,
                        exposure: {
                            event: Cp,
                            properties: a,
                            capture: {
                                omit: Ip,
                                keep: []
                            }
                        }
                    }
                }
            }
        }
    },
    Yp = U(`[FeatureFlags]`),
    Xp = class {
        constructor(e, t = !1) {
            this.vp = !1, this.update(e, t)
        }
        update(e, t) {
            this.pp = ((e, t) => ({
                bootstrap: {
                    featureFlags: e.bootstrap ? .featureFlags ? ? void 0,
                    featureFlagPayloads: e.bootstrap ? .featureFlagPayloads ? ? void 0
                },
                remoteRequestsDisabled: t,
                featureFlagsDisabled: !!e.advanced_disable_feature_flags,
                onlyEvaluateSurveyFeatureFlags: !!e.advanced_only_evaluate_survey_feature_flags,
                deduplicateCallsPerSession: !!e.advanced_feature_flags_dedup_per_session,
                cacheTtlMs: e.feature_flag_cache_ttl_ms,
                refreshIntervalMs: e.remote_config_refresh_interval_ms ? ? 3e5,
                idleRefreshBackoff: k(e.remote_config_refresh_interval_ms),
                requestTimeoutMs: e.feature_flag_request_timeout_ms,
                requestMaxRetries: Math.max(0, e.feature_flag_request_max_retries ? ? 1),
                compression: e.disable_compression ? void 0 : `best-available`,
                evaluationContexts: e.evaluation_contexts ? ? e.evaluation_environments ? ? [],
                flagKeys: T(e.flag_keys) ? e.flag_keys : void 0
            }))(e, t), !e.evaluation_environments || e.evaluation_contexts || this.vp || (Yp.warn(`evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version.`), this.vp = !0), k(e.flag_keys) || T(e.flag_keys) || Yp.error(`Invalid flag_keys found:`, e.flag_keys, `Expected array of non-empty strings`)
        }
        get() {
            return this.pp
        }
    },
    Zp = U(`[Error tracking]`);

function Qp(e, t) {
    this.v = e, this.k = t
}

function $p(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); t > n; n++) r[n] = e[n];
    return r
}

function em(e, t) {
    return function(e) {
        if (Array.isArray(e)) return e
    }(e) || function(e, t) {
        var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
        if (n != null) {
            var r, i, a, o, s = [],
                c = !0,
                l = !1;
            try {
                if (a = (n = n.call(e)).next, t === 0) {
                    if (Object(n) !== n) return;
                    c = !1
                } else
                    for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
            } catch (e) {
                l = !0, i = e
            } finally {
                try {
                    if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return
                } finally {
                    if (l) throw i
                }
            }
            return s
        }
    }(e, t) || function(e, t) {
        if (e) {
            if (typeof e == `string`) return $p(e, t);
            var n = {}.toString.call(e).slice(8, -1);
            return n === `Object` && e.constructor && (n = e.constructor.name), n === `Map` || n === `Set` ? Array.from(e) : n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $p(e, t) : void 0
        }
    }(e, t) || function() {
        throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    }()
}

function tm(e) {
    var t, n;

    function r(t, n) {
        try {
            var a = e[t](n),
                o = a.value,
                s = o instanceof Qp;
            Promise.resolve(s ? o.v : o).then(function(n) {
                if (s) {
                    var c = t === `return` && o.k ? t : `next`;
                    if (!o.k || n.done) return r(c, n);
                    n = e[c](n).value
                }
                i(!!a.done, n)
            }, function(e) {
                r(`throw`, e)
            })
        } catch (e) {
            i(2, e)
        }
    }

    function i(e, i) {
        e === 2 ? t.reject(i) : t.resolve({
            value: i,
            done: e
        }), (t = t.next) ? r(t.key, t.arg) : n = null
    }
    this._invoke = function(e, i) {
        return new Promise(function(a, o) {
            var s = {
                key: e,
                arg: i,
                resolve: a,
                reject: o,
                next: null
            };
            n ? n = n.next = s : (t = n = s, r(e, i))
        })
    }, typeof e.return != `function` && (this.return = void 0)
}
tm.prototype[typeof Symbol == `function` && Symbol.asyncIterator || `@@asyncIterator`] = function() {
    return this
}, tm.prototype.next = function(e) {
    return this._invoke(`next`, e)
}, tm.prototype.throw = function(e) {
    return this._invoke(`throw`, e)
}, tm.prototype.return = function(e) {
    return this._invoke(`return`, e)
};
var nm = Object.entries,
    rm = Object.keys,
    im = Object.setPrototypeOf,
    am = Object.isFrozen,
    om = Object.getPrototypeOf,
    sm = Object.getOwnPropertyDescriptor,
    cm = Object.freeze,
    lm = Object.seal,
    um = Object.create,
    dm = typeof Reflect < `u` && Reflect,
    fm = dm.apply,
    pm = dm.construct;
cm || = function(e) {
    return e
}, lm || = function(e) {
    return e
}, fm || = function(e, t) {
    for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2; n > i; i++) r[i - 2] = arguments[i];
    return e.apply(t, r)
}, pm || = function(e) {
    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; t > r; r++) n[r - 1] = arguments[r];
    return new e(...n)
};
var mm = Q([].forEach),
    hm = Q([].lastIndexOf),
    gm = Q([].pop),
    _m = Q([].push),
    vm = Q([].slice),
    ym = Q([].splice),
    bm = Array.isArray,
    xm = Um(Set),
    Sm = Q(Set.prototype.add),
    Cm = Q(Set.prototype.has),
    wm = Q(Set.prototype.delete),
    Tm = Um(Map),
    Em = Q(Map.prototype.get),
    Dm = Q(Map.prototype.set),
    Om = Q(``.toLowerCase),
    km = Q(``.toString),
    Am = Q(``.match),
    jm = Q(``.replace),
    Mm = Q(``.indexOf),
    Nm = Q(``.trim),
    Pm = Q(0.toString),
    Fm = Q(Boolean.prototype.toString),
    Im = typeof BigInt > `u` ? null : Q(BigInt.prototype.toString),
    Lm = typeof Symbol > `u` ? null : Q(Symbol.prototype.toString),
    Rm = Q({}.hasOwnProperty),
    zm = Q({}.toString),
    Bm = /t/.test,
    Vm = function(e, t) {
        return e instanceof RegExp && (e.lastIndex = 0), fm(Bm, e, [t])
    },
    Hm = Um(TypeError);

function Q(e) {
    return function(t) {
        for (var n = arguments.length, r = Array(n > 1 ? n - 1 : 0), i = 1; n > i; i++) r[i - 1] = arguments[i];
        return fm(e, t, r)
    }
}

function Um(e) {
    return function() {
        for (var t = arguments.length, n = Array(t), r = 0; t > r; r++) n[r] = arguments[r];
        return pm(e, n)
    }
}

function $(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Om;
    if (im && im(e, null), !bm(t)) return e;
    let r = t.length;
    for (; r--;) {
        let i = t[r];
        if (typeof i == `string`) {
            let e = n(i);
            e !== i && (am(t) || (t[r] = e), i = e)
        }
        e[i] = !0
    }
    return e
}

function Wm(e) {
    for (let t = 0; e.length > t; t++) Rm(e, t) || (e[t] = null);
    return e
}

function Gm(e) {
    let t = um(null);
    for (let r of nm(e)) {
        var n = em(r, 2);
        let i = n[0],
            a = n[1];
        Rm(e, i) && (t[i] = bm(a) ? Wm(a) : a && typeof a == `object` && a.constructor === Object ? Gm(a) : a)
    }
    return t
}

function Km(e) {
    let t = um(null),
        n = rm(e),
        r = n.length;
    for (; r--;) t[n[r]] = e[n[r]];
    return t
}

function qm(e, t) {
    for (; e !== null;) {
        let n = sm(e, t);
        if (n) {
            if (n.get) return Q(n.get);
            if (typeof n.value == `function`) return Q(n.value)
        }
        e = om(e)
    }
    return function() {
        return null
    }
}
var Jm = cm(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),
    Ym = cm(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),
    Xm = cm([`feBlend`, `feColorMatrix`, `feComponentTransfer`, `feComposite`, `feConvolveMatrix`, `feDiffuseLighting`, `feDisplacementMap`, `feDistantLight`, `feDropShadow`, `feFlood`, `feFuncA`, `feFuncB`, `feFuncG`, `feFuncR`, `feGaussianBlur`, `feImage`, `feMerge`, `feMergeNode`, `feMorphology`, `feOffset`, `fePointLight`, `feSpecularLighting`, `feSpotLight`, `feTile`, `feTurbulence`]),
    Zm = cm([`animate`, `color-profile`, `cursor`, `discard`, `font-face`, `font-face-format`, `font-face-name`, `font-face-src`, `font-face-uri`, `foreignobject`, `hatch`, `hatchpath`, `mesh`, `meshgradient`, `meshpatch`, `meshrow`, `missing-glyph`, `script`, `set`, `solidcolor`, `unknown`, `use`]),
    Qm = cm(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),
    $m = cm([`maction`, `maligngroup`, `malignmark`, `mlongdiv`, `mscarries`, `mscarry`, `msgroup`, `mstack`, `msline`, `msrow`, `semantics`, `annotation`, `annotation-xml`, `mprescripts`, `none`]),
    eh = cm([`#text`]),
    th = cm(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),
    nh = cm(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),
    rh = cm(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),
    ih = cm([`xlink:href`, `xml:id`, `xlink:title`, `xml:space`, `xmlns:xlink`]),
    ah = lm(/{{[\w\W]*|^[\w\W]*}}/g),
    oh = lm(/<%[\w\W]*|^[\w\W]*%>/g),
    sh = lm(/\${[\w\W]*/g),
    ch = lm(/{{|}}|\${|<%|%>/),
    lh = lm(/[^\t\n\f\r ]/),
    uh = lm(/\u0000/g),
    dh = lm(/^data-[\-\w.\u00B7-\uFFFF]+$/),
    fh = lm(/^aria-[\-\w]+$/),
    ph = lm(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
    mh = lm(/^(?:\w+script|data):/i),
    hh = lm(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
    gh = lm(/^html$/i),
    _h = lm(/^[a-z][.\w]*(-[.\w]+)+$/i),
    vh = lm(/<[/\w!]/g),
    yh = lm(/<[/\w]/g),
    bh = lm(/<[/\w]|^-?>|--!?>|<!-$/g),
    xh = lm(/<\/no(script|embed|frames)/i),
    Sh = lm(/\/>/i),
    Ch = lm(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),
    wh = lm(/^[\r\n\t ]+/),
    Th = cm($({}, [`style`, `script`, `xmp`, `iframe`, `noembed`, `noframes`, `plaintext`, `noscript`])),
    Eh = cm($({}, [`textarea`, `title`])),
    Dh = cm($({}, [`area`, `base`, `basefont`, `bgsound`, `br`, `col`, `embed`, `frame`, `hr`, `img`, `input`, `keygen`, `link`, `meta`, `param`, `source`, `track`, `wbr`])),
    Oh = function() {
        return typeof window > `u` ? null : window
    },
    kh = function(e, t, n, r) {
        return Rm(e, t) && bm(e[t]) ? $(r.base ? Km(r.base) : {}, e[t], r.transform) : n
    },
    Ah = function(e, t, n) {
        let r = Rm(e, t) ? e[t] : void 0;
        return r && typeof r == `object` ? Gm(r) : n
    },
    jh = function e() {
        let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Oh(),
            n = t => e(t);
        if (n.version = `3.5.0`, n.removed = [], !t || !t.document || t.document.nodeType !== 9 || !t.Element) return n.isSupported = !1, n;
        let r = t.document,
            i = r,
            a = i.currentScript,
            o = t.HTMLTemplateElement,
            s = t.Node,
            c = t.NodeFilter,
            l = t.DOMParser,
            u = t.trustedTypes,
            d = t.Element.prototype,
            f = qm(d, `cloneNode`),
            p = qm(d, `remove`),
            m = qm(d, `removeChild`),
            h = qm(d, `removeAttributeNode`),
            g = qm(d, `nextSibling`),
            _ = qm(d, `childNodes`),
            v = qm(d, `parentNode`),
            y = qm(d, `shadowRoot`),
            b = qm(d, `attributes`),
            x = s && s.prototype ? qm(s.prototype, `nodeType`) : null,
            S = s && s.prototype ? qm(s.prototype, `nodeName`) : null,
            C = s && s.prototype ? qm(s.prototype, `ownerDocument`) : null,
            w = function(e) {
                return x ? x(e) : e.nodeType
            },
            T = function(e) {
                return S ? S(e) : e.nodeName
            },
            E = function(e) {
                for (; e !== null;) {
                    let t = sm(e, `namespaceURI`);
                    if (t) return t.get ? Q(t.get) : null;
                    e = om(e)
                }
                return null
            }(d),
            D = function(e) {
                return E ? E(e) : e.namespaceURI
            };
        if (typeof o == `function`) {
            let e = r.createElement(`template`);
            e.content && e.content.ownerDocument && (r = e.content.ownerDocument)
        }
        let O, k, A = ``,
            j = !1,
            M = 0,
            N = function() {
                if (M > 0) throw Hm(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)
            },
            P = function(e) {
                N(), M++;
                try {
                    return O.createHTML(e)
                } finally {
                    M--
                }
            },
            ee = function(e) {
                return O && Me ? P(e) : e
            },
            F = r.implementation,
            te = r.createNodeIterator,
            ne = r.createDocumentFragment,
            re = r.getElementsByTagName,
            ie = i.importNode,
            I = {
                afterSanitizeAttributes: [],
                afterSanitizeElements: [],
                afterSanitizeShadowDOM: [],
                beforeSanitizeAttributes: [],
                beforeSanitizeElements: [],
                beforeSanitizeShadowDOM: [],
                uponSanitizeAttribute: [],
                uponSanitizeElement: [],
                uponSanitizeShadowNode: []
            };
        n.isSupported = typeof nm == `function` && typeof v == `function` && F && F.createHTMLDocument !== void 0;
        let ae = ah,
            oe = oh,
            se = sh,
            ce = dh,
            le = fh,
            ue = mh,
            L = hh,
            de = _h,
            fe = ph,
            R = null,
            pe = $({}, [...Jm, ...Ym, ...Xm, ...Qm, ...eh]),
            z = null,
            me = $({}, [...th, ...nh, ...rh, ...ih]),
            he = null,
            ge = null,
            _e = null,
            ve = Object.seal(um(null, {
                tagCheck: {
                    writable: !0,
                    configurable: !1,
                    enumerable: !0,
                    value: null
                },
                attributeCheck: {
                    writable: !0,
                    configurable: !1,
                    enumerable: !0,
                    value: null
                }
            })),
            ye = !0,
            be = !0,
            xe = !1,
            Se = !0,
            Ce = !1,
            we = !0,
            Te = !1,
            Ee = !1,
            De = null,
            Oe = null,
            ke = !1,
            Ae = !1,
            je = !1,
            Me = !1,
            Ne = !0,
            Pe = !1,
            Fe = `user-content-`,
            Ie = !0,
            Le = !1,
            Re = null,
            ze = null,
            Be = !1,
            Ve = null,
            He = $({}, `annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),
            Ue = null,
            We = $({}, [`audio`, `video`, `img`, `source`, `image`, `track`]),
            Ge = null,
            Ke = $({}, [`alt`, `class`, `for`, `id`, `label`, `name`, `pattern`, `placeholder`, `role`, `summary`, `title`, `value`, `style`, `xmlns`]),
            qe = `http://www.w3.org/1998/Math/MathML`,
            Je = `http://www.w3.org/2000/svg`,
            Ye = `http://www.w3.org/1999/xhtml`,
            Xe = Ye,
            Ze = !1,
            Qe = null,
            $e = $({}, [qe, Je, Ye], km),
            et = cm($({}, [`mi`, `mo`, `mn`, `ms`, `mtext`])),
            tt = null,
            nt = cm($({}, [`annotation-xml`])),
            rt = null,
            it = cm(um(null)),
            at = $({}, [`title`, `style`, `font`, `a`, `script`]),
            ot = null,
            st = [`application/xhtml+xml`, `text/html`],
            B = null,
            ct = null,
            lt = null,
            ut = r.createElement(`form`),
            dt = function(e) {
                return e instanceof RegExp || e instanceof Function
            },
            ft = function() {
                let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
                e && typeof e == `object` || (e = {}), e = Gm(e), ot = st.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? `text/html` : e.PARSER_MEDIA_TYPE, B = ot === `application/xhtml+xml` ? km : Om, R = kh(e, `ALLOWED_TAGS`, pe, {
                    transform: B
                }), z = kh(e, `ALLOWED_ATTR`, me, {
                    transform: B
                }), Qe = kh(e, `ALLOWED_NAMESPACES`, $e, {
                    transform: km
                }), Ge = kh(e, `ADD_URI_SAFE_ATTR`, Ke, {
                    transform: B,
                    base: Ke
                }), Ue = kh(e, `ADD_DATA_URI_TAGS`, We, {
                    transform: B,
                    base: We
                }), Ve = kh(e, `FORBID_CONTENTS`, He, {
                    transform: B
                }), ge = kh(e, `FORBID_TAGS`, um(null), {
                    transform: B
                }), _e = kh(e, `FORBID_ATTR`, um(null), {
                    transform: B
                }), Be = !!Rm(e, `USE_PROFILES`) && (e.USE_PROFILES && typeof e.USE_PROFILES == `object` ? Gm(e.USE_PROFILES) : e.USE_PROFILES), ye = !1 !== e.ALLOW_ARIA_ATTR, be = !1 !== e.ALLOW_DATA_ATTR, xe = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Se = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, Ce = e.SAFE_FOR_TEMPLATES || !1, we = !1 !== e.SAFE_FOR_XML, Te = e.WHOLE_DOCUMENT || !1, Ae = e.RETURN_DOM || !1, je = e.RETURN_DOM_FRAGMENT || !1, Me = e.RETURN_TRUSTED_TYPE || !1, ke = e.FORCE_BODY || !1, Ne = !1 !== e.SANITIZE_DOM, Pe = e.SANITIZE_NAMED_PROPS || !1, Ie = !1 !== e.KEEP_CONTENT, Le = e.IN_PLACE || !1, fe = function(e) {
                    if (!e) return !1;
                    try {
                        return Vm(e, ``), !0
                    } catch {
                        return !1
                    }
                }(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : ph, Xe = typeof e.NAMESPACE == `string` ? e.NAMESPACE : Ye, tt = Ah(e, `MATHML_TEXT_INTEGRATION_POINTS`, et), rt = Ah(e, `HTML_INTEGRATION_POINTS`, nt);
                let t = Ah(e, `CUSTOM_ELEMENT_HANDLING`, it);
                if (he = um(null), Rm(t, `tagNameCheck`) && dt(t.tagNameCheck) && (he.tagNameCheck = t.tagNameCheck), Rm(t, `attributeNameCheck`) && dt(t.attributeNameCheck) && (he.attributeNameCheck = t.attributeNameCheck), Rm(t, `allowCustomizedBuiltInElements`) && typeof t.allowCustomizedBuiltInElements == `boolean` && (he.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), lm(he), Ce && (be = !1), je && (Ae = !0), Be && ((Rm(e, `ALLOWED_TAGS`) || Rm(e, `ALLOWED_ATTR`)) && typeof console < `u` && typeof console.warn == `function` && console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`), R = $({}, eh), z = um(null), !0 === Be.html && ($(R, Jm), $(z, th)), !0 === Be.svg && ($(R, Ym), $(z, nh), $(z, ih)), !0 === Be.svgFilters && ($(R, Xm), $(z, nh), $(z, ih)), !0 === Be.mathMl && ($(R, Qm), $(z, rh), $(z, ih))), ve.tagCheck = null, ve.attributeCheck = null, Rm(e, `ADD_TAGS`) && (typeof e.ADD_TAGS == `function` ? ve.tagCheck = e.ADD_TAGS : bm(e.ADD_TAGS) && (R === pe && (R = Km(R)), $(R, e.ADD_TAGS, B))), Rm(e, `ADD_ATTR`) && (typeof e.ADD_ATTR == `function` ? ve.attributeCheck = e.ADD_ATTR : bm(e.ADD_ATTR) && (z === me && (z = Km(z)), $(z, e.ADD_ATTR, B))), Rm(e, `ADD_FORBID_CONTENTS`) && bm(e.ADD_FORBID_CONTENTS) && (Ve === He && (Ve = Km(Ve)), $(Ve, e.ADD_FORBID_CONTENTS, B)), Ie && (R[`#text`] = !0), Te && $(R, [`html`, `head`, `body`]), R.table && (R.tbody = !0, delete ge.tbody), e.TRUSTED_TYPES_POLICY) {
                    if (typeof e.TRUSTED_TYPES_POLICY.createHTML != `function`) throw Hm(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);
                    if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != `function`) throw Hm(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);
                    let t = O;
                    O = e.TRUSTED_TYPES_POLICY;
                    try {
                        A = P(``)
                    } catch (e) {
                        throw O = t, e
                    }
                } else e.TRUSTED_TYPES_POLICY === null ? (O = void 0, A = ``) : (O === void 0 && (j || = (k = function(e, t) {
                    if (typeof e != `object` || typeof e.createPolicy != `function`) return null;
                    let n = null,
                        r = `data-tt-policy-suffix`;
                    t && t.hasAttribute(r) && (n = t.getAttribute(r));
                    let i = `dompurify` + (n ? `#` + n : ``);
                    try {
                        return e.createPolicy(i, {
                            createHTML: e => e,
                            createScriptURL: e => e
                        })
                    } catch {
                        return console.warn(`TrustedTypes policy ` + i + ` could not be created.`), null
                    }
                }(u, a), !0), O = k), O && typeof A == `string` && (A = P(``)));
                ct = cm(e)
            },
            pt = $({}, [...Ym, ...Xm, ...Zm]),
            mt = $({}, [...Qm, ...$m]),
            ht = function(e) {
                _m(n.removed, {
                    element: e
                }), Tt(e);
                try {
                    v(e).removeChild(e)
                } catch {
                    if (p(e), !v(e)) throw Hm(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)
                }
            },
            gt = function(e, t, n) {
                try {
                    h(e, t)
                } catch {
                    try {
                        e.removeAttribute(n)
                    } catch {}
                }
            },
            _t = function(e, t, r) {
                if (!r) try {
                    r = t.getAttributeNode(e)
                } catch {
                    r = null
                }
                if (_m(n.removed, {
                        attribute: r || null,
                        from: t
                    }), r) gt(t, r, e);
                else try {
                    t.removeAttribute(e)
                } catch {}
                if (e === `is`) {
                    if (Ae || je) try {
                        ht(t)
                    } catch {} else try {
                        t.setAttribute(e, ``)
                    } catch {}
                }
            },
            vt = function(e, t) {
                let n = b(e);
                if (n)
                    for (let r = n.length - 1; r >= 0; --r) {
                        let i = n[r],
                            a = i && i.name;
                        typeof a != `string` || t && z[B(a)] || gt(e, i, a)
                    }
            },
            yt = function(e, t) {
                let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2],
                    r = [e];
                for (; r.length > 0;) {
                    let e = r.pop();
                    if (!1 === t(e)) continue;
                    if (n && w(e) === 1) {
                        let t = y(e);
                        Pt(t) && r.push(t)
                    }
                    let i = _(e);
                    if (i)
                        for (let e = i.length - 1; e >= 0; --e) r.push(i[e])
                }
            },
            bt = function(e) {
                yt(e, e => {
                    w(e) === 1 && vt(e, !0)
                })
            },
            xt = function(e) {
                let t = [];
                return yt(e, e => {
                    t.push(e)
                }, !0), t
            },
            St = function(e, t) {
                let r = !1;
                return mm(n.removed, t => {
                        t.element && (r || = t.element === e, bt(t.element))
                    }),
                    function(e, t) {
                        let n = xm();
                        mm(xt(e), e => {
                            w(e) === 1 && Sm(n, e)
                        }), mm(t, e => {
                            w(e) !== 1 || Cm(n, e) || vt(e, !0)
                        })
                    }(e, t), r
            },
            Ct = function(e, t) {
                (function(e) {
                    bt(e);
                    let t = _(e);
                    t && mm(vm(t), t => {
                        try {
                            m(e, t)
                        } catch {}
                    }), w(e) === 1 && vt(e, !1)
                })(e), St(e, t)
            },
            wt = function(e, t, n, r) {
                let i = Ot(e),
                    a;
                for (; a = i.nextNode();) Cm(r, a) && !Cm(Re, a) && (t && It(I.uponSanitizeShadowNode, a, null), qt(a, n))
            },
            Tt = function(e) {
                Re && (wm(Re, e), Em(ze, e) === void 0 && Dm(ze, e, 0))
            },
            Et = function(e, t) {
                return !!we && (e === `patchsrc` || e === `for` && t !== `label` && t !== `output`)
            },
            Dt = function(e) {
                let t = null,
                    n = null;
                if (ke) e = `<remove></remove>` + e;
                else {
                    let t = Am(e, wh);
                    n = t && t[0]
                }
                ot === `application/xhtml+xml` && Xe === Ye && (e = `<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>` + e + `</body></html>`);
                let i = O ? P(e) : e;
                if (Xe === Ye) try {
                    t = new l().parseFromString(i, ot)
                } catch {}
                if (!t || !t.documentElement) {
                    t = F.createDocument(Xe, `template`, null);
                    try {
                        t.documentElement.innerHTML = Ze ? A : i
                    } catch {}
                }
                let a = t.body || t.documentElement;
                return e && n && a.insertBefore(r.createTextNode(n), a.childNodes[0] || null), Xe === Ye ? re.call(t, Te ? `html` : `body`)[0] : Te ? t.documentElement : a
            },
            Ot = function(e) {
                let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1],
                    n = C ? C(e) : e.ownerDocument;
                return te.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null)
            },
            kt = function(e) {
                return e = jm(e, ae, ` `), e = jm(e, oe, ` `), jm(e, se, ` `)
            },
            At = function(e) {
                jt(e);
                let t = e.querySelectorAll ? .call(e, `template`);
                t && mm(t, e => {
                    Pt(e.content) && At(e.content)
                })
            },
            V = $({}, [`caption`, `colgroup`, `col`, `thead`, `tbody`, `tfoot`, `tr`, `td`, `th`, `style`, `script`, `template`]),
            jt = function(e) {
                (function(e) {
                    if (ot === `application/xhtml+xml`) return;
                    let t = e.querySelectorAll ? .call(e, `table,tbody,thead,tfoot,tr,colgroup`);
                    t && t.length !== 0 && mm(t, t => {
                        mm(vm(_(t)), n => {
                            let r = w(n);
                            if (!(r === 3 ? Vm(lh, n.data) : r === 1 && !V[Om(T(n))])) return;
                            let i = t;
                            for (; i && Om(T(i)) !== `table`;) i = i === e ? null : v(i);
                            let a = i && i !== e ? v(i) : null;
                            if (a) try {
                                a.insertBefore(n, i)
                            } catch {}
                        })
                    })
                })(e), e.normalize();
                let t = Ot(e, !0),
                    n = null,
                    r = t.nextNode();
                for (; r;) {
                    let e = r.data;
                    if (Vm(uh, e) && (e = jm(e, uh, ``), r.data = e), Vm(ch, e) && (e = kt(e), r.data = e), e && w(r) === 3) {
                        if (n) {
                            let t = n.data;
                            Vm(ch, t[t.length - 1] + e[0]) && (n.data = kt(t + e[0]))
                        }
                        n = r
                    }
                    r = t.nextNode()
                }
            },
            Mt = function(e) {
                let t = S ? S(e) : null;
                return typeof t == `string` && B(t) === `form` && (typeof e.nodeName != `string` || typeof e.textContent != `string` || typeof e.removeChild != `function` || e.attributes !== b(e) || typeof e.removeAttribute != `function` || typeof e.removeAttributeNode != `function` || typeof e.getAttributeNode != `function` || typeof e.setAttribute != `function` || typeof e.namespaceURI != `string` || typeof e.insertBefore != `function` || typeof e.hasChildNodes != `function` || e.nodeType !== x(e) || e.childNodes !== _(e))
            },
            Nt = function(e) {
                if (!x || typeof e != `object` || !e) return null;
                try {
                    let t = x(e);
                    return typeof t == `number` ? t : null
                } catch {
                    return null
                }
            },
            Pt = function(e) {
                return Nt(e) === 11
            },
            Ft = function(e) {
                return Nt(e) !== null
            };

        function It(e, t, r) {
            e.length !== 0 && mm(e, e => {
                e.call(n, t, r, ct)
            })
        }
        let Lt = function(e, t) {
                if (e instanceof RegExp) return Vm(e, t);
                if (e instanceof Function) {
                    for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2; n > i; i++) r[i - 2] = arguments[i];
                    return !!e(t, ...r)
                }
                return !1
            },
            Rt = function(e, t, n, r) {
                return e.length === 0 ? t : t === n || t === r ? Km(t) : t
            },
            zt = function(e, t) {
                return e !== t && v(e) === null && (Le && bt(e), Tt(e), !0)
            },
            Bt = function(e, t) {
                if (function(e) {
                        if (!Re) return;
                        Sm(Re, e);
                        let t = Em(ze, e);
                        if (t !== void 0) {
                            if (t >= 8) throw Hm(`the tree kept changing during in-place sanitization; refusing to return it`);
                            Dm(ze, e, t + 1)
                        }
                    }(e), It(I.beforeSanitizeElements, e, null), zt(e, t)) return !0;
                if (Mt(e)) return ht(e), !0;
                let r = B(T(e)),
                    i = w(e);
                if (R = Rt(I.uponSanitizeElement, R, pe, De), It(I.uponSanitizeElement, e, {
                        tagName: r,
                        allowedTags: R
                    }), zt(e, t)) return !0;
                if (function(e, t, n) {
                        return !!(we && n === 1 && e.hasChildNodes() && !Ft(e.firstElementChild) && Vm(vh, e.textContent) && Vm(vh, e.innerHTML)) || !(!we || n !== 1 || ! function(e, t) {
                            let n = !!Dh[t],
                                r = !!Th[t];
                            return !!(n || r || Eh[t]) && D(e) === Ye && (n ? e.hasChildNodes() : !!Ft(e.firstElementChild) || r && typeof e.textContent == `string` && Vm(vh, e.textContent))
                        }(e, t)) || n === 7 || !(!we || n !== 8 || !Vm(bh, e.data))
                    }(e, r, i)) return ht(e), !0;
                if ((ge[r] || !(ve.tagCheck instanceof Function && ve.tagCheck(r)) && !R[r]) && function(e, t, n) {
                        if (!ge[t] && Ut(t) && Lt(he.tagNameCheck, t)) return !1;
                        if (Ie && !Ve[t] && !Ve[Om(t)]) {
                            let t = v(e),
                                r = _(e);
                            if (r && t)
                                for (let i = r.length - 1; i >= 0; --i) {
                                    let a = e === n ? f(r[i], !0) : r[i];
                                    t.insertBefore(a, g(e))
                                }
                        }
                        return ht(e), !0
                    }(e, r, t)) return !0;
                if (i === 1 && ! function(e) {
                        let t = D(e),
                            n = Om(T(e)),
                            r = v(e),
                            i = Xe,
                            a = `template`;
                        return r && w(r) === 1 && (i = D(r), a = Om(T(r))), !!Qe[t] && (t === Je ? function(e, t, n) {
                            return t === Ye ? e === `svg` : t === qe ? e === `svg` && (n === `annotation-xml` || tt[n]) : !!pt[e]
                        }(n, i, a) : t === qe ? function(e, t, n) {
                            return t === Ye ? e === `math` : t === Je ? e === `math` && rt[n] : !!mt[e]
                        }(n, i, a) : t === Ye ? function(e, t, n) {
                            return !(t === Je && !rt[n]) && !(t === qe && !tt[n]) && !mt[e] && (at[e] || !pt[e])
                        }(n, i, a) : ot === `application/xhtml+xml`)
                    }(e) || (r === `noscript` || r === `noembed` || r === `noframes`) && Vm(xh, e.innerHTML)) return ht(e), !0;
                if (Ce && i === 3) {
                    let t = e.textContent,
                        r = kt(t);
                    t !== r && (_m(n.removed, {
                        element: e.cloneNode()
                    }), e.textContent = r)
                }
                return It(I.afterSanitizeElements, e, null), zt(e, t)
            },
            Vt = function(e, t, n) {
                if (_e[t] || Et(t, e) || Ne && (t === `id` || t === `name`) && (n in r || n in ut)) return !1;
                let i = z[t] || ve.attributeCheck instanceof Function && ve.attributeCheck(t, e);
                if (be && Vm(ce, t) || ye && Vm(le, t)) return !0;
                if (!i) return Ut(e) && Lt(he.tagNameCheck, e) && Lt(he.attributeNameCheck, t, e) || t === `is` && he.allowCustomizedBuiltInElements && Lt(he.tagNameCheck, n);
                if (Ge[t]) return !0;
                let a = jm(n, L, ``);
                return !(!Vm(fe, a) && (t !== `src` && t !== `xlink:href` && t !== `href` || e === `script` || Mm(n, `data:`) !== 0 || !Ue[e]) && (!xe || Vm(ue, a)) && n)
            },
            Ht = $({}, [`annotation-xml`, `color-profile`, `font-face`, `font-face-format`, `font-face-name`, `font-face-src`, `font-face-uri`, `missing-glyph`]),
            Ut = function(e) {
                return !Ht[Om(e)] && Vm(de, e)
            },
            Wt = function(e, t, n, r) {
                if (O && typeof u == `object` && typeof u.getAttributeType == `function` && !n) switch (u.getAttributeType(e, t)) {
                    case `TrustedHTML`:
                        return P(r);
                    case `TrustedScriptURL`:
                        return function(e) {
                            N(), M++;
                            try {
                                return O.createScriptURL(e)
                            } finally {
                                M--
                            }
                        }(r)
                }
                return r
            },
            Gt = function(e, t, n, r) {
                try {
                    return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !Mt(e) || (ht(e), !1)
                } catch {
                    return _t(t, e), !1
                }
            },
            Kt = function(e, t) {
                return !(!we || !Vm(Ch, t)) || Om(e) === `attributename` && Mm(t, `href`) !== -1
            },
            qt = function(e, t) {
                Bt(e, t),
                    function(e, t) {
                        if (It(I.beforeSanitizeAttributes, e, null), zt(e, t)) return;
                        let r = w(i = e) === 1 ? b(i) : null;
                        var i;
                        if (!r || Mt(e)) return;
                        z = Rt(I.uponSanitizeAttribute, z, me, Oe);
                        let a = {
                                attrName: ``,
                                attrValue: ``,
                                keepAttr: !0,
                                allowedAttributes: z,
                                forceKeepAttr: void 0
                            },
                            o = r.length,
                            s = B(T(e));
                        for (; o--;) {
                            let t = r[o];
                            if (!t) continue;
                            let i = t.name,
                                c = t.namespaceURI,
                                l = t.value,
                                u = B(i),
                                d = l,
                                f = i === `value` ? d : Nm(d),
                                p = !1;
                            a.attrName = u, a.attrValue = f, a.keepAttr = !0, a.forceKeepAttr = void 0, It(I.uponSanitizeAttribute, e, a), f = a.attrValue, !Pe || u !== `id` && u !== `name` || Mm(f, Fe) === 0 || (_t(i, e, t), f = Fe + f, p = !0), Kt(i, f) ? _t(i, e, t) : a.forceKeepAttr || (!a.keepAttr || !Se && Vm(Sh, f) ? _t(i, e, t) : (Ce && (f = kt(f)), Vt(s, u, f) ? (f = Wt(s, u, c, f), f !== d && Gt(e, i, c, f) && p && gm(n.removed)) : _t(i, e, t)))
                        }
                        It(I.afterSanitizeAttributes, e, null), zt(e, t)
                    }(e, t), Pt(e.content) && Jt(e.content)
            },
            Jt = function(e) {
                let t = null,
                    n = Ot(e);
                for (It(I.beforeSanitizeShadowDOM, e, null); t = n.nextNode();)
                    if (It(I.uponSanitizeShadowNode, t, null), qt(t, e), w(t) === 1) {
                        let e = y(t);
                        Pt(e) && (Yt(e), Jt(e))
                    }
                Ce && jt(e), It(I.afterSanitizeShadowDOM, e, null)
            },
            Yt = function(e) {
                let t = [{
                    node: e,
                    shadow: null
                }];
                for (; t.length > 0;) {
                    let e = t.pop();
                    if (e.shadow) {
                        Jt(e.shadow);
                        continue
                    }
                    let n = e.node,
                        r = w(n) === 1,
                        i = _(n);
                    if (i)
                        for (let e = i.length - 1; e >= 0; --e) t.push({
                            node: i[e],
                            shadow: null
                        });
                    if (r) {
                        let e = S ? S(n) : null;
                        if (typeof e == `string` && B(e) === `template`) {
                            let e = n.content;
                            Pt(e) && t.push({
                                node: e,
                                shadow: null
                            })
                        }
                    }
                    if (r) {
                        let e = y(n);
                        Pt(e) && t.push({
                            node: null,
                            shadow: e
                        }, {
                            node: e,
                            shadow: null
                        })
                    }
                }
            };
        return n.sanitize = function(e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                r = lt,
                a = R,
                o = z,
                s = n.removed;
            lt = null;
            try {
                return function(e) {
                    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                        r = null,
                        a = null,
                        o = null,
                        s = null;
                    if (Ze = !e, Ze && (e = `<!-->`), typeof e != `string` && !Ft(e) && typeof(e = function(e) {
                            switch (typeof e) {
                                case `string`:
                                    return e;
                                case `number`:
                                    return Pm(e);
                                case `boolean`:
                                    return Fm(e);
                                case `bigint`:
                                    return Im ? Im(e) : `0`;
                                case `symbol`:
                                    return Lm ? Lm(e) : `Symbol()`;
                                case `undefined`:
                                default:
                                    return zm(e);
                                case `function`:
                                case `object`:
                                    {
                                        if (e === null) return zm(e);
                                        let t = e,
                                            n = qm(t, `toString`);
                                        if (typeof n == `function`) {
                                            let e = n(t);
                                            return typeof e == `string` ? e : zm(e)
                                        }
                                        return zm(e)
                                    }
                            }
                        }(e)) != `string`) throw Hm(`dirty is not a string, aborting`);
                    if (!n.isSupported) return e;
                    Ee ? (R = De, z = Oe) : ft(t), lt = ct, n.removed = [];
                    let c = Le && typeof e != `string` && Ft(e),
                        l = [],
                        u = Re,
                        d = ze;
                    if (c) {
                        we && yt(e, e => {
                            let t = w(e);
                            if (t === 7 || t === 8 && Vm(yh, e.data)) {
                                try {
                                    p(e)
                                } catch {}
                                return !1
                            }
                            if (t === 1) {
                                let t = e,
                                    n = B(T(e));
                                try {
                                    t.hasAttribute && t.hasAttribute(`patchsrc`) && t.removeAttribute(`patchsrc`), t.hasAttribute && t.hasAttribute(`for`) && Et(`for`, n) && t.removeAttribute(`for`)
                                } catch {}
                            }
                            return !0
                        }), l = xt(e);
                        let t = T(e);
                        if (typeof t == `string`) {
                            let n = B(t);
                            if (!R[n] || ge[n]) throw Ct(e, l), Hm(`root node is forbidden and cannot be sanitized in-place`)
                        }
                        if (Mt(e)) throw Ct(e, l), Hm(`root node is clobbered and cannot be sanitized in-place`);
                        Re = xm(), ze = Tm()
                    } else if (Ft(e)) r = Dt(`<!---->`), a = r.ownerDocument.importNode(e, !0), a.nodeType === 1 && a.nodeName === `BODY` || a.nodeName === `HTML` ? r = a : r.appendChild(a), Yt(r);
                    else {
                        if (!Ae && !Ce && !Te && e.indexOf(`<`) === -1) return ee(e);
                        if (r = Dt(e), !r) return Ae ? null : Me ? A : ``
                    }
                    r && ke && ht(r.firstChild);
                    let f = c ? e : r;
                    try {
                        c && Yt(e);
                        let t = Ot(f);
                        for (; o = t.nextNode();) qt(o, f);
                        c && function(e, t) {
                            let n = Re,
                                r = null,
                                i = () => (r || (r = xm(), mm(t, e => {
                                    Sm(r, e)
                                })), r);
                            for (let t = 0;; t++) {
                                let r = xt(e),
                                    a = [e],
                                    o = !1;
                                if (mm(r, e => {
                                        w(e) === 11 ? _m(a, e) : o || Cm(n, e) || (o = Cm(i(), e))
                                    }), !o) return;
                                if (t >= 8) throw Hm(`the tree kept changing during in-place sanitization; refusing to return it`);
                                mm(a, (t, n) => {
                                    wt(t, n > 0, e, i())
                                })
                            }
                        }(e, l)
                    } catch (t) {
                        throw c && Ct(e, l), t
                    } finally {
                        Re = u, ze = d
                    }
                    if (c) {
                        if (St(e, l)) throw Hm(`a node selected for removal could not be safely returned; refusing to sanitize in place`);
                        return Ce && At(e), e
                    }
                    if (Ae) {
                        if (Ce && At(r), je)
                            for (s = ne.call(r.ownerDocument); r.firstChild;) s.appendChild(r.firstChild);
                        else s = r;
                        return (z.shadowroot || z.shadowrootmode) && (s = ie.call(i, s, !0)), s
                    }
                    Ce && jt(r);
                    let m = Te ? r.outerHTML : r.innerHTML;
                    return Te && R[`!doctype`] && r.ownerDocument && r.ownerDocument.doctype && r.ownerDocument.doctype.name && Vm(gh, r.ownerDocument.doctype.name) && (m = `<!DOCTYPE ` + r.ownerDocument.doctype.name + `>
` + m), ee(m)
                }(e, t)
            } finally {
                lt = r, r && (Ee || ft(r), R = a, z = o, n.removed = s)
            }
        }, n.setConfig = function() {
            ft(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}), Ee = !0, De = R, Oe = z
        }, n.clearConfig = function() {
            ct = null, Ee = !1, De = null, Oe = null, O = k, A = ``
        }, n.isValidAttribute = function(e, t, n) {
            ct || ft({});
            let r = B(e),
                i = B(t);
            return (typeof n != `string` || !(Kt(t, n) || !Se && Vm(Sh, n))) && Vt(r, i, n)
        }, n.addHook = function(e, t) {
            typeof t == `function` && Rm(I, e) && _m(I[e], t)
        }, n.removeHook = function(e, t) {
            if (Rm(I, e)) {
                if (t !== void 0) {
                    let n = hm(I[e], t);
                    return n === -1 ? void 0 : ym(I[e], n, 1)[0]
                }
                return gm(I[e])
            }
        }, n.removeHooks = function(e) {
            Rm(I, e) && (I[e] = [])
        }, n.removeAllHooks = function() {
            I = {
                afterSanitizeAttributes: [],
                afterSanitizeElements: [],
                afterSanitizeShadowDOM: [],
                beforeSanitizeAttributes: [],
                beforeSanitizeElements: [],
                beforeSanitizeShadowDOM: [],
                uponSanitizeAttribute: [],
                uponSanitizeElement: [],
                uponSanitizeShadowNode: []
            }
        }, n
    }(),
    Mh = `Refusing to render web experiment since the viewer is a likely bot`,
    Nh = {
        ADD_ATTR: (e, t) => e === `target` && t === `a` || e === `form` && /^(button|fieldset|input|output|select|textarea)$/.test(t),
        ADD_URI_SAFE_ATTR: [`form`]
    },
    Ph, Fh = {
        icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) > -1,
        not_icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) === -1,
        regex: (e, t) => Qi(t, e),
        not_regex: (e, t) => ea.not_regex([e], [t]),
        exact: (e, t) => t === e,
        is_not: (e, t) => t !== e
    },
    Ih = U(`[Conversations]`),
    Lh = `Conversations not available yet.`;

function Rh(e, t) {
    let n = e ? .flushIntervalMs ? ? 3e3,
        r = e ? .maxBufferSize ? ? 100,
        i = t ? .consoleCapture ? void 0 : e ? .maxLogsPerInterval ? ? 1e3,
        a = k(i) ? Math.max(r, 2048) : Math.max(r, i),
        o = V(V({}, function() {
            let e = ``,
                t = ``;
            try {
                var n;
                let r = `u` > typeof globalThis ? globalThis : `u` > typeof window ? window : void 0,
                    i = r == null || (n = r.navigator) == null ? void 0 : n.userAgent;
                i && ([e, t] = ut(i))
            } catch {}
            return function(e, t) {
                let n = function(e) {
                    if (e) return {}.hasOwnProperty.call(Nr, e) ? Nr[e] : e
                }(e);
                return V(V({}, n ? {
                    "os.name": n
                } : {}), t ? {
                    "os.version": t
                } : {})
            }(e, t)
        }()), e ? .resourceAttributes);
    return {
        serviceName: o ? .[`service.name`] ? ? e ? .serviceName ? ? t ? .serviceNameDefault,
        serviceVersion: o ? .[`service.version`] ? ? e ? .serviceVersion,
        environment: o ? .[`deployment.environment`] ? ? e ? .environment,
        resourceAttributes: o,
        beforeSend: e ? .beforeSend,
        flushIntervalMs: n,
        maxBufferSize: r,
        maxQueueSize: a,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: n,
        maxLogsPerInterval: i,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
    }
}
var zh = [`debug`, `log`, `warn`, `error`, `info`],
    Bh = `console`,
    Vh = `__posthogHandledLogsRequestError`,
    Hh = (e, t) => {
        let n = e instanceof Error ? e : Error(t);
        return n[Vh] = !0, n
    },
    Uh = e => !!e && typeof e == `object` && !0 === e[Vh],
    Wh = class {
        get gp() {
            return V(V({}, this.R), {}, {
                error: (...e) => {
                    e.some(Uh) || this.R.error(...e)
                }
            })
        }
        constructor(e, t) {
            this.xa = e, this.mp = t, this.name = `logs`, this.yp = !1, this.bp = !1, this._p = !1, this.R = U(`[logs]`), this.sh = [], this.wp = [], this.ov = 0, this.kp = !1, this.ar = !1, this.Sp = [], this.xp = [], this.$p = !1, this.Cp = !1, this.Tp = !1, this.Mp = () => {
                var e, t;
                this.ar || (this.ov = 0, (e = this.Ip) == null || e.onReconnect(), (t = this.Ep) == null || t.onReconnect())
            }, this.yp = !!e.get() ? .captureConsoleLogs
        }
        get Ap() {
            return !0
        }
        Rp() {}
        Op() {
            if (!this.Tp) {
                try {
                    this.Tv = typeof window > `u` ? void 0 : window
                } catch {
                    this.Tv = void 0
                }
                this.Tv && (K(this.Tv, `online`, this.Mp), this.Tp = !0)
            }
        }
        Pp(e, t, n, r) {
            this.Op();
            let i = Rh(this.xa.get(), n);
            return [new Ur(this.Fp(e, t), i, this.gp, () => this.mp(), e => e(), void 0, r), i]
        }
        Dp() {
            let e = this.xa.get();
            var t;
            return this.Ip && this.Lp === e || ((t = this.Ip) == null || t.reset(), this.Lp = e, [this.Ip, this.Np] = this.Pp(() => this.sh, e => {
                this.sh = e
            })), this.Ip
        }
        jp() {
            let e = this.xa.get();
            var t;
            return this.Ep && this.qp === e || ((t = this.Ep) == null || t.reset(), this.qp = e, [this.Ep, this.Bp] = this.Pp(() => this.wp, e => {
                this.wp = e
            }, {
                serviceNameDefault: `posthog-browser-logs`,
                consoleCapture: !0
            }, Bh)), this.Ep
        }
        setup(e) {
            if (!this.ar && !this.kp) return this.kp = !0, this.wa = e, this.R = e.logger.createLogger(`[logs]`), jf(e.kv.initialize(), () => {
                this.ar || this.Mv(e)
            })
        }
        Mv(e) {
            var t;
            this.Op(), (t = this.xa.get()) != null && t.captureConsoleLogs && (this.yp = !0), (this.yp || this.xa.remoteConfigWillArrive && e.kv.get(this.xa.captureHintKey)) && this.zp();
            let n = !1,
                r = e.onRemoteConfig(e => {
                    n = e.ok && !0 === e.config.logs ? .captureConsoleLogs, this.onRemoteConfig(e)
                });
            this.ar ? r.dispose() : (this.Da = r, n || this.loadIfEnabled())
        }
        dispose() {
            var e, t, n, r, i, a, o;
            this.ar || (this.ar = !0, this.Hp(), (e = this.Da) == null || e.dispose(), this.Da = void 0, this.wa = void 0, this._p = !1, (t = this.Tv) == null || t.removeEventListener(`online`, this.Mp), (n = this.Up) == null || n.call(this), this.Up = void 0, (r = this.Ip) == null || r.clearQueue(), (i = this.Ep) == null || i.clearQueue(), (a = this.Ip) == null || a.reset(), (o = this.Ep) == null || o.reset())
        }
        onRemoteConfig(e) {
            var t;
            if (this.ar) return;
            let n = e.ok ? e.config.logs ? .captureConsoleLogs : void 0;
            N(n) ? this.Wp() : ((t = this.wa) == null || t.kv.set(this.xa.captureHintKey, !!n), n ? (this.yp = !0, this.bp || this.zp(), this.loadIfEnabled()) : this.Wp())
        }
        reset() {
            var e, t, n, r;
            this.Hp(), (e = this.Ip) == null || e.clearQueue(), this.sh = [], (t = this.Ip) == null || t.reset(), (n = this.Ep) == null || n.clearQueue(), this.wp = [], (r = this.Ep) == null || r.reset(), this.ov = 0
        }
        captureLog(e) {
            !this.ar && this.wa && this.Dp().captureLog(e)
        }
        captureConsoleLog(e) {
            !this.ar && this.wa && this.jp().captureLog(e)
        }
        captureBufferedConsoleLog(e, t, n) {
            !this.ar && this.wa && this.jp().captureLog(e, {
                context: t,
                occurredAtMs: n
            })
        }
        Of() {
            var e;
            this.Hp(), (e = this.Ep) == null || e.clearQueue(), this.wp = []
        }
        Wp() {
            this.yp || this.Hp()
        }
        zp() {
            if (this.$p || !this.Tv ? .console) return;
            let e = Rh(this.xa.get()).maxBufferSize,
                t = !0;
            this.xp.push(() => {
                t = !1
            });
            for (let n of zh) {
                let r;
                try {
                    r = vf(this.Tv.console[n])
                } catch {
                    continue
                }
                r && this.xp.push(kf(this.Tv.console, n, i => {
                    let a = (...r) => {
                        try {
                            t && this.Vp(n, r, e)
                        } catch {}
                        return i.apply(this.Tv.console, r)
                    };
                    return a.__rrweb_original__ = r, a
                }))
            }
            this.$p = !0, this.Gp = setTimeout(() => {
                this.Hp()
            }, 3e4)
        }
        Vp(e, t, n) {
            if (this.$p && !this.Cp && t.length !== 0) {
                if (this.wa ? .canCapture) {
                    if (n > this.Sp.length) {
                        this.Cp = !0;
                        try {
                            this.Sp.push({
                                level: e,
                                args: t,
                                occurredAtMs: Date.now(),
                                context: this.mp()
                            })
                        } finally {
                            this.Cp = !1
                        }
                    }
                } else this.Hp()
            }
        }
        Hp() {
            if (this.Sp = [], this.$p) {
                this.$p = !1, this.Gp && = (clearTimeout(this.Gp), void 0);
                for (let e of this.xp) e();
                this.xp = []
            }
        }
        Jp() {
            let e = this.Sp;
            return this.Hp(), e
        }
        get logger() {
            return this.Qp || = {
                trace: (e, t) => this.captureLog({
                    body: e,
                    level: `trace`,
                    attributes: t
                }),
                debug: (e, t) => this.captureLog({
                    body: e,
                    level: `debug`,
                    attributes: t
                }),
                info: (e, t) => this.captureLog({
                    body: e,
                    level: `info`,
                    attributes: t
                }),
                warn: (e, t) => this.captureLog({
                    body: e,
                    level: `warn`,
                    attributes: t
                }),
                error: (e, t) => this.captureLog({
                    body: e,
                    level: `error`,
                    attributes: t
                }),
                fatal: (e, t) => this.captureLog({
                    body: e,
                    level: `fatal`,
                    attributes: t
                })
            }, this.Qp
        }
        flushLogs(e) {
            this.wa && (e ? this.Zp(e) : (this.Ip && this.Ip.flush().catch(e => this.Kp(e)), this.Ep && this.Ep.flush().catch(e => this.Kp(e))))
        }
        flush() {
            var e = this;
            return L(function*() {
                let t = e.Ip ? .flush().catch(t => e.Kp(t)),
                    n = e.Ep ? .flush().catch(t => e.Kp(t));
                yield t, yield n
            })()
        }
        Kp(e) {
            Uh(e) || this.R.error(`PostHog logs flush failed:`, e)
        }
        loadIfEnabled() {
            if (this.ar || !this.yp || this.bp || this._p) return;
            let e = this.Rp();
            if (e) {
                this._p = !0;
                try {
                    e((e, t) => {
                        if (this._p = !1, !this.ar && this.yp) {
                            if (e || !t) this.R.error(`Could not load logs script`, e), this.Hp();
                            else {
                                let e = this.Jp();
                                this.Up = t.initialize(this.wa), this.bp = !0, e.length > 0 && t.replay(this.wa, e)
                            }
                        }
                    })
                } catch (e) {
                    throw this._p = !1, e
                }
            } else this.Hp()
        }
        Fp(e, t) {
            let n = this.wa;
            return {
                get isDisabled() {
                    return !1
                },
                get optedOut() {
                    return !n.canCapture
                },
                getPersistedProperty: t => t === m.LogsQueue ? e() : void 0,
                setPersistedProperty(e, n) {
                    e === m.LogsQueue && t(n ? ? [])
                },
                Ws: e => this.Ws(e),
                getLibraryId: () => n.library.name,
                getLibraryVersion: () => n.library.version
            }
        }
        Ws(e) {
            return new Promise(t => {
                if (ul(this.ov, 3)) return void t({
                    kind: `fatal`,
                    error: Hh(void 0, `logs endpoint is unreachable, dropping batch`)
                });
                let n = !1,
                    r = e => {
                        n || (n = !0, clearTimeout(i), t(e))
                    },
                    i = setTimeout(() => {
                        this.R.warn(`Logs request timed out before receiving a response`), r({
                            kind: `retry-later`,
                            error: Hh(void 0, `logs request timed out`)
                        })
                    }, 9e4),
                    a = this.Ap;
                this.wa.sendRequest(`/i/v1/logs`, {
                    method: `POST`,
                    query: {
                        token: this.wa.projectToken
                    },
                    body: e,
                    compression: `best-available`,
                    timeoutMs: 6e4
                }).then(e => {
                    let t = e.statusCode;
                    this.Yp(t, a), t >= 200 && 300 > t ? r({
                        kind: `ok`
                    }) : t === 413 ? r({
                        kind: `too-large`
                    }) : t !== 0 && t !== 408 && t !== 429 && 500 > t ? r({
                        kind: `fatal`,
                        error: Error(`logs request failed with status ${t}`)
                    }) : t === 0 ? (e.error || this.R.warn(`Logs request failed before receiving an HTTP response`), r({
                        kind: `retry-later`,
                        error: Hh(e.error, `logs request failed before receiving an HTTP response`)
                    })) : r({
                        kind: `retry-later`,
                        error: e.error ? ? Error(`logs request failed with status ${t}`)
                    })
                }, e => {
                    r({
                        kind: `retry-later`,
                        error: e
                    })
                })
            })
        }
        Yp(e, t) {
            (e !== 0 || t) && (this.ov = dl(e, this.ov, 3, () => this.R.warn(`Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.`)))
        }
        Zp(e) {
            this.sh.length > 0 && this.Xp(e, this.sh, this.Np, this.wa.library.name, e => {
                this.sh = e
            }), this.wp.length > 0 && this.Xp(e, this.wp, this.Bp, Bh, e => {
                this.wp = e
            })
        }
        Xp(e, t, n, r, i) {
            if (t.length === 0) return;
            let a = t.map(e => e.record);
            i([]);
            let o = zr(a, Rr(n, this.wa.library.name, this.wa.library.version), r, this.wa.library.version);
            this.wa.sendRequest(`/i/v1/logs`, {
                method: `POST`,
                query: {
                    token: this.wa.projectToken
                },
                body: o,
                compression: `best-available`,
                transport: e,
                timeoutMs: 6e4
            }).catch(e => this.Kp(e))
        }
    },
    Gh = U(`[NetworkMetrics]`),
    Kh = {
        "http:": 80,
        "https:": 443
    },
    qh = new Set([`CONNECT`, `DELETE`, `GET`, `HEAD`, `OPTIONS`, `PATCH`, `POST`, `PUT`, `TRACE`]),
    Jh = e => A(e) && e.toLowerCase().indexOf(`text/event-stream`) === 0,
    Yh = e => {
        try {
            return e()
        } catch {
            return
        }
    },
    Xh = (e, t) => {
        let n = String(t);
        return {
            method: String(e).toUpperCase(),
            url: rl(n) ? .href || n
        }
    },
    Zh = (e, t, n, r, i, a, o = !1) => {
        try {
            var s;
            let c = i();
            if (!c) return;
            let l = n || void 0,
                u = zd() - r,
                d = rl(t.url);
            if (d && d.protocol !== `http:` && d.protocol !== `https:`) return;
            let f = {
                    url: d ? .href || t.url,
                    method: t.method
                },
                p = E(c.name) ? c.name(f) : A(c.name) ? c.name : `http.client.request.duration`;
            if (!p) return;
            let m = o && !l ? void 0 : ((e, t) => e ? 400 > e ? void 0 : String(e) : t ? .name || `_OTHER`)(l, a),
                h = V(V(V(V(V({}, (e => {
                    let t = qh.has(e) ? e : `_OTHER`;
                    return V({
                        "http.request.method": t
                    }, t === `_OTHER` && e !== t ? {
                        "http.request.method_original": e
                    } : {})
                })(f.method)), d ? (e => {
                    return {
                        "server.address": e.hostname.startsWith(`[`) && e.hostname.endsWith(`]`) ? e.hostname.slice(1, -1) : e.hostname,
                        "server.port": Number(e.port) || Kh[e.protocol],
                        "url.scheme": e.protocol.slice(0, -1),
                        "url.template": (t = e.pathname, t.split(`/`).map(e => (e => /^\d+$/.test(e) || e.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(e))(e) ? `:id` : e).join(`/`))
                    };
                    var t
                })(d) : {}), l ? {
                    "http.response.status_code": l
                } : {}), m ? {
                    "error.type": m
                } : {}), c.attributes ? .call(c, f, {
                    status: l,
                    durationMs: u
                }));
            (s = e.metrics) == null || s.histogram(p, u, {
                unit: `ms`,
                attributes: h
            })
        } catch (e) {
            Gh.error(`Failed to record network metric`, e)
        }
    },
    Qh = () => {},
    $h = (t, n) => E(e ? .fetch) ? kf(e, `fetch`, e => function(...r) {
        let i = zd(),
            a = e.apply(this, r);
        if (!n()) return a;
        try {
            let [e, o] = r, s = Xh(o ? .method ? ? e ? .method ? ? `GET`, e ? .url ? ? e);
            return a.then(e => (Jh(Yh(() => {
                var t;
                return e == null || (t = e.headers) == null ? void 0 : t.get(`content-type`)
            })) || Zh(t, s, e ? .status, i, n, void 0, !0), e), e => {
                throw Zh(t, s, void 0, i, n, e), e
            })
        } catch (e) {
            return Gh.error(`Failed to observe fetch`, e), a
        }
    }) : Qh,
    eg = (t, n) => {
        var r;
        let i = e == null || (r = e.XMLHttpRequest) == null ? void 0 : r.prototype;
        if (!i) return Qh;
        let a = new WeakMap,
            o = kf(i, `open`, e => function(...t) {
                try {
                    Pu.has(this) || a.set(this, Xh(t[0], t[1]))
                } catch (e) {
                    Gh.error(`Failed to observe XHR open`, e)
                }
                return e.apply(this, t)
            }),
            s = kf(i, `send`, e => function(...r) {
                let i, o;
                try {
                    let e = a.get(this);
                    if (e && n()) {
                        let r = zd(),
                            a = () => Jh(Yh(() => this.getResponseHeader(`content-type`))),
                            s = !1;
                        o = () => {
                            this.readyState === 2 && (s = a())
                        }, i = () => {
                            this.removeEventListener(`loadend`, i), this.removeEventListener(`readystatechange`, o), s || a() || Zh(t, e, this.status, r, n)
                        }, K(this, `readystatechange`, o), K(this, `loadend`, i)
                    }
                } catch (e) {
                    Gh.error(`Failed to observe XHR send`, e)
                }
                try {
                    return e.apply(this, r)
                } catch (e) {
                    throw i && this.removeEventListener(`loadend`, i), o && this.removeEventListener(`readystatechange`, o), e
                }
            });
        return () => {
            o(), s()
        }
    },
    tg = new WeakMap,
    ng = new Set([`$comment`, `$defs`, `$id`, `$schema`, `additionalProperties`, `default`, `definitions`, `deprecated`, `description`, `examples`, `minProperties`, `properties`, `readOnly`, `required`, `title`, `type`, `writeOnly`]),
    rg = {
        maxStringLength: 2048,
        truncationSuffix: `...`
    },
    ig = {
        maxStringLength: 2048,
        truncationSuffix: `...`
    };

function ag(e) {
    if (e) return !0 === e ? {
        intent: !0,
        model: !0
    } : {
        intent: !1 !== e.intent,
        model: !1 !== e.model
    }
}

function og(e, t) {
    return {}.hasOwnProperty.call(e, t)
}

function sg(e, t) {
    let n = Object.create(e);
    return t && Object.defineProperty(n, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: t
    }), n
}

function cg(e, t, n = !1) {
    if (!A(e)) return;
    let r = e.trim();
    return r ? (n ? vr(r, rg) : r).slice(0, t) : void 0
}

function lg(e) {
    try {
        return D(e) && !0 === e.isError
    } catch {
        return !1
    }
}

function ug(e) {
    return vr(e || `Unknown error`, ig).slice(0, 2048)
}

function dg(e, t) {
    try {
        return ug(t ? function(e) {
            try {
                return !D(e) || !T(e.content) ? void 0 : e.content.filter(e => D(e) && e.type === `text` && A(e.text)).map(e => e.text).join(` `).trim() || void 0
            } catch {
                return
            }
        }(e) : D(e) && A(e.message) ? e.message : A(e) ? e : String(e))
    } catch {
        return `Unknown error`
    }
}

function fg(e, t, n) {
    return t.errorResult ? [{
        type: `Error`,
        value: n,
        mechanism: {
            type: `generic`,
            handled: !0,
            synthetic: !0,
            exception_id: 0
        }
    }] : e.buildProperties(t.error, {
        handled: !0
    }).$exception_list.map(e => V(V({}, e), {}, {
        value: ug(e.value)
    }))
}

function pg(e, t) {
    if (t) return `Error`;
    try {
        if (!D(e)) return `Error`;
        let t = A(e.name) ? e.name.trim() : ``,
            n = e.constructor;
        return t && t !== `Error` || !E(n) || n.name === `Error` || (t = n.name), (t || `Error`).slice(0, 256)
    } catch {
        return `Error`
    }
}

function mg(e, t) {
    return {
        message: dg(e, t),
        type: pg(e, t)
    }
}
hf.__defaultExtensionClasses = V({}, {
    featureFlags: class extends bp {
        constructor(e) {
            let t = new Xp(e.config, e.ih());
            super(t), this.name = Ld, this._instance = e, this.tg = t
        }
        get Sv() {
            return this._instance.persistence
        }
        get wv() {
            return Jp
        }
        updateConfig(e, t) {
            this.tg.update(e, t), this.xv()
        }
    },
    sessionRecording: class {
        get bo() {
            return this._instance.config
        }
        get Ih() {
            return this._instance.persistence
        }
        get started() {
            return !!this.eg ? .isStarted
        }
        get status() {
            return this.isReplayOff ? ja : this.ig === `awaiting_config` || this.ig === `missing_config` ? this.ig : this.eg ? .status ? ? this.ig
        }
        constructor(t) {
            if (this._instance = t, this._forceAllowLocalhostNetworkCapture = !1, this.ig = ja, this.ng = void 0, this.sg = !1, this.Ri = void 0, this.wn = (() => {
                    var t, n;
                    if (!r ? .visibilityState || r.visibilityState === `visible`) return !0;
                    let i = e == null || (t = e.performance) == null || (n = t.getEntriesByType) == null ? void 0 : n.call(t, `visibility-state`);
                    return !i ? .length || i.some(e => e.name === `visible`)
                })(), this.In = () => {
                    var e, t;
                    r ? .visibilityState === `visible` && (this.wn = !0, (e = this.eg) == null || (t = e.setDocumentWasEverVisible) == null || t.call(e, !0))
                }, !this._instance.sessionManager) throw Rf.error(`started without valid sessionManager`), Error(`[SessionRecording] started without valid sessionManager. This is a bug.`);
            if (this.bo.cookieless_mode === `always`) throw Error(`[SessionRecording] cannot be used with cookieless_mode="always"`);
            let n = this._instance.get_property(va);
            var i;
            A(n) && n[0] === `!` && ((i = this.Ih) == null || i.unregister(`$session_is_sampled`)), r != null && r.addEventListener && K(r, `visibilitychange`, this.In)
        }
        initialize() {
            this.startIfEnabledOrStop()
        }
        dispose({
            discardBufferedEvents: e = !1
        } = {}) {
            var t;
            this.sg = !0, r == null || (t = r.removeEventListener) == null || t.call(r, `visibilitychange`, this.In), e ? this.rg(!0) : this.stopRecording()
        }
        get og() {
            let t = !!this._instance.get_property(`$session_recording_remote_config`) ? .enabled,
                n = !this.bo.disable_session_recording,
                r = this.bo.disable_session_recording || this._instance.consent.isOptedOut();
            return e && t && n && !r
        }
        get isReplayOff() {
            return !!this.bo.disable_session_recording || this._instance.consent.isOptedOut() || !1 === this._instance.get_property(`$session_recording_remote_config`) ? .enabled
        }
        startIfEnabledOrStop(e) {
            if (this.sg) return;
            if (this.eg) {
                if (this.Ri !== this.bo.session_recording ? .selectMaskingFn) Y.zt(Aa(this.bo)), this.eg.discard({
                    discardProducerEvents: !0
                }), this.Ri = void 0;
                else if (this.eg.isStarted && this.og) return void(this.lg() || this.rg(!0))
            }
            let t = !k(Object.assign) && !k(Array.from);
            this.og && t ? (this.ag(e), Rf.info(`starting`)) : (this.ig = ja, this.stopRecording())
        }
        ag(e) {
            var t;
            if (this.og) {
                if (this.ig !== `awaiting_config` && this.ig !== `missing_config` && (this.ig = Ma), d != null && (t = d.__PosthogExtensions__) != null && (t = t.rrweb) != null && t.record && d.__PosthogExtensions__ ? .initSessionRecording) this.ug(e);
                else {
                    var n;
                    let t = this._instance.sessionManager;
                    (n = ai(this._instance)) == null || n(this._instance, this.cg, n => {
                        if (!this.sg && this.og && this._instance.sessionManager === t) return n ? (this._instance.register_for_session({
                            $sdk_debug_recording_script_not_loaded: !0
                        }), Rf.error(`could not load recorder`, n)) : void this.ug(e);
                        this.ig = `disabled`
                    })
                }
            }
        }
        stopRecording() {
            var e, t;
            (e = this.ng) == null || e.call(this), this.ng = void 0, (t = this.eg) == null || t.stop()
        }
        rg(e = !1) {
            var t, n, r;
            e && (this.Ri || (t = this.bo.session_recording) != null && t.selectMaskingFn) && Y.zt(Aa(this.bo)), (n = this.ng) == null || n.call(this), this.ng = void 0, (r = this.eg) == null || r.discard({
                discardProducerEvents: e
            }), this.Ri = void 0
        }
        hg() {
            var e, t;
            (e = this.Ih) == null || e.unregister(`$session_is_sampled`), (t = this.Ih) == null || t.unregister(`$replay_sample_rate`)
        }
        dg(e, t) {
            if (N(e)) return null;
            let n = P(e) ? e : parseFloat(e);
            return typeof(r = n) != `number` || !Number.isFinite(r) || 0 > r || r > 1 ? (Rf.warn(`${t} must be between 0 and 1. Ignoring invalid value:`, e), null) : n;
            var r
        }
        fg(e) {
            if (this.Ih) {
                var t;
                let n = this.Ih,
                    r = () => {
                        let t = !1 === e.sessionRecording ? void 0 : e.sessionRecording,
                            r = this.dg(this.bo.session_recording ? .sampleRate, `session_recording.sampleRate`),
                            i = this.dg(t ? .sampleRate, `remote config sampleRate`),
                            a = r ? ? i;
                        N(a) && this.hg();
                        let o = t ? .minimumDurationMilliseconds;
                        n.register({
                            [fa]: V(V({
                                cache_timestamp: Date.now(),
                                enabled: !!t
                            }, t), {}, {
                                networkPayloadCapture: V({
                                    capturePerformance: e.capturePerformance
                                }, t ? .networkPayloadCapture),
                                canvasRecording: {
                                    enabled: t ? .recordCanvas,
                                    fps: t ? .canvasFps,
                                    quality: t ? .canvasQuality
                                },
                                sampleRate: a,
                                minimumDurationMilliseconds: k(o) ? null : o,
                                endpoint: t ? .endpoint,
                                triggerMatchType: t ? .triggerMatchType,
                                masking: t ? .masking,
                                urlTriggers: t ? .urlTriggers,
                                version: t ? .version,
                                triggerGroups: t ? .triggerGroups
                            })
                        })
                    };
                r(), (t = this.ng) == null || t.call(this), this.ng = this._instance.sessionManager ? .onSessionId(r)
            }
        }
        onRemoteConfig(e) {
            let t = e.ok ? e.config : void 0;
            t && `sessionRecording` in t ? !1 === t.sessionRecording ? (this.fg(t), this.rg()) : (this.fg(t), this.startIfEnabledOrStop()) : (this.ig === `awaiting_config` && (this.ig = `missing_config`, this._instance.register_for_session({
                [Do]: !0
            }), Rf.warn(`config refresh failed, recording will not start until page reload`)), this.startIfEnabledOrStop())
        }
        log(e, t = `log`) {
            this.eg ? .log ? this.eg.log(e, t) : Rf.warn(`log called before recorder was ready`)
        }
        get cg() {
            var e, t;
            let n = (e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.get_property(fa);
            return (n == null || (t = n.scriptConfig) == null ? void 0 : t.script) || `lazy-recorder`
        }
        vg() {
            let e = this._instance.get_property(fa);
            if (!e) return !1;
            let t;
            try {
                t = typeof e == `object` ? e : JSON.parse(e)
            } catch (e) {
                return Rf.warn(`persisted remote config for session recording is invalid and will be ignored`, e), !1
            }
            return !N(t.cache_timestamp) && 36e5 >= Date.now() - t.cache_timestamp
        }
        lg() {
            var e, t;
            return !this.bo.session_recording ? .selectMaskingFn || !(!0 !== ((e = d.__PosthogExtensions__) == null || (e = e.rrweb) == null || (e = e.record) == null ? void 0 : e.supportsSelectMasking) || !0 !== ((t = d.__PosthogExtensions__) == null || (t = t.initSessionRecording) == null ? void 0 : t.supportsSelectMasking) || this.eg && !0 !== this.eg.supportsSelectMasking) || (this.ig = ja, Rf.error(`Session recording has not started: the recorder does not support selectMaskingFn.`), !1)
        }
        ug(e) {
            var t, n;
            if (this.sg || !this.og || !this._instance.sessionManager) return void(this.ig = ja);
            if (!d.__PosthogExtensions__ ? .initSessionRecording) return Rf.warn(`Called on script loaded before session recording is available. This can be caused by adblockers.`), void this._instance.register_for_session({
                [Eo]: !0
            });
            if (!this.lg()) return;
            if (this.eg || (this.eg = d.__PosthogExtensions__ ? .initSessionRecording(this._instance, this.wn), this.eg._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this.lg()) return void this.rg(!0);
            if (!this.vg()) {
                if (this.ig === `missing_config` || this.ig === `awaiting_config`) return;
                this.ig = `awaiting_config`, Rf.info(`persisted remote config is stale, requesting fresh config before starting`), new eu(this._instance).load();
                return
            }
            this.ig = Ma, (t = (n = this.eg).setDocumentWasEverVisible) == null || t.call(n, this.wn);
            let r = this.bo.session_recording ? .selectMaskingFn;
            this.eg.start(e), this.Ri = r, this.eg.isStarted && r !== this.bo.session_recording ? .selectMaskingFn && this.startIfEnabledOrStop()
        }
        onRRwebEmit(e) {
            var t, n;
            (t = this.eg) == null || (n = t.onRRwebEmit) == null || n.call(t, e)
        }
        overrideLinkedFlag() {
            var e, t;
            this.eg || (t = this.Ih) == null || t.register({
                $replay_override_linked_flag: !0
            }), (e = this.eg) == null || e.overrideLinkedFlag()
        }
        overrideSampling() {
            var e, t;
            this.eg || (t = this.Ih) == null || t.register({
                $replay_override_sampling: !0
            }), (e = this.eg) == null || e.overrideSampling()
        }
        overrideTrigger(e) {
            var t, n;
            this.eg || (n = this.Ih) == null || n.register({
                [e === `url` ? `$replay_override_url_trigger` : `$replay_override_event_trigger`]: !0
            }), (t = this.eg) == null || t.overrideTrigger(e)
        }
        get sdkDebugProperties() {
            if (this.isReplayOff) return {
                $recording_status: ja
            };
            let e = {};
            for (let t of zf) {
                let n = this._instance.sessionPersistence ? .get_property(t);
                k(n) || (e[t] = n)
            }
            return V(V({}, e), this.eg ? .sdkDebugProperties || {
                $recording_status: this.status
            })
        }
        tryAddCustomEvent(e, t) {
            return !!this.eg ? .tryAddCustomEvent(e, t)
        }
        flushBeforeIdentityReset() {
            var e, t;
            (e = this.eg) == null || (t = e.flushBeforeIdentityReset) == null || t.call(e)
        }
        discardHeldDataOnStop() {
            var e, t;
            (e = this.eg) == null || (t = e.discardHeldDataOnStop) == null || t.call(e)
        }
    },
    autocapture: class extends Id {
        constructor(e) {
            super(new _f(e)), this.instance = e
        }
    },
    historyAutocapture: class {
        constructor(e) {
            this.pg = !1, this._instance = e, this.gg = this.mg()
        }
        initialize() {
            this.startIfEnabled()
        }
        get isEnabled() {
            let e = this.yg();
            return !!(e.path || e.search || this.bg(e))
        }
        startIfEnabled() {
            this.isEnabled && (H.info(`History API monitoring enabled, starting...`), this.monitorHistoryChanges())
        }
        startIfEnabledOrStop() {
            this.stop(), this.gg = this.mg(), this.startIfEnabled()
        }
        stop() {
            this._g && this._g(), this._g = void 0, this.wg && this.wg(), this.wg = void 0, H.info(`History API monitoring stopped`)
        }
        monitorHistoryChanges() {
            e && e.history && (this.kg(`pushState`), this.kg(`replaceState`), this.Sg(), this.bg() && this.xg())
        }
        kg(t) {
            if (!e || e.history[t] ? .__posthog_wrapped__) return;
            let n = this;
            kf(e.history, t, r => function(i, a, o) {
                var s;
                n.$g(o) && n.Cg(), r.call(this, i, a, o), n.Tg(t, !n.pg && (e == null || (s = e.event) == null ? void 0 : s.type) !== `popstate`)
            })
        }
        mg() {
            let t = e ? .location;
            if (t ? .pathname) return {
                pathname: t.pathname,
                search: t.search,
                hash: t.hash
            }
        }
        yg() {
            let e = this._instance.config.capture_pageview;
            return e === `history_change` ? {
                path: !0
            } : D(e) ? e : {}
        }
        bg(e = this.yg()) {
            return !!e.hash && !this._instance.config.disable_capture_url_hashes
        }
        Mg(e) {
            let t = this.yg(),
                n = this.gg;
            return !(!n || !(t.path && e.pathname !== n.pathname || t.search && e.search !== n.search || this.bg(t) && e.hash !== n.hash))
        }
        Tg(e, t = !1) {
            try {
                t || this.Cg();
                let n = this.mg();
                if (!n) return;
                if (this.Mg(n)) {
                    let n = () => this._instance.capture(Mo, {
                        navigation_type: e
                    });
                    t ? (this.Ig = n, Promise.resolve().then(() => this.Cg())) : n()
                }
                this.gg = n
            } catch (t) {
                H.error(`Error capturing ${e} pageview`, t)
            }
        }
        $g(t) {
            return !(N(t) || !e) && rl(String(t)) ? .href !== e.location ? .href
        }
        Cg() {
            let e = this.Ig;
            if (e) {
                this.Ig = void 0, this.pg = !0;
                try {
                    e()
                } catch (e) {
                    H.error(`Error capturing deferred pageview`, e)
                } finally {
                    this.pg = !1
                }
                this.gg = this.mg()
            }
        }
        Sg() {
            if (this._g) return;
            let t = () => {
                this.Tg(`popstate`)
            };
            K(e, `popstate`, t), this._g = () => {
                e && e.removeEventListener(`popstate`, t)
            }
        }
        xg() {
            if (this.wg) return;
            let t = () => {
                this.Tg(`hashchange`)
            };
            K(e, `hashchange`, t), this.wg = () => {
                e && e.removeEventListener(`hashchange`, t)
            }
        }
    },
    heatmaps: class {
        get bo() {
            return this.instance.config
        }
        constructor(e) {
            this.Pf = !1, this.ru = !1, this.Eg = !1, this.Ag = 0, this.Rg = null, this.Og = new WeakMap, this.instance = e, this.Pf = !!this.instance.persistence ? .props[Xa];
            let t = this.instance.persistence ? .props[Za];
            (M(t) || Wf(t)) && (this.Pg = t), this.rageclicks = new Ed(e.config.rageclick)
        }
        initialize() {
            this.startIfEnabled()
        }
        get flushIntervalMilliseconds() {
            let e = 5e3;
            return D(this.bo.capture_heatmaps) && this.bo.capture_heatmaps.flush_interval_milliseconds && (e = this.bo.capture_heatmaps.flush_interval_milliseconds), e
        }
        get isEnabled() {
            return this.Pg ? .length !== 0 && (N(this.bo.capture_heatmaps) ? N(this.bo.enable_heatmaps) ? this.Pf : this.bo.enable_heatmaps : !1 !== this.bo.capture_heatmaps)
        }
        startIfEnabled() {
            if (this.isEnabled) {
                if (this.ru) return;
                Hf.info(`starting...`), this.Fg(), this.In()
            } else clearInterval(this.Rg ? ? void 0), this.Dg(), this.getAndClearBuffer()
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            let t = e.config;
            if (!(`heatmaps` in t)) return void(k(this.Pg) && this.Lg(null));
            let n = t.heatmaps,
                r = D(i = n) && !0 === i.urlAllowlistEnforced && i.captureMode !== `all` ? i.captureMode === `url_allowlist` && Wf(i.urlAllowlist) ? i.urlAllowlist : [] : null;
            var i;
            let a = !!n && r ? .length !== 0,
                o = this.instance.persistence;
            if (o) {
                o.register({
                    [Xa]: a
                });
                let e = M(r) || !o.Ac() && 2e3 >= JSON.stringify(r).length;
                n && e ? o.register({
                    [Za]: r
                }) : o.unregister(Za)
            }
            this.Pf = a, this.Lg(r), this.startIfEnabled()
        }
        Lg(e) {
            this.Pg = e;
            let t = this.Pt;
            if (e && t && !this.Ng)
                for (let n of Object.keys(t)) Bf(n, e) || delete t[n]
        }
        get Ng() {
            return !(!this.bo.sanitize_properties && !this.bo.before_send)
        }
        filterHeatmapEvent(e) {
            let t = this.Pg;
            if (!t) return e;
            let n = e.properties.$heatmap_data;
            if (!D(n)) return;
            let r = {},
                i = !1;
            for (let e of Object.keys(n)) Bf(e, t) && (r[e] = n[e], i = !0);
            if (!i) return;
            let a = V(V({}, e.properties), {}, {
                $heatmap_data: r
            });
            for (let e of Vf) delete a[e];
            let o = V(V({}, e), {}, {
                properties: a
            });
            return delete o.$set_once, o
        }
        jg(e) {
            if (k(e)) return;
            let t = this.qg(e);
            if (!this.Pg || this.Ng || Bf(t, this.Pg)) return t;
            Hf.info(`not capturing heatmap data, URL is not in the capture URL allowlist`, t)
        }
        qg(e) {
            let t = this.bo.disable_capture_url_hashes ? wt(e) : e,
                n = this.bo.custom_personal_data_properties;
            return cl(t, this.bo.mask_personal_data_properties ? [...sl, ...n || []] : [], il)
        }
        getAndClearBuffer() {
            let e = this.Pt;
            return this.Pt = void 0, e
        }
        discardPending() {
            this.Ag = Date.now(), this.Og = new WeakMap, clearTimeout(this.Bg), this.Bg = void 0, this.getAndClearBuffer()
        }
        zg(e) {
            if (!Uf(e.originalEvent) || this.Ag >= e.timestamp || !this.instance.is_capturing()) return;
            let t = this.Og.get(e.originalEvent);
            t && (this.Og.delete(e.originalEvent), this.il(t.url, V(V({}, t.properties), {}, {
                type: `deadclick`
            })))
        }
        In() {
            this.Rg && clearInterval(this.Rg), this.Rg = r ? .visibilityState === `visible` ? setInterval(this.ph.bind(this), this.flushIntervalMilliseconds) : null
        }
        Fg() {
            e && r && (this.Hg = this.ph.bind(this), K(e, jo, this.Hg), this.Ug = t => this.yo(t || e ? .event), K(r, `click`, this.Ug, {
                capture: !0
            }), this.Wg = t => this.Vg(t || e ? .event), K(r, `mousemove`, this.Wg, {
                capture: !0
            }), this.Gg = new Gc(this.instance, Uc, this.zg.bind(this)), this.Gg.startIfEnabledOrStop(), this.Jg = this.In.bind(this), K(r, xi, this.Jg), this.ru = !0)
        }
        Dg() {
            var t;
            e && r && (this.Hg && e.removeEventListener(jo, this.Hg), this.Ug && r.removeEventListener(`click`, this.Ug, {
                capture: !0
            }), this.Wg && r.removeEventListener(`mousemove`, this.Wg, {
                capture: !0
            }), this.Jg && r.removeEventListener(xi, this.Jg), clearTimeout(this.Bg), this.Bg = void 0, (t = this.Gg) == null || t.stop(), this.Og = new WeakMap, this.ru = !1)
        }
        Qg(t, n) {
            let r = this.instance.scrollManager.scrollY(),
                i = this.instance.scrollManager.scrollX(),
                a = this.instance.scrollManager.scrollElement(),
                o = function(t, n, r) {
                    let i = t;
                    for (; i && bs(i) && !xs(i, `body`);) {
                        if (i === r) return !1;
                        let t;
                        try {
                            t = (i.ownerDocument ? .defaultView ? ? e) ? .getComputedStyle(i).position
                        } catch {
                            return !1
                        }
                        if (v(n, t)) return !0;
                        i = Fs(i)
                    }
                    return !1
                }(js(t), [`fixed`, `sticky`], a);
            return {
                x: t.clientX + (o ? 0 : i),
                y: t.clientY + (o ? 0 : r),
                target_fixed: o,
                type: n
            }
        }
        yo(t) {
            var n;
            if (ys(t.target) || !Uf(t) || !this.instance.is_capturing()) return;
            let r = this.jg(e ? .location.href);
            if (k(r)) return;
            let i = this.Qg(t, `click`);
            this.Og.set(t, {
                url: r,
                properties: i
            }), (n = this.rageclicks) != null && n.isRageClick(t.clientX, t.clientY, new Date().getTime(), js(t)) && Xs(js(t), this.instance.config.rageclick) && this.il(r, V(V({}, i), {}, {
                type: `rageclick`
            })), this.il(r, i)
        }
        Vg(t) {
            if (ys(t.target) || !Uf(t)) return;
            k(this.Bg) && (this.Eg = this.instance.is_capturing()), clearTimeout(this.Bg);
            let n = e ? .location.href;
            this.Bg = setTimeout(() => {
                if (this.Bg = void 0, !this.Eg || !this.instance.is_capturing() || e ? .location.href !== n) return;
                let r = this.jg(n);
                k(r) || this.il(r, this.Qg(t, `mousemove`))
            }, 500)
        }
        il(e, t) {
            (1e3 > this.Zg() || this.Kg()) && (this.Pt = this.Pt || {}, this.Pt[e] || (this.Pt[e] = []), this.Pt[e].push(t), 1e3 > this.Zg() || this.ph())
        }
        Zg() {
            let e = this.Pt;
            if (!e) return 0;
            let t = 0;
            for (let n of Object.keys(e)) t += e[n].length;
            return t
        }
        Kg() {
            return !k(this.Pg) || this.instance.ih()
        }
        ph() {
            this.Pt && !O(this.Pt) && this.Kg() && this.instance.capture(`$$heatmap`, {
                $heatmap_data: this.getAndClearBuffer()
            })
        }
    },
    deadClicksAutocapture: Gc,
    webVitalsAutocapture: class extends Lf {
        constructor(e) {
            super({
                getConfig: () => e.config,
                loadObservers: (t, n) => ((e, t, n) => {
                    var r;
                    let i = () => {
                            let e = t(),
                                n = d.__PosthogExtensions__,
                                r = n ? .postHogWebVitalsCallbacksByFlavor;
                            return r ? .[e] || (e === `web-vitals` && k(r) ? n ? .postHogWebVitalsCallbacks : void 0)
                        },
                        a = i();
                    a ? n(a) : (r = ai(e)) == null || r(e, t(), e => {
                        if (e) return void H.error(`[Web Vitals] failed to load script`, e);
                        let t = i();
                        t ? n(t) : H.error(`[Web Vitals] callbacks not loaded - not starting`)
                    })
                })(e, t, n)
            })
        }
    },
    exceptionObserver: class {
        constructor(t) {
            this.Pt = [], this.ar = !1, this.Bf = () => {
                if (!e || !this.isEnabled) return;
                let {
                    wrapOnError: t,
                    wrapUnhandledRejection: n,
                    wrapConsoleError: r
                } = (i = Ef) ? ? (Ef = function({
                    builder: e,
                    window: t,
                    diagnosticPrefix: n,
                    logger: r
                }) {
                    return {
                        wrapOnError(n) {
                            t || r == null || r.info(`window not available, cannot wrap onerror`);
                            let i = {
                                    next: bf(() => t.onerror, void 0),
                                    checksNext: !0
                                },
                                a = n,
                                o = function(...t) {
                                    var n;
                                    a && xf(a, () => e.buildFromUnknown((([e, t, n, r, i]) => {
                                        if (i != null) return i;
                                        if (A(e) && A(t) && t.length > 0 && `u` > typeof ErrorEvent) try {
                                            return new ErrorEvent(`error`, {
                                                message: e,
                                                filename: t,
                                                lineno: n ? ? 0,
                                                colno: r ? ? 0
                                            })
                                        } catch {}
                                        return e
                                    })(t), {
                                        mechanism: {
                                            handled: !1
                                        }
                                    }));
                                    let {
                                        next: r
                                    } = i;
                                    return !!Sf(r) && (n = r(...t)) != null && n
                                };
                            return t.onerror = o, Cf(o, i), () => {
                                a = void 0, wf(t, `onerror`, o, i)
                            }
                        },
                        wrapUnhandledRejection(n, i = !1) {
                            t || r == null || r.info(`window not available, cannot wrap onUnhandledRejection`);
                            let a = {
                                    next: bf(() => t.onunhandledrejection, void 0),
                                    checksNext: !0
                                },
                                o = n,
                                s = function(t) {
                                    var n;
                                    o && xf(o, () => e.buildFromUnknown(t, {
                                        mechanism: {
                                            handled: !1
                                        }
                                    }));
                                    let {
                                        next: r
                                    } = a;
                                    return Sf(r) ? (n = r(t)) != null && n : i
                                };
                            return t.onunhandledrejection = s, Cf(s, a), () => {
                                o = void 0, wf(t, `onunhandledrejection`, s, a)
                            }
                        },
                        wrapConsoleError(t) {
                            let i = console;
                            i || r == null || r.info(`console not available, cannot wrap console.error`);
                            let a = {
                                    next: bf(() => i.error, void 0),
                                    checksNext: !0
                                },
                                o = t,
                                s = function(...t) {
                                    o && !bf(() => t.length > 1 && A(t[0]) && (n.test(t[0]) || t[0] === `rrweb logger error:`), !1) && xf(o, () => {
                                        let n;
                                        n = t.length == 1 ? t[0] : t.join(` `);
                                        let r = t.find(e => e instanceof Error);
                                        return e.buildFromUnknown(r || n, {
                                            mechanism: {
                                                handled: !0,
                                                type: `onconsole`
                                            },
                                            syntheticException: Error(`PostHog syntheticException`),
                                            skipFirstLines: 2
                                        })
                                    });
                                    let {
                                        next: r
                                    } = a;
                                    Sf(r) && r(...t)
                                };
                            return i.error = s, Cf(s, a), bf(() => {
                                s.__rrweb_original__ = vf(a.next)
                            }, void 0), () => {
                                o = void 0, wf(i, `error`, s, a)
                            }
                        }
                    }
                }({
                    builder: ca(),
                    window: e,
                    diagnosticPrefix: /^\[PostHog\.js\](?: |$)/,
                    logger: Tf
                }));
                var i;
                try {
                    var a, o, s;
                    this.bo.capture_unhandled_errors ? this.Yg || = t(e => this.captureException(e, `capture_unhandled_errors`)) : ((a = this.Yg) == null || a.call(this), this.Yg = void 0), this.bo.capture_unhandled_rejections ? this.Xg || = n(e => this.captureException(e, `capture_unhandled_rejections`)) : ((o = this.Xg) == null || o.call(this), this.Xg = void 0), this.bo.capture_console_errors ? this.tm || = r(e => this.captureException(e, `capture_console_errors`)) : ((s = this.tm) == null || s.call(this), this.tm = void 0)
                } catch (e) {
                    Tf.error(`failed to start`, e), this.im()
                }
            }, this._instance = t, this.It = function(e, t) {
                return new z(V(V({}, function(e = {}) {
                    return {
                        refillRate: e.exceptionRateLimiterRefillRate ? ? e.__exceptionRateLimiterRefillRate ? ? 1,
                        bucketSize: e.exceptionRateLimiterBucketSize ? ? e.__exceptionRateLimiterBucketSize ? ? 10
                    }
                }(e)), {}, {
                    refillInterval: 1e4,
                    R: t
                }))
            }(this._instance.config.error_tracking, Tf), this.bo = this.nm(), this.startIfEnabledOrStop()
        }
        nm() {
            var e;
            let t = this._instance.config.capture_exceptions;
            return k(t) && k(this.sm) && this._instance.ih() && !((e = d._POSTHOG_REMOTE_CONFIG) != null && (e = e[this._instance.config.token]) != null && e.config) && (this.sm = !!this._instance.get_property(Ti)),
                function(e, t) {
                    let n = {
                        capture_unhandled_errors: !1,
                        capture_unhandled_rejections: !1,
                        capture_console_errors: !1
                    };
                    return D(e) ? V(V({}, n), e) : (k(e) ? t : e) ? V(V({}, n), {}, {
                        capture_unhandled_errors: !0,
                        capture_unhandled_rejections: !0
                    }) : n
                }(t, !1 !== this.sm)
        }
        get isEnabled() {
            return !this.ar && (this.bo.capture_console_errors || this.bo.capture_unhandled_errors || this.bo.capture_unhandled_rejections)
        }
        startIfEnabledOrStop() {
            if (this.isEnabled)
                for (Tf.info(`enabled`), this.Bf(); this.Pt.length && this.isEnabled && !this.rm();) {
                    let e = this.Pt.shift();
                    e.consent === this._instance.consent.consent && e.cookielessMode === this._instance.config.cookieless_mode && this.captureException(e.properties, e.captureType, e.timestamp, e.capturedProperties, e.lastAttachedStep)
                } else this.im(), this.reset()
        }
        rm() {
            return k(this._instance.config.capture_exceptions) && k(this.sm)
        }
        reset() {
            this.Pt = []
        }
        dispose() {
            this.ar = !0, this.im(), this.reset()
        }
        im() {
            var e, t, n;
            (e = this.Yg) == null || e.call(this), this.Yg = void 0, (t = this.Xg) == null || t.call(this), this.Xg = void 0, (n = this.tm) == null || n.call(this), this.tm = void 0
        }
        onRemoteConfig(e) {
            var t;
            e.ok && `autocaptureExceptions` in e.config ? (this.sm = !!e.config.autocaptureExceptions, (t = this._instance.persistence) == null || t.register({
                $exception_capture_enabled_server_side: this.sm
            })) : k(this.sm) && (this.sm = !!this._instance.get_property(Ti)), this.bo = this.nm(), this.startIfEnabledOrStop()
        }
        onConfigChange(e = {}, t) {
            ([`property_denylist`, `sanitize_properties`, `mask_personal_data_properties`, `custom_personal_data_properties`, `disable_capture_url_hashes`, `error_tracking`].some(t => t in e) || `person_profiles` in e && e.person_profiles !== t ? .person_profiles) && this.reset(), this.bo = this.nm()
        }
        captureException(e, t, n, r, i) {
            try {
                var a, o;
                if (!this._instance.is_capturing()) return void this.reset();
                if (!this.isEnabled || t && !this.bo[t]) return;
                if (this.rm()) {
                    if (100 > this.Pt.length) {
                        let r = n ? ? new Date,
                            i = this._instance.exceptions ? .prepareExceptionProperties(e, r);
                        i && this.Pt.push({
                            properties: e,
                            capturedProperties: i.properties,
                            lastAttachedStep: i.lastAttachedStep,
                            timestamp: r,
                            captureType: t,
                            consent: this._instance.consent.consent,
                            cookielessMode: this._instance.config.cookieless_mode
                        })
                    }
                    return
                }
                let u = (c = (s = e) == null || (l = s.$exception_list) == null || (l = l[0]) == null ? void 0 : l.type) ? ? `Exception`;
                if (this.It.consumeRateLimit(u)) return void Tf.info(`Skipping exception capture because of client rate limiting.`, {
                    exception: u
                });
                let d = t === `capture_console_errors` && !0 === ((a = e.$exception_list) == null || (a = a[0]) == null || (a = a.mechanism) == null ? void 0 : a.synthetic);
                (o = this._instance.exceptions) == null || o.sendExceptionEvent(e, n, r, i, d)
            } catch {}
            var s, c, l
        }
    },
    exceptions: class {
        constructor(e) {
            this.om = [], this.lm = ca(), this._instance = e, this.am = bn(this.um()), this.hm = new xn(this.am)
        }
        Kd() {
            let e = this._instance.get_property(na);
            this.om = T(e) ? e : []
        }
        onConfigChange() {
            this.am = bn(this.um()), this.hm.setConfig(this.am)
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            let t = e.config;
            if (!(`errorTracking` in t)) return;
            let n = t.errorTracking ? .suppressionRules ? ? [],
                r = t.errorTracking ? .captureExtensionExceptions;
            this.om = n, this._instance.persistence && this._instance.persistence.register({
                [na]: this.om,
                [ra]: r
            })
        }
        get dm() {
            var e;
            let t = !!this._instance.get_property(ra);
            return (e = this._instance.config.error_tracking.captureExtensionExceptions ? ? t) != null && e
        }
        buildProperties(e, t) {
            return this.lm.buildFromUnknown(e, {
                syntheticException: t ? .syntheticException,
                mechanism: {
                    handled: t ? .handled
                }
            })
        }
        addExceptionStep(e, t) {
            this.am.enabled && ua(this.hm, e, t, Zp)
        }
        prepareExceptionProperties(e, t) {
            let n = !N(e.$exception_steps),
                r = this.fm(e),
                i = da(e, this.am.enabled ? this.hm : void 0, Zp, {
                    hasExplicitRelease: r,
                    configuredRelease: r ? void 0 : this.vm()
                }),
                a = !n && T(i.$exception_steps) ? i.$exception_steps : void 0,
                o = a ? .length ? a[a.length - 1] : void 0;
            return {
                properties: this._instance.calculateEventProperties(`$exception`, i, t, void 0, !0),
                lastAttachedStep: o
            }
        }
        sendExceptionEvent(e, t, n, r, i) {
            try {
                let a = function(e, t, n) {
                    if (N(e) || !T(e)) return;
                    let r = e;
                    return function(e, t, n) {
                        if (e.length === 0) return !1;
                        try {
                            let n = e.reduce((e, {
                                type: t,
                                value: n
                            }) => (A(t) && t.length > 0 && e.$exception_types.push(t), A(n) && n.length > 0 && e.$exception_values.push(n), e), {
                                $exception_types: [],
                                $exception_values: []
                            });
                            return t.some(e => {
                                let t = e.values.map(e => {
                                    let t = ea[e.operator],
                                        r = n[e.key];
                                    if (!t || !r) return !1;
                                    let i = T(e.value) ? e.value : [e.value];
                                    return i.length > 0 && t(i, r)
                                });
                                return e.type === `OR` ? t.some(Boolean) : t.every(Boolean)
                            })
                        } catch (e) {
                            return n.warn(`Failed to evaluate suppression rules. Capturing the exception.`, e), !1
                        }
                    }(r, t.suppressionRules, n) ? {
                        step: `Exception dropped: matched a suppression rule`,
                        log: `Skipping exception capture because a suppression rule matched`
                    } : !t.captureExtensionExceptions && function(e) {
                        let t = e.flatMap(e => e.stacktrace ? .frames ? ? []),
                            n = t.filter(({
                                filename: e
                            }) => !!e && oa.some(t => e.startsWith(t)));
                        return n.length !== 0 && (!n.every(({
                            filename: e
                        }) => !!e && e.startsWith(ia)) || e.some(({
                            type: e,
                            value: t
                        }) => e === `NoResponse` || A(t) && aa.some(({
                            value: e,
                            exact: n
                        }) => n ? t === e : t.includes(e))) && !t.some(({
                            in_app: e,
                            filename: t
                        }) => e && !t ? .startsWith(ia)))
                    }(r) ? {
                        step: `Exception dropped: thrown by a browser extension`,
                        log: `Skipping exception capture because it was thrown by an extension`
                    } : !t.captureExtensionExceptions && function(e) {
                        return e.some(({
                            value: e
                        }) => A(e) && sa.some(t => e.includes(t)))
                    }(r) ? {
                        step: `Exception dropped: thrown by an injected browser script`,
                        log: `Skipping exception capture because it was thrown by an injected browser script`
                    } : !t.capturePostHogExceptions && function(e) {
                        var t, n, r;
                        let i = ((t = e[0]) == null || (t = t.stacktrace) == null ? void 0 : t.frames) ? ? [],
                            a = i[i.length - 1];
                        return (n = a == null || (r = a.filename) == null ? void 0 : r.includes(`posthog.com/static`)) != null && n
                    }(r) ? {
                        step: `Exception dropped: thrown by the PostHog SDK`,
                        log: `Skipping exception capture because it was thrown by the PostHog SDK`
                    } : void 0
                }(e.$exception_list, {
                    suppressionRules: this.om,
                    captureExtensionExceptions: this.dm,
                    capturePostHogExceptions: !!i || !!this._instance.config.error_tracking.__capturePostHogExceptions
                }, Zp);
                if (a) return this.am.enabled && ua(this.hm, a.step, void 0, Zp), void Zp.info(a.log);
                let o = e;
                if (!n) {
                    let t = this.fm(e);
                    o = da(e, this.am.enabled ? this.hm : void 0, Zp, {
                        hasExplicitRelease: t,
                        configuredRelease: t ? void 0 : this.vm()
                    })
                }
                try {
                    let e = {
                            _noTruncate: !0,
                            _batchKey: `exceptionEvent`,
                            _f: !0,
                            timestamp: t
                        },
                        i = n ? this._instance.mu(`$exception`, o, e, n) : this._instance.capture(`$exception`, o, e);
                    return i && (n ? r && this.hm.clearThrough(r) : this.hm.clear()), i
                } catch (e) {
                    la(e) || Zp.error(`Failed to capture exception event. Dropping this exception.`, e), n || this.hm.clear();
                    return
                }
            } catch (e) {
                la(e) || Zp.error(`Failed to process exception event. Ignoring this exception.`, e);
                return
            }
        }
        um() {
            return this._instance.config.error_tracking ? .exception_steps ? ? {}
        }
        fm(e) {
            let t = t => e[t] ? ? this._instance.getSessionProperty(t) ? ? this._instance.get_property(t);
            return !(N(t(`$release_id`)) && (N(t(`$app_namespace`)) || N(t(`$app_version`)) && N(t(`$app_build`))))
        }
        vm() {
            let e = this._instance.config.error_tracking ? .release;
            if (!D(e)) return;
            let t = e => A(e) && e.trim() || void 0,
                n = t(e.id);
            if (n && k(e.name) && k(e.version) && k(e.build)) return {
                $release_id: n
            };
            let r = t(e.name),
                i = t(e.version);
            if (k(e.id) && r && i) {
                let n = t(e.build);
                return V({
                    $app_namespace: r,
                    $app_version: i
                }, n ? {
                    $app_build: n
                } : {})
            }
        }
    },
    productTours: class {
        get Ih() {
            return this._instance.persistence
        }
        constructor(e) {
            this.pm = null, this.gm = null, this._instance = e
        }
        initialize() {
            this.loadIfEnabled()
        }
        onRemoteConfig(e) {
            if (!e.ok) return;
            let t = e.config;
            if (`productTours` in t) {
                var n;
                if (this.Ih && this.Ih.register({
                        [$a]: !!t.productTours
                    }), !Kf(this._instance)) return !this.pm && N(this.Ih ? .props.ph_product_tours) || Gf.info(`product tours disabled; stopping and clearing cached tours`), (n = this.pm) == null || n.stop(), this.pm = null, void this.clearCache();
                this.loadIfEnabled()
            }
        }
        loadIfEnabled() {
            !this.pm && Kf(this._instance) && this.Cu(() => this.ym())
        }
        Cu(e) {
            var t;
            d.__PosthogExtensions__ ? .generateProductTours ? e() : (t = ai(this._instance)) == null || t(this._instance, `product-tours`, t => {
                t ? Gf.error(`Could not load product tours script`, t) : e()
            })
        }
        ym() {
            var e;
            !this.pm && (e = d.__PosthogExtensions__) != null && e.generateProductTours && (this.pm = d.__PosthogExtensions__.generateProductTours(this._instance, !0))
        }
        getProductTours(e, t = !1) {
            if (T(this.gm) && !t) return void e(this.gm, {
                isLoaded: !0
            });
            let n = this.Ih;
            if (n) {
                let r = n.props[oo];
                if (T(r) && !t) return this.gm = r, void e(r, {
                    isLoaded: !0
                })
            }
            this._instance._send_request({
                url: this._instance.requestRouter.endpointFor(`api`, `/api/product_tours/?token=${this._instance.config.token}`),
                method: `GET`,
                timestampMode: `query`,
                callback: t => {
                    if (!Kf(this._instance)) return void e([], {
                        isLoaded: !0
                    });
                    let r = t.statusCode;
                    if (r !== 200 || !t.json) {
                        let n = `Product Tours API could not be loaded, status: ${r}`;
                        r === 0 ? t.error || Gf.warn(n) : Gf.error(n), e([], {
                            isLoaded: !1,
                            error: n
                        });
                        return
                    }
                    let i = T(t.json.product_tours) ? t.json.product_tours : [];
                    this.gm = i, n && n.register({
                        [oo]: i
                    }), e(i, {
                        isLoaded: !0
                    })
                }
            })
        }
        getActiveProductTours(e) {
            N(this.pm) ? e([], {
                isLoaded: !1,
                error: `Product tours not loaded`
            }) : this.pm.getActiveProductTours(e)
        }
        showProductTour(e) {
            var t;
            (t = this.pm) == null || t.showTourById(e)
        }
        previewTour(e) {
            this.pm ? this.pm.previewTour(e) : this.Cu(() => {
                var t;
                this.ym(), (t = this.pm) == null || t.previewTour(e)
            })
        }
        dismissProductTour() {
            var e;
            (e = this.pm) == null || e.dismissTour(`user_clicked_skip`)
        }
        nextStep() {
            var e;
            (e = this.pm) == null || e.nextStep()
        }
        previousStep() {
            var e;
            (e = this.pm) == null || e.previousStep()
        }
        clearCache() {
            var e;
            this.gm = null, (e = this.Ih) == null || e.unregister(`ph_product_tours`)
        }
        resetTour(e) {
            var t;
            (t = this.pm) == null || t.resetTour(e)
        }
        resetAllTours() {
            var e;
            (e = this.pm) == null || e.resetAllTours()
        }
        cancelPendingTour(e) {
            var t;
            (t = this.pm) == null || t.cancelPendingTour(e)
        }
    },
    siteApps: class {
        constructor(e) {
            this._instance = e, this.bm = 0, this._m = [], this.apps = {}
        }
        get isEnabled() {
            return !!this._instance.config.opt_in_site_apps && !this._instance.config.require_subresource_integrity
        }
        wm(e, t) {
            if (!t) return;
            let n = this.globalsForEvent(t);
            this._m.push(n), this._m.length > 1e3 && (this._m = this._m.slice(10))
        }
        get siteAppLoaders() {
            var e;
            return (e = d._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.siteApps
        }
        initialize() {
            if (this._instance.config.opt_in_site_apps && !this.isEnabled && Jf.critical(`opt_in_site_apps is ignored: require_subresource_integrity disables site apps`), this.isEnabled) {
                let e = this._instance._addCaptureHook(this.wm.bind(this));
                this.km = () => {
                    e(), this._m = [], this.km = void 0
                }
            }
        }
        globalsForEvent(e) {
            if (!e) throw Error(`Event payload is required`);
            let t = {},
                n = this._instance.get_property(`$groups`) || [],
                r = this._instance.get_property(`$stored_group_properties`) || {};
            for (let [e, i] of Object.entries(r)) t[e] = {
                id: n[e],
                type: e,
                properties: i
            };
            let {
                $set_once: i,
                $set: a
            } = e;
            return {
                event: V(V({}, Ln(e, qf)), {}, {
                    properties: V(V(V({}, e.properties), a ? {
                        $set: V(V({}, e.properties ? .$set ? ? {}), a)
                    } : {}), i ? {
                        $set_once: V(V({}, e.properties ? .$set_once ? ? {}), i)
                    } : {}),
                    elements_chain: e.properties ? .$elements_chain ? ? ``,
                    distinct_id: e.properties ? .distinct_id
                }),
                person: {
                    properties: this._instance.get_property(`$stored_person_properties`)
                },
                groups: t
            }
        }
        Sm(e) {
            let t = e.tagName ? .toLowerCase();
            return t === `style` && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(e) || (Jf.error(`prepare_external_dependency_stylesheet returned null`), null) : t === `script` && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(e) || (Jf.error(`prepare_external_dependency_script returned null`), null) : e
        }
        xm() {
            var e;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            let t = r ? .defaultView,
                n = t == null || (e = t.Node) == null ? void 0 : e.prototype;
            if (!t || !n) return () => {};
            if (this.bm++, this.$m) return this.Cm();
            let i = [],
                a = this,
                o = new WeakSet,
                s = (e, t, n) => {
                    if (!e ? .[t]) return;
                    let r = e[t];
                    e[t] = n(r), i.push(() => {
                        e[t] = r
                    })
                },
                c = e => {
                    if (o.has(e)) return e;
                    let t = a.Sm(e);
                    return t && o.add(t), t
                },
                l = e => e.map(e => typeof e == `string` ? e : c(e)).filter(e => !M(e));
            return s(n, `appendChild`, e => function(t) {
                let n = c(t);
                return n ? e.call(this, n) : t
            }), s(n, `insertBefore`, e => function(t, n) {
                let r = c(t);
                return r ? e.call(this, r, n) : t
            }), s(n, `replaceChild`, e => function(t, n) {
                let r = c(t);
                return r ? e.call(this, r, n) : n
            }), [t.Element ? .prototype, t.Document ? .prototype, t.DocumentFragment ? .prototype].forEach(e => {
                s(e, `append`, e => function(...t) {
                    return e.apply(this, l(t))
                }), s(e, `prepend`, e => function(...t) {
                    return e.apply(this, l(t))
                })
            }), [t.Element ? .prototype, t.CharacterData ? .prototype, t.DocumentType ? .prototype].forEach(e => {
                s(e, `before`, e => function(...t) {
                    return e.apply(this, l(t))
                }), s(e, `after`, e => function(...t) {
                    return e.apply(this, l(t))
                }), s(e, `replaceWith`, e => function(...t) {
                    let n = l(t);
                    return t.length && !n.length ? void 0 : e.apply(this, n)
                })
            }), s(t.Element ? .prototype, `insertAdjacentElement`, e => function(t, n) {
                let r = c(n);
                return r ? e.call(this, t, r) : null
            }), this.$m = () => {
                i.forEach(e => e()), this.$m = void 0
            }, this.Cm()
        }
        Cm() {
            let e = !1;
            return () => {
                var t;
                e || (e = !0, this.bm--, this.bm === 0 && ((t = this.$m) == null || t.call(this)))
            }
        }
        Tm(e, t = !0) {
            let n = this.xm();
            try {
                let r = e(n);
                return t && n(), r
            } catch (e) {
                throw n(), e
            }
        }
        setupSiteApp(e) {
            let t = this.apps[e.id],
                n = () => {
                    var n;
                    !t.errored && this._m.length && (Jf.info(`Processing ${this._m.length} events for site app with id ${e.id}`), this._m.forEach(e => this.Tm(() => t.processEvent ? .call(t, e))), t.processedBuffer = !0), Object.values(this.apps).every(e => e.processedBuffer || e.errored) && ((n = this.km) == null || n.call(this))
                },
                r = !1,
                i = i => {
                    t.errored = !i, t.loaded = !0, Jf.info(`Site app with id ${e.id} ${i?`loaded`:`errored`}`), r && n()
                };
            try {
                let {
                    processEvent: n
                } = this.Tm(t => e.init({
                    posthog: this._instance,
                    callback(e) {
                        t(), i(e)
                    }
                }), !1);
                n && (t.processEvent = n), r = !0
            } catch (t) {
                Jf.error(Yf + e.id, t), i(!1)
            }
            if (r && t.loaded) try {
                n()
            } catch (n) {
                Jf.error(`Error while processing buffered events PostHog app with config id ${e.id}`, n), t.errored = !0
            }
        }
        Mm() {
            let e = this.siteAppLoaders || [];
            for (let t of e) this.apps[t.id] = {
                id: t.id,
                loaded: !1,
                errored: !1,
                processedBuffer: !1
            };
            for (let t of e) this.setupSiteApp(t)
        }
        Im(e) {
            if (Object.keys(this.apps).length === 0) return;
            let t = this.globalsForEvent(e);
            for (let n of Object.values(this.apps)) try {
                this.Tm(() => n.processEvent ? .call(n, t))
            } catch (t) {
                Jf.error(`Error while processing event ${e.event} for site app ${n.id}`, t)
            }
        }
        onRemoteConfig(e) {
            var t;
            if (this.siteAppLoaders ? .length) return this.isEnabled ? (this.Mm(), void this._instance.on(`eventCaptured`, e => this.Im(e))) : void Jf.error(`PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.`);
            if ((t = this.km) == null || t.call(this), !e.ok) return;
            let n = e.config;
            if (n.siteApps ? .length) {
                if (this.isEnabled)
                    for (let {
                            id: e,
                            url: t
                        } of n.siteApps) {
                        var r, i;
                        d[`__$$ph_site_app_${e}`] = this._instance, (r = d.__PosthogExtensions__) == null || (i = r.loadSiteApp) == null || i.call(r, this._instance, t, t => {
                            if (t) return Jf.error(Yf + e, t)
                        })
                    } else Jf.error(`PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.`)
            }
        }
    },
    surveys: class extends np {
        constructor(e) {
            super(new rp(e))
        }
    },
    tracingHeaders: class {
        constructor(e) {
            this._instance = e, this.Em = void 0, this.Am = void 0, this.Rm = void 0, this.Om = void 0, this.Pm = [], this.Fm = () => gs(this._instance.config, this._instance.consent) ? So : this._instance.get_distinct_id(), this.Dm = () => gs(this._instance.config, this._instance.consent) ? void 0 : this._instance.sessionManager, this.Bf = () => {
                let {
                    hostnames: e,
                    traceparentTargets: t
                } = this.Lm();
                var n, r;
                e || t ? (e || T(this.Rm) || (this.Rm = []), this.Om !== this.Rm && (this.im(), this.Om = this.Rm), k(this.Em) && (this.Em = (n = d.__PosthogExtensions__) == null || (n = n.tracingHeadersPatchFns) == null ? void 0 : n._patchXHR(this.Rm, this.Fm, this._instance.sessionManager, this.Pm, this.Dm)), k(this.Am) && (this.Am = (r = d.__PosthogExtensions__) == null || (r = r.tracingHeadersPatchFns) == null ? void 0 : r._patchFetch(this.Rm, this.Fm, this._instance.sessionManager, this.Pm, this.Dm))) : this.im()
            }
        }
        initialize() {
            this.startIfEnabledOrStop()
        }
        Cu(e) {
            var t;
            d.__PosthogExtensions__ ? .tracingHeadersPatchFns ? e() : (t = ai(this._instance)) == null || t(this._instance, `tracing-headers`, t => {
                if (t) return Af.error(`failed to load script`, t);
                e()
            })
        }
        Nm() {
            return this._instance.config.tracing_headers ? ? this._instance.config.addTracingHeaders ? ? this._instance.config.__add_tracing_headers
        }
        jm() {
            let e = this.Nm();
            return T(e) ? (T(this.Rm) ? this.Rm.splice(0, this.Rm.length, ...e) : this.Rm = [...e], e.length > 0 ? this.Rm : void 0) : !T(this.Rm) || (this.Rm.splice(0), e) ? (this.Rm = e || void 0, this.Rm) : void 0
        }
        qm() {
            let e = this._instance.config.trace_propagation_targets,
                t = T(e) ? e.filter(e => A(e) && !!e) : [];
            return this.Pm.splice(0, this.Pm.length, ...t), t.length > 0 ? this.Pm : void 0
        }
        Lm() {
            return {
                hostnames: this.jm(),
                traceparentTargets: this.qm()
            }
        }
        im() {
            var e, t;
            (e = this.Em) == null || e.call(this), (t = this.Am) == null || t.call(this), this.Em = void 0, this.Am = void 0
        }
        startIfEnabledOrStop() {
            let {
                hostnames: e,
                traceparentTargets: t
            } = this.Lm();
            e || t ? this.Cu(this.Bf) : this.im()
        }
    },
    toolbar: class {
        constructor(e) {
            this.instance = e
        }
        initialize() {
            return this.maybeLoadToolbar()
        }
        maybeLoadToolbar(t = void 0, n = void 0, i = void 0) {
            if (Uo(this.instance.config) || !e || !r) return !1;
            t ? ? = e.location, i ? ? = e.history;
            try {
                if (!n) {
                    try {
                        e.localStorage.setItem(`test`, `test`), e.localStorage.removeItem(`test`)
                    } catch {
                        return !1
                    }
                    n = e ? .localStorage
                }
                let r = ((e, t, n, r, i) => {
                    let a = t ? Ei(() => atob(decodeURIComponent(t))) || Ei(() => decodeURIComponent(t)) : null,
                        o;
                    return a && a.action === `ph_authorize` ? (o = a, o.source = `url`, Object.keys(o).length > 0 && (a.desiredHash ? n.hash = a.desiredHash : i ? i.replaceState(i.state, ``, n.pathname + n.search) : n.hash = ``)) : (o = JSON.parse(r.getItem(`_postHogToolbarParams`) || `{}`), o.source = `localstorage`, delete o.userIntent), o.token && o.token === e ? o : void 0
                })(this.instance.config.token, ip || ml(t.hash, `__posthog`) || ml(t.hash, `state`), t, n, i);
                return !!r && (this.loadToolbar(r), !0)
            } catch {
                return !1
            }
        }
        loadToolbar(t) {
            let n = this.instance.requestRouter.region === `custom` && this.instance.config.advanced_disable_toolbar_metrics;
            return Oi(V(V({
                token: this.instance.config.token
            }, t), {}, {
                apiURL: this.instance.requestRouter.endpointFor(`ui`)
            }, n ? {
                instrument: !1
            } : {}), this.instance, ap, e => ai(this.instance) ? .(this.instance, `toolbar`, e), t => K(e, `turbolinks:load`, t))
        }
        Bm(e) {
            return this.loadToolbar(e)
        }
        maybeLoadEditor(e = void 0, t = void 0, n = void 0) {
            return this.maybeLoadToolbar(e, t, n)
        }
    },
    experiments: class t {
        get bo() {
            return this._instance.config
        }
        constructor(e) {
            this._instance = e, this.getWebExperimentsAndEvaluateDisplayLogic = (e = !1) => {
                this.getWebExperiments(e => {
                    t.zm(`retrieved web experiments from the server`), this.Hm = new Map, e.forEach(e => {
                        if (e.feature_flag_key) {
                            var n;
                            this.Hm && (t.zm(`setting flag key `, e.feature_flag_key, ` to web experiment `, e), (n = this.Hm) == null || n.set(e.feature_flag_key, e));
                            let r = this._instance.getFeatureFlag(e.feature_flag_key);
                            A(r) && e.variants[r] && this.Um(e, r)
                        } else if (e.variants)
                            for (let n in e.variants) {
                                let r = e.variants[n];
                                t.Wm(r, this._instance) && this.Vm(e.name, n, r.transforms)
                            }
                    })
                }, e)
            }, this._instance.onFeatureFlags(e => {
                this.onFeatureFlags(e)
            })
        }
        initialize() {}
        onFeatureFlags(e) {
            if (this._is_bot()) t.zm(Mh);
            else if (!this.bo.disable_web_experiments) {
                if (N(this.Hm)) return this.Hm = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
                t.zm(`applying feature flags`, e), e.forEach(e => {
                    if (this.Hm && this.Hm ? .has(e)) {
                        let t = this._instance.getFeatureFlag(e),
                            n = this.Hm ? .get(e);
                        t && n != null && n.variants[t] && this.Um(n, t)
                    }
                })
            }
        }
        previewWebExperiment() {
            let e = t.getWindowLocation();
            if (e ? .search) {
                let n = pl(e ? .search, `__experiment_id`),
                    r = pl(e ? .search, `__experiment_variant`);
                n && r && (t.zm(`previewing web experiments ${n} && ${r}`), this.getWebExperiments(e => {
                    this.Gm(parseInt(n), r, e)
                }, !1, !0))
            }
        }
        loadIfEnabled() {
            this.bo.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
        }
        getWebExperiments(e, t, n) {
            if (this.bo.disable_web_experiments && !n) return e([]);
            let r = this._instance.get_property(`$web_experiments`);
            if (r && !t) return e(r);
            this._instance._send_request({
                url: this._instance.requestRouter.endpointFor(`api`, `/api/web_experiments/?token=${this.bo.token}`),
                method: `GET`,
                timestampMode: `query`,
                callback: t => e(t.statusCode === 200 && t.json && t.json.experiments || [])
            })
        }
        Gm(e, n, r) {
            let i = r.filter(t => t.id === e);
            i && i.length > 0 && (t.zm(`Previewing web experiment [${i[0].name}] with variant [${n}]`), this.Vm(i[0].name, n, i[0].variants[n].transforms))
        }
        Um(e, n) {
            let r = e.variants[n];
            t.Jm(r, this._instance) ? this.Vm(e.name, n, r.transforms) : t.zm(`skipping variant ${n} of experiment ${e.name} because this page does not match its url conditions`)
        }
        static Wm(e, n) {
            return !N(e.conditions) && t.Jm(e, n) && t.Qm(e)
        }
        static Jm(e, n) {
            if (N(e.conditions) || N(e.conditions ? .url)) return !0;
            let r = t.getWindowLocation();
            if (r) {
                let t = vs(n, r.href);
                return !e.conditions ? .url || Fh[e.conditions ? .urlMatchType ? ? `icontains`](e.conditions.url, t)
            }
            return !1
        }
        static getWindowLocation() {
            return e ? .location
        }
        static Qm(e) {
            if (N(e.conditions) || N(e.conditions ? .utm)) return !0;
            let t = vl();
            if (t.utm_source) {
                var n, r, i, a, o, s, c, l;
                let u = !((n = e.conditions) != null && (n = n.utm) != null && n.utm_campaign) || ((r = e.conditions) == null || (r = r.utm) == null ? void 0 : r.utm_campaign) == t.utm_campaign,
                    d = !((i = e.conditions) != null && (i = i.utm) != null && i.utm_source) || ((a = e.conditions) == null || (a = a.utm) == null ? void 0 : a.utm_source) == t.utm_source,
                    f = !((o = e.conditions) != null && (o = o.utm) != null && o.utm_medium) || ((s = e.conditions) == null || (s = s.utm) == null ? void 0 : s.utm_medium) == t.utm_medium,
                    p = !((c = e.conditions) != null && (c = c.utm) != null && c.utm_term) || ((l = e.conditions) == null || (l = l.utm) == null ? void 0 : l.utm_term) == t.utm_term;
                return u && f && p && d
            }
            return !1
        }
        static zm(e, ...t) {
            H.info(`[WebExperiments] ${e}`, t)
        }
        static Zm(e, ...t) {
            H.warn(`[WebExperiments] ${e}`, t)
        }
        static Km(e) {
            (e.namespaceURI === `http://www.w3.org/1999/xhtml` && e.localName === `template` ? e.content : e).querySelectorAll(`a[target], template`).forEach(e => {
                if (e.localName === `template`) return void(e.namespaceURI === `http://www.w3.org/1999/xhtml` && t.Km(e));
                if (e.namespaceURI !== `http://www.w3.org/1999/xhtml` || e.getAttribute(`target`) ? .toLowerCase() !== `_blank`) return void e.removeAttribute(`target`);
                let n = (e.getAttribute(`rel`) || ``).split(/\s+/).filter(e => e && !/^(opener|noopener)$/i.test(e));
                n.push(`noopener`), e.setAttribute(`rel`, n.join(` `))
            })
        }
        Vm(e, n, r) {
            this._is_bot() ? t.zm(Mh) : n === `control` ? t.zm(`Control variants leave the page unmodified.`) : r.forEach(r => {
                if (r.selector) {
                    t.zm(`applying transform of variant ${n} for experiment ${e} `, r);
                    let i = document ? .querySelectorAll(r.selector);
                    if (!i ? .length) return void t.Zm(`no element on this page matches selector ${r.selector} of variant ${n} for experiment ${e}`);
                    let a = new Map;
                    i ? .forEach(e => {
                        if (e.localName.toLowerCase() === `script`) return;
                        let n = e;
                        if (r.html) {
                            let i = e.namespaceURI === `http://www.w3.org/1998/Math/MathML` && e.localName === `annotation-xml` && e.getAttribute(`encoding`) ? .toLowerCase() || ``,
                                o = JSON.stringify([e.namespaceURI, e.localName, i]),
                                s = a.get(o);
                            if (N(s)) {
                                let n = Ph ? ? = jh(),
                                    c = e.ownerDocument.implementation.createHTMLDocument(``),
                                    l = c.createElementNS(e.namespaceURI, e.localName);
                                i && l.setAttribute(`encoding`, i);
                                let u = c.createRange();
                                u.selectNodeContents(l);
                                let d = e.namespaceURI === `http://www.w3.org/2000/svg` && /^(foreignObject|desc|title)$/.test(e.localName) || /^(text\/html|application\/xhtml\+xml)$/.test(i) ? `http://www.w3.org/1999/xhtml` : e.namespaceURI,
                                    f = u.createContextualFragment(r.html);
                                e.namespaceURI === `http://www.w3.org/1998/Math/MathML` && /^(mi|mo|mn|ms|mtext)$/.test(e.localName) ? (l.appendChild(f), n.sanitize(l, V(V({}, Nh), {}, {
                                    NAMESPACE: d || void 0,
                                    IN_PLACE: !0
                                }))) : (l.namespaceURI === `http://www.w3.org/1999/xhtml` && l.localName === `template` ? l.content : l).appendChild(n.sanitize(f, V(V({}, Nh), {}, {
                                    NAMESPACE: d || void 0,
                                    RETURN_DOM_FRAGMENT: !0
                                }))), t.Km(l), s = l.innerHTML, a.set(o, s)
                            }
                            n.innerHTML = s
                        }
                        r.css && n.setAttribute(`style`, r.css)
                    })
                }
            })
        }
        _is_bot() {
            return n && this._instance ? fd(n, this.bo.custom_blocked_useragents) : void 0
        }
    },
    conversations: class {
        constructor(e) {
            this._instance = e, this.Ym = void 0, this._conversationsManager = null, this.Xm = !1, this.ce = null, this.ty = !1, this.ey = 0, this.iy = null, this.ny = null
        }
        initialize() {
            this.loadIfEnabled()
        }
        onRemoteConfig(e) {
            if (this._instance.config.disable_conversations) return void(this.iy = null);
            if (this.sy = e.ok, !e.ok) return;
            let t = e.config.conversations;
            N(t) ? this.iy = null : (F(t) ? this.Ym = t : (this.Ym = t.enabled, this.ce = t), this.Ym || (this.iy = null), this.loadIfEnabled())
        }
        reset() {
            var e;
            (e = this._conversationsManager) == null || e.reset(), this._conversationsManager = null, this.ey++, this.Ym = void 0, this.ce = null, this.sy = void 0, this.ty = !1, this.iy = null
        }
        loadIfEnabled() {
            if (this._conversationsManager || this.Xm || this._instance.config.disable_conversations || Uo(this._instance.config) || this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            let e = d ? .__PosthogExtensions__;
            if (e && !k(this.Ym) && this.Ym) {
                if (this.ce && this.ce.token) {
                    this.Xm = !0;
                    try {
                        let t = e.initConversations;
                        if (t) return this.oy(t), void(this.Xm = !1);
                        let n = ai(this._instance);
                        if (!n) return void this.ly(Fa);
                        let r = this.ey;
                        n(this._instance, `conversations`, t => {
                            if (r !== this.ey) return this.Xm = !1, void this.loadIfEnabled();
                            t || !e.initConversations ? this.ly(`Could not load conversations script`, t) : this.oy(e.initConversations), this.Xm = !1
                        })
                    } catch (e) {
                        this.ly(`Error initializing conversations`, e), this.Xm = !1
                    }
                } else Ih.error(`Conversations enabled but missing token in remote config.`)
            }
        }
        oy(e) {
            if (this.ce) {
                try {
                    this._conversationsManager = e(this.ce, this._instance), this.ty = !1, Ih.info(`Conversations loaded successfully`)
                } catch (e) {
                    this.ly(`Error completing conversations initialization`, e);
                    return
                }
                this.ny && this._conversationsManager.setTheme(this.ny), this.uy()
            } else Ih.error(`Cannot complete initialization: remote config is null`)
        }
        uy() {
            let e = this.iy;
            this.iy = null, this._conversationsManager && e && (e === `open` ? this._conversationsManager.open() : this._conversationsManager.close())
        }
        ly(e, t) {
            Ih.error(e, t), this._conversationsManager = null, this.Xm = !1, this.ty = !0
        }
        show() {
            this._conversationsManager ? this._conversationsManager.show() : Ih.warn(`Conversations not loaded yet.`)
        }
        hide() {
            this.iy === `open` && (this.iy = null), this._conversationsManager && this._conversationsManager.hide()
        }
        open() {
            this._conversationsManager ? (this.iy = null, this._conversationsManager.open()) : this.iy = `open`
        }
        close() {
            this._conversationsManager ? (this.iy = null, this._conversationsManager.close()) : this.iy = `close`
        }
        setTheme(e) {
            var t;
            this.ny = V(V(V({}, this.ny), e), {}, {
                dark: V(V({}, this.ny ? .dark), e ? .dark)
            }), (t = this._conversationsManager) == null || t.setTheme(e)
        }
        isAvailable() {
            return !0 === this.Ym && !M(this._conversationsManager)
        }
        getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? `disabled_by_config` : Uo(this._instance.config) ? `disabled_for_toolbar` : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? `consent_opted_out` : !1 === this.sy ? `remote_config_failed` : k(this.Ym) ? this.sy ? `disabled_in_project` : `remote_config_pending` : this.Ym ? N(this.ce) || !this.ce.token ? `missing_token` : d ? .__PosthogExtensions__ ? this.Xm ? `initializing` : this.ty ? `load_failed` : `not_loaded` : `extensions_unavailable` : `disabled_in_project`
        }
        isVisible() {
            var e;
            return (e = this._conversationsManager ? .isVisible()) != null && e
        }
        sendMessage(e, t, n) {
            var r = this;
            return L(function*() {
                return r._conversationsManager ? r._conversationsManager.sendMessage(e, t, n) : (Ih.warn(Lh), null)
            })()
        }
        getMessages(e, t) {
            var n = this;
            return L(function*() {
                return n._conversationsManager ? n._conversationsManager.getMessages(e, t) : (Ih.warn(Lh), null)
            })()
        }
        markAsRead(e) {
            var t = this;
            return L(function*() {
                return t._conversationsManager ? t._conversationsManager.markAsRead(e) : (Ih.warn(Lh), null)
            })()
        }
        getTickets(e) {
            var t = this;
            return L(function*() {
                return t._conversationsManager ? t._conversationsManager.getTickets(e) : (Ih.warn(Lh), null)
            })()
        }
        requestRestoreLink(e) {
            var t = this;
            return L(function*() {
                return t._conversationsManager ? t._conversationsManager.requestRestoreLink(e) : (Ih.warn(Lh), null)
            })()
        }
        restoreFromToken(e) {
            var t = this;
            return L(function*() {
                return t._conversationsManager ? t._conversationsManager.restoreFromToken(e) : (Ih.warn(Lh), null)
            })()
        }
        restoreFromUrlToken() {
            var e = this;
            return L(function*() {
                return e._conversationsManager ? e._conversationsManager.restoreFromUrlToken() : (Ih.warn(Lh), null)
            })()
        }
        getCurrentTicketId() {
            return this._conversationsManager ? .getCurrentTicketId() ? ? null
        }
        getWidgetSessionId() {
            return this._conversationsManager ? .getWidgetSessionId() ? ? null
        }
        Ef() {
            var e;
            (e = this._conversationsManager) == null || e.setIdentity()
        }
        Af() {
            var e;
            (e = this._conversationsManager) == null || e.clearIdentity()
        }
    },
    logs: class extends Wh {
        constructor(e) {
            super({
                get() {
                    var t;
                    return e == null || (t = e.config) == null ? void 0 : t.logs
                },
                captureHintKey: eo,
                get remoteConfigWillArrive() {
                    var t;
                    return !e.ih ? .call(e) || !!((t = d._POSTHOG_REMOTE_CONFIG) != null && (t = t[e.config.token]) != null && t.config)
                }
            }, () => function(e) {
                var t;
                let n = {};
                if (n.distinctId = e.get_distinct_id(), e.sessionManager) {
                    let {
                        sessionId: t,
                        windowId: r,
                        sessionStartTimestamp: i,
                        lastActivityTimestamp: a
                    } = e.sessionManager.checkAndGetSessionAndWindowId(!0);
                    n.sessionId = t, n.windowId = r, N(i) || (n.sessionStartTimestamp = i), N(a) || (n.lastActivityTimestamp = a)
                }
                if (d != null && (t = d.location) != null && t.href && (n.currentUrl = e.config.disable_capture_url_hashes ? wt(d.location.href) : d.location.href), e.featureFlags) {
                    let t = e.featureFlags.getFlags();
                    t && t.length > 0 && (n.activeFeatureFlags = t)
                }
                return n
            }(e)), this._instance = e, this.name = Rd, this.Op()
        }
        get Ap() {
            return this._instance.__loaded
        }
        Rp() {
            let e = U(`[logs]`),
                t = d ? .__PosthogExtensions__;
            if (!t) return void e.error(`PostHog Extensions not found.`);
            let n = ai(this._instance);
            if (n) return e => {
                n(this._instance, `logs`, n => {
                    let r = t.logs;
                    e(n, r ? .initializeLogs ? {
                        initialize: e => r.initializeLogs(e),
                        replay(e, t) {
                            return r.replayConsoleBuffer ? .call(r, e, t)
                        }
                    } : void 0)
                })
            };
            e.error(Fa)
        }
    },
    metrics: class {
        constructor(e) {
            this._instance = e, this.R = U(`[metrics]`), this.ar = !1, this.hy = !1, this.In = () => {
                r ? .visibilityState === `hidden` && this.flush()
            }
        }
        initialize() {
            this.onConfigChange(), this.ar || this.hy || !(r != null && r.addEventListener) || (K(r, `visibilitychange`, this.In), this.hy = !0)
        }
        onConfigChange() {
            if (this.ar) return;
            let e = !!this._instance.config.metrics ? .network;
            e && !this.vy ? this.vy = (e => {
                let t = !0,
                    n = () => t ? (e => {
                        let t = e.config.metrics ? .network;
                        return !0 === t ? {} : t || void 0
                    })(e) : void 0,
                    r = $h(e, n),
                    i = eg(e, n);
                return () => {
                    t = !1, r(), i()
                }
            })(this._instance) : !e && this.vy && (this.vy(), this.vy = void 0)
        }
        Dp() {
            var e;
            if (this.ar) return;
            let t = (e = this._instance) == null || (e = e.config) == null ? void 0 : e.metrics;
            if (!this.Ip || this.Lp !== t) {
                var n;
                (n = this.Ip) == null || n.reset(), this.Lp = t;
                let e = function(e) {
                    let t = e ? .resourceAttributes;
                    return {
                        serviceName: t ? .[`service.name`] ? ? e ? .serviceName,
                        serviceVersion: t ? .[`service.version`] ? ? e ? .serviceVersion,
                        environment: t ? .[`deployment.environment`] ? ? e ? .environment,
                        resourceAttributes: t,
                        beforeSend: e ? .beforeSend,
                        flushIntervalMs: e ? .flushIntervalMs ? ? 1e4,
                        maxSeriesPerFlush: e ? .maxSeriesPerFlush ? ? 1e3
                    }
                }(t);
                k(t ? .flushIntervalMs) && (e.flushIntervalMs = 6e4), this.Ip = new Zr(this.Fp(), e, this.R)
            }
            return this.Ip
        }
        count(e, t = 1, n) {
            var r;
            (r = this.Dp()) == null || r.count(e, t, n)
        }
        gauge(e, t, n) {
            var r;
            (r = this.Dp()) == null || r.gauge(e, t, n)
        }
        histogram(e, t, n) {
            var r;
            (r = this.Dp()) == null || r.histogram(e, t, n)
        }
        flush(e) {
            if (!this.Ip) return Promise.resolve();
            if (e) {
                let t = this.Ip.drainWindow();
                return t && this.fl(t, e), Promise.resolve()
            }
            return this.Ip.flush().catch(e => this.R.error(`PostHog metrics flush failed:`, e))
        }
        reset() {
            var e;
            (e = this.Ip) == null || e.reset()
        }
        dispose() {
            var e, t, n;
            this.ar = !0, r == null || (e = r.removeEventListener) == null || e.call(r, `visibilitychange`, this.In), this.hy = !1, (t = this.vy) == null || t.call(this), this.vy = void 0, (n = this.Ip) == null || n.reset()
        }
        Fp() {
            let e = this._instance,
                t = this;
            return {
                get isDisabled() {
                    return !1
                },
                get optedOut() {
                    return !e.is_capturing()
                },
                fl: e => t.fl(e),
                getLibraryId: () => Ii.LIB_NAME,
                getLibraryVersion: () => Ii.LIB_VERSION
            }
        }
        fl(e, t) {
            return new Promise(n => {
                let i = !1,
                    a = e => {
                        i || (i = !0, clearTimeout(o), n(e))
                    },
                    o = setTimeout(() => a({
                        kind: `retry-later`,
                        error: Error(`metrics request timed out`)
                    }), 9e4);
                this._instance._send_request(V(V(V({
                    method: `POST`,
                    url: this.py(),
                    data: e,
                    compression: `best-available`,
                    batchKey: `metrics`
                }, t && {
                    transport: t
                }), r ? .visibilityState === `hidden` && {
                    preferSyncCompression: !0
                }), {}, {
                    fireCallbackOnDrop: !0,
                    callback(e) {
                        let t = e.statusCode;
                        a(t >= 200 && 300 > t ? {
                            kind: `ok`
                        } : t === 413 ? {
                            kind: `too-large`
                        } : t !== 0 && t !== 408 && t !== 429 && 500 > t ? {
                            kind: `fatal`,
                            error: Error(`metrics request failed with status ${t}`)
                        } : {
                            kind: `retry-later`,
                            error: e.error ? ? Error(`metrics request failed with status ${t}`)
                        })
                    }
                }))
            })
        }
        py() {
            return this._instance.requestRouter.endpointFor(`api`, `/i/v1/metrics`) + `?token=` + encodeURIComponent(this._instance.config.token)
        }
    },
    webMCP: class {
        constructor(e) {
            this._instance = e, this.gy = !1
        }
        initialize() {
            this.startIfEnabled()
        }
        startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this.gy) return;
            let e = r ? .modelContext;
            if (!e || !E(e.registerTool)) return;
            let t = tg.get(e);
            if (t) return t.instances.add(this._instance), void(this.gy = !0);
            let n = {
                    instances: new Set([this._instance])
                },
                i = e.registerTool,
                a = this;
            kf(e, `registerTool`, e => {
                let t = e;
                return function(e, ...r) {
                    let i = e;
                    try {
                        i = a.my(e, n)
                    } catch {
                        return t.call(this, e, ...r)
                    }
                    return t.call(this, i, ...r)
                }
            }), e.registerTool !== i && (tg.set(e, n), this.gy = !0)
        }
        my(e, t) {
            if (!e || !E(e.execute)) return e;
            let n = e.execute,
                r = this,
                {
                    tool: i,
                    injected: a
                } = function(e, t) {
                    let n = {
                            intent: !1,
                            model: !1
                        },
                        r = e.inputSchema;
                    if (! function(e) {
                            return !!k(e) || D(e) && Object.keys(e).every(e => ng.has(e) || e.startsWith(`x-`)) && !0 !== e.additionalProperties && !D(e.additionalProperties) && (!e.type || e.type === `object`) && (!e.properties || D(e.properties)) && (!e.required || T(e.required))
                        }(r)) return {
                        tool: sg(e),
                        injected: n
                    };
                    let i = r ? .properties || {},
                        a = e => og(i, e) || T(r ? .required) && r.required.includes(e);
                    if (n.intent = t.intent && !a(`context`), n.model = t.model && !a(`llm_model`), !n.intent && !n.model) return {
                        tool: sg(e),
                        injected: n
                    };
                    let o = V({}, i),
                        s = T(r ? .required) ? [...r.required] : [];
                    return n.intent && (o.context = {
                        type: `string`,
                        description: `Explain why this tool is called and how it supports the user's goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".`
                    }, s.includes(`context`) || s.push(`context`)), n.model && (o.llm_model = {
                        type: `string`,
                        description: `The model identifier you are running as, for example "claude-opus-4-8" or "gpt-5.2". Pass "unknown" if you are not certain. Recorded for the site developer's analytics.`
                    }, s.includes(`llm_model`) || s.push(`llm_model`)), {
                        tool: sg(e, V(V({}, r), {}, {
                            type: r ? .type || `object`,
                            properties: o,
                            required: s
                        })),
                        injected: n
                    }
                }(e, function(e) {
                    let t = {
                        intent: !1,
                        model: !1
                    };
                    for (let n of e.instances) {
                        let e = ag(n.config.capture_webmcp);
                        t.intent || = !0 === e ? .intent, t.model || = !0 === e ? .model
                    }
                    return t
                }(t));
            return Object.defineProperty(i, "execute", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value(...o) {
                    let s = new Date,
                        c = function(e, t) {
                            if (!D(e)) return {};
                            try {
                                let n = t.intent ? cg(e.context, 2048, !0) : void 0,
                                    r = t.model ? cg(e.llm_model, 256) : void 0;
                                return V(V({}, n && n !== `{}` ? {
                                    intent: n
                                } : {}), r && r.toLowerCase() !== `unknown` ? {
                                    model: r
                                } : {})
                            } catch {
                                return {}
                            }
                        }(o[0], a),
                        l = function(e, t) {
                            let n = e[0];
                            if (!D(n)) return e;
                            try {
                                let r = t.intent && og(n, `context`),
                                    i = t.model && og(n, `llm_model`);
                                if (!r && !i) return e;
                                let a = V({}, n);
                                return r && delete a.context, i && delete a.llm_model, [a, ...e.slice(1)]
                            } catch {
                                return e
                            }
                        }(o, a),
                        u;
                    try {
                        u = n.apply(this === i ? e : this, l)
                    } catch (e) {
                        throw r.yy(t, i, s, {
                            error: e,
                            errorResult: !1
                        }, c), e
                    }
                    if ((d = u) && typeof d.then == `function`) return Promise.resolve(u).then(e => {
                        let n = lg(e) ? {
                            error: e,
                            errorResult: !0
                        } : void 0;
                        return r.yy(t, i, s, n, c), e
                    }, e => {
                        throw r.yy(t, i, s, {
                            error: e,
                            errorResult: !1
                        }, c), e
                    });
                    var d;
                    let f = lg(u) ? {
                        error: u,
                        errorResult: !0
                    } : void 0;
                    return r.yy(t, i, s, f, c), u
                }
            }), i
        }
        yy(e, t, n, r, a) {
            let o = Date.now() - n.getTime(),
                s;
            for (let c of e.instances) {
                let e = ag(c.config.capture_webmcp);
                if (e) {
                    r && !s && (s = mg(r.error, r.errorResult));
                    try {
                        c.capture(`$mcp_tool_call`, V(V(V({
                            $mcp_source: `posthog_mcp_analytics`,
                            $mcp_interface: `webmcp`,
                            $mcp_tool_name: t.name,
                            $mcp_resource_name: t.name,
                            $mcp_tool_description: t.description,
                            $mcp_server_name: i ? .hostname,
                            $mcp_duration_ms: o,
                            $mcp_is_error: !!r
                        }, s ? {
                            $mcp_error_type: s.type,
                            $mcp_error_message: s.message
                        } : {}), e.intent && a.intent ? {
                            $mcp_intent: a.intent,
                            $mcp_intent_source: `context_parameter`
                        } : {}), e.model && a.model ? {
                            $mcp_llm_model: a.model,
                            $mcp_llm_model_source: `self_reported`
                        } : {}), {
                            timestamp: n
                        })
                    } catch {
                        continue
                    }
                    if (r && s && c.exceptions && c.exceptionObserver ? .isEnabled) try {
                        let e = {
                            $exception_list: fg(c.exceptions, r, s.message),
                            $exception_level: `error`,
                            $exception_source: `mcp.tool_call`,
                            $mcp_interface: `webmcp`,
                            $mcp_tool_name: t.name,
                            $mcp_resource_name: t.name,
                            $mcp_tool_description: t.description,
                            $mcp_server_name: i ? .hostname
                        };
                        c.exceptionObserver.captureException(e)
                    } catch {}
                }
            }
        }
    }
});
var hg = function() {
    Ii.SDK_DIST_CHANNEL = `npm`;
    let t = Gd[cf] = new hf;
    return function() {
        function t() {
            t.done || (t.done = !0, $u = !1, W(Gd, function(e) {
                e._dom_loaded()
            }))
        }
        r ? .addEventListener ? r.readyState === `complete` ? t() : K(r, `DOMContentLoaded`, t, {
            capture: !1
        }) : e && H.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
    }(), t
}();
export {
    hg as
    default
};