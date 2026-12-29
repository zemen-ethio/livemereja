import asyncio, json, httpx
import scan_aggregator as sa, risk_feed, sandbox

def handler(req: httpx.Request) -> httpx.Response:
    h, p = req.url.host, req.url.path
    if h == "example.org" and req.method == "GET":
        return httpx.Response(200, headers={"strict-transport-security": "max-age=1", "x-frame-options": "DENY", "server": "t"}, request=req)
    if "observatory-api" in h:
        return httpx.Response(200, json={"grade": "B", "score": 75}, request=req)
    if "virustotal" in h:
        return httpx.Response(200, json={"data": {"attributes": {"last_analysis_stats": {"malicious": 1}, "last_analysis_results": {
            "E1": {"engine_name": "Alpha", "category": "malicious"}, "E2": {"engine_name": "Beta", "category": "harmless"}}}}}, request=req)
    if "ssllabs" in h:
        return httpx.Response(200, json={"status": "READY", "endpoints": [{"grade": "A"}]}, request=req)
    if "crt.sh" in h:
        return httpx.Response(200, json=[{"name_value": "example.org\nwww.example.org", "issuer_name": "CN=Test CA"}], request=req)
    if "rdap" in h:
        return httpx.Response(200, json={"entities": [{"roles": ["registrar"], "vcardArray": ["vcard", [["fn", {}, "text", "Test Registrar"]]]}],
                                         "events": [{"eventAction": "registration", "eventDate": "2010-01-01"}]}, request=req)
    if "cloudflare-dns" in h:
        t = req.url.params.get("type")
        ans = {"A": [{"data": "203.0.113.5"}], "MX": [{"data": "10 mx.example.org."}],
               "TXT": [{"data": '"v=spf1 -all"'}], }.get(t, [])
        if req.url.params.get("name", "").startswith("_dmarc"):
            ans = [{"data": '"v=DMARC1; p=reject"'}]
        return httpx.Response(200, json={"Answer": ans}, request=req)
    if "cisa.gov" in h:
        return httpx.Response(200, json={"vulnerabilities": [
            {"cveID": "CVE-2026-1", "dateAdded": "2026-12-26", "vendorProject": "V", "product": "P", "vulnerabilityName": "N"},
            {"cveID": "CVE-2020-1", "dateAdded": "2020-01-01", "vendorProject": "V", "product": "P", "vulnerabilityName": "N"}]}, request=req)
    if "urlscan" in h and req.method == "POST":
        return httpx.Response(200, json={"uuid": "abc-123"}, request=req)
    if "urlscan" in h:
        return httpx.Response(404, request=req)
    return httpx.Response(500, request=req)

async def main():
    client = httpx.AsyncClient(transport=httpx.MockTransport(handler), follow_redirects=True)
    scan = await sa.build_scan("https://example.org/path", client=client, vt_key="test")
    print("grade:", scan["grade"], "| score:", scan["scoreText"], "| tls:", scan["tls"])
    print("vt:", scan["vtFlagged"], "/", scan["vtTotal"], [v["name"] for v in scan["vendors"]])
    print("missing:", scan["warning"])
    print("dns:", scan["dns"][:4])
    print("relations:", scan["relations"][:2])
    print("unavailable:", scan["unavailable"], "| ip:", scan["ip"])
    assert not any(n in json.dumps(scan).lower() for n in ["mozilla", "virustotal", "ssl labs", "crt.sh", "cloudflare", "rdap", "urlscan"]), "source name leaked"
    print("no source names in output: OK")
    kev = await risk_feed.kev_summary(client)
    print("kev total/new:", kev["total"], kev["newThisWeek"], "| latest:", kev["latest"][0]["cve"])
    print("infocon (mock 500 -> UNKNOWN):", await risk_feed.infocon(client))
    print("sandbox id:", await sandbox.submit(client, "https://example.org", "k"))
    print("sandbox result (404 -> running):", await sandbox.result(client, "abc-123"))
    await client.aclose()

asyncio.run(main())
