/**
 * Supabase Seed Script
 * Run with: npx tsx supabase/seed.ts
 * Requires SUPABASE_URL and SUPABASE_SERVICE_KEY in .env.local
 */

import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// ──────────── Emirates ────────────
const emirates = [
  { name: "Dubai", name_ar: "دبي" },
  { name: "Abu Dhabi", name_ar: "أبو ظبي" },
  { name: "Sharjah", name_ar: "الشارقة" },
  { name: "Ajman", name_ar: "عجمان" },
  { name: "Ras Al Khaimah", name_ar: "رأس الخيمة" },
  { name: "Fujairah", name_ar: "الفجيرة" },
  { name: "Umm Al Quwain", name_ar: "أم القيوين" },
];

// ──────────── Brands ────────────
const brands = [
  { name: "Lulu Hypermarket", slug: "lulu", type: "hypermarket" },
  { name: "Carrefour", slug: "carrefour", type: "hypermarket" },
  { name: "Nesto", slug: "nesto", type: "supermarket" },
  { name: "Spinneys", slug: "spinneys", type: "supermarket" },
  { name: "Choithrams", slug: "choithrams", type: "supermarket" },
  { name: "Al Meera", slug: "al-meera", type: "supermarket" },
  { name: "Spar", slug: "spar", type: "supermarket" },
  { name: "Viva", slug: "viva", type: "discount" },
  { name: "West Zone", slug: "west-zone", type: "supermarket" },
  { name: "Al Ain Farms", slug: "al-ain-farms", type: "supermarket" },
  { name: "Al Raya", slug: "al-raya", type: "supermarket" },
  { name: "Sallora", slug: "sallora", type: "supermarket" },
  { name: "Al Maya", slug: "al-maya", type: "supermarket" },
  { name: "Baqala", slug: "baqala", type: "grocery" },
  { name: "City Centre", slug: "city-centre", type: "hypermarket" },
  { name: "Safari", slug: "safari", type: "hypermarket" },
];

