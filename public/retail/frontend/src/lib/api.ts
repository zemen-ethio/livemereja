import { supabase, isSupabaseConfigured } from "./supabase";

// ──────────── Types ────────────

export interface StorePrice {
  store_name: string;
  store_location: string;
  emirate: string;
  price: number;
  original_price: number | null;
  in_stock: boolean;
  last_updated: string;
}

export interface ProductWithPrices {
  product_id: number;
  product_name: string;
  category: string;
  unit: string;
  lowest_price: number;
  highest_price: number;
  prices: StorePrice[];
}

export interface SearchResponse {
  query: string;
  results: ProductWithPrices[];
  total_results: number;
}

export interface Store {
  id: number;
  name: string;
  location: string;
  emirate: string;
  logo_url: string | null;
}

export interface Category {
  name: string;
  product_count: number;
}

interface Filters {
  emirates?: string[];
  stores?: string[];
  sort_by?: string;
}

// ──────────── Supabase Fetchers ────────────

async function fetchProductsFromSupabase(
  query: string,
  filters?: Filters
): Promise<SearchResponse> {
  if (!isSupabaseConfigured() || !supabase) {
    return fallbackSearch(query, filters);
  }

  try {
    // 1. Search products by name
    let productQuery = supabase
      .from("products")
      .select(`
        id, name, brand, size,
        category:categories(name, slug),
        subcategory:subcategories(name, slug)
      `)
      .ilike("name", `%${query}%`)
      .limit(50);

    const { data: products, error: prodError } = await productQuery;
    if (prodError) throw prodError;
    if (!products || products.length === 0) {
      return { query, results: [], total_results: 0 };
    }

    // 2. Get all prices for these products
    const productIds = products.map((p: any) => p.id);
    let priceQuery = supabase
      .from("product_prices")
      .select(`
        price, original_price, in_stock, last_updated,
        branch:branches!inner(
          name, area,
          brand:brands(name),
          emirate:emirates(name)
        )
      `)
      .in("product_id", productIds);

    // Apply emirate filter
    if (filters?.emirates && filters.emirates.length > 0) {
      priceQuery = priceQuery.in("branch.emirate.name", filters.emirates);
    }

    // Apply store/brand filter
    if (filters?.stores && filters.stores.length > 0) {
      priceQuery = priceQuery.in("branch.brand.name", filters.stores);
    }

    const { data: prices, error: priceError } = await priceQuery;
    if (priceError) throw priceError;

    // 3. Group prices by product
    const results: ProductWithPrices[] = products.map((product: any) => {
      const productPrices = (prices || [])
        .filter((pp: any) => {
          const branchProduct = (pp as any).branch;
          return branchProduct;
        })
        .map((pp: any) => ({
          store_name: pp.branch.brand.name,
          store_location: pp.branch.area,
          emirate: pp.branch.emirate.name,
          price: pp.price,
          original_price: pp.original_price,
          in_stock: pp.in_stock,
          last_updated: pp.last_updated,
        }));

      const activePrices = productPrices.filter((p) => p.in_stock);

      return {
        product_id: product.id,
        product_name: product.name,
        category: product.category?.name || "Other",
        unit: product.size || "",
        lowest_price: activePrices.length > 0 ? Math.min(...activePrices.map((p) => p.price)) : 0,
        highest_price: activePrices.length > 0 ? Math.max(...activePrices.map((p) => p.price)) : 0,
        prices: productPrices,
      };
    });

    // 4. Sort
    if (filters?.sort_by === "highest_price") {
      results.sort((a, b) => b.highest_price - a.highest_price);
    } else if (filters?.sort_by === "most_stores") {
      results.sort((a, b) => b.prices.length - a.prices.length);
    } else {
      results.sort((a, b) => a.lowest_price - b.lowest_price);
    }

    return { query, results, total_results: results.length };
  } catch (err) {
    console.error("Supabase search failed, falling back to mock:", err);
    return fallbackSearch(query, filters);
  }
}

async function fetchStoresFromSupabase(): Promise<Store[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return mockStores;
  }

  try {
    const { data, error } = await supabase
      .from("branches")
      .select(`
        id, name, area,
        emirate:emirates(name),
        brand:brands(name)
      `)
      .limit(200);

    if (error) throw error;

    return (data || []).map((branch: any) => ({
      id: branch.id,
      name: branch.brand?.name || branch.name,
      location: branch.area || branch.name,
      emirate: branch.emirate?.name || "",
      logo_url: null,
    }));
  } catch (err) {
    console.error("Supabase stores fetch failed, falling back to mock:", err);
    return mockStores;
  }
}

async function fetchCategoriesFromSupabase(): Promise<Category[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return mockCategories;
  }

  try {
    const { data, error } = await supabase
      .from("categories")
      .select("name, product_count")
      .order("name");

    if (error) throw error;
    return (data || []).map((c: any) => ({
      name: c.name,
      product_count: c.product_count || 0,
    }));
  } catch (err) {
    console.error("Supabase categories fetch failed, falling back to mock:", err);
    return mockCategories;
  }
}

// ──────────── Mock Fallbacks ────────────

