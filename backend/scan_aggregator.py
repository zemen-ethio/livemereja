"""Builds one scan result for the Cyber page. Source names are never returned to the page.
Each source is independent: if one fails, its fields are null and the rest still render."""
import asyncio
import os
import socket
from urllib.parse import urlparse
import httpx
import sources as S


def clean_domain(raw: str) -> str:
    raw = (raw or "").strip().lower()
    if "://" not in raw:
        raw = "https://" + raw
    host = urlparse(raw).hostname or ""
    if "." not in host:
        raise ValueError("Enter a full domain, for example example.com")
    return host


async def build_scan(raw_domain: str, client: httpx.AsyncClient | None = None,
                     vt_key: str | None = None) -> dict:
    domain = clean_domain(raw_domain)
    own = client is None
    client = client or httpx.AsyncClient(timeout=S.TIMEOUT, follow_redirects=True)
    vt_key = vt_key if vt_key is not None else os.environ.get("VIRUSTOTAL_API_KEY")
    try:
        names = ["site", "mdn", "vt", "ssl", "ct", "rdap", "dns", "rep"]
        results = await asyncio.gather(
            S.site_headers(client, domain),
            S.mdn_grade(client, domain),
            S.vt_report(client, domain, vt_key),
            S.ssl_grade(client, domain),
            S.ct_logs(client, domain),
            S.rdap(client, domain),
            S.dns_records(client, domain),
            S.reputation(client, domain),
            return_exceptions=True,
        )
    finally:
        if own:
            await client.aclose()
    got = {n: (None if isinstance(r, Exception) else r) for n, r in zip(names, results)}

    site = got["site"]
    if site:
        headers, final_url = site
        headers = headers if isinstance(headers, httpx.Headers) else httpx.Headers(headers)
    else:
        headers, final_url = httpx.Headers({}), f"https://{domain}/"
    pills = [{"name": h, "status": "ok" if headers.get(h) else "miss"} for h in S.SECURITY_HEADERS]
    missing = [p["name"] for p in pills if p["status"] == "miss"]

    mdn = got["mdn"] or {}
    ok_count = sum(1 for p in pills if p["status"] == "ok")
    # Primary grade: actual observed response headers (consistent with the pills shown).
    # MDN Observatory can be stale/contradict the live headers, so don't use it as primary.
    if site:
        grade = grade_from_pills(pills)
        score = round(ok_count / len(pills) * 100)
    else:
        grade = mdn.get("grade") or grade_from_pills(pills)
        score = mdn.get("score")
    vt = got["vt"] or {}
    ssl = got["ssl"] or {}
    ct = got["ct"] or {}
    rd = got["rdap"] or {}
    dns = got["dns"] or {}
    rep = got["rep"] or {}
    try:
        ip = socket.gethostbyname(domain)
    except OSError:
        ip = (dns.get("A") or [None])[0]

    asn = None
    if ip:
        try:
            asn = await S.asn_lookup(client, ip)
        except Exception:
            asn = None

    unavailable = [n for n, v in got.items() if v is None and n not in ("vt",)]
    if asn is None and ip:
        unavailable.append("asn")

    # Keyless multi-engine reputation (no API key). Use VT only if a key was provided and it worked.
    if vt.get("vendors"):
        vendors = vt.get("vendors", [])
        vt_flagged = vt.get("flagged")
        vt_total = vt.get("total")
        vendor_source = "virustotal"
    else:
        vendors = rep.get("vendors", [])
        vt_flagged = rep.get("flagged")
        vt_total = rep.get("total")
        vendor_source = "keyless"

    return {
        "url": final_url,
        "domain": domain,
        "ip": ip,
        "grade": grade,
        "scoreText": f"{score} / 100" if score is not None else None,
        "asn": asn,
        "tls": f"Grade {ssl['grade']}" if ssl.get("grade") else None,
        "vtFlagged": vt_flagged,
        "vtTotal": vt_total,
        "vendors": vendors,
        "vendorSource": vendor_source,
        "websiteLookupVendors": vendors,  # Reuse same multi-engine vendors for websiteLookup section
        "headers": pills,
        "warning": ("Missing: " + ", ".join(missing) + ".") if missing else None,
        "raw": [[k, v] for k, v in headers.items()],
        "dns": [
            ["A Record", ", ".join(dns.get("A") or []) or None],
            ["MX Records", ", ".join(dns.get("MX") or []) or None],
            ["SPF Policy", dns.get("SPF")],
            ["DMARC Policy", dns.get("DMARC")],
            ["Domain Registrar", rd.get("registrar")],
            ["Registered", (rd.get("registered") or "")[:10] or None],
            ["Expires", (rd.get("expires") or "")[:10] or None],
        ],
        "relations": [
            ["Subdomains (CT Logs)", ", ".join(ct.get("subdomains", [])) or None],
            ["Certificate Authority", ct.get("issuer")],
            ["Open Ports (Surface)", None],
        ],
        "unavailable": unavailable,
    }


def grade_from_pills(pills: list) -> str | None:
    ok = sum(1 for p in pills if p["status"] == "ok")
    return {6: "A+", 5: "A", 4: "B", 3: "C", 2: "D"}.get(ok, "F")
