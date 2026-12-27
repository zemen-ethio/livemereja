from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from database import get_db
from models import Product, Price, Store
from schemas import ProductDetail, PriceOut

router = APIRouter()


@router.get("/api/products/{product_id}/prices", response_model=ProductDetail)
async def get_product_prices(
    product_id: int,
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Product)
        .where(Product.id == product_id)
        .options(
            selectinload(Product.prices).selectinload(Price.store)
        )
    )
    result = await db.execute(stmt)
    product = result.scalars().first()

    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    price_outs = sorted(
        [
            PriceOut(
                store_name=p.store.name,
                store_location=p.store.location,
                emirate=p.store.emirate,
                price=p.price,
                original_price=p.original_price,
                in_stock=p.in_stock,
                last_updated=p.last_updated,
            )
            for p in product.prices
        ],
        key=lambda x: x.price,
    )

    return ProductDetail(
        id=product.id,
        name=product.name,
        category=product.category,
        unit=product.unit,
        image_url=product.image_url,
        prices=price_outs,
    )