// ──────────── Branches (key branches per brand) ────────────
const branchData: Record<string, Record<string, { area: string; lat: number; lng: number }[]>> = {
  lulu: {
    Dubai: [
      { area: "Al Barsha", lat: 25.1124, lng: 55.2006 },
      { area: "Festival City", lat: 25.2581, lng: 55.3394 },
      { area: "Jebel Ali", lat: 25.0576, lng: 55.1168 },
      { area: "Al Nahda", lat: 25.2932, lng: 55.3753 },
      { area: "Mirdif", lat: 25.2177, lng: 55.4171 },
    ],
    "Abu Dhabi": [
      { area: "Al Wahda", lat: 24.4397, lng: 54.6133 },
      { area: "Al Mushrif", lat: 24.4303, lng: 54.6436 },
      { area: "Khalidiya", lat: 24.4672, lng: 54.3476 },
    ],
    Sharjah: [
      { area: "Al Majaz", lat: 25.3205, lng: 55.3866 },
      { area: "Al Khan", lat: 25.3107, lng: 55.3329 },
      { area: "University City", lat: 25.3073, lng: 55.4827 },
    ],
    Ajman: [{ area: "Ajman", lat: 25.3908, lng: 55.4741 }],
    "Ras Al Khaimah": [
      { area: "RAK", lat: 25.7887, lng: 55.9862 },
    ],
    Fujairah: [{ area: "Fujairah", lat: 25.1221, lng: 56.3534 }],
    "Umm Al Quwain": [{ area: "UAQ", lat: 25.5266, lng: 55.6444 }],
  },
  carrefour: {
    Dubai: [
      { area: "Festival City", lat: 25.2581, lng: 55.3394 },
      { area: "Mall of Emirates", lat: 25.1180, lng: 55.1990 },
      { area: "Ibn Battuta", lat: 25.0823, lng: 55.1227 },
      { area: "Deira", lat: 25.2631, lng: 55.3021 },
      { area: "Al Barsha", lat: 25.1124, lng: 55.2006 },
    ],
    "Abu Dhabi": [
      { area: "Marina Mall", lat: 24.4322, lng: 54.3316 },
      { area: "Al Wahda Mall", lat: 24.4397, lng: 54.6133 },
    ],
    Sharjah: [
      { area: "Sahara Centre", lat: 25.3171, lng: 55.3446 },
      { area: "Al Majaz", lat: 25.3205, lng: 55.3866 },
    ],
    Ajman: [{ area: "Ajman", lat: 25.3908, lng: 55.4741 }],
    "Ras Al Khaimah": [{ area: "RAK", lat: 25.7887, lng: 55.9862 }],
  },
  nesto: {
    Dubai: [
      { area: "Deira", lat: 25.2631, lng: 55.3021 },
      { area: "Al Nahda", lat: 25.2932, lng: 55.3753 },
      { area: "Jumeirah Village", lat: 25.0656, lng: 55.2217 },
    ],
    Sharjah: [
      { area: "Al Nahda", lat: 25.3100, lng: 55.3880 },
      { area: "Al Majaz", lat: 25.3205, lng: 55.3866 },
    ],
    "Abu Dhabi": [
      { area: "Electra", lat: 24.4672, lng: 54.3476 },
    ],
    Ajman: [{ area: "Ajman", lat: 25.3908, lng: 55.4741 }],
  },
  spinneys: {
    Dubai: [
      { area: "Jumeirah", lat: 25.2098, lng: 55.2450 },
      { area: "Motor City", lat: 25.0456, lng: 55.2450 },
      { area: "DIFC", lat: 25.2134, lng: 55.2704 },
      { area: "Downtown", lat: 25.1976, lng: 55.2744 },
    ],
    "Abu Dhabi": [
      { area: "Saadiyat Island", lat: 24.5582, lng: 54.4358 },
    ],
    Sharjah: [
      { area: "Al Majaz", lat: 25.3205, lng: 55.3866 },
    ],
  },
  choithrams: {
    Dubai: [
      { area: "Deira", lat: 25.2631, lng: 55.3021 },
      { area: "Al Quoz", lat: 25.1334, lng: 55.2111 },
      { area: "DIFC", lat: 25.2134, lng: 55.2704 },
    ],
    Sharjah: [
      { area: "Al Majaz", lat: 25.3205, lng: 55.3866 },
    ],
  },
};

