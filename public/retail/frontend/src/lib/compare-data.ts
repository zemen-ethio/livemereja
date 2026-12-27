import { supabase, isSupabaseConfigured } from "./supabase";

export interface BranchPrice {
  branchId: string;
  branchName: string;
  brandName: string;
  emirate: string;
  price: number;
  originalPrice: number | null;
  inStock: boolean;
}

export interface CompareProduct {
  id: number;
  name: string;
  unit: string;
  category: string;
  image: string;
  prices: BranchPrice[];
}

// ──────────── Supabase Fetch ────────────

export async function getCompareProducts(): Promise<CompareProduct[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return compareProducts;
  }

  try {
    const { data: products, error: prodError } = await supabase
      .from("products")
      .select(`
        id, name, size, image,
        category:categories(name),
        prices:product_prices(
          price, original_price, in_stock,
          branch:branches(
            branch_id, name, area,
            brand:brands(name),
            emirate:emirates(name)
          )
        )
      `)
      .order("name");

    if (prodError) throw prodError;
    if (!products || products.length === 0) return compareProducts;

    return products
      .filter((p: any) => p.prices && p.prices.length > 0)
      .map((p: any) => ({
        id: p.id,
        name: p.name,
        unit: p.size || "",
        category: p.category?.name || "Other",
        image: p.image || "/images/products/default.jpg",
        prices: p.prices
          .filter((pp: any) => pp.branch)
          .map((pp: any) => ({
            branchId: pp.branch.branch_id,
            branchName: pp.branch.name || pp.branch.area,
            brandName: pp.branch.brand?.name || "",
            emirate: pp.branch.emirate?.name || "",
            price: pp.price,
            originalPrice: pp.original_price,
            inStock: pp.in_stock,
          })),
      }));
  } catch (err) {
    console.error("Supabase compare fetch failed, falling back to mock:", err);
    return compareProducts;
  }
}

// ──────────── Static Mock Data (fallback) ────────────

