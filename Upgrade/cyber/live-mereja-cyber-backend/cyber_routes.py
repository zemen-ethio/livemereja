"""Serves the Cyber page and its data API from the same FastAPI backend.
In main.py add:  from cyber_routes import router as cyber_router
                 app.include_router(cyber_router)
"""
import os
from pathlib import Path

import httpx
from fastapi import APIRouter, HTTPException
from fastapi.responses import HTMLResponse

import risk_feed
import sandbox
import scan_aggregator

router = APIRouter()
PAGE = Path(__file__).parent / "static" / "cybersecurity.html"


@router.get("/cybersecurity", response_class=HTMLResponse)
async def cyber_page():
    return HTMLResponse(PAGE.read_text(encoding="utf-8"))


@router.get("/api/scan")
async def scan(domain: str):
    try:
        return await scan_aggregator.build_scan(domain)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/api/risk")
async def risk():
    async with httpx.AsyncClient(timeout=20) as c:
        kev = await risk_feed.kev_summary(c)
        level = await risk_feed.infocon(c)
    return {"kevTotal": kev["total"], "newThisWeek": kev["newThisWeek"], "infocon": level, "latest": kev["latest"]}


@router.post("/api/sandbox")
async def sandbox_submit(payload: dict):
    async with httpx.AsyncClient(timeout=20) as c:
        try:
            uuid = await sandbox.submit(c, payload.get("url", ""), os.environ.get("URLSCAN_API_KEY"))
        except RuntimeError as e:
            raise HTTPException(status_code=503, detail=str(e))
    return {"id": uuid}


@router.get("/api/sandbox/{uuid}")
async def sandbox_result(uuid: str):
    async with httpx.AsyncClient(timeout=20) as c:
        return await sandbox.result(c, uuid)


# ---- Website Lookup dashboard ----
import website_lookup
from fastapi import Query

LOOKUP_PAGE = Path(__file__).parent / "static" / "website-lookup.html"


@router.get("/website-lookup", response_class=HTMLResponse)
async def lookup_page():
    return HTMLResponse(LOOKUP_PAGE.read_text(encoding="utf-8"))


@router.get("/api/lookup")
async def lookup(website: str = Query(..., min_length=3)):
    try:
        domain = scan_aggregator.clean_domain(website)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    async with httpx.AsyncClient(timeout=20) as c:
        try:
            return await website_lookup.lookup(c, domain)
        except RuntimeError as e:
            raise HTTPException(status_code=503, detail=str(e))
