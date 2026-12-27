import random
import asyncio
from datetime import datetime, timezone
from sqlalchemy import select, text
from database import async_session, engine, Base
from models import Store, Product, Price

NOW = datetime.now(timezone.utc)

# ─── All 7 Emirates ────────────────────────────────────────────────

STORES = [
    # ── Carrefour ──
    ("Carrefour", "Dubai Mall", "Dubai"),
    ("Carrefour", "Mall of the Emirates", "Dubai"),
    ("Carrefour", "Ibn Battuta Mall", "Dubai"),
    ("Carrefour", "Deira City Centre", "Dubai"),
    ("Carrefour", "Dragon Mart", "Dubai"),
    ("Carrefour", "Mirdif City Centre", "Dubai"),
    ("Carrefour", "Al Wahda Mall", "Abu Dhabi"),
    ("Carrefour", "Yas Mall", "Abu Dhabi"),
    ("Carrefour", "Al Raha Mall", "Abu Dhabi"),
    ("Carrefour", "Sahara Centre", "Sharjah"),
    ("Carrefour", "Ajman City Centre", "Ajman"),
    ("Carrefour", "RAK Mall", "Ras Al Khaimah"),
    ("Carrefour", "Fujairah City Centre", "Fujairah"),
    ("Carrefour", "UAQ City Centre", "Umm Al Quwain"),

    # ── Lulu Hypermarket ──
    ("Lulu Hypermarket", "Dubai Festival City", "Dubai"),
    ("Lulu Hypermarket", "Al Barsha", "Dubai"),
    ("Lulu Hypermarket", "Ibn Battuta", "Dubai"),
    ("Lulu Hypermarket", "Mirdif", "Dubai"),
    ("Lulu Hypermarket", "Al Nahda", "Dubai"),
    ("Lulu Hypermarket", "Al Raha Mall", "Abu Dhabi"),
    ("Lulu Hypermarket", "Khalidiya", "Abu Dhabi"),
    ("Lulu Hypermarket", "Bawadi Mall", "Abu Dhabi"),
    ("Lulu Hypermarket", "Mega Mall Sharjah", "Sharjah"),
    ("Lulu Hypermarket", "Al Khan", "Sharjah"),
    ("Lulu Hypermarket", "Ajman China Mall", "Ajman"),
    ("Lulu Hypermarket", "RAK Mall", "Ras Al Khaimah"),
    ("Lulu Hypermarket", "Fujairah City Centre", "Fujairah"),
    ("Lulu Hypermarket", "UAQ City Centre", "Umm Al Quwain"),

    # ── Spinneys ──
    ("Spinneys", "Al Wasl Road", "Dubai"),
    ("Spinneys", "The Springs Souk", "Dubai"),
    ("Spinneys", "JBR Walk", "Dubai"),
    ("Spinneys", "Dubai Hills Mall", "Dubai"),
    ("Spinneys", "Motor City", "Dubai"),
    ("Spinneys", "Al Barsha", "Dubai"),
    ("Spinneys", "Khalidiya Mall", "Abu Dhabi"),
    ("Spinneys", "Al Raha", "Abu Dhabi"),
    ("Spinneys", "Saadiyat Island", "Abu Dhabi"),
    ("Spinneys", "Al Khan", "Sharjah"),

    # ── Nesto ──
    ("Nesto", "Al Nahda", "Dubai"),
    ("Nesto", "Al Karama", "Dubai"),
    ("Nesto", "Discovery Gardens", "Dubai"),
    ("Nesto", "King Faisal Street", "Sharjah"),
    ("Nesto", "Al Nahda Sharjah", "Sharjah"),
    ("Nesto", "Al Jimi Mall", "Abu Dhabi"),
    ("Nesto", "Musalla", "Abu Dhabi"),
    ("Nesto", "Ajman City Centre", "Ajman"),

    # ── Union Coop ──
    ("Union Coop", "Al Barsha", "Dubai"),
    ("Union Coop", "Jumeirah", "Dubai"),
    ("Union Coop", "Al Nahda", "Dubai"),
    ("Union Coop", "Twar", "Dubai"),
    ("Union Coop", "Hor Al Anz", "Dubai"),
    ("Union Coop", "Al Satwa", "Dubai"),
    ("Union Coop", "Al Quoz", "Dubai"),

    # ── Al Meera ──
    ("Al Meera", "Al Sadd", "Dubai"),
    ("Al Meera", "Al Karama", "Dubai"),
    ("Al Meera", "Jumeirah Beach Road", "Dubai"),
    ("Al Meera", "Ajman City Centre", "Ajman"),
    ("Al Meera", "RAK Mall", "Ras Al Khaimah"),
    ("Al Meera", "Fujairah", "Fujairah"),

    # ── Choithrams ──
    ("Choithrams", "Deira", "Dubai"),
    ("Choithrams", "Al Satwa", "Dubai"),
    ("Choithrams", "Karama", "Dubai"),
    ("Choithrams", "Jumeirah", "Dubai"),
    ("Choithrams", "Al Nahda", "Dubai"),
    ("Choithrams", "Al Wahda Mall", "Abu Dhabi"),

    # ── West Zone Supermarket ──
    ("West Zone", "Jumeirah", "Dubai"),
    ("West Zone", "Al Nahda", "Dubai"),
    ("West Zone", "Al Qusais", "Dubai"),
    ("West Zone", "Al Karama", "Dubai"),
    ("West Zone", "Deira", "Dubai"),

    # ── Farm Superstores ──
    ("Farm Superstores", "Dubai Silicon Oasis", "Dubai"),
    ("Farm Superstores", "Motor City", "Dubai"),
    ("Farm Superstores", "Al Barsha", "Dubai"),
    ("Farm Superstores", "Al Raha", "Abu Dhabi"),

    # ── Grandiose Supermarket ──
    ("Grandiose", "Dubai Hills Mall", "Dubai"),
    ("Grandiose", "City Walk", "Dubai"),
    ("Grandiose", "Bluewaters Island", "Dubai"),
    ("Grandiose", "Saadiyat Island", "Abu Dhabi"),

    # ── Talal Supermarket ──
    ("Talal Supermarket", "Rolla", "Sharjah"),
    ("Talal Supermarket", "Al Nahda", "Sharjah"),
    ("Talal Supermarket", "King Faisal", "Sharjah"),
    ("Talal Supermarket", "Ajman", "Ajman"),

    # ── Al Raya Supermarket ──
    ("Al Raya", "Deira", "Dubai"),
    ("Al Raya", "Al Satwa", "Dubai"),
    ("Al Raya", "Al Wahda", "Abu Dhabi"),
    ("Al Raya", "Sharjah City Centre", "Sharjah"),

    # ── Al Othaim Markets ──
    ("Al Othaim", "Dubai Festival City", "Dubai"),
    ("Al Othaim", "Yas Mall", "Abu Dhabi"),
    ("Al Othaim", "Sahara Centre", "Sharjah"),

    # ── Saudia Supermarket ──
    ("Saudia Supermarket", "Deira", "Dubai"),
    ("Saudia Supermarket", "Karama", "Dubai"),
    ("Saudia Supermarket", "Al Nahda", "Sharjah"),

    # ── BinSina Supermarket ──
    ("BinSina", "Jumeirah", "Dubai"),
    ("BinSina", "Al Wasl", "Dubai"),
    ("BinSina", "Khalidiya", "Abu Dhabi"),

    # ── Al Maya Supermarket ──
    ("Al Maya", "Al Barsha", "Dubai"),
    ("Al Maya", "Deira", "Dubai"),
    ("Al Maya", "Karama", "Dubai"),

    # ── Geant ──
    ("Geant", "Dubai Festival City", "Dubai"),
    ("Geant", "Al Raha Mall", "Abu Dhabi"),
    ("Geant", "Sahara Centre", "Sharjah"),

    # ── Spar ──
    ("Spar", "Sharjah City Centre", "Sharjah"),
    ("Spar", "Ajman City Centre", "Ajman"),
    ("Spar", "RAK Mall", "Ras Al Khaimah"),

    # ── Panda Supermarket ──
    ("Panda", "Al Nahda", "Dubai"),
    ("Panda", "Al Khan", "Sharjah"),

    # ── Viva Supermarket ──
    ("Viva Supermarket", "Al Nahda", "Sharjah"),
    ("Viva Supermarket", "Ajman", "Ajman"),

    # ── Zoom (Emirates convenience) ──
    ("Zoom", "Deira", "Dubai"),
    ("Zoom", "JBR", "Dubai"),
    ("Zoom", "Khalidiya", "Abu Dhabi"),

    # ── Circle K ──
    ("Circle K", "Jumeirah", "Dubai"),
    ("Circle K", "Marina", "Dubai"),
    ("Circle K", "Al Reem Island", "Abu Dhabi"),

    # ── Ubridge Supermarket ──
    ("Ubridge", "Al Nahda", "Dubai"),
    ("Ubridge", "Al Khan", "Sharjah"),

    # ── Al Futtaim (additional) ──
    ("Al Futtaim Hypermarket", "Festival Plaza", "Dubai"),
    ("Al Futtaim Hypermarket", "Al Gurair", "Dubai"),

    # ── Danube ──
    ("Danube", "Al Barsha", "Dubai"),
    ("Danube", "Silicon Oasis", "Dubai"),

    # ── Organic Kitchen ──
    ("Organic Kitchen", "Dubai Hills Mall", "Dubai"),
    ("Organic Kitchen", "Saadiyat Island", "Abu Dhabi"),

    # ── Al Hosani ──
    ("Al Hosani", "Al Karama", "Dubai"),
    ("Al Hosani", "Al Nahda", "Sharjah"),

    # ── Amber Market ──
    ("Amber Market", "Al Ghuwair, Rolla", "Sharjah"),

    # ── Fresh Market ──
    ("Fresh Market", "Al Nahda", "Dubai"),
    ("Fresh Market", "Rolla", "Sharjah"),
]

