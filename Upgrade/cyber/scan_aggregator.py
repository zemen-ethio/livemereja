"""Builds one scan result for the Cyber page. No source names are returned to the page."""
import asyncio
import os
import socket
from urllib.parse import urlparse

import httpx

MDN_SCAN_URL = "https://observatory-api.mdn.mozilla.net/api/v2/scan"
VT_DOMAIN_URL = "https://www.virustotal.com/api/v3/domains/{domain}"
SECURITY_HEADERS = [
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "X-Frame-Options",
    "X-Content-Type-Options",
    "Referrer-Policy",
    "Permissions-Policy",
]
TIMEOUT = httpx.Timeout(20.0)


def clean_domain(raw: str) -> str:
    raw = (raw or "").strip().lower()
    if "://" not in raw:
        raw = "https://" + raw
    host = urlparse(raw).hostname or ""
    if "." not in host:
        raise ValueError("Enter a full domain, for example example.com")
    return host


def header_checks(headers: httpx.Headers) -> tuple[list, list]:
    """Return (header pills, raw rows) from the target site's own response."""
    pills = []
    for name in SECURITY_HEADERS:
        value = headers.get(name)
        pills.append({"name": name, "status": "ok" if value else "miss"})
    raw = [[k, v] for k, v in headers.items()]
    return pills, raw


def grade_from_pills(pills: list) -> str:
    ok = sum(1 for p in pills if p["status"] == "ok")
    return {6: "A+", 5: "A", 4: "B", 3: "C", 2: "D"}.get(ok, "F")


async def fetch_site_headers(domain: str):
    async with httpx.AsyncClient(timeout=TIMEOUT, follow_redirects=True) as client:
        resp = await client.get(f"https://{domain}/")
        return resp.headers, str(resp.url)


async def fetch_mdn(domain: str) -> dict:
    """Mozilla HTTP Observatory v2. Only grade and score are used here."""
    async with httpx.AsyncClient(timeout=TIMEOUT) as client:
        resp = await client.post(MDN_SCAN_URL, params={"host": domain})
        resp.raise_for_status()
        return resp.json()


async def fetch_vt(domain: str) -> dict:
    key = os.environ.get("VIRUSTOTAL_API_KEY")
    if not key:
        raise RuntimeError("VIRUSTOTAL_API_KEY is not set")
    async with httpx.AsyncClient(timeout=TIMEOUT) as client:
        resp = await client.get(VT_DOMAIN_URL.format(domain=domain), headers={"x-apikey": key})
        resp.raise_for_status()
        return resp.json()


def vt_to_fields(vt: dict) -> dict:
    attrs = vt.get("data", {}).get("attributes", {})
    results = attrs.get("last_analysis_results", {}) or {}
    vendors = [
        {"name": r.get("engine_name", name), "flagged": r.get("category") in ("malicious", "suspicious")}
        for name, r in results.items()
    ]
    stats = attrs.get("last_analysis_stats", {}) or {}
    dns = []
    for rec in attrs.get("last_dns_records", []) or []:
        if rec.get("type") == "A":
            dns.append(["A Record", rec.get("value", "")])
    return {
        "vtFlagged": stats.get("malicious", 0),
        "vtTotal": len(results),
        "vendors": vendors,
        "dns": dns,
        "registrar": attrs.get("registrar"),
    }


async def build_scan(raw_domain: str) -> dict:
    domain = clean_domain(raw_domain)
    loop = asyncio.get_running_loop()
    ip = await loop.run_in_executor(None, socket.gethostbyname, domain)

    (headers, final_url), mdn, vt = await asyncio.gather(
        fetch_site_headers(domain),
        fetch_mdn(domain),
        fetch_vt(domain),
        return_exceptions=False,
    )
    pills, raw = header_checks(headers)
    vt_fields = vt_to_fields(vt)
    grade = mdn.get("grade") or grade_from_pills(pills)
    score = mdn.get("score")

    return {
        "url": final_url,
        "domain": domain,
        "ip": ip,
        "grade": grade,
        "scoreText": f"{score} / 100" if score is not None else "—",
        "asn": None,
        "tls": None,
        "headers": pills,
        "warning": None,
        "raw": raw,
        "dns": vt_fields["dns"],
        "relations": [],
        **{k: v for k, v in vt_fields.items() if k != "dns"},
    }
