from datetime import datetime
from pydantic import BaseModel


class PriceOut(BaseModel):
    store_name: str
    store_location: str
    emirate: str
    price: float
    original_price: float | None
    in_stock: bool
    last_updated: datetime

    model_config = {"from_attributes": True}


class ProductResult(BaseModel):
    product_id: int
    product_name: str
    category: str
    unit: str
    image_url: str | None
    lowest_price: float
    highest_price: float
    prices: list[PriceOut]


class SearchResponse(BaseModel):
    query: str
    results: list[ProductResult]
    total_results: int


class ProductDetail(BaseModel):
    id: int
    name: str
    category: str
    unit: str
    image_url: str | None
    prices: list[PriceOut]

    model_config = {"from_attributes": True}


class StoreOut(BaseModel):
    id: int
    name: str
    location: str
    emirate: str
    logo_url: str | None

    model_config = {"from_attributes": True}


class CategoryOut(BaseModel):
    name: str
    product_count: int


class HealthResponse(BaseModel):
    status: str
    database: str