// ──────────── Categories ────────────
const categories = [
  {
    name: "Fresh Fruits & Vegetables",
    slug: "fresh-fruits-vegetables",
    icon: "🥬",
    tag_line: "Farm fresh produce delivered daily",
    subcategories: [
      { name: "Fresh Fruits", slug: "fresh-fruits", icon: "🍎" },
      { name: "Fresh Vegetables", slug: "fresh-vegetables", icon: "🥦" },
      { name: "Herbs & Seasonings", slug: "herbs-seasonings", icon: "🌿" },
      { name: "Organic Produce", slug: "organic-produce", icon: "🌱" },
      { name: "Salad Mixes", slug: "salad-mixes", icon: "🥗" },
      { name: "Mushrooms", slug: "mushrooms", icon: "🍄" },
    ],
  },
  {
    name: "Dairy, Eggs & Cheese",
    slug: "dairy-eggs-cheese",
    icon: "🥛",
    tag_line: "Fresh dairy products and farm eggs",
    subcategories: [
      { name: "Milk", slug: "milk", icon: "🥛" },
      { name: "Eggs", slug: "eggs", icon: "🥚" },
      { name: "Cheese", slug: "cheese", icon: "🧀" },
      { name: "Yoghurt", slug: "yoghurt", icon: "🫙" },
      { name: "Butter & Cream", slug: "butter-cream", icon: "🧈" },
      { name: "Labneh & Curd", slug: "labneh-curd", icon: "🥣" },
    ],
  },
  {
    name: "Meat & Seafood",
    slug: "meat-seafood",
    icon: "🥩",
    tag_line: "Premium quality meat and fresh seafood",
    subcategories: [
      { name: "Chicken", slug: "chicken", icon: "🍗" },
      { name: "Beef & Mutton", slug: "beef-mutton", icon: "🥩" },
      { name: "Fresh Fish", slug: "fresh-fish", icon: "🐟" },
      { name: "Prawns & Shrimp", slug: "prawns-shrimp", icon: "🦐" },
      { name: "Processed Meat", slug: "processed-meat", icon: "🥓" },
      { name: "Frozen Meat", slug: "frozen-meat", icon: "🧊" },
    ],
  },
  {
    name: "Bakery & Pastries",
    slug: "bakery-pastries",
    icon: "🍞",
    tag_line: "Freshly baked bread and pastries",
    subcategories: [
      { name: "Bread", slug: "bread", icon: "🍞" },
      { name: "Buns & Rolls", slug: "buns-rolls", icon: "🥖" },
      { name: "Pastries", slug: "pastries", icon: "🥐" },
      { name: "Cakes", slug: "cakes", icon: "🎂" },
      { name: "Cookies & Biscuits", slug: "cookies-biscuits", icon: "🍪" },
      { name: "Flatbreads", slug: "flatbreads", icon: "🫓" },
    ],
  },
  {
    name: "Beverages",
    slug: "beverages",
    icon: "🥤",
    tag_line: "Refreshing drinks and hot beverages",
    subcategories: [
      { name: "Water", slug: "water", icon: "💧" },
      { name: "Juices", slug: "juices", icon: "🧃" },
      { name: "Soft Drinks", slug: "soft-drinks", icon: "🥤" },
      { name: "Tea", slug: "tea", icon: "🍵" },
      { name: "Coffee", slug: "coffee", icon: "☕" },
      { name: "Energy Drinks", slug: "energy-drinks", icon: "⚡" },
    ],
  },
  {
    name: "Snacks & Confectionery",
    slug: "snacks-confectionery",
    icon: "🍿",
    tag_line: "Crunchy snacks and sweet treats",
    subcategories: [
      { name: "Chips & Crisps", slug: "chips-crisps", icon: "🥔" },
      { name: "Chocolate", slug: "chocolate", icon: "🍫" },
      { name: "Candy & Sweets", slug: "candy-sweets", icon: "🍬" },
      { name: "Nuts & Dry Fruits", slug: "nuts-dry-fruits", icon: "🥜" },
      { name: "Popcorn & Pretzels", slug: "popcorn-pretzels", icon: "🍿" },
      { name: "Dates & Traditional", slug: "dates-traditional", icon: "🌴" },
    ],
  },
  {
    name: "Rice, Pasta & Noodles",
    slug: "rice-pasta-noodles",
    icon: "🍚",
    tag_line: "Essential staples for every kitchen",
    subcategories: [
      { name: "Rice", slug: "rice", icon: "🍚" },
      { name: "Pasta", slug: "pasta", icon: "🍝" },
      { name: "Noodles", slug: "noodles", icon: "🍜" },
      { name: "Couscous", slug: "couscous", icon: "🥘" },
    ],
  },
  {
    name: "Cooking Ingredients",
    slug: "cooking-ingredients",
    icon: "🫒",
    tag_line: "Oils, spices and cooking essentials",
    subcategories: [
      { name: "Cooking Oil", slug: "cooking-oil", icon: "🫒" },
      { name: "Spices & Masala", slug: "spices-masala", icon: "🌶️" },
      { name: "Sauces & Condiments", slug: "sauces-condiments", icon: "🫙" },
      { name: "Flour & Baking", slug: "flour-baking", icon: "🌾" },
      { name: "Salt & Sugar", slug: "salt-sugar", icon: "🧂" },
      { name: "Vinegar", slug: "vinegar", icon: "🍶" },
    ],
  },
  {
    name: "Frozen Foods",
    slug: "frozen-foods",
    icon: "🧊",
    tag_line: "Convenient frozen meals and snacks",
    subcategories: [
      { name: "Frozen Vegetables", slug: "frozen-vegetables", icon: "🥦" },
      { name: "Frozen Snacks", slug: "frozen-snacks", icon: "🥟" },
      { name: "Frozen Meat", slug: "frozen-meat-products", icon: "🥩" },
      { name: "Ice Cream", slug: "ice-cream", icon: "🍦" },
      { name: "Ready Meals", slug: "ready-meals", icon: "🍱" },
    ],
  },
  {
    name: "Canned & Packaged Food",
    slug: "canned-packaged-food",
    icon: "🥫",
    tag_line: "Long-lasting pantry essentials",
    subcategories: [
      { name: "Canned Vegetables", slug: "canned-vegetables", icon: "🥫" },
      { name: "Canned Fish", slug: "canned-fish", icon: "🐟" },
      { name: "Jam & Spreads", slug: "jam-spreads", icon: "🍯" },
      { name: "Soups & Broth", slug: "soups-broth", icon: "🍜" },
    ],
  },
  {
    name: "Household & Cleaning",
    slug: "household-cleaning",
    icon: "🧹",
    tag_line: "Keep your home spotless and fresh",
    subcategories: [
      { name: "Detergent", slug: "detergent", icon: "🧼" },
      { name: "Dishwashing", slug: "dishwashing", icon: "🍽️" },
      { name: "Surface Cleaner", slug: "surface-cleaner", icon: "🧴" },
      { name: "Trash Bags", slug: "trash-bags", icon: "🗑️" },
      { name: "Laundry", slug: "laundry", icon: "👕" },
    ],
  },
  {
    name: "Personal Care & Beauty",
    slug: "personal-care-beauty",
    icon: "🧴",
    tag_line: "Premium beauty and hygiene products",
    subcategories: [
      { name: "Shampoo & Conditioner", slug: "shampoo-conditioner", icon: "🧴" },
      { name: "Body Wash & Soap", slug: "body-wash-soap", icon: "🧼" },
      { name: "Oral Care", slug: "oral-care", icon: "🪥" },
      { name: "Skincare", slug: "skincare", icon: "✨" },
      { name: "Deodorants", slug: "deodorants", icon: "💪" },
      { name: "Shaving", slug: "shaving", icon: "🪒" },
    ],
  },
  {
    name: "Baby Products",
    slug: "baby-products",
    icon: "👶",
    tag_line: "Everything your little one needs",
    subcategories: [
      { name: "Diapers", slug: "diapers", icon: "👶" },
      { name: "Baby Food", slug: "baby-food", icon: "🍼" },
      { name: "Baby Care", slug: "baby-care", icon: "🧴" },
      { name: "Baby Formula", slug: "baby-formula", icon: "🍼" },
    ],
  },
  {
    name: "Pet Care",
    slug: "pet-care",
    icon: "🐾",
    tag_line: "Premium pet food and accessories",
    subcategories: [
      { name: "Dog Food", slug: "dog-food", icon: "🐕" },
      { name: "Cat Food", slug: "cat-food", icon: "🐈" },
      { name: "Pet Accessories", slug: "pet-accessories", icon: "🦴" },
    ],
  },
];

