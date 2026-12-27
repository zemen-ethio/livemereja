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

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const mockProducts: ProductWithPrices[] = [
  {
    product_id: 1,
    product_name: 'Kenyan Avocado',
    category: 'Fresh Produce',
    unit: '1 pc',
    lowest_price: 3.85,
    highest_price: 5.40,
    prices: [
      { store_name: 'Carrefour', store_location: 'Dubai Mall', emirate: 'Dubai', price: 4.10, original_price: 5.00, in_stock: true, last_updated: '2026-07-11T08:30:00Z' },
      { store_name: 'Lulu Hypermarket', store_location: 'Dubai Festival City', emirate: 'Dubai', price: 3.95, original_price: null, in_stock: true, last_updated: '2026-07-11T09:00:00Z' },
      { store_name: 'Spinneys', store_location: 'Al Wasl Road', emirate: 'Dubai', price: 5.20, original_price: null, in_stock: true, last_updated: '2026-07-11T07:15:00Z' },
      { store_name: 'Nesto', store_location: 'Al Nahda', emirate: 'Dubai', price: 4.00, original_price: null, in_stock: true, last_updated: '2026-07-11T08:00:00Z' },
      { store_name: 'Union Coop', store_location: 'Al Barsha', emirate: 'Dubai', price: 4.25, original_price: null, in_stock: true, last_updated: '2026-07-11T08:45:00Z' },
      { store_name: 'Al Meera', store_location: 'Al Sadd', emirate: 'Dubai', price: 4.50, original_price: null, in_stock: true, last_updated: '2026-07-11T10:00:00Z' },
      { store_name: 'Amber Market', store_location: 'Al Ghuwair, Rolla', emirate: 'Sharjah', price: 3.85, original_price: null, in_stock: true, last_updated: '2026-07-11T09:30:00Z' },
      { store_name: 'Talal Supermarket', store_location: 'Rolla', emirate: 'Sharjah', price: 4.00, original_price: null, in_stock: true, last_updated: '2026-07-11T09:15:00Z' },
      { store_name: 'Choithrams', store_location: 'Deira', emirate: 'Dubai', price: 5.40, original_price: 6.50, in_stock: true, last_updated: '2026-07-11T07:30:00Z' },
    ],
  },
  {
    product_id: 2,
    product_name: 'Avocado',
    category: 'Fresh Produce',
    unit: '1 kg',
    lowest_price: 10.20,
    highest_price: 14.39,
    prices: [
      { store_name: 'Carrefour', store_location: 'Dubai Mall', emirate: 'Dubai', price: 12.50, original_price: 14.00, in_stock: true, last_updated: '2026-07-11T08:30:00Z' },
      { store_name: 'Lulu Hypermarket', store_location: 'Dubai Festival City', emirate: 'Dubai', price: 11.80, original_price: null, in_stock: true, last_updated: '2026-07-11T09:00:00Z' },
      { store_name: 'Spinneys', store_location: 'Al Wasl Road', emirate: 'Dubai', price: 14.39, original_price: null, in_stock: true, last_updated: '2026-07-11T07:15:00Z' },
      { store_name: 'Amber Market', store_location: 'Al Ghuwair, Rolla', emirate: 'Sharjah', price: 10.20, original_price: null, in_stock: true, last_updated: '2026-07-11T09:30:00Z' },
      { store_name: 'Talal Supermarket', store_location: 'Rolla', emirate: 'Sharjah', price: 11.00, original_price: null, in_stock: true, last_updated: '2026-07-11T09:15:00Z' },
    ],
  },
  {
    product_id: 3,
    product_name: 'Almarai Full Cream Milk 2L',
    category: 'Dairy & Eggs',
    unit: '2 L',
    lowest_price: 9.30,
    highest_price: 13.15,
    prices: [
      { store_name: 'Carrefour', store_location: 'Dubai Mall', emirate: 'Dubai', price: 11.20, original_price: 13.00, in_stock: true, last_updated: '2026-07-11T08:30:00Z' },
      { store_name: 'Lulu Hypermarket', store_location: 'Dubai Festival City', emirate: 'Dubai', price: 10.50, original_price: null, in_stock: true, last_updated: '2026-07-11T09:00:00Z' },
      { store_name: 'Nesto', store_location: 'Al Nahda', emirate: 'Dubai', price: 9.30, original_price: null, in_stock: true, last_updated: '2026-07-11T08:00:00Z' },
      { store_name: 'Amber Market', store_location: 'Al Ghuwair, Rolla', emirate: 'Sharjah', price: 10.80, original_price: null, in_stock: true, last_updated: '2026-07-11T09:30:00Z' },
    ],
  },
];

