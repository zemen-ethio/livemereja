from datetime import datetime, timezone
from sqlalchemy import select
from database import async_session, engine, Base
from models import Store, Product, Price

AMBER_STORE_NAME = "Amber Market"
AMBER_LOCATION = "Al Ghuwair, Rolla"
AMBER_EMIRATE = "Sharjah"

NOW = datetime.now(timezone.utc)


async def seed_amber():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with async_session() as db:
        # Check if Amber Market already exists
        result = await db.execute(
            select(Store).where(
                Store.name == AMBER_STORE_NAME,
                Store.location == AMBER_LOCATION,
            )
        )
        existing = result.scalar_one_or_none()
        if existing:
            print("Amber Market already exists, skipping.")
            return

        store = Store(
            name=AMBER_STORE_NAME,
            location=AMBER_LOCATION,
            emirate=AMBER_EMIRATE,
        )
        db.add(store)
        await db.flush()

        # (name, category, unit, price)
        items = [
            # ── Personal Care ──────────────────────────────
            ("Lamz Body Lotion 1000ml", "Personal Care", "1 pc", 10.00),
            ("Skiniya Shower Gel 750ml", "Personal Care", "1 pc", 9.00),
            ("CloseUp Toothpaste 4x75ml", "Personal Care", "4x75 ml", 11.00),
            ("Old Spice After Shave 150ml", "Personal Care", "150 ml", 10.00),
            ("Soft N Cool Hand Wash 3x500ml", "Personal Care", "3x500 ml", 8.00),
            ("Head & Shoulder Shampoo 2x400ml", "Personal Care", "2x400 ml", 20.00),
            ("Fairever Face Wash Scrub 150ml", "Personal Care", "150 ml", 11.00),
            ("Dabur Red Toothpaste 100g", "Personal Care", "100 g", 2.00),
            ("Fogg Body Spray 120ml", "Personal Care", "120 ml", 9.00),
            ("Alokozay Baby Diaper Mega", "Personal Care", "1 pack", 13.00),
            ("Always Maxi Tick 30 Pads", "Personal Care", "30 pcs", 12.00),
            ("Johnsons Baby Jelly 100ml", "Personal Care", "100 ml", 8.00),
            ("Listerine Mouthwash 500ml", "Personal Care", "500 ml", 11.00),

            # ── Household & Kitchenware ────────────────────
            ("RK Electrical Food Chopper 350ml", "Household", "1 pc", 20.00),
            ("Buenmozo Lunch Box BM1343", "Household", "1 pc", 10.00),
            ("Royalford Aluminium Casserole RF11963", "Household", "1 pc", 45.00),
            ("Royalford 3Ltr Pressure Cooker RF11941", "Household", "1 pc", 40.00),
            ("Royalford 2.20L Acrylic Jug RF6887", "Household", "1 pc", 50.00),
            ("Nonstick Deep Appachatty", "Household", "1 pc", 25.00),
            ("Traveller Trolly Bag 20 inch", "Household", "1 pc", 90.00),
            ("Traveller Trolly Bag 24 inch", "Household", "1 pc", 110.00),
            ("Traveller Trolly Bag 28 inch", "Household", "1 pc", 120.00),
            ("Fairy Max Plus Lemon 600ml", "Household", "600 ml", 4.00),
            ("Ujala Fabric Softener 900ml", "Household", "900 ml", 8.50),
            ("Tide Detergent Powder 2.5kg", "Household", "2.5 kg", 15.75),
            ("Persil Power Gel 2.9Ltr", "Household", "2.9 L", 22.00),
            ("Masafi Tissue 5x170x2ply", "Household", "5 rolls", 10.00),
            ("Clikon 1.8Ltr Electric Kettle", "Household", "1 pc", 25.00),

            # ── Footwear ───────────────────────────────────
            ("Smile Crocs", "Footwear", "1 pair", 30.00),
            ("Ladies Hawai", "Footwear", "1 pair", 8.00),
            ("Aerosoft Ladies Hawai", "Footwear", "1 pair", 28.00),
            ("Smile Crocs Chappal", "Footwear", "1 pair", 20.00),

            # ── Perfume ────────────────────────────────────
            ("Faraway Perfume 100ml", "Personal Care", "100 ml", 23.00),
            ("Solo Knight Perfume 100ml", "Personal Care", "100 ml", 15.00),
            ("Solo Very Intense Perfume 100ml", "Personal Care", "100 ml", 15.00),
            ("Romeo Perfume 100ml", "Personal Care", "100 ml", 5.00),
            ("European Blazer Ameer Al Oud 100ml", "Personal Care", "100 ml", 15.00),

            # ── Mobile Phones ──────────────────────────────
            ("Samsung A06", "Electronics", "1 pc", 330.00),
            ("Samsung A17", "Electronics", "1 pc", 645.00),
            ("Samsung A27", "Electronics", "1 pc", 1035.00),
            ("Samsung A07", "Electronics", "1 pc", 349.00),
            ("Redmi Note 13 5G", "Electronics", "1 pc", 629.00),
            ("Redmi 15 5G", "Electronics", "1 pc", 749.00),
            ("Redmi 15C 5G", "Electronics", "1 pc", 555.00),
            ("Redmi A5", "Electronics", "1 pc", 345.00),
            ("Redmi 13C 5G", "Electronics", "1 pc", 425.00),
            ("Nokia 105 4G", "Electronics", "1 pc", 55.00),

            # ── Fresh Meat & Fish ──────────────────────────
            ("Indian Mutton", "Meat & Seafood", "1 kg", 43.00),
            ("Pak Mutton", "Meat & Seafood", "1 kg", 42.00),
            ("Fresh Mutton", "Meat & Seafood", "1 kg", 37.00),
            ("Beef with Bone", "Meat & Seafood", "1 kg", 26.00),
            ("Beef Boneless", "Meat & Seafood", "1 kg", 36.00),
            ("Beef Mince", "Meat & Seafood", "1 kg", 36.00),
            ("Chicken Thighs Whole Leg Tray", "Meat & Seafood", "1 tray", 8.00),
            ("Chicken Drumstick Tray", "Meat & Seafood", "1 tray", 10.00),
            ("Mahi Mahi Fish", "Meat & Seafood", "1 kg", 14.00),
            ("Sardine Small", "Meat & Seafood", "1 kg", 7.00),
            ("Barracuda", "Meat & Seafood", "1 kg", 16.00),
            ("Seema Fish", "Meat & Seafood", "1 kg", 11.00),
            ("Tilapia", "Meat & Seafood", "1 kg", 10.00),
            ("Shrimp", "Meat & Seafood", "1 kg", 23.00),
            ("Nat Chicken 1000g", "Meat & Seafood", "1 kg", 14.00),
            ("Sadia Chicken 1200g", "Meat & Seafood", "1.2 kg", 17.00),
            ("Sadia Chicken Thighs 900g", "Meat & Seafood", "900 g", 11.00),
            ("Sadia Chicken Wings 900g", "Meat & Seafood", "900 g", 10.50),
            ("Sadia Chicken Breast 450g", "Meat & Seafood", "450 g", 8.00),
            ("Sadia Chicken Drumstick 900g", "Meat & Seafood", "900 g", 12.00),
            ("Bellaves Chicken Drumstick 900g", "Meat & Seafood", "900 g", 11.00),
            ("Al Ain Chicken Franks 3x340g", "Meat & Seafood", "3x340 g", 9.00),
            ("Al Islami French Fries 1kg", "Meat & Seafood", "1 kg", 10.00),
            ("Al Kabeer Chicken Nuggets 270g", "Meat & Seafood", "270 g", 7.00),
            ("Sadia Mini Chef Chicken Fries 400g", "Meat & Seafood", "400 g", 8.00),
            ("Sadia Breaded Chicken Tenders 280g", "Meat & Seafood", "280 g", 7.00),
            ("Sadia Broasted Chicken Zings Strips 1kg", "Meat & Seafood", "1 kg", 28.00),

            # ── Fruits & Vegetables ────────────────────────
            ("Watermelon", "Fresh Produce", "1 kg", 2.50),
            ("Sweetmelon Jordan", "Fresh Produce", "1 kg", 3.00),
            ("Mango Badami", "Fresh Produce", "1 kg", 7.00),
            ("Apple Fuji", "Fresh Produce", "1 kg", 7.00),
            ("Anar India", "Fresh Produce", "1 kg", 13.00),
            ("Kakak Fruit", "Fresh Produce", "1 box", 3.00),
            ("Pear", "Fresh Produce", "1 kg", 8.50),
            ("Lemon Big", "Fresh Produce", "1 kg", 6.00),
            ("Lemon Vietnam", "Fresh Produce", "1 kg", 7.00),
            ("Lauki", "Fresh Produce", "1 kg", 4.00),
            ("Drumstick Leaf", "Fresh Produce", "1 pkt", 1.50),
            ("Onion White", "Fresh Produce", "1 kg", 2.50),
            ("Onion India", "Fresh Produce", "1 kg", 3.00),
            ("Cabbage Small", "Fresh Produce", "1 kg", 2.50),
            ("Kumbalam", "Fresh Produce", "1 kg", 2.50),
            ("Potato PAK", "Fresh Produce", "1 kg", 3.50),
            ("Brinjal Big", "Fresh Produce", "1 kg", 4.50),
            ("Potato Egypt", "Fresh Produce", "1 kg", 4.50),
            ("Carrot China", "Fresh Produce", "1 kg", 4.00),
            ("Beetroot", "Fresh Produce", "1 kg", 4.00),
            ("Sweet Potato", "Fresh Produce", "1 kg", 7.00),
            ("Garlic China", "Fresh Produce", "1 kg", 7.00),
            ("Ginger China", "Fresh Produce", "1 kg", 6.00),
            ("Lady Finger", "Fresh Produce", "1 kg", 6.00),
            ("Orange Valencia", "Fresh Produce", "1 kg", 3.00),
            ("Avocado", "Fresh Produce", "1 kg", 6.00),
            ("Tomato", "Fresh Produce", "1 kg", 2.00),
            ("Yellow Pumpkin", "Fresh Produce", "1 kg", 1.50),

            # ── Dairy & Eggs ───────────────────────────────
            ("Hayatna Milk 2Ltr", "Dairy & Eggs", "2 L", 10.00),
            ("Hayatna Milk Gallon", "Dairy & Eggs", "1 gallon", 20.00),
            ("Hayatna Yogurt 1kg", "Dairy & Eggs", "1 kg", 6.00),
            ("Farmland Egg 30s", "Dairy & Eggs", "30 pcs", 13.50),
            ("Almarai Long Life Milk 4x1Ltr", "Dairy & Eggs", "4x1 L", 15.00),
            ("Kwality Paneer 2x200g", "Dairy & Eggs", "2x200 g", 12.00),
            ("Aseel Pure Butter Ghee 500g", "Dairy & Eggs", "500 g", 15.00),
            ("Kwality Ice Cream 1Ltr", "Dairy & Eggs", "1 L", 9.00),
            ("Sandra Adagio Ice Cream 1200ml", "Dairy & Eggs", "1.2 L", 14.00),

            # ── Bakery ─────────────────────────────────────
            ("Capricorn Sliced Bread", "Bakery", "1 loaf", 4.00),
            ("Soorya Chapati Parota", "Bakery", "1 pkt", 3.50),
            ("Al Madina Rice Pathiri", "Bakery", "1 pkt", 3.50),
            ("Soorya Idly & Dosa Batter 1kg", "Bakery", "1 kg", 3.50),
            ("Parle Rusk 600g", "Bakery", "600 g", 5.00),

            # ── Beverages ──────────────────────────────────
            ("Al Ain Juice 1.5Ltr", "Beverages", "1.5 L", 10.00),
            ("Masafi Water 12x500ml", "Beverages", "12x500 ml", 5.00),
            ("Star Zeera Cola 6x300ml", "Beverages", "6x300 ml", 10.00),
            ("Unikai Coconut Water 4x310ml", "Beverages", "4x310 ml", 11.00),
            ("Unikai Juice 9x250ml", "Beverages", "9x250 ml", 11.00),
            ("Rooh Afsa 800ml", "Beverages", "800 ml", 10.00),
            ("Al Ain Water 1.5Ltr", "Beverages", "1.5 L", 2.00),

            # ── Pantry ─────────────────────────────────────
            ("Mumtaz Basmati Rice 5kg", "Pantry", "5 kg", 24.75),
            ("Amir Lite Cooking Oil 1.5Ltr", "Pantry", "1.5 L", 10.00),
            ("RK Chakki Fresh Atta 5kg", "Pantry", "5 kg", 11.00),
            ("Al Baker All Purpose Flour 2kg", "Pantry", "2 kg", 7.00),
            ("Americana Classic Ketchup 3x340g", "Pantry", "3x340 g", 8.00),
            ("Americana Chicken Burger 1500g", "Pantry", "1.5 kg", 17.00),
            ("Milan Dubai Kunafa Chocolate 190g", "Pantry", "190 g", 14.00),
            ("Golden Chef Coconut Oil 1Ltr", "Pantry", "1 L", 18.00),
            ("Lipton Tea Powder 400g", "Pantry", "400 g", 11.00),
            ("Nutella 350g", "Pantry", "350 g", 12.00),
            ("American Classic Mayonnaise 946g", "Pantry", "946 g", 7.00),
            ("Eastern Ginger Garlic Paste 2x400g", "Pantry", "2x400 g", 16.00),
            ("ST Lucky Family Olive Oil 1Ltr", "Pantry", "1 L", 14.00),
            ("Nellara Jam 450g", "Pantry", "450 g", 6.00),
            ("Quality Long Grain Basmati Rice 5kg", "Pantry", "5 kg", 20.00),
            ("Golden Chef Jeerakasala Rice 5kg", "Pantry", "5 kg", 40.00),
            ("Green Gold Matta Rice 5kg", "Pantry", "5 kg", 18.00),
            ("Golden Chef Ponni Rice 5kg", "Pantry", "5 kg", 20.00),
            ("Volga White Rice 5kg", "Pantry", "5 kg", 13.00),
            ("Victoria Sona Masoori Rice 10lbs", "Pantry", "10 lbs", 16.50),
            ("Pran Sunflower Oil 1.5Ltr", "Pantry", "1.5 L", 11.50),
            ("Food Gate Sunflower Oil 4Ltr", "Pantry", "4 L", 33.00),
            ("Pran Noodles 10s", "Pantry", "10 pcs", 10.00),
            ("American Harvest Peanut Butter 2x340g", "Pantry", "2x340 g", 11.00),
            ("Pears Soap 4x125g", "Pantry", "4x125 g", 13.00),

            # ── Snacks & Biscuits ──────────────────────────
            ("Bounty Minis", "Snacks", "1 pack", 12.00),
            ("Snickers Minis", "Snacks", "1 pack", 12.00),
            ("Quaker Whole Oats 2x400g", "Snacks", "2x400 g", 11.00),
            ("Boost 500g", "Snacks", "500 g", 10.00),
            ("Brooke Bond Red Label Tea 100s", "Snacks", "100 pcs", 12.00),
            ("Nescafe 3in1 24x20g", "Snacks", "24x20 g", 23.00),
            ("Alokozay Green Tea 100s", "Snacks", "100 pcs", 11.00),
            ("Belvita Bran 8x56g", "Snacks", "8x56 g", 5.00),
            ("Britannia Butter Cookies 2x400g", "Snacks", "2x400 g", 16.00),
            ("Oreo 12x36g", "Snacks", "12x36 g", 10.00),
            ("Sandra Moments White Collections 6x45g", "Snacks", "6x45 g", 16.00),
            ("Nestle Chocapic 375g", "Snacks", "375 g", 10.00),
            ("Parle G Gluco Biscuits 27x47g", "Snacks", "27x47 g", 11.00),
            ("Britannia Good Day 8x72g", "Snacks", "8x72 g", 9.00),
            ("Nan Khatai Biscuit 4x116g", "Snacks", "4x116 g", 10.00),
            ("Ulker Rulokat 192g", "Snacks", "192 g", 10.00),
            ("Ulker Biscuit 450g", "Snacks", "450 g", 8.50),
            ("Sunfeast Moms Magic 10x75g", "Snacks", "10x75 g", 11.00),
            ("Dark Fantasy Choco Nut Fills 3x75g", "Snacks", "3x75 g", 7.00),
            ("Tiffany Astro 14x36g", "Snacks", "14x36 g", 10.00),
            ("Tiffany Chunkos Choco Cookies 10x43g", "Snacks", "10x43 g", 12.00),
            ("Oryx Marie Tea Time Biscuit 10x50g", "Snacks", "10x50 g", 6.00),
            ("Milan Chocolate 150g", "Snacks", "150 g", 10.00),
            ("Cadbury Flake 145g", "Snacks", "145 g", 12.00),
            ("Tiffany Eclairs 500g", "Snacks", "500 g", 9.00),
            ("Britannia Cake Muffins 12x60g", "Snacks", "12x60 g", 11.00),
            ("Britannia Good Day Chocochip Cookies 6x120g", "Snacks", "6x120 g", 10.00),
        ]

        added = 0
        for name, category, unit, price in items:
            # Check if product already exists
            result = await db.execute(
                select(Product).where(Product.name == name)
            )
            product = result.scalar_one_or_none()

            if not product:
                product = Product(name=name, category=category, unit=unit)
                db.add(product)
                await db.flush()

            # Check if price for this store+product exists
            result = await db.execute(
                select(Price).where(
                    Price.product_id == product.id,
                    Price.store_id == store.id,
                )
            )
            existing_price = result.scalar_one_or_none()
            if not existing_price:
                p = Price(
                    product_id=product.id,
                    store_id=store.id,
                    price=price,
                    last_updated=NOW,
                    in_stock=True,
                )
                db.add(p)
                added += 1

        await db.commit()
        print(f"Amber Market: added {added} prices for {len(items)} items.")


if __name__ == "__main__":
    import asyncio
    asyncio.run(seed_amber())
