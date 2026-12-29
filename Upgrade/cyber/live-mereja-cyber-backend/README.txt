Live Mereja - Cyber backend package
===================================

Files
- static/cybersecurity.html   Cyber page (demo design, wired to /api routes)
- static/website-lookup.html  Website Lookup dashboard
- cyber_routes.py             Routes: /cybersecurity, /website-lookup, /api/scan, /api/risk,
                              /api/sandbox, /api/lookup
- scan_aggregator.py, sources.py, risk_feed.py, sandbox.py, website_lookup.py
                              Upstream source modules
- test_backend.py, test_integration.py, test_lookup.py
                              Local tests (mocked upstream calls)

Add to your FastAPI main.py
  from cyber_routes import router as cyber_router
  app.include_router(cyber_router)

Keep the static/ folder next to cyber_routes.py.

Environment variables (set in Render, never in code)
  VIRUSTOTAL_API_KEY   detections list (optional)
  URLSCAN_API_KEY      sandbox (optional)
  WAPPALYZER_API_KEY   website lookup (optional, paid plan)

Install: pip install fastapi httpx uvicorn

Not verified against live services yet: MDN Observatory v2 response fields,
Wappalyzer API endpoint, SANS INFOCON endpoint. Check them after deploying.
