from fastapi import FastAPI
from fastapi.testclient import TestClient
import cyber_routes, scan_aggregator, risk_feed

app = FastAPI()
app.include_router(cyber_routes.router)

async def fake_scan(domain, **kw):
    return {"domain": domain, "grade": "B", "vtFlagged": 0, "vtTotal": 94, "vendors": [], "headers": [], "raw": [], "dns": [], "relations": []}
async def fake_kev(c):
    return {"total": 1867, "newThisWeek": 6, "latest": []}
async def fake_info(c):
    return "GREEN"
scan_aggregator.build_scan = fake_scan
risk_feed.kev_summary = fake_kev
risk_feed.infocon = fake_info

client = TestClient(app)
r = client.get("/cybersecurity")
assert r.status_code == 200 and "Unified Security and Detection" in r.text and "API_BASE" in r.text
print("page served:", r.status_code, len(r.text), "bytes")
r = client.get("/api/scan", params={"domain": "example.org"})
assert r.status_code == 200 and r.json()["domain"] == "example.org"
print("scan:", r.json()["domain"], r.json()["grade"])
r = client.get("/api/risk")
assert r.json()["kevTotal"] == 1867 and r.json()["infocon"] == "GREEN"
print("risk:", r.json()["kevTotal"], r.json()["infocon"])
r = client.get("/api/scan", params={"domain": "localhost"})
print("bad domain status:", r.status_code)