// ──────────── Sample Products ────────────
const products = [
  { name: "Al Ain Water 1.5L", brand: "Al Ain", size: "1.5 L", category_slug: "beverages", subcategory_slug: "water", tags: ["hydration", "water"], rating: 4.5 },
  { name: "Almarai Fresh Milk Full Fat 2L", brand: "Almarai", size: "2 L", category_slug: "dairy-eggs-cheese", subcategory_slug: "milk", tags: ["dairy", "milk", "full-fat"], rating: 4.7 },
  { name: "Almarai Fresh Milk Low Fat 2L", brand: "Almarai", size: "2 L", category_slug: "dairy-eggs-cheese", subcategory_slug: "milk", tags: ["dairy", "milk", "low-fat"], rating: 4.6 },
  { name: "Almarai Eggs 30 Pack", brand: "Almarai", size: "30 eggs", category_slug: "dairy-eggs-cheese", subcategory_slug: "eggs", tags: ["eggs", "fresh"], rating: 4.8 },
  { name: "Al Ain Fresh Milk 2L", brand: "Al Ain", size: "2 L", category_slug: "dairy-eggs-cheese", subcategory_slug: "milk", tags: ["dairy", "milk"], rating: 4.5 },
  { name: "Lulu Fresh Chicken Whole 1.2kg", brand: "Lulu", size: "1.2 kg", category_slug: "meat-seafood", subcategory_slug: "chicken", tags: ["chicken", "fresh"], rating: 4.6 },
  { name: "Nourish Basmati Rice 5kg", brand: "Nourish", size: "5 kg", category_slug: "rice-pasta-noodles", subcategory_slug: "rice", tags: ["rice", "basmati", "staple"], rating: 4.9 },
  { name: "Almarai Cheddar Cheese Sliced 200g", brand: "Almarai", size: "200 g", category_slug: "dairy-eggs-cheese", subcategory_slug: "cheese", tags: ["cheese", "sliced", "cheddar"], rating: 4.6 },
  { name: "Nabil Tomato Paste 400g", brand: "Nabil", size: "400 g", category_slug: "cooking-ingredients", subcategory_slug: "sauces-condiments", tags: ["tomato", "paste", "cooking"], rating: 4.7 },
  { name: "Nestle Pure Life Water 12x500ml", brand: "Nestle", size: "12 x 500 ml", category_slug: "beverages", subcategory_slug: "water", tags: ["water", "pack"], rating: 4.4 },
  { name: "Persil Universal Detergent 3L", brand: "Persil", size: "3 L", category_slug: "household-cleaning", subcategory_slug: "detergent", tags: ["laundry", "detergent", "cleaning"], rating: 4.8 },
  { name: "Oreo Original 153g", brand: "Oreo", size: "153 g", category_slug: "snacks-confectionery", subcategory_slug: "cookies-biscuits", tags: ["cookies", "biscuits", "snack"], rating: 4.5 },
  { name: "Lays Classic Salted Chips 170g", brand: "Lays", size: "170 g", category_slug: "snacks-confectionery", subcategory_slug: "chips-crisps", tags: ["chips", "crisps", "snack"], rating: 4.4 },
  { name: "Coca Cola 330ml Can 6 Pack", brand: "Coca Cola", size: "6 x 330 ml", category_slug: "beverages", subcategory_slug: "soft-drinks", tags: ["cola", "soft-drink", "pack"], rating: 4.6 },
  { name: "Dettol Antibacterial Soap 110g", brand: "Dettol", size: "110 g", category_slug: "personal-care-beauty", subcategory_slug: "body-wash-soap", tags: ["soap", "antibacterial", "hygiene"], rating: 4.7 },
  { name: "Huggies Diapers Size 4 (9-14kg) 24 Pack", brand: "Huggies", size: "24 diapers", category_slug: "baby-products", subcategory_slug: "diapers", tags: ["diapers", "baby"], rating: 4.8 },
  { name: "Pampers Premium Care Size 3 (6-10kg) 30 Pack", brand: "Pampers", size: "30 diapers", category_slug: "baby-products", subcategory_slug: "diapers", tags: ["diapers", "baby"], rating: 4.7 },
  { name: "Al Ain Juice Orange 1L", brand: "Al Ain", size: "1 L", category_slug: "beverages", subcategory_slug: "juices", tags: ["juice", "orange"], rating: 4.5 },
  { name: "Almarai Butter Unsalted 200g", brand: "Almarai", size: "200 g", category_slug: "dairy-eggs-cheese", subcategory_slug: "butter-cream", tags: ["butter", "unsalted"], rating: 4.6 },
  { name: "Lulu Basmati Rice 5kg", brand: "Lulu", size: "5 kg", category_slug: "rice-pasta-noodles", subcategory_slug: "rice", tags: ["rice", "basmati", "staple"], rating: 4.7 },
  { name: "Sauda Cheddar Cheese 400g", brand: "Sauda", size: "400 g", category_slug: "dairy-eggs-cheese", subcategory_slug: "cheese", tags: ["cheese", "cheddar"], rating: 4.4 },
  { name: "Sauda Mozzarella Cheese 400g", brand: "Sauda", size: "400 g", category_slug: "dairy-eggs-cheese", subcategory_slug: "cheese", tags: ["cheese", "mozzarella"], rating: 4.5 },
  { name: "Abu Kass White Bread 600g", brand: "Abu Kass", size: "600 g", category_slug: "bakery-pastries", subcategory_slug: "bread", tags: ["bread", "white", "bakery"], rating: 4.3 },
  { name: "Lusine Full Cream Milk 2L", brand: "Lusine", size: "2 L", category_slug: "dairy-eggs-cheese", subcategory_slug: "milk", tags: ["milk", "full-cream"], rating: 4.5 },
  { name: "Al Ain Fresh Milk 1L", brand: "Al Ain", size: "1 L", category_slug: "dairy-eggs-cheese", subcategory_slug: "milk", tags: ["milk", "fresh"], rating: 4.4 },
  { name: "Nestle Nido 1+ Growing Up Milk Powder 900g", brand: "Nestle", size: "900 g", category_slug: "baby-products", subcategory_slug: "baby-formula", tags: ["milk", "powder", "growing-up"], rating: 4.8 },
  { name: "Almarai Kiri Cheese Portions 24x20g", brand: "Almarai", size: "24 x 20 g", category_slug: "dairy-eggs-cheese", subcategory_slug: "cheese", tags: ["cheese", "portions"], rating: 4.7 },
  { name: "Almarai Zabadi Yoghurt 170g (6 Pack)", brand: "Almarai", size: "6 x 170 g", category_slug: "dairy-eggs-cheese", subcategory_slug: "yoghurt", tags: ["yoghurt", "pack"], rating: 4.6 },
  { name: "Al Ain Juice Mango 1L", brand: "Al Ain", size: "1 L", category_slug: "beverages", subcategory_slug: "juices", tags: ["juice", "mango"], rating: 4.5 },
  { name: "Nescafe Classic Coffee 100g", brand: "Nescafe", size: "100 g", category_slug: "beverages", subcategory_slug: "coffee", tags: ["coffee", "instant"], rating: 4.7 },
  { name: "Lipton Yellow Label Tea 100 Bags", brand: "Lipton", size: "100 bags", category_slug: "beverages", subcategory_slug: "tea", tags: ["tea", "black"], rating: 4.6 },
];

