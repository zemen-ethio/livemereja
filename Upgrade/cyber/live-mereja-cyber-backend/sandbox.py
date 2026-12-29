"""Live DOM sandbox via urlscan.io. Needs URLSCAN_API_KEY. Scans are private."""
import httpx

SUBMIT = "https://urlscan.io/api/v1/scan/"
RESULT = "https://urlscan.io/api/v1/result/{uuid}/"


async def submit(client: httpx.AsyncClient, url: str, api_key: str) -> str:
    if not api_key:
        raise RuntimeError("URLSCAN_API_KEY not set")
    r = await client.post(SUBMIT, json={"url": url, "visibility": "private"},
                          headers={"API-Key": api_key, "Content-Type": "application/json"})
    r.raise_for_status()
    return r.json()["uuid"]


async def result(client: httpx.AsyncClient, uuid: str) -> dict:
    r = await client.get(RESULT.format(uuid=uuid))
    if r.status_code == 404:
        return {"state": "running"}
    r.raise_for_status()
    j = r.json()
    page, verdicts = j.get("page", {}), j.get("verdicts", {}).get("overall", {})
    return {
        "state": "done",
        "finalUrl": page.get("url"),
        "title": page.get("title"),
        "server": page.get("server"),
        "ip": page.get("ip"),
        "malicious": bool(verdicts.get("malicious")),
        "requests": len(j.get("data", {}).get("requests", [])),
    }
