"""Technology lookup via Wappalyzer's official API. Needs WAPPALYZER_API_KEY (paid plan).
The page never receives the provider name."""
import os
import httpx

LOOKUP_URL = "https://api.wappalyzer.com/v2/lookup/"  # verify endpoint and plan limits before deploying


async def lookup(client: httpx.AsyncClient, domain: str, api_key: str | None = None) -> dict:
    key = api_key or os.environ.get("WAPPALYZER_API_KEY")
    if not key:
        raise RuntimeError("WAPPALYZER_API_KEY not set")
    r = await client.get(LOOKUP_URL, params={"urls": f"https://{domain}/"}, headers={"x-api-key": key})
    r.raise_for_status()
    data = r.json()
    first = data[0] if isinstance(data, list) and data else (data.get("results") or [{}])[0] if isinstance(data, dict) else {}
    techs = []
    for t in first.get("technologies", []):
        techs.append({
            "name": t.get("name"),
            "version": t.get("version") or None,
            "categories": [c.get("name") for c in t.get("categories", []) if c.get("name")],
        })
    return {"domain": domain, "count": len(techs), "technologies": techs}
