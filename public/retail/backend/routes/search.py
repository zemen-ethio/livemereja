from fastapi import APIRouter, Depends, Query
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from database import get_db
from models import Product, Price, Store
from schemas import SearchResponse, ProductResult, PriceOut

router = APIRouter()


@router.get("/api/search", response_model=SearchResponse)
async def search_products(
    q: str = Query(..., min_length=1),
    db: AsyncSession = Depends(get_db),
):
    pattern = f"%{q}%"

    stmt = (
        select(Product)
        .where(Product.name.ilike(pattern))
        .options(
            selectinload(Product.prices).selectinload(Price.store)
        )
    )
    result = await db.execute(stmt)
    products = result.scalars().unique().all()

    results: list[ProductResult] = []
    for product in products:
        active_prices = [p for p in product.prices if p.in_stock]
        all_prices = active_prices if active_prices else product.prices

        if not all_prices:
            continue

        price_values = [p.price for p in all_prices]
        price_outs = [
            PriceOut(
                store_name=p.store.name,
                store_location=p.store.location,
                emirate=p.store.emirate,
                price=p.price,
                original_price=p.original_price,
                in_stock=p.in_stock,
                last_updated=p.last_updated,
            )
            for p in all_prices
        ]
        price_outs.sort(key=lambda x: x.price)

        results.append(
            ProductResult(
                product_id=product.id,
                product_name=product.name,
                category=product.category,
                unit=product.unit,
                image_url=product.image_url,
                lowest_price=min(price_values),
                highest_price=max(price_values),
                prices=price_outs,
            )
        )

    results.sort(key=lambda r: r.lowest_price)

    return SearchResponse(
        query=q,
        results=results,
        total_results=len(results),
    )
