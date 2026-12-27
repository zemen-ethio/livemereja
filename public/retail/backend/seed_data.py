from datetime import datetime, timezone
from sqlalchemy import select, text
from database import async_session, engine, Base
from models import Store, Product, Price


async def seed():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

    async with async_session() as db:
        # ── Stores ──────────────────────────────────────────────
        stores_data = [
            ("Carrefour", "Dubai Mall", "Dubai"),
            ("Carrefour", "Al Wahda Mall", "Abu Dhabi"),
            ("Carrefour", "Sahara Centre", "Sharjah"),
            ("Lulu Hypermarket", "Dubai Festival City", "Dubai"),
            ("Lulu Hypermarket", "Al Raha Mall", "Abu Dhabi"),
            ("Lulu Hypermarket", "Mega Mall Sharjah", "Sharjah"),
            ("Union Coop", "Al Barsha", "Dubai"),
            ("Union Coop", "Jumeirah", "Dubai"),
            ("Union Coop", "Al Nahda", "Sharjah"),
            ("Spinneys", "Al Wasl Road", "Dubai"),
            ("Spinneys", "The Springs Souk", "Dubai"),
            ("Spinneys", "Khalidiya Mall", "Abu Dhabi"),
            ("Nesto", "Al Nahda", "Dubai"),
            ("Nesto", "King Faisal Street", "Sharjah"),
            ("Nesto", "Al Jimi Mall", "Abu Dhabi"),
            ("Al Meera", "Al Sadd", "Dubai"),
            ("Al Meera", "Al Karama", "Dubai"),
            ("Al Meera", "Ajman City Centre", "Ajman"),
            ("Al Meera", "RAK Mall", "Ras Al Khaimah"),
        ]

        store_objs = []
        for name, loc, emirate in stores_data:
            s = Store(name=name, location=loc, emirate=emirate)
            db.add(s)
            store_objs.append(s)
        await db.flush()

        # ── Products & Prices ───────────────────────────────────
        # Each tuple: (name, category, unit, [(store_index, price, original_price, in_stock), ...])
        now = datetime.now(timezone.utc)

        products_data = [
            # Fresh Produce
            ("Kenyan Avocado", "Fresh Produce", "1 pc", [
                (0, 3.50, 5.00, True), (3, 4.25, None, True), (6, 3.95, 4.50, True),
                (9, 5.00, None, True), (12, 3.75, None, True), (15, 4.00, None, True),
            ]),
            ("Hass Avocado", "Fresh Produce", "1 pc", [
                (0, 6.00, 8.00, True), (3, 5.50, None, True), (6, 6.50, None, True),
                (10, 7.00, None, True), (13, 5.75, None, True),
            ]),
            ("Avocado Organic", "Fresh Produce", "1 pc", [
                (0, 8.00, None, True), (9, 9.50, None, True), (12, 7.50, None, True),
                (15, 8.25, None, True),
            ]),
            ("Banana", "Fresh Produce", "1 kg", [
                (0, 4.50, 5.50, True), (3, 4.00, None, True), (6, 4.75, None, True),
                (9, 5.25, None, True), (12, 4.25, None, True), (15, 4.60, None, True),
            ]),
            ("Red Apple", "Fresh Produce", "1 kg", [
                (0, 6.50, 8.00, True), (3, 5.95, None, True), (6, 6.75, None, True),
                (10, 7.50, None, True), (13, 5.80, None, True), (16, 6.25, None, True),
            ]),
            ("Seedless Grapes", "Fresh Produce", "500 g", [
                (0, 7.50, 9.00, True), (3, 6.95, None, True), (7, 8.00, None, True),
                (10, 8.50, None, True), (14, 7.00, None, True),
            ]),
            ("Baby Spinach", "Fresh Produce", "200 g", [
                (0, 5.95, None, True), (6, 6.50, None, True), (9, 7.25, None, True),
                (12, 5.50, None, True), (15, 6.00, None, True),
            ]),
            ("Fresh Tomato", "Fresh Produce", "1 kg", [
                (0, 3.25, None, True), (3, 2.95, None, True), (6, 3.50, None, True),
                (12, 3.00, None, True), (17, 3.10, None, True),
            ]),
            ("Cucumber", "Fresh Produce", "1 kg", [
                (0, 2.75, None, True), (3, 2.50, None, True), (7, 3.00, None, True),
                (12, 2.60, None, True), (17, 2.85, None, True),
            ]),
            ("Lemon", "Fresh Produce", "1 kg", [
                (0, 4.00, None, True), (3, 3.75, None, True), (6, 4.25, None, True),
                (13, 3.90, None, True), (16, 4.10, None, True),
            ]),

            # Dairy & Eggs
            ("Almarai Full Cream Milk", "Dairy & Eggs", "2 L", [
                (0, 11.50, 13.00, True), (3, 10.95, None, True), (6, 11.75, None, True),
                (9, 12.50, None, True), (12, 10.75, None, True), (15, 11.25, None, True),
            ]),
            ("Almarai Skimmed Milk", "Dairy & Eggs", "2 L", [
                (0, 10.50, None, True), (3, 9.95, None, True), (7, 11.00, None, True),
                (12, 9.75, None, True), (16, 10.25, None, True),
            ]),
            ("Nabil Fresh Milk", "Dairy & Eggs", "1 L", [
                (0, 6.25, None, True), (3, 5.75, None, True), (6, 6.50, None, True),
                (13, 5.50, None, True), (17, 6.00, None, True),
            ]),
            ("Almarai Eggs", "Dairy & Eggs", "30 pcs", [
                (0, 14.50, 16.00, True), (3, 13.95, None, True), (6, 14.75, None, True),
                (10, 15.50, None, True), (12, 13.50, None, True), (15, 14.25, None, True),
            ]),
            ("Almarai Cheddar Cheese", "Dairy & Eggs", "400 g", [
                (0, 13.00, None, True), (3, 12.50, None, True), (7, 13.75, None, True),
                (12, 12.25, None, True), (16, 13.00, None, True),
            ]),
            ("Almarai Butter", "Dairy & Eggs", "500 g", [
                (0, 15.75, 17.00, True), (3, 14.95, None, True), (9, 16.25, None, True),
                (13, 14.50, None, True), (17, 15.50, None, True),
            ]),
            ("Greek Yogurt", "Dairy & Eggs", "500 g", [
                (0, 8.50, None, True), (6, 9.00, None, True), (9, 9.75, None, True),
                (12, 8.00, None, True), (15, 8.75, None, True),
            ]),

            # Beverages
            ("Al Ain Water", "Beverages", "1.5 L", [
                (0, 2.00, 2.50, True), (3, 1.75, None, True), (6, 2.25, None, True),
                (10, 2.50, None, True), (12, 1.50, None, True), (15, 2.00, None, True),
            ]),
            ("Masafi Water", "Beverages", "1.5 L", [
                (0, 2.25, None, True), (3, 1.95, None, True), (7, 2.50, None, True),
                (12, 1.80, None, True), (17, 2.10, None, True),
            ]),
            ("Coca Cola", "Beverages", "1.5 L", [
                (0, 5.50, 6.50, True), (3, 5.00, None, True), (6, 5.75, None, True),
                (10, 6.00, None, True), (13, 4.75, None, True), (16, 5.25, None, True),
            ]),
            ("Tropicana Orange Juice", "Beverages", "1 L", [
                (0, 9.50, 11.00, True), (3, 8.75, None, True), (9, 10.25, None, True),
                (12, 8.50, None, True), (15, 9.00, None, True),
            ]),
            ("Almarai Laban", "Beverages", "1 L", [
                (0, 4.50, None, True), (3, 4.00, None, True), (6, 4.75, None, True),
                (13, 3.90, None, True), (17, 4.25, None, True),
            ]),
            ("Rani Peach Juice", "Beverages", "750 ml", [
                (0, 6.50, None, True), (6, 7.00, None, True), (10, 7.50, None, True),
                (12, 6.00, None, True), (16, 6.75, None, True),
            ]),

            # Bakery
            ("White Bread", "Bakery", "600 g", [
                (0, 3.25, 4.00, True), (3, 2.95, None, True), (6, 3.50, None, True),
                (12, 2.75, None, True), (15, 3.00, None, True),
            ]),
            ("Whole Wheat Bread", "Bakery", "600 g", [
                (0, 3.75, None, True), (3, 3.50, None, True), (7, 4.00, None, True),
                (12, 3.25, None, True), (16, 3.60, None, True),
            ]),
            ("Croissant", "Bakery", "4 pcs", [
                (0, 7.50, 9.00, True), (9, 8.50, None, True), (10, 9.00, None, True),
                (12, 7.00, None, True),
            ]),
            ("Pita Bread", "Bakery", "6 pcs", [
                (0, 2.50, None, True), (3, 2.25, None, True), (6, 2.75, None, True),
                (13, 2.00, None, True), (17, 2.40, None, True),
            ]),

            # Meat & Seafood
            ("Chicken Breast", "Meat & Seafood", "1 kg", [
                (0, 18.50, 22.00, True), (3, 17.00, None, True), (6, 19.00, None, True),
                (10, 20.50, None, True), (12, 16.50, None, True), (15, 18.00, None, True),
            ]),
            ("Lamb Leg", "Meat & Seafood", "1 kg", [
                (0, 48.00, 55.00, True), (3, 45.00, None, True), (9, 50.00, None, True),
                (12, 43.50, None, True), (16, 47.00, None, True),
            ]),
            ("Fresh Salmon Fillet", "Meat & Seafood", "500 g", [
                (0, 32.00, None, True), (9, 35.00, None, True), (10, 36.50, None, True),
                (12, 30.00, None, True), (15, 33.00, None, True),
            ]),
            ("Tiger Prawns", "Meat & Seafood", "500 g", [
                (0, 28.50, 34.00, True), (3, 26.00, None, True), (10, 30.00, None, True),
                (12, 25.00, None, True), (16, 27.50, None, True),
            ]),
            ("Minced Beef", "Meat & Seafood", "500 g", [
                (0, 16.50, 19.00, True), (3, 15.00, None, True), (6, 17.00, None, True),
                (12, 14.50, None, True), (15, 16.00, None, True),
            ]),

            # Household
            ("Fairy Dishwashing Liquid", "Household", "1 L", [
                (0, 11.50, 13.50, True), (3, 10.75, None, True), (6, 12.00, None, True),
                (10, 12.50, None, True), (12, 10.50, None, True), (15, 11.00, None, True),
            ]),
            ("Persil Laundry Detergent", "Household", "3 L", [
                (0, 29.00, 34.00, True), (3, 27.50, None, True), (9, 31.00, None, True),
                (12, 26.00, None, True), (16, 28.50, None, True),
            ]),
            ("Kitchen Roll", "Household", "6 rolls", [
                (0, 14.50, None, True), (3, 13.50, None, True), (6, 15.00, None, True),
                (12, 12.75, None, True), (15, 14.00, None, True),
            ]),
            ("Tissue Box", "Household", "150 pulls", [
                (0, 8.50, 10.00, True), (3, 7.95, None, True), (7, 9.00, None, True),
                (13, 7.50, None, True), (17, 8.25, None, True),
            ]),
            ("Garbage Bags", "Household", "50 pcs", [
                (0, 9.75, None, True), (6, 10.50, None, True), (10, 11.00, None, True),
                (12, 9.00, None, True), (15, 9.50, None, True),
            ]),
        ]

        for name, category, unit, prices_list in products_data:
            product = Product(name=name, category=category, unit=unit)
            db.add(product)
            await db.flush()

            for store_idx, price, original, in_stock in prices_list:
                p = Price(
                    product_id=product.id,
                    store_id=store_objs[store_idx].id,
                    price=price,
                    original_price=original,
                    last_updated=now,
                    in_stock=in_stock,
                )
                db.add(p)

        await db.commit()
        print(f"Seeded {len(store_objs)} stores, {len(products_data)} products, "
              f"{sum(len(p[3]) for p in products_data)} prices.")


if __name__ == "__main__":
    import asyncio
    asyncio.run(seed())
