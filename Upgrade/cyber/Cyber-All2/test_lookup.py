import json, httpx
from fastapi import FastAPI
from fastapi.testclient import TestClient
import cyber_routes, website_lookup

app = FastAPI(); app.include_router(cyber_routes.router)
client = TestClient(app)

def mock_transport(req):
    assert req.headers.get("x-api-key") == "test-key"
    body = [{"url": "https://kodekloud.com/", "technologies": [
        {"name": "WordPress", "version": "6.4", "categories": [{"name": "CMS"}]},
        {"name": "Cloudflare", "version": None, "categories": [{"name": "CDN"}]}]}]
    return httpx.Response(200, json=body, request=req)

orig = httpx.AsyncClient
class Patched(orig):
    def __init__(self, *a, **k):
        k["transport"] = httpx.MockTransport(mock_transport)
        super().__init__(*a, **k)
cyber_routes.httpx.AsyncClient = Patched
import os; os.environ["WAPPALYZER_API_KEY"] = "test-key"

r = client.get("/website-lookup"); assert r.status_code == 200 and "Website Lookup" in r.text
assert "wappalyzer" not in r.text.lower(), "provider name leaked into page"
print("dashboard served, no provider name in page: OK")
r = client.get("/api/lookup", params={"website": "https://kodekloud.com/"})
print("lookup:", r.status_code, json.dumps(r.json())[:200])
assert "wappalyzer" not in json.dumps(r.json()).lower()
r = client.get("/api/lookup", params={"website": "localhost"})
print("bad domain:", r.status_code)
