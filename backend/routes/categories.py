from fastapi import APIRouter, Depends
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db
from models import Product
from schemas import CategoryOut

router = APIRouter()


@router.get("/api/categories", response_model=list[CategoryOut])
async def list_categories(db: AsyncSession = Depends(get_db)):
    stmt = (
        select(Product.category, func.count(Product.id).label("product_count"))
        .group_by(Product.category)
        .order_by(Product.category)
    )
    result = await db.execute(stmt)
    rows = result.all()
    return [CategoryOut(name=row[0], product_count=row[1]) for row in rows]