const compareProducts: CompareProduct[] = [
  {
    id: 1,
    name: 'Almarai Full Cream Milk',
    unit: '2 L',
    category: 'Dairy',
    image: '/images/products/almarai-milk.jpg',
    prices: [
      // Sharjah
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 10.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 10.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 10.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-muweilah', branchName: 'Lulu Muwaileh', brandName: 'Lulu', emirate: 'Sharjah', price: 10.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 10.90, originalPrice: 13.00, inStock: true },
      { branchId: 'carrefour-sharjah-al-zahia', branchName: 'Carrefour Al Zahia', brandName: 'Carrefour', emirate: 'Sharjah', price: 10.90, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-al-musalla', branchName: 'Carrefour Al Musalla', brandName: 'Carrefour', emirate: 'Sharjah', price: 10.90, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-al-khan', branchName: 'Carrefour Al Khan', brandName: 'Carrefour', emirate: 'Sharjah', price: 10.90, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-aljada', branchName: 'Carrefour Aljada', brandName: 'Carrefour', emirate: 'Sharjah', price: 10.90, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 9.90, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-wahda', branchName: 'Nesto Al Wahda', brandName: 'Nesto', emirate: 'Sharjah', price: 9.90, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-butina', branchName: 'Nesto Al Butina', brandName: 'Nesto', emirate: 'Sharjah', price: 9.90, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-muwaileh', branchName: 'Nesto Muwaileh', brandName: 'Nesto', emirate: 'Sharjah', price: 9.90, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-abu-shagara', branchName: 'Nesto Abu Shagara', brandName: 'Nesto', emirate: 'Sharjah', price: 9.90, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-qasimia', branchName: 'Nesto Al Qasimia', brandName: 'Nesto', emirate: 'Sharjah', price: 9.90, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 10.20, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-abu-shagara', branchName: 'Amber Centre', brandName: 'Amber', emirate: 'Sharjah', price: 10.20, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-rolla', branchName: 'Amber Al Ghuwair', brandName: 'Amber', emirate: 'Sharjah', price: 10.20, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 10.10, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-taawun', branchName: 'Talal Al Taawun', brandName: 'Talal', emirate: 'Sharjah', price: 10.10, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 12.50, originalPrice: null, inStock: true },
      { branchId: 'alraya-sharjah-al-majaz', branchName: 'Al Raya Sharjah', brandName: 'Al Raya', emirate: 'Sharjah', price: 10.30, originalPrice: null, inStock: true },
      { branchId: 'westzone-sharjah-al-majaz', branchName: 'West Zone Sharjah', brandName: 'West Zone', emirate: 'Sharjah', price: 10.45, originalPrice: null, inStock: true },
      { branchId: 'sallora-sharjah-al-majaz', branchName: 'Sallora Sharjah', brandName: 'Sallora', emirate: 'Sharjah', price: 10.60, originalPrice: null, inStock: true },
      // Other emirates
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 11.00, originalPrice: null, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 11.20, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 10.25, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 9.75, originalPrice: null, inStock: true },
      { branchId: 'carrefour-ajman-city-centre', branchName: 'Carrefour City Centre Ajman', brandName: 'Carrefour', emirate: 'Ajman', price: 10.80, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 2,
    name: 'Red Apple (Royal Gala)',
    unit: '1 kg',
    category: 'Fruits',
    image: '/images/products/red-apple.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 7.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 7.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 7.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 8.25, originalPrice: 10.50, inStock: true },
      { branchId: 'carrefour-sharjah-al-musalla', branchName: 'Carrefour Al Musalla', brandName: 'Carrefour', emirate: 'Sharjah', price: 8.25, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-aljada', branchName: 'Carrefour Aljada', brandName: 'Carrefour', emirate: 'Sharjah', price: 8.25, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 7.80, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-wahda', branchName: 'Nesto Al Wahda', brandName: 'Nesto', emirate: 'Sharjah', price: 7.80, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-muwaileh', branchName: 'Nesto Muwaileh', brandName: 'Nesto', emirate: 'Sharjah', price: 7.80, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 7.60, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-abu-shagara', branchName: 'Amber Centre', brandName: 'Amber', emirate: 'Sharjah', price: 7.60, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 7.70, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 9.75, originalPrice: null, inStock: true },
      { branchId: 'alraya-sharjah-al-majaz', branchName: 'Al Raya Sharjah', brandName: 'Al Raya', emirate: 'Sharjah', price: 7.65, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 7.95, originalPrice: 8.90, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 8.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 7.25, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 7.50, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 3,
    name: 'Fresh Banana',
    unit: '1 bunch',
    category: 'Fruits',
    image: '/images/products/banana.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 2.75, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 2.75, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 2.75, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 3.10, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-al-zahia', branchName: 'Carrefour Al Zahia', brandName: 'Carrefour', emirate: 'Sharjah', price: 3.10, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 2.85, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-butina', branchName: 'Nesto Al Butina', brandName: 'Nesto', emirate: 'Sharjah', price: 2.85, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 2.90, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-rolla', branchName: 'Amber Al Ghuwair', brandName: 'Amber', emirate: 'Sharjah', price: 2.90, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 2.80, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-taawun', branchName: 'Talal Al Taawun', brandName: 'Talal', emirate: 'Sharjah', price: 2.80, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 4.25, originalPrice: null, inStock: true },
      { branchId: 'alraya-sharjah-al-majaz', branchName: 'Al Raya Sharjah', brandName: 'Al Raya', emirate: 'Sharjah', price: 2.80, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 2.95, originalPrice: 3.50, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 2.60, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 2.70, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 4,
    name: 'Tomato',
    unit: '1 kg',
    category: 'Vegetables',
    image: '/images/products/tomato.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 4.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 4.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 4.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-nabba', branchName: 'Lulu Nabba', brandName: 'Lulu', emirate: 'Sharjah', price: 4.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 4.80, originalPrice: 6.90, inStock: true },
      { branchId: 'carrefour-sharjah-al-musalla', branchName: 'Carrefour Al Musalla', brandName: 'Carrefour', emirate: 'Sharjah', price: 4.80, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-al-khan', branchName: 'Carrefour Al Khan', brandName: 'Carrefour', emirate: 'Sharjah', price: 4.80, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 4.60, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-wahda', branchName: 'Nesto Al Wahda', brandName: 'Nesto', emirate: 'Sharjah', price: 4.60, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-arab-mall', branchName: 'Nesto Arab Mall', brandName: 'Nesto', emirate: 'Sharjah', price: 4.60, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 4.40, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-abu-shagara', branchName: 'Amber Centre', brandName: 'Amber', emirate: 'Sharjah', price: 4.40, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-qasimia', branchName: 'Amber Madinat Al Qasmia', brandName: 'Amber', emirate: 'Sharjah', price: 4.40, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 4.35, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-qasimia', branchName: 'Talal Al Mahatta', brandName: 'Talal', emirate: 'Sharjah', price: 4.35, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 6.25, originalPrice: null, inStock: true },
      { branchId: 'alraya-sharjah-al-majaz', branchName: 'Al Raya Sharjah', brandName: 'Al Raya', emirate: 'Sharjah', price: 4.35, originalPrice: null, inStock: true },
      { branchId: 'westzone-sharjah-al-majaz', branchName: 'West Zone Sharjah', brandName: 'West Zone', emirate: 'Sharjah', price: 4.55, originalPrice: null, inStock: true },
      { branchId: 'sallora-sharjah-al-majaz', branchName: 'Sallora Sharjah', brandName: 'Sallora', emirate: 'Sharjah', price: 4.70, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 4.95, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 4.25, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 4.50, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 5,
    name: 'Basmati Rice (Long Grain)',
    unit: '5 kg',
    category: 'Rice',
    image: '/images/products/rice.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 24.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 24.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 24.90, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 26.50, originalPrice: 34.50, inStock: true },
      { branchId: 'carrefour-sharjah-al-zahia', branchName: 'Carrefour Al Zahia', brandName: 'Carrefour', emirate: 'Sharjah', price: 26.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-al-musalla', branchName: 'Carrefour Al Musalla', brandName: 'Carrefour', emirate: 'Sharjah', price: 26.50, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 25.75, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-wahda', branchName: 'Nesto Al Wahda', brandName: 'Nesto', emirate: 'Sharjah', price: 25.75, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-butina', branchName: 'Nesto Al Butina', brandName: 'Nesto', emirate: 'Sharjah', price: 25.75, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-muwaileh', branchName: 'Nesto Muwaileh', brandName: 'Nesto', emirate: 'Sharjah', price: 25.75, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 25.50, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-abu-shagara', branchName: 'Amber Centre', brandName: 'Amber', emirate: 'Sharjah', price: 25.50, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-qasimia', branchName: 'Amber Madinat Al Qasmia', brandName: 'Amber', emirate: 'Sharjah', price: 25.50, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 25.00, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-industrial-area', branchName: 'Talal Industrial Area 3', brandName: 'Talal', emirate: 'Sharjah', price: 25.00, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 31.00, originalPrice: null, inStock: true },
      { branchId: 'alraya-sharjah-al-majaz', branchName: 'Al Raya Sharjah', brandName: 'Al Raya', emirate: 'Sharjah', price: 24.75, originalPrice: null, inStock: true },
      { branchId: 'westzone-sharjah-al-majaz', branchName: 'West Zone Sharjah', brandName: 'West Zone', emirate: 'Sharjah', price: 25.40, originalPrice: null, inStock: true },
      { branchId: 'sallora-sharjah-al-majaz', branchName: 'Sallora Sharjah', brandName: 'Sallora', emirate: 'Sharjah', price: 26.00, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 25.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 28.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 24.50, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 25.25, originalPrice: null, inStock: true },
      { branchId: 'carrefour-ajman-city-centre', branchName: 'Carrefour City Centre Ajman', brandName: 'Carrefour', emirate: 'Ajman', price: 27.00, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 6,
    name: "Lay's Classic Salted Chips",
    unit: '170 g',
    category: 'Snacks',
    image: '/images/products/lays-chips.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 5.75, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 5.75, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 6.00, originalPrice: 8.00, inStock: true },
      { branchId: 'carrefour-sharjah-al-musalla', branchName: 'Carrefour Al Musalla', brandName: 'Carrefour', emirate: 'Sharjah', price: 6.00, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 5.80, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-abu-shagara', branchName: 'Nesto Abu Shagara', brandName: 'Nesto', emirate: 'Sharjah', price: 5.80, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 5.90, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 5.85, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 7.25, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 5.95, originalPrice: null, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 6.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 5.50, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 5.60, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 7,
    name: 'Al Ain Water',
    unit: '12 x 500 ml',
    category: 'Drinks',
    image: '/images/products/al-ain-water.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 9.00, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 9.00, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 9.00, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-maysaloon', branchName: 'Lulu Maysaloon', brandName: 'Lulu', emirate: 'Sharjah', price: 9.00, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 9.50, originalPrice: 13.00, inStock: true },
      { branchId: 'carrefour-sharjah-al-zahia', branchName: 'Carrefour Al Zahia', brandName: 'Carrefour', emirate: 'Sharjah', price: 9.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-al-khan', branchName: 'Carrefour Al Khan', brandName: 'Carrefour', emirate: 'Sharjah', price: 9.50, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 9.10, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-wahda', branchName: 'Nesto Al Wahda', brandName: 'Nesto', emirate: 'Sharjah', price: 9.10, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-qasimia', branchName: 'Nesto Al Qasimia', brandName: 'Nesto', emirate: 'Sharjah', price: 9.10, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 9.20, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-abu-shagara', branchName: 'Amber Centre', brandName: 'Amber', emirate: 'Sharjah', price: 9.20, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 9.05, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 11.50, originalPrice: null, inStock: true },
      { branchId: 'alraya-sharjah-al-majaz', branchName: 'Al Raya Sharjah', brandName: 'Al Raya', emirate: 'Sharjah', price: 8.85, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 9.25, originalPrice: null, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 10.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 8.75, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 8.90, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 8,
    name: 'Coca-Cola',
    unit: '6 x 330 ml',
    category: 'Drinks',
    image: '/images/products/coca-cola.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 10.00, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 10.00, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 10.50, originalPrice: 14.00, inStock: true },
      { branchId: 'carrefour-sharjah-al-musalla', branchName: 'Carrefour Al Musalla', brandName: 'Carrefour', emirate: 'Sharjah', price: 10.50, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 10.10, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-abu-shagara', branchName: 'Nesto Abu Shagara', brandName: 'Nesto', emirate: 'Sharjah', price: 10.10, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 10.20, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 10.15, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 12.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 10.25, originalPrice: null, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 11.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 9.75, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 9,
    name: 'Oreo Original',
    unit: '432 g',
    category: 'Snacks',
    image: '/images/products/oreo.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 11.25, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 11.25, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 11.75, originalPrice: 15.50, inStock: true },
      { branchId: 'carrefour-sharjah-al-zahia', branchName: 'Carrefour Al Zahia', brandName: 'Carrefour', emirate: 'Sharjah', price: 11.75, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 11.40, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-muwaileh', branchName: 'Nesto Muwaileh', brandName: 'Nesto', emirate: 'Sharjah', price: 11.40, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 11.50, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 11.30, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 13.75, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 11.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 12.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 11.00, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 11.15, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 10,
    name: 'Cadbury Dairy Milk',
    unit: '160 g',
    category: 'Snacks',
    image: '/images/products/cadbury.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 8.25, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-butina', branchName: 'Lulu Al Butina', brandName: 'Lulu', emirate: 'Sharjah', price: 8.25, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 8.75, originalPrice: 12.00, inStock: true },
      { branchId: 'carrefour-sharjah-al-musalla', branchName: 'Carrefour Al Musalla', brandName: 'Carrefour', emirate: 'Sharjah', price: 8.75, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 8.40, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-wahda', branchName: 'Nesto Al Wahda', brandName: 'Nesto', emirate: 'Sharjah', price: 8.40, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 8.50, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 8.30, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 10.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 8.50, originalPrice: null, inStock: true },
      { branchId: 'carrefour-dubai-mall-of-emirates', branchName: 'Carrefour Mall of Emirates', brandName: 'Carrefour', emirate: 'Dubai', price: 9.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 8.00, originalPrice: null, inStock: true },
      { branchId: 'nesto-ajman-karama', branchName: 'Nesto Karama Corniche', brandName: 'Nesto', emirate: 'Ajman', price: 8.15, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 11,
    name: 'Nido Full Cream Powder',
    unit: '900 g',
    category: 'Dairy',
    image: '/images/products/nido.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 52.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 52.90, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 54.50, originalPrice: 62.00, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 53.50, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 53.00, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 53.25, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 53.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 52.50, originalPrice: null, inStock: true },
    ],
  },
  {
    id: 12,
    name: 'Fresh Chicken (Whole)',
    unit: '1 kg',
    category: 'Meat',
    image: '/images/products/chicken.jpg',
    prices: [
      { branchId: 'lulu-sharjah-al-majaz', branchName: 'Lulu Al Majaz', brandName: 'Lulu', emirate: 'Sharjah', price: 13.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-sharjah-al-buhaira', branchName: 'Lulu Al Buhaira', brandName: 'Lulu', emirate: 'Sharjah', price: 13.90, originalPrice: null, inStock: true },
      { branchId: 'carrefour-sharjah-city-centre', branchName: 'Carrefour City Centre', brandName: 'Carrefour', emirate: 'Sharjah', price: 14.50, originalPrice: null, inStock: true },
      { branchId: 'nesto-sharjah-al-nabaa', branchName: 'Nesto Al Nabaa', brandName: 'Nesto', emirate: 'Sharjah', price: 14.00, originalPrice: null, inStock: true },
      { branchId: 'amber-sharjah-al-khan', branchName: 'Amber Al Khan', brandName: 'Amber', emirate: 'Sharjah', price: 13.75, originalPrice: null, inStock: true },
      { branchId: 'talal-sharjah-al-majaz', branchName: 'Talal Al Majaz', brandName: 'Talal', emirate: 'Sharjah', price: 13.80, originalPrice: null, inStock: true },
      { branchId: 'spinneys-sharjah-al-majaz', branchName: 'Spinneys Al Majaz', brandName: 'Spinneys', emirate: 'Sharjah', price: 16.90, originalPrice: null, inStock: true },
      { branchId: 'lulu-dubai-al-barsha', branchName: 'Lulu Al Barsha', brandName: 'Lulu', emirate: 'Dubai', price: 14.50, originalPrice: null, inStock: true },
      { branchId: 'lulu-ajman-liwara', branchName: 'Lulu Liwara 2', brandName: 'Lulu', emirate: 'Ajman', price: 13.50, originalPrice: null, inStock: true },
    ],
  },
];

export function getCheapestBranch(product: CompareProduct): BranchPrice | null {
  if (product.prices.length === 0) return null;
  return product.prices.reduce((min, p) => (p.price < min.price ? p : min));
}

export function filterProducts(
  products: CompareProduct[],
  selectedBranches: string[]
): CompareProduct[] {
  if (selectedBranches.length === 0) return products;
  return products.map((p) => ({
    ...p,
    prices: p.prices.filter((pr) => selectedBranches.includes(pr.branchId)),
  })).filter((p) => p.prices.length > 0);
}