const mockStores: Store[] = [
  { id: 1, name: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', logo_url: null },
  { id: 2, name: 'Carrefour', location: 'Al Wahda Mall', emirate: 'Abu Dhabi', logo_url: null },
  { id: 3, name: 'Lulu Hypermarket', location: 'Dubai Festival City', emirate: 'Dubai', logo_url: null },
  { id: 4, name: 'Lulu Hypermarket', location: 'Al Raha Mall', emirate: 'Abu Dhabi', logo_url: null },
  { id: 5, name: 'Spinneys', location: 'Al Wasl Road', emirate: 'Dubai', logo_url: null },
  { id: 6, name: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', logo_url: null },
  { id: 7, name: 'Union Coop', location: 'Al Barsha', emirate: 'Dubai', logo_url: null },
  { id: 8, name: 'Al Meera', location: 'Al Sadd', emirate: 'Dubai', logo_url: null },
  { id: 9, name: 'Amber Market', location: 'Al Ghuwair, Rolla', emirate: 'Sharjah', logo_url: null },
  { id: 10, name: 'Talal Supermarket', location: 'Rolla', emirate: 'Sharjah', logo_url: null },
  { id: 11, name: 'Choithrams', location: 'Deira', emirate: 'Dubai', logo_url: null },
  { id: 12, name: 'West Zone', location: 'Jumeirah', emirate: 'Dubai', logo_url: null },
];

const mockCategories: Category[] = [
  { name: 'Fresh Produce', product_count: 245 },
  { name: 'Dairy & Eggs', product_count: 189 },
  { name: 'Beverages', product_count: 312 },
  { name: 'Pantry', product_count: 456 },
  { name: 'Snacks', product_count: 278 },
  { name: 'Meat & Seafood', product_count: 167 },
  { name: 'Bakery', product_count: 134 },
  { name: 'Household', product_count: 523 },
];

function filterMockProducts(query: string, filters?: Filters): ProductWithPrices[] {
  let results = mockProducts.filter((p) =>
    p.product_name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  if (filters?.emirates && filters.emirates.length > 0) {
    results = results.map((product) => ({
      ...product,
      prices: product.prices.filter((price) =>
        filters.emirates!.includes(price.emirate)
      ),
    })).filter((product) => product.prices.length > 0);
  }

  if (filters?.stores && filters.stores.length > 0) {
    results = results.map((product) => ({
      ...product,
      prices: product.prices.filter((price) =>
        filters.stores!.includes(price.store_name)
      ),
    })).filter((product) => product.prices.length > 0);
  }

  if (filters?.sort_by === 'highest_price') {
    results.sort((a, b) => b.highest_price - a.highest_price);
  } else if (filters?.sort_by === 'most_stores') {
    results.sort((a, b) => b.prices.length - a.prices.length);
  } else {
    results.sort((a, b) => a.lowest_price - b.lowest_price);
  }

  return results;
}

export async function searchProducts(query: string, filters?: Filters): Promise<SearchResponse> {
  try {
    const params = new URLSearchParams({ q: query });
    if (filters?.emirates && filters.emirates.length > 0) {
      params.set('emirates', filters.emirates.join(','));
    }
    if (filters?.stores && filters.stores.length > 0) {
      params.set('stores', filters.stores.join(','));
    }
    if (filters?.sort_by) {
      params.set('sort_by', filters.sort_by);
    }

    const res = await fetch(`${API_BASE}/api/search?${params.toString()}`, {
      cache: 'no-store',
    });

    if (!res.ok) throw new Error('API error');

    return await res.json();
  } catch {
    const results = filterMockProducts(query, filters);
    return {
      query,
      results,
      total_results: results.length,
    };
  }
}

export async function getStores(): Promise<Store[]> {
  try {
    const res = await fetch(`${API_BASE}/api/stores`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API error');
    return await res.json();
  } catch {
    return mockStores;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_BASE}/api/categories`, { cache: 'no-store' });
    if (!res.ok) throw new Error('API error');
    return await res.json();
  } catch {
    return mockCategories;
  }
}