// ──────────── Sample Prices (AED) ────────────
const priceRanges: Record<string, { min: number; max: number }> = {
  "Al Ain Water 1.5L": { min: 3.0, max: 5.5 },
  "Almarai Fresh Milk Full Fat 2L": { min: 8.5, max: 13.0 },
  "Almarai Fresh Milk Low Fat 2L": { min: 8.5, max: 13.0 },
  "Almarai Eggs 30 Pack": { min: 13.0, max: 18.0 },
  "Al Ain Fresh Milk 2L": { min: 7.5, max: 11.0 },
  "Lulu Fresh Chicken Whole 1.2kg": { min: 14.0, max: 22.0 },
  "Nourish Basmati Rice 5kg": { min: 22.0, max: 32.0 },
  "Almarai Cheddar Cheese Sliced 200g": { min: 5.5, max: 8.0 },
  "Nabil Tomato Paste 400g": { min: 3.0, max: 5.0 },
  "Nestle Pure Life Water 12x500ml": { min: 10.0, max: 16.0 },
  "Persil Universal Detergent 3L": { min: 28.0, max: 42.0 },
  "Oreo Original 153g": { min: 5.0, max: 8.5 },
  "Lays Classic Salted Chips 170g": { min: 7.0, max: 10.0 },
  "Coca Cola 330ml Can 6 Pack": { min: 10.0, max: 15.0 },
  "Dettol Antibacterial Soap 110g": { min: 6.5, max: 9.0 },
  "Huggies Diapers Size 4 (9-14kg) 24 Pack": { min: 35.0, max: 52.0 },
  "Pampers Premium Care Size 3 (6-10kg) 30 Pack": { min: 38.0, max: 55.0 },
  "Al Ain Juice Orange 1L": { min: 5.0, max: 8.0 },
  "Almarai Butter Unsalted 200g": { min: 6.0, max: 9.0 },
  "Lulu Basmati Rice 5kg": { min: 20.0, max: 28.0 },
  "Sauda Cheddar Cheese 400g": { min: 10.0, max: 15.0 },
  "Sauda Mozzarella Cheese 400g": { min: 12.0, max: 18.0 },
  "Abu Kass White Bread 600g": { min: 2.5, max: 4.5 },
  "Lusine Full Cream Milk 2L": { min: 7.0, max: 10.5 },
  "Al Ain Fresh Milk 1L": { min: 4.0, max: 6.5 },
  "Nestle Nido 1+ Growing Up Milk Powder 900g": { min: 58.0, max: 78.0 },
  "Almarai Kiri Cheese Portions 24x20g": { min: 14.0, max: 20.0 },
  "Almarai Zabadi Yoghurt 170g (6 Pack)": { min: 6.5, max: 10.0 },
  "Al Ain Juice Mango 1L": { min: 5.0, max: 8.0 },
  "Nescafe Classic Coffee 100g": { min: 15.0, max: 22.0 },
  "Lipton Yellow Label Tea 100 Bags": { min: 14.0, max: 20.0 },
};