# ─── Products by category (name, category, unit, base_price) ──────
PRODUCTS = [
    # Fresh Produce
    ("Kenyan Avocado", "Fresh Produce", "1 pc", 4.50),
    ("Hass Avocado", "Fresh Produce", "1 pc", 6.50),
    ("Avocado", "Fresh Produce", "1 kg", 12.00),
    ("Banana", "Fresh Produce", "1 kg", 4.00),
    ("Red Apple", "Fresh Produce", "1 kg", 6.50),
    ("Seedless Grapes", "Fresh Produce", "500 g", 8.00),
    ("Baby Spinach", "Fresh Produce", "200 g", 6.50),
    ("Tomato", "Fresh Produce", "1 kg", 3.00),
    ("Cucumber", "Fresh Produce", "1 kg", 2.75),
    ("Lemon", "Fresh Produce", "1 kg", 4.00),
    ("Orange Valencia", "Fresh Produce", "1 kg", 3.50),
    ("Mango Badami", "Fresh Produce", "1 kg", 7.50),
    ("Apple Fuji", "Fresh Produce", "1 kg", 7.00),
    ("Watermelon", "Fresh Produce", "1 kg", 2.50),
    ("Onion White", "Fresh Produce", "1 kg", 2.50),
    ("Potato PAK", "Fresh Produce", "1 kg", 3.50),
    ("Carrot China", "Fresh Produce", "1 kg", 4.00),
    ("Beetroot", "Fresh Produce", "1 kg", 4.00),
    ("Cabbage Small", "Fresh Produce", "1 kg", 2.50),
    ("Garlic China", "Fresh Produce", "1 kg", 7.00),
    ("Ginger China", "Fresh Produce", "1 kg", 6.00),
    ("Lady Finger", "Fresh Produce", "1 kg", 6.00),
    ("Brinjal Big", "Fresh Produce", "1 kg", 4.50),
    ("Sweet Potato", "Fresh Produce", "1 kg", 7.00),
    ("Pear", "Fresh Produce", "1 kg", 8.50),
    ("Yellow Pumpkin", "Fresh Produce", "1 kg", 1.50),

    # Dairy & Eggs
    ("Almarai Full Cream Milk 2L", "Dairy & Eggs", "2 L", 11.00),
    ("Almarai Skimmed Milk 2L", "Dairy & Eggs", "2 L", 10.00),
    ("Nabil Fresh Milk 1L", "Dairy & Eggs", "1 L", 6.00),
    ("Almarai Eggs 30 pcs", "Dairy & Eggs", "30 pcs", 14.50),
    ("Almarai Cheddar Cheese 400g", "Dairy & Eggs", "400 g", 13.00),
    ("Almarai Butter 500g", "Dairy & Eggs", "500 g", 15.50),
    ("Greek Yogurt 500g", "Dairy & Eggs", "500 g", 8.50),
    ("Hayatna Milk 2Ltr", "Dairy & Eggs", "2 L", 10.00),
    ("Hayatna Yogurt 1kg", "Dairy & Eggs", "1 kg", 6.00),
    ("Farmland Egg 30s", "Dairy & Eggs", "30 pcs", 13.50),

    # Beverages
    ("Al Ain Water 1.5L", "Beverages", "1.5 L", 2.00),
    ("Masafi Water 1.5L", "Beverages", "1.5 L", 2.25),
    ("Coca Cola 1.5L", "Beverages", "1.5 L", 5.50),
    ("Tropicana Orange Juice 1L", "Beverages", "1 L", 9.50),
    ("Almarai Laban 1L", "Beverages", "1 L", 4.50),
    ("Rani Peach Juice 750ml", "Beverages", "750 ml", 6.50),
    ("Al Ain Juice 1.5Ltr", "Beverages", "1.5 L", 10.00),

    # Bakery
    ("White Bread 600g", "Bakery", "600 g", 3.25),
    ("Whole Wheat Bread 600g", "Bakery", "600 g", 3.75),
    ("Croissant 4 pcs", "Bakery", "4 pcs", 7.50),
    ("Pita Bread 6 pcs", "Bakery", "6 pcs", 2.50),
    ("Capricorn Sliced Bread", "Bakery", "1 loaf", 4.00),
    ("Soorya Chapati Parota", "Bakery", "1 pkt", 3.50),

    # Meat & Seafood
    ("Chicken Breast", "Meat & Seafood", "1 kg", 18.50),
    ("Lamb Leg", "Meat & Seafood", "1 kg", 48.00),
    ("Fresh Salmon Fillet", "Meat & Seafood", "500 g", 32.00),
    ("Tiger Prawns", "Meat & Seafood", "500 g", 28.50),
    ("Minced Beef", "Meat & Seafood", "500 g", 16.50),
    ("Indian Mutton", "Meat & Seafood", "1 kg", 43.00),
    ("Pak Mutton", "Meat & Seafood", "1 kg", 42.00),
    ("Fresh Mutton", "Meat & Seafood", "1 kg", 37.00),
    ("Beef with Bone", "Meat & Seafood", "1 kg", 26.00),
    ("Beef Boneless", "Meat & Seafood", "1 kg", 36.00),
    ("Beef Mince", "Meat & Seafood", "1 kg", 36.00),
    ("Chicken Thighs Whole Leg", "Meat & Seafood", "1 tray", 8.00),
    ("Chicken Drumstick", "Meat & Seafood", "1 tray", 10.00),
    ("Tilapia", "Meat & Seafood", "1 kg", 10.00),
    ("Sardine Small", "Meat & Seafood", "1 kg", 7.00),
    ("Shrimp", "Meat & Seafood", "1 kg", 23.00),
    ("Sadia Chicken Breast 450g", "Meat & Seafood", "450 g", 8.00),
    ("Sadia Chicken Drumstick 900g", "Meat & Seafood", "900 g", 12.00),
    ("Sadia Chicken Thighs 900g", "Meat & Seafood", "900 g", 11.00),
    ("Sadia Chicken Wings 900g", "Meat & Seafood", "900 g", 10.50),

    # Household
    ("Fairy Dishwashing Liquid 1L", "Household", "1 L", 11.50),
    ("Persil Laundry Detergent 3L", "Household", "3 L", 29.00),
    ("Kitchen Roll 6 rolls", "Household", "6 rolls", 14.50),
    ("Tissue Box 150 pulls", "Household", "150 pulls", 8.50),
    ("Garbage Bags 50 pcs", "Household", "50 pcs", 9.75),
    ("Tide Detergent Powder 2.5kg", "Household", "2.5 kg", 15.75),
    ("Persil Power Gel 2.9Ltr", "Household", "2.9 L", 22.00),
    ("Masafi Tissue 5x170x2ply", "Household", "5 rolls", 10.00),
    ("Fairy Max Plus Lemon 600ml", "Household", "600 ml", 4.00),

    # Pantry
    ("Mumtaz Basmati Rice 5kg", "Pantry", "5 kg", 24.75),
    ("India Gate Basmati Rice 5kg", "Pantry", "5 kg", 31.50),
    ("Amir Lite Cooking Oil 1.5L", "Pantry", "1.5 L", 10.00),
    ("RK Chakki Fresh Atta 5kg", "Pantry", "5 kg", 11.00),
    ("Al Baker Flour 2kg", "Pantry", "2 kg", 7.00),
    ("Americana Ketchup 3x340g", "Pantry", "3x340 g", 8.00),
    ("Nutella 350g", "Pantry", "350 g", 12.00),
    ("Golden Chef Coconut Oil 1L", "Pantry", "1 L", 18.00),
    ("Lipton Tea Powder 400g", "Pantry", "400 g", 11.00),
    ("American Mayonnaise 946g", "Pantry", "946 g", 7.00),
    ("Pran Sunflower Oil 1.5L", "Pantry", "1.5 L", 11.50),
    ("Food Gate Sunflower Oil 4L", "Pantry", "4 L", 33.00),

    # Snacks
    ("Oreo 12x36g", "Snacks", "12x36 g", 10.00),
    ("Bounty Minis", "Snacks", "1 pack", 12.00),
    ("Snickers Minis", "Snacks", "1 pack", 12.00),
    ("Cadbury Flake 145g", "Snacks", "145 g", 12.00),
    ("Milan Chocolate 150g", "Snacks", "150 g", 10.00),
    ("Nescafe 3in1 24x20g", "Snacks", "24x20 g", 23.00),
    ("Quaker Whole Oats 2x400g", "Snacks", "2x400 g", 11.00),
    ("Boost 500g", "Snacks", "500 g", 10.00),
    ("Parle G Biscuits 27x47g", "Snacks", "27x47 g", 11.00),
    ("Britannia Good Day 8x72g", "Snacks", "8x72 g", 9.00),

    # Personal Care
    ("Head & Shoulders Shampoo 2x400ml", "Personal Care", "2x400 ml", 20.00),
    ("CloseUp Toothpaste 4x75ml", "Personal Care", "4x75 ml", 11.00),
    ("Fogg Body Spray 120ml", "Personal Care", "120 ml", 9.00),
    ("Listerine Mouthwash 500ml", "Personal Care", "500 ml", 11.00),
    ("Pears Soap 4x125g", "Personal Care", "4x125 g", 13.00),

    # Electronics
    ("Samsung A06", "Electronics", "1 pc", 330.00),
    ("Samsung A07", "Electronics", "1 pc", 349.00),
    ("Samsung A17", "Electronics", "1 pc", 645.00),
    ("Redmi Note 13 5G", "Electronics", "1 pc", 629.00),
    ("Redmi 15C 5G", "Electronics", "1 pc", 555.00),
    ("Nokia 105 4G", "Electronics", "1 pc", 55.00),
]


