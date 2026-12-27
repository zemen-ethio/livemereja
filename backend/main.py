from contextlib import contextmanager
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from database import engine, Base, get_db
from routes.search import router as search_router
from routes.products import router as products_router
from routes.stores import router as stores_router
from routes.categories import router as categories_router


@contextmanager
def lifespan(app):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="UAE Retail Price Comparison",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search_router)
app.include_router(products_router)
app.include_router(stores_router)
app.include_router(categories_router)


def health_check(db = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        db_status = "connected"
    except Exception:
        db_status = "disconnected"
    return {"status": "ok", "database": db_status}