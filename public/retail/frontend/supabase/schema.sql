-- =============================================
-- UAE Price Comparison — Supabase Schema
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===================== EMIRATES =====================
CREATE TABLE emirates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  name_ar TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===================== BRANDS =====================
CREATE TABLE brands (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  logo TEXT,
  type TEXT CHECK (type IN ('hypermarket', 'supermarket', 'grocery', 'discount', 'organic', 'wholesale')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===================== BRANCHES =====================
CREATE TABLE branches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  branch_id TEXT NOT NULL UNIQUE, -- e.g. lulu-sharjah-al-majaz
  brand_id UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  emirate_id UUID NOT NULL REFERENCES emirates(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  area TEXT,
  address TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_branches_brand ON branches(brand_id);
CREATE INDEX idx_branches_emirate ON branches(emirate_id);
CREATE INDEX idx_branches_branch_id ON branches(branch_id);

-- ===================== CATEGORIES =====================
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  icon TEXT,
  image TEXT,
  tag_line TEXT,
  product_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE subcategories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  icon TEXT,
  tag_line TEXT,
  product_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(category_id, slug)
);

CREATE INDEX idx_subcategories_category ON subcategories(category_id);

-- ===================== PRODUCTS =====================
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  brand TEXT,
  size TEXT,
  category_id UUID REFERENCES categories(id),
  subcategory_id UUID REFERENCES subcategories(id),
  image TEXT,
  rating NUMERIC(3,2) DEFAULT 0,
  review_count INT DEFAULT 0,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_subcategory ON products(subcategory_id);
CREATE INDEX idx_products_name ON products USING gin(to_tsvector('english', name));

-- ===================== PRODUCT PRICES =====================
CREATE TABLE product_prices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  price NUMERIC(10,2) NOT NULL,
  original_price NUMERIC(10,2),
  in_stock BOOLEAN DEFAULT true,
  last_updated TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, branch_id)
);

CREATE INDEX idx_prices_product ON product_prices(product_id);
CREATE INDEX idx_prices_branch ON product_prices(branch_id);

-- ===================== VIEWS =====================

-- View: products with lowest/highest price computed
CREATE VIEW products_with_prices AS
SELECT
  p.*,
  c.name AS category_name,
  c.slug AS category_slug,
  sc.name AS subcategory_name,
  sc.slug AS subcategory_slug,
  (SELECT MIN(pp.price) FROM product_prices pp WHERE pp.product_id = p.id AND pp.in_stock = true) AS lowest_price,
  (SELECT MAX(pp.price) FROM product_prices pp WHERE pp.product_id = p.id AND pp.in_stock = true) AS highest_price,
  (SELECT COUNT(DISTINCT pp.branch_id) FROM product_prices pp WHERE pp.product_id = p.id AND pp.in_stock = true) AS store_count
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN subcategories sc ON p.subcategory_id = sc.id;

-- View: branch details with brand and emirate names
CREATE VIEW branch_details AS
SELECT
  b.*,
  br.name AS brand_name,
  br.slug AS brand_slug,
  br.logo AS brand_logo,
  e.name AS emirate_name
FROM branches b
JOIN brands br ON b.brand_id = br.id
JOIN emirates e ON b.emirate_id = e.id;

-- View: price comparison per product
CREATE VIEW price_comparison AS
SELECT
  pp.product_id,
  p.name AS product_name,
  b.branch_id,
  b.name AS branch_name,
  b.area AS branch_area,
  br.name AS brand_name,
  e.name AS emirate_name,
  pp.price,
  pp.original_price,
  pp.in_stock,
  pp.last_updated
FROM product_prices pp
JOIN products p ON pp.product_id = p.id
JOIN branches b ON pp.branch_id = b.id
JOIN brands br ON b.brand_id = br.id
JOIN emirates e ON b.emirate_id = e.id;

-- ===================== RLS POLICIES =====================
ALTER TABLE emirates ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_prices ENABLE ROW LEVEL SECURITY;

-- Allow public read access (this is a price comparison site — data is public)
CREATE POLICY "Public read emirates" ON emirates FOR SELECT USING (true);
CREATE POLICY "Public read brands" ON brands FOR SELECT USING (true);
CREATE POLICY "Public read branches" ON branches FOR SELECT USING (true);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read subcategories" ON subcategories FOR SELECT USING (true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (true);
CREATE POLICY "Public read prices" ON product_prices FOR SELECT USING (true);

-- Service role can do everything (for seed script and admin)
CREATE POLICY "Service all emirates" ON emirates FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service all brands" ON brands FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service all branches" ON branches FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service all categories" ON categories FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service all subcategories" ON subcategories FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service all products" ON products FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service all prices" ON product_prices FOR ALL USING (auth.role() = 'service_role');