def vary_price(base: float) -> float:
    factor = random.uniform(0.85, 1.20)
    price = base * factor
    return round(price, 2)


async def seed_full():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

    async with async_session() as db:
        # ── Stores ──
        store_objs = []
        for name, location, emirate in STORES:
            s = Store(name=name, location=location, emirate=emirate)
            db.add(s)
            store_objs.append(s)
        await db.flush()

        # ── Products ──
        product_objs = []
        for name, category, unit, _base in PRODUCTS:
            p = Product(name=name, category=category, unit=unit)
            db.add(p)
            product_objs.append(p)
        await db.flush()

        # ── Prices ──
        price_count = 0
        for prod_idx, (_name, _cat, _unit, base_price) in enumerate(PRODUCTS):
            product = product_objs[prod_idx]
            for store in store_objs:
                price = vary_price(base_price)
                original = round(base_price * random.uniform(1.05, 1.30), 2) if random.random() < 0.25 else None
                p = Price(
                    product_id=product.id,
                    store_id=store.id,
                    price=price,
                    original_price=original,
                    last_updated=NOW,
                    in_stock=random.random() > 0.05,
                )
                db.add(p)
                price_count += 1

        await db.commit()
        print(f"Seeded {len(store_objs)} stores across 7 emirates")
        print(f"Seeded {len(product_objs)} products")
        print(f"Seeded {price_count} prices")


if __name__ == "__main__":
    asyncio.run(seed_full())
