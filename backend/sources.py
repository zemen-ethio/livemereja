"""Free upstream sources. Every function takes an httpx.AsyncClient so tests can inject a mock."""
import httpx

TIMEOUT = httpx.Timeout(25.0)
MDN_SCAN = "https://observatory-api.mdn.mozilla.net/api/v2/scan"
VT_DOMAIN = "https://www.virustotal.com/api/v3/domains/{d}"
SSLLABS = "https://api.ssllabs.com/api/v3/analyze"
CRTSH = "https://crt.sh/"
RDAP = "https://rdap.org/domain/{d}"
DOH = "https://cloudflare-dns.com/dns-query"
SECURITY_HEADERS = ["Strict-Transport-Security", "Content-Security-Policy", "X-Frame-Options",
                    "X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy"]


async def site_headers(client, domain):
    r = await client.get(f"https://{domain}/")
    return r.headers, str(r.url)


async def mdn_grade(client, domain):
    r = await client.post(MDN_SCAN, params={"host": domain})
    r.raise_for_status()
    j = r.json()
    return {"grade": j.get("grade"), "score": j.get("score")}


async def vt_report(client, domain, api_key):
    if not api_key:
        raise RuntimeError("VIRUSTOTAL_API_KEY not set")
    r = await client.get(VT_DOMAIN.format(d=domain), headers={"x-apikey": api_key})
    r.raise_for_status()
    a = r.json().get("data", {}).get("attributes", {})
    results = a.get("last_analysis_results") or {}
    stats = a.get("last_analysis_stats") or {}
    return {
        "flagged": stats.get("malicious", 0),
        "total": len(results),
        "vendors": [{"name": v.get("engine_name", k),
                     "flagged": v.get("category") in ("malicious", "suspicious")}
                    for k, v in results.items()],
    }


async def ssl_grade(client, domain):
    # fromCache avoids a fresh multi-minute assessment on every scan.
    r = await client.get(SSLLABS, params={"host": domain, "fromCache": "on", "maxAge": 24, "all": "done"})
    r.raise_for_status()
    j = r.json()
    if j.get("status") != "READY":
        return {"grade": None, "status": j.get("status")}
    grades = [e.get("grade") for e in j.get("endpoints", []) if e.get("grade")]
    return {"grade": grades[0] if grades else None, "status": "READY"}


async def ct_logs(client, domain):
    r = await client.get(CRTSH, params={"q": f"%.{domain}", "output": "json"})
    r.raise_for_status()
    rows = r.json()
    names = sorted({n.strip().lstrip("*.") for row in rows for n in row.get("name_value", "").split("\n") if n.strip()})
    # Pick the most recently issued cert that covers the exact domain (not just a random subdomain).
    def _covers_base(row):
        vals = [n.strip().lstrip("*.") for n in row.get("name_value", "").split("\n")]
        return domain in vals or f"www.{domain}" in vals
    candidates = [row for row in rows if _covers_base(row)] or rows
    best = max(candidates, key=lambda row: (row.get("not_before") or "", row.get("id") or 0))
    issuer = best.get("issuer_name") if best else None
    return {"subdomains": names[:15], "issuer": issuer}


def _parse_rdap(j):
    registrar = None
    for ent in j.get("entities", []):
        if "registrar" in ent.get("roles", []):
            for field in ent.get("vcardArray", [None, []])[1]:
                if field[0] == "fn":
                    registrar = field[3]
    events = {e.get("eventAction"): e.get("eventDate", "")[:10] for e in j.get("events", [])}
    return {"registrar": registrar, "registered": events.get("registration"), "expires": events.get("expiration")}


async def rdap(client, domain):
    tld = domain.rsplit(".", 1)[-1].lower()
    # Try rdap.org bootstrap first, then fall back to IANA bootstrap for the TLD.
    urls = [RDAP.format(d=domain)]
    try:
        boot = await client.get("https://data.iana.org/rdap/dns.json")
        if boot.status_code == 200:
            for services in boot.json().get("services", []):
                tlds, endpoints = services[0], services[1]
                if tld in [t.lower() for t in tlds]:
                    base = endpoints[0].rstrip("/")
                    urls.append(f"{base}/domain/{domain}")
                    break
    except Exception:
        pass
    last_err = None
    for url in urls:
        try:
            r = await client.get(url, follow_redirects=True)
            r.raise_for_status()
            return _parse_rdap(r.json())
        except Exception as e:
            last_err = e
    raise last_err


async def doh(client, name, rtype):
    r = await client.get(DOH, params={"name": name, "type": rtype}, headers={"accept": "application/dns-json"})
    r.raise_for_status()
    return [a.get("data", "") for a in r.json().get("Answer", [])]


async def dns_records(client, domain):
    a = await doh(client, domain, "A")
    mx = await doh(client, domain, "MX")
    txt = await doh(client, domain, "TXT")
    dmarc = await doh(client, f"_dmarc.{domain}", "TXT")
    spf = next((t.strip('"') for t in txt if "v=spf1" in t), None)
    dm = next((t.strip('"') for t in dmarc if "v=DMARC1" in t), None)
    return {"A": a, "MX": mx, "SPF": spf, "DMARC": dm}


async def asn_lookup(client, ip):
    if not ip:
        return None
    # Primary: ipwho.is (HTTPS, no key). Fallback: ip-api.com.
    try:
        r = await client.get(f"https://ipwho.is/{ip}", headers={"accept": "application/json"})
        r.raise_for_status()
        j = r.json()
        if j.get("success", True):
            conn = j.get("connection") or {}
            asn = conn.get("asn")
            org = conn.get("org") or conn.get("isp")
            if asn and org:
                return f"AS{asn} ({org})"
            if asn:
                return f"AS{asn}"
            if org:
                return org
    except Exception:
        pass
    r = await client.get(f"http://ip-api.com/json/{ip}?fields=status,as,org,query")
    r.raise_for_status()
    j = r.json()
    if j.get("status") == "success":
        asn = j.get("as") or j.get("org")
        return asn or None
    return None