const mockProducts: ProductWithPrices[] = [
  {
    product_id: 1,
    product_name: "Almarai Fresh Milk Full Fat 2L",
    category: "Dairy, Eggs & Cheese",
    unit: "2 L",
    lowest_price: 8.5,
    highest_price: 13.0,
    prices: [
      { store_name: "Lulu", store_location: "Al Barsha", emirate: "Dubai", price: 9.5, original_price: 12.0, in_stock: true, last_updated: "2026-07-11T08:30:00Z" },
      { store_name: "Carrefour", store_location: "Festival City", emirate: "Dubai", price: 10.2, original_price: 13.0, in_stock: true, last_updated: "2026-07-11T09:00:00Z" },
      { store_name: "Nesto", store_location: "Deira", emirate: "Dubai", price: 9.1, original_price: null, in_stock: true, last_updated: "2026-07-11T08:00:00Z" },
      { store_name: "Spinneys", store_location: "Jumeirah", emirate: "Dubai", price: 12.5, original_price: null, in_stock: true, last_updated: "2026-07-11T07:15:00Z" },
      { store_name: "Lulu", store_location: "Al Majaz", emirate: "Sharjah", price: 8.5, original_price: null, in_stock: true, last_updated: "2026-07-11T09:30:00Z" },
      { store_name: "Nesto", store_location: "Al Nahda", emirate: "Sharjah", price: 9.0, original_price: null, in_stock: true, last_updated: "2026-07-11T09:15:00Z" },
    ],
  },
  {
    product_id: 2,
    product_name: "Nestle Pure Life Water 12x500ml",
    category: "Beverages",
    unit: "12 x 500 ml",
    lowest_price: 10.0,
    highest_price: 16.0,
    prices: [
      { store_name: "Lulu", store_location: "Al Barsha", emirate: "Dubai", price: 10.5, original_price: 14.0, in_stock: true, last_updated: "2026-07-11T08:30:00Z" },
      { store_name: "Carrefour", store_location: "Festival City", emirate: "Dubai", price: 11.0, original_price: 15.0, in_stock: true, last_updated: "2026-07-11T09:00:00Z" },
      { store_name: "Nesto", store_location: "Deira", emirate: "Dubai", price: 10.0, original_price: null, in_stock: true, last_updated: "2026-07-11T08:00:00Z" },
      { store_name: "Lulu", store_location: "Al Majaz", emirate: "Sharjah", price: 10.2, original_price: null, in_stock: true, last_updated: "2026-07-11T09:30:00Z" },
      { store_name: "Spinneys", store_location: "Jumeirah", emirate: "Dubai", price: 15.5, original_price: null, in_stock: true, last_updated: "2026-07-11T07:15:00Z" },
    ],
  },
  {
    product_id: 3,
    product_name: "Nourish Basmati Rice 5kg",
    category: "Rice, Pasta & Noodles",
    unit: "5 kg",
    lowest_price: 22.0,
    highest_price: 32.0,
    prices: [
      { store_name: "Lulu", store_location: "Al Barsha", emirate: "Dubai", price: 23.0, original_price: 28.0, in_stock: true, last_updated: "2026-07-11T08:30:00Z" },
      { store_name: "Carrefour", store_location: "Festival City", emirate: "Dubai", price: 24.5, original_price: 32.0, in_stock: true, last_updated: "2026-07-11T09:00:00Z" },
      { store_name: "Nesto", store_location: "Al Nahda", emirate: "Sharjah", price: 22.0, original_price: null, in_stock: true, last_updated: "2026-07-11T09:15:00Z" },
    ],
  },
];

const mockStores: Store[] = [
  { id: 1, name: "Lulu Hypermarket", location: "Al Barsha", emirate: "Dubai", logo_url: null },
  { id: 2, name: "Carrefour", location: "Festival City", emirate: "Dubai", logo_url: null },
  { id: 3, name: "Nesto", location: "Deira", emirate: "Dubai", logo_url: null },
  { id: 4, name: "Spinneys", location: "Jumeirah", emirate: "Dubai", logo_url: null },
  { id: 5, name: "Choithrams", location: "Deira", emirate: "Dubai", logo_url: null },
  { id: 6, name: "West Zone", location: "Jumeirah", emirate: "Dubai", logo_url: null },
];

const mockCategories: Category[] = [
  { name: "Fresh Fruits & Vegetables", product_count: 120 },
  { name: "Dairy, Eggs & Cheese", product_count: 95 },
  { name: "Beverages", product_count: 150 },
  { name: "Rice, Pasta & Noodles", product_count: 45 },
  { name: "Snacks & Confectionery", product_count: 85 },
];

function fallbackSearch(query: string, filters?: Filters): SearchResponse {
  let results = mockProducts.filter(
    (p) =>
      p.product_name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  if (filters?.emirates && filters.emirates.length > 0) {
    results = results.map((product) => ({
      ...product,
      prices: product.prices.filter((price) => filters.emirates!.includes(price.emirate)),
    })).filter((product) => product.prices.length > 0);
  }

  if (filters?.stores && filters.stores.length > 0) {
    results = results.map((product) => ({
      ...product,
      prices: product.prices.filter((price) => filters.stores!.includes(price.store_name)),
    })).filter((product) => product.prices.length > 0);
  }

  if (filters?.sort_by === "highest_price") {
    results.sort((a, b) => b.highest_price - a.highest_price);
  } else if (filters?.sort_by === "most_stores") {
    results.sort((a, b) => b.prices.length - a.prices.length);
  } else {
    results.sort((a, b) => a.lowest_price - b.lowest_price);
  }

  return { query, results, total_results: results.length };
}

// ──────────── Public API ────────────

export async function searchProducts(query: string, filters?: Filters): Promise<SearchResponse> {
  if (isSupabaseConfigured()) {
    return fetchProductsFromSupabase(query, filters);
  }
  return fallbackSearch(query, filters);
}

export async function getStores(): Promise<Store[]> {
  if (isSupabaseConfigured()) {
    return fetchStoresFromSupabase();
  }
  return mockStores;
}

export async function getCategories(): Promise<Category[]> {
  if (isSupabaseConfigured()) {
    return fetchCategoriesFromSupabase();
  }
  return mockCategories;
}