// ──────────── Helpers ────────────
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function randomBetween(rand: () => number, min: number, max: number, decimals = 2): number {
  return parseFloat((rand() * (max - min) + min).toFixed(decimals));
}

async function upsert(supabase: any, table: string, data: any[], onConflict?: string) {
  const batchSize = 500;
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    let query = supabase.from(table).upsert(batch, { onConflict });
    const { error } = await query;
    if (error) {
      console.error(`  Error upserting ${table} batch ${i / batchSize + 1}:`, error.message);
    } else {
      console.log(`  ✓ ${table}: ${batch.length} rows (batch ${i / batchSize + 1})`);
    }
  }
}

async function main() {
  console.log("🗑️  Clearing existing data...");
  await supabase.from("product_prices").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("products").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("subcategories").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("categories").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("branches").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("brands").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("emirates").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  // 1. Emirates
  console.log("\n📍 Seeding emirates...");
  const { data: emirateRows } = await supabase.from("emirates").upsert(emirates.map(e => ({ ...e })), { onConflict: "name" }).select("id, name");
  const emirateMap = new Map(emirateRows.map((e: any) => [e.name, e.id]));
  console.log(`  ✓ ${emirateRows.length} emirates`);

  // 2. Brands
  console.log("\n🏪 Seeding brands...");
  const { data: brandRows } = await supabase.from("brands").upsert(brands.map(b => ({ ...b })), { onConflict: "slug" }).select("id, slug");
  const brandMap = new Map(brandRows.map((b: any) => [b.slug, b.id]));
  console.log(`  ✓ ${brandRows.length} brands`);

  // 3. Branches
  console.log("\n📍 Seeding branches...");
  const branchRows: any[] = [];
  for (const [brandSlug, emiratesObj] of Object.entries(branchData)) {
    const brandId = brandMap.get(brandSlug);
    if (!brandId) continue;
    for (const [emirateName, areas] of Object.entries(emiratesObj)) {
      const emirateId = emirateMap.get(emirateName);
      if (!emirateId) continue;
      for (const area of areas) {
        branchRows.push({
          branch_id: `${brandSlug}-${emirateName.toLowerCase().replace(/ /g, "-")}-${area.area.toLowerCase().replace(/ /g, "-")}`,
          brand_id: brandId,
          emirate_id: emirateId,
          name: `${brandSlug.charAt(0).toUpperCase() + brandSlug.slice(1)} - ${area.area}`,
          area: area.area,
          lat: area.lat,
          lng: area.lng,
        });
      }
    }
  }
  await upsert(supabase, "branches", branchRows, "branch_id");

  // 4. Categories + Subcategories
  console.log("\n📂 Seeding categories...");
  const allCategories = categories.map(c => ({
    name: c.name,
    slug: c.slug,
    icon: c.icon,
    tag_line: c.tag_line,
    product_count: 0,
  }));
  await upsert(supabase, "categories", allCategories, "slug");

  const { data: catRows } = await supabase.from("categories").select("id, slug");
  const catMap = new Map(catRows.map((c: any) => [c.slug, c.id]));

  console.log("\n📂 Seeding subcategories...");
  const subRows: any[] = [];
  for (const cat of categories) {
    const catId = catMap.get(cat.slug);
    if (!catId) continue;
    for (const sub of cat.subcategories) {
      subRows.push({
        category_id: catId,
        name: sub.name,
        slug: sub.slug,
        icon: sub.icon,
        product_count: 0,
      });
    }
  }
  await upsert(supabase, "subcategories", subRows, "category_id, slug");

  const { data: subRows2 } = await supabase.from("subcategories").select("id, slug");
  const subMap = new Map(subRows2.map((s: any) => [s.slug, s.id]));

  // 5. Products
  console.log("\n📦 Seeding products...");
  const productRows = products.map((p, idx) => ({
    name: p.name,
    brand: p.brand,
    size: p.size,
    category_id: catMap.get(p.category_slug) || null,
    subcategory_id: subMap.get(p.subcategory_slug) || null,
    tags: p.tags,
    rating: p.rating,
    review_count: Math.floor(p.rating * 50),
  }));
  await upsert(supabase, "products", productRows, "name");

  const { data: productRows2 } = await supabase.from("products").select("id, name");
  const prodMap = new Map(productRows2.map((p: any) => [p.name, p.id]));

  const { data: allBranchRows } = await supabase.from("branches").select("id, branch_id");
  const branchIdMap = new Map(allBranchRows.map((b: any) => [b.branch_id, b.id]));

  // 6. Prices
  console.log("\n💰 Seeding prices...");
  const rand = seededRandom(42);
  const priceRows: any[] = [];
  for (const prod of products) {
    const productId = prodMap.get(prod.name);
    if (!productId) continue;
    const range = priceRanges[prod.name] || { min: 5.0, max: 15.0 };

    for (const [branchBid, branchUuid] of branchIdMap.entries()) {
      const price = randomBetween(rand, range.min, range.max);
      const originalPrice = parseFloat((price * randomBetween(rand, 1.05, 1.25)).toFixed(2));
      priceRows.push({
        product_id: productId,
        branch_id: branchUuid,
        price,
        original_price: originalPrice,
        in_stock: rand() > 0.1,
      });
    }
  }
  await upsert(supabase, "product_prices", priceRows, "product_id, branch_id");

  // 7. Update product counts
  console.log("\n📊 Updating product counts...");
  for (const cat of catRows) {
    const { count } = await supabase.from("products").select("*", { count: "exact", head: true }).eq("category_id", cat.id);
    await supabase.from("categories").update({ product_count: count || 0 }).eq("id", cat.id);
  }
  for (const sub of subRows2) {
    const { count } = await supabase.from("products").select("*", { count: "exact", head: true }).eq("subcategory_id", sub.id);
    await supabase.from("subcategories").update({ product_count: count || 0 }).eq("id", sub.id);
  }
  console.log("  ✓ Product counts updated");

  console.log("\n✅ Seeding complete!");
  console.log(`   ${emirateRows.length} emirates, ${brandRows.length} brands, ${branchRows.length} branches`);
  console.log(`   ${catRows.length} categories, ${subRows2.length} subcategories`);
  console.log(`   ${productRows.length} products, ${priceRows.length} prices`);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
