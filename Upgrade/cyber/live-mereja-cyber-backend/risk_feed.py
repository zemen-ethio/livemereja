"""Live risk monitor data. CISA KEV is an official JSON feed with no key."""
import time
from datetime import date, timedelta
import httpx

KEV_URL = "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"
INFOCON_URL = "https://isc.sans.edu/api/infocon?json"  # verify the exact path before deploying
_cache = {"kev": None, "at": 0.0}


async def kev_summary(client: httpx.AsyncClient) -> dict:
    if not _cache["kev"] or time.time() - _cache["at"] > 3600:
        r = await client.get(KEV_URL)
        r.raise_for_status()
        _cache["kev"] = r.json()
        _cache["at"] = time.time()
    vulns = _cache["kev"].get("vulnerabilities", [])
    week_ago = (date.today() - timedelta(days=7)).isoformat()
    recent = sorted(vulns, key=lambda v: v.get("dateAdded", ""), reverse=True)
    return {
        "total": len(vulns),
        "newThisWeek": sum(1 for v in vulns if v.get("dateAdded", "") >= week_ago),
        "latest": [{"cve": v.get("cveID"), "vendor": v.get("vendorProject"),
                    "product": v.get("product"), "name": v.get("vulnerabilityName"),
                    "added": v.get("dateAdded")} for v in recent[:8]],
    }


async def infocon(client: httpx.AsyncClient) -> str:
    try:
        r = await client.get(INFOCON_URL)
        r.raise_for_status()
        return str(r.json().get("status") or r.json().get("infocon") or "UNKNOWN").upper()
    except Exception:
        return "UNKNOWN"
