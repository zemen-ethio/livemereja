export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  tagLine: string;
  productCount: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  tagLine: string;
  productCount: number;
  subCategories: SubCategory[];
}

export const categories: CategoryItem[] = [
  {
    id: 'fruits-vegetables',
    name: 'Fruits & Vegetables',
    slug: 'fruits-vegetables',
    icon: '🥬',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80',
    tagLine: 'Fresh fruits & vegetables',
    productCount: 856,
    subCategories: [
      { id: 'fresh-fruits', name: 'Fresh Fruits', slug: 'fresh-fruits', icon: '🍎', tagLine: 'Apples, bananas, mangoes & more', productCount: 312 },
      { id: 'fresh-vegetables', name: 'Fresh Vegetables', slug: 'fresh-vegetables', icon: '🥦', tagLine: 'Tomatoes, cucumbers, peppers & more', productCount: 298 },
      { id: 'salad-mixes', name: 'Salad & Mixes', slug: 'salad-mixes', icon: '🥗', tagLine: 'Pre-washed salads & herb mixes', productCount: 89 },
      { id: 'organic-produce', name: 'Organic Produce', slug: 'organic-produce', icon: '🌱', tagLine: 'Certified organic fruits & veg', productCount: 156 },
    ],
  },
  {
    id: 'meat-seafood',
    name: 'Meat & Seafood',
    slug: 'meat-seafood',
    icon: '🥩',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&q=80',
    tagLine: 'Chicken, lamb, fish & more',
    productCount: 645,
    subCategories: [
      { id: 'fresh-chicken', name: 'Fresh Chicken', slug: 'fresh-chicken', icon: '🍗', tagLine: 'Whole chicken, breasts, thighs', productCount: 134 },
      { id: 'red-meat', name: 'Red Meat', slug: 'red-meat', icon: '🥩', tagLine: 'Beef, lamb, goat & veal', productCount: 189 },
      { id: 'seafood', name: 'Seafood', slug: 'seafood', icon: '🐟', tagLine: 'Fish, shrimp, crab & more', productCount: 156 },
      { id: 'processed-meat', name: 'Processed Meat', slug: 'processed-meat', icon: '🥓', tagLine: 'Sausages, deli meat, bacon', productCount: 112 },
      { id: 'frozen-meat', name: 'Frozen Meat', slug: 'frozen-meat', icon: '🧊', tagLine: 'Frozen chicken, beef & lamb', productCount: 54 },
    ],
  },
  {
    id: 'dairy-eggs',
    name: 'Dairy, Chilled & Eggs',
    slug: 'dairy-chilled-eggs',
    icon: '🥛',
    image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&q=80',
    tagLine: 'Cheese, milk, eggs & more',
    productCount: 578,
    subCategories: [
      { id: 'fresh-milk', name: 'Fresh Milk', slug: 'fresh-milk', icon: '🥛', tagLine: 'Full cream, low fat, skimmed', productCount: 145 },
      { id: 'yogurt', name: 'Yogurt', slug: 'yogurt', icon: '🫙', tagLine: 'Plain, flavoured, Greek style', productCount: 167 },
      { id: 'cheese', name: 'Cheese', slug: 'cheese', icon: '🧀', tagLine: 'Cheddar, mozzarella, halloumi', productCount: 134 },
      { id: 'eggs', name: 'Eggs', slug: 'eggs', icon: '🥚', tagLine: 'Fresh eggs, free range', productCount: 56 },
      { id: 'butter-cream', name: 'Butter & Cream', slug: 'butter-cream', icon: '🧈', tagLine: 'Butter, whipping cream, cooking cream', productCount: 76 },
    ],
  },
  {
    id: 'frozen',
    name: 'Frozen',
    slug: 'frozen',
    icon: '🧊',
    image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=400&q=80',
    tagLine: 'Ice cream, frozen veg & more',
    productCount: 432,
    subCategories: [
      { id: 'ice-cream', name: 'Ice Cream', slug: 'ice-cream', icon: '🍦', tagLine: 'Tubs, cones, bars & sticks', productCount: 156 },
      { id: 'frozen-vegetables', name: 'Frozen Vegetables', slug: 'frozen-vegetables', icon: '🥦', tagLine: 'Peas, corn, mixed veg', productCount: 98 },
      { id: 'frozen-snacks', name: 'Frozen Snacks', slug: 'frozen-snacks', icon: '🥟', tagLine: 'Spring rolls, samosa, nuggets', productCount: 112 },
      { id: 'frozen-seafood', name: 'Frozen Seafood', slug: 'frozen-seafood', icon: '🦐', tagLine: 'Shrimp, fish fillets, squid', productCount: 66 },
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    slug: 'drinks',
    icon: '🥤',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80',
    tagLine: 'Water, juice, soft drinks & more',
    productCount: 867,
    subCategories: [
      { id: 'water', name: 'Water', slug: 'water', icon: '💧', tagLine: 'Bottled water, sparkling', productCount: 134 },
      { id: 'soft-drinks', name: 'Soft Drinks', slug: 'soft-drinks', icon: '🥤', tagLine: 'Coca-Cola, Pepsi, 7Up & more', productCount: 189 },
      { id: 'juices', name: 'Juices & Nectars', slug: 'juices', icon: '🧃', tagLine: 'Fresh juice, fruit drinks', productCount: 156 },
      { id: 'tea-coffee', name: 'Tea & Coffee', slug: 'tea-coffee', icon: '☕', tagLine: 'Instant coffee, tea bags, loose tea', productCount: 234 },
      { id: 'energy-drinks', name: 'Energy Drinks', slug: 'energy-drinks', icon: '⚡', tagLine: 'Red Bull, Monster & more', productCount: 67 },
      { id: 'dairy-drinks', name: 'Dairy Drinks', slug: 'dairy-drinks', icon: '🥛', tagLine: 'Laban, flavoured milk, ayran', productCount: 87 },
    ],
  },
  {
    id: 'rice-noodles-cooking',
    name: 'Rice, Noodles & Cooking',
    slug: 'rice-noodles-cooking',
    icon: '🍚',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
    tagLine: 'Rice, pasta, oil & seasonings',
    productCount: 1245,
    subCategories: [
      { id: 'rice', name: 'Rice', slug: 'rice', icon: '🍚', tagLine: 'Basmati, jasmine, long grain', productCount: 189 },
      { id: 'pasta-noodles', name: 'Pasta & Noodles', slug: 'pasta-noodles', icon: '🍝', tagLine: 'Spaghetti, penne, instant noodles', productCount: 234 },
      { id: 'cooking-oil', name: 'Cooking Oil', slug: 'cooking-oil', icon: '🫒', tagLine: 'Olive, sunflower, vegetable oil', productCount: 98 },
      { id: 'spices-seasonings', name: 'Spices & Seasonings', slug: 'spices-seasonings', icon: '🧂', tagLine: 'Salt, pepper, cumin, cardamom', productCount: 312 },
      { id: 'canned-food', name: 'Canned Food', slug: 'canned-food', icon: '🥫', tagLine: 'Beans, tomatoes, tuna & more', productCount: 187 },
      { id: 'sauces-condiments', name: 'Sauces & Condiments', slug: 'sauces-condiments', icon: '🫙', tagLine: 'Ketchup, mayo, soy sauce', productCount: 225 },
    ],
  },
  {
    id: 'snacks-confectionery',
    name: 'Snacks & Confectionery',
    slug: 'snacks-confectionery',
    icon: '🍿',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80',
    tagLine: 'Chips, biscuits, chocolates & more',
    productCount: 654,
    subCategories: [
      { id: 'chips-crisps', name: 'Chips & Crisps', slug: 'chips-crisps', icon: '🍟', tagLine: 'Lays, Doritos, Pringles', productCount: 156 },
      { id: 'biscuits', name: 'Biscuits & Cookies', slug: 'biscuits', icon: '🍪', tagLine: 'Oreo, Lotus, Marie biscuits', productCount: 189 },
      { id: 'chocolate', name: 'Chocolate', slug: 'chocolate', icon: '🍫', tagLine: 'Cadbury, KitKat, Galaxy', productCount: 134 },
      { id: 'nuts-dried-fruits', name: 'Nuts & Dried Fruits', slug: 'nuts-dried-fruits', icon: '🥜', tagLine: 'Almonds, cashews, dates', productCount: 98 },
      { id: 'candy-sweets', name: 'Candy & Sweets', slug: 'candy-sweets', icon: '🍬', tagLine: 'Haribo, Mentos, Skittles', productCount: 77 },
    ],
  },
  {
    id: 'bakery',
    name: 'Bakery & Bread',
    slug: 'bakery-bread',
    icon: '🍞',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
    tagLine: 'Bread, pastries & bakery items',
    productCount: 345,
    subCategories: [
      { id: 'bread', name: 'Bread', slug: 'bread', icon: '🍞', tagLine: 'White, wholemeal, pita, naan', productCount: 134 },
      { id: 'croissants-pastries', name: 'Croissants & Pastries', slug: 'croissants-pastries', icon: '🥐', tagLine: 'Croissants, muffins, Danish', productCount: 78 },
      { id: 'tortilla-wraps', name: 'Tortilla & Wraps', slug: 'tortilla-wraps', icon: '🫓', tagLine: 'Tortilla, pita, lavash', productCount: 67 },
      { id: 'cakes', name: 'Cakes & Desserts', slug: 'cakes', icon: '🎂', tagLine: 'Cupcakes, brownies, tarts', productCount: 66 },
    ],
  },
  {
    id: 'household',
    name: 'Household',
    slug: 'household',
    icon: '🧹',
    image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&q=80',
    tagLine: 'Cleaning, kitchen & laundry',
    productCount: 1523,
    subCategories: [
      { id: 'laundry', name: 'Laundry', slug: 'laundry', icon: '👕', tagLine: 'Detergent, softener, stain remover', productCount: 234 },
      { id: 'cleaning', name: 'Cleaning', slug: 'cleaning', icon: '🧴', tagLine: 'Floor cleaner, disinfectant, bleach', productCount: 198 },
      { id: 'kitchen', name: 'Kitchen', slug: 'kitchen', icon: '🍽️', tagLine: 'Dishwash, sponges, foil', productCount: 156 },
      { id: 'tissues-paper', name: 'Tissues & Paper', slug: 'tissues-paper', icon: '🧻', tagLine: 'Kitchen roll, toilet paper, tissues', productCount: 134 },
      { id: 'trash-bags', name: 'Trash Bags', slug: 'trash-bags', icon: '🗑️', tagLine: 'Bin liners, garbage bags', productCount: 67 },
      { id: 'air-fresheners', name: 'Air Fresheners', slug: 'air-fresheners', icon: '🌸', tagLine: 'Sprays, diffusers, candles', productCount: 89 },
    ],
  },
  {
    id: 'beauty-personal-care',
    name: 'Beauty & Personal Care',
    slug: 'beauty-personal-care',
    icon: '🧴',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
    tagLine: 'Bath, hair care & skincare',
    productCount: 892,
    subCategories: [
      { id: 'oral-care', name: 'Oral Care', slug: 'oral-care', icon: ' toothpaste', tagLine: 'Toothpaste, mouthwash, toothbrush', productCount: 156 },
      { id: 'hair-care', name: 'Hair Care', slug: 'hair-care', icon: '💇', tagLine: 'Shampoo, conditioner, oil', productCount: 198 },
      { id: 'skin-care', name: 'Skin Care', slug: 'skin-care', icon: '✨', tagLine: 'Moisturiser, sunscreen, cleanser', productCount: 234 },
      { id: 'body-wash', name: 'Body Wash & Soap', slug: 'body-wash', icon: '🧼', tagLine: 'Shower gel, bar soap, hand wash', productCount: 167 },
      { id: 'deodorant', name: 'Deodorant', slug: 'deodorant', icon: '💪', tagLine: 'Spray, roll-on, stick', productCount: 89 },
      { id: 'shaving', name: 'Shaving & Grooming', slug: 'shaving', icon: '🪒', tagLine: 'Razors, shaving cream, aftershave', productCount: 48 },
    ],
  },
  {
    id: 'health-wellness',
    name: 'Health & Wellness',
    slug: 'health-wellness',
    icon: '💊',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
    tagLine: 'Vitamins, supplements & more',
    productCount: 456,
    subCategories: [
      { id: 'vitamins', name: 'Vitamins & Supplements', slug: 'vitamins', icon: '💊', tagLine: 'Multivitamin, Vitamin C, Omega', productCount: 198 },
      { id: 'first-aid', name: 'First Aid', slug: 'first-aid', icon: '🩹', tagLine: 'Plasters, pain relief, antiseptic', productCount: 112 },
      { id: 'baby-care', name: 'Baby Care', slug: 'baby-care', icon: '👶', tagLine: 'Diapers, baby food, wipes', productCount: 146 },
    ],
  },
  {
    id: 'baby-child-toys',
    name: 'Baby, Child & Toys',
    slug: 'baby-child-toys',
    icon: '🧸',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=80',
    tagLine: 'Diapers, baby food & toys',
    productCount: 534,
    subCategories: [
      { id: 'diapers', name: 'Diapers & Wipes', slug: 'diapers', icon: '👶', tagLine: 'Huggies, Pampers, drypers', productCount: 134 },
      { id: 'baby-food', name: 'Baby Food', slug: 'baby-food', icon: '🍼', tagLine: 'Formula, cereals, puree', productCount: 167 },
      { id: 'toys', name: 'Toys & Games', slug: 'toys', icon: '🎲', tagLine: 'Board games, puzzles, figures', productCount: 233 },
    ],
  },
  {
    id: 'halal',
    name: 'Halal',
    slug: 'halal',
    icon: '🕌',
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80',
    tagLine: 'Halal food & drinks',
    productCount: 2707,
    subCategories: [
      { id: 'halal-meat', name: 'Halal Meat', slug: 'halal-meat', icon: '🥩', tagLine: 'Halal certified chicken, beef, lamb', productCount: 456 },
      { id: 'halal-snacks', name: 'Halal Snacks', slug: 'halal-snacks', icon: '🍿', tagLine: 'Halal certified snacks & treats', productCount: 234 },
      { id: 'halal-canned', name: 'Halal Canned Food', slug: 'halal-canned', icon: '🥫', tagLine: 'Halal canned meat, beans, soups', productCount: 189 },
    ],
  },
  {
    id: 'organic',
    name: 'Organic',
    slug: 'organic',
    icon: '🌱',
    image: 'https://images.unsplash.com/photo-1506617420156-8e4536971650?w=400&q=80',
    tagLine: 'Organic food & drinks',
    productCount: 265,
    subCategories: [
      { id: 'organic-dairy', name: 'Organic Dairy', slug: 'organic-dairy', icon: '🥛', tagLine: 'Organic milk, yogurt, cheese', productCount: 67 },
      { id: 'organic-produce', name: 'Organic Produce', slug: 'organic-produce-2', icon: '🥬', tagLine: 'Organic fruits & vegetables', productCount: 89 },
      { id: 'organic-pantry', name: 'Organic Pantry', slug: 'organic-pantry', icon: '🫙', tagLine: 'Organic rice, pasta, oil', productCount: 109 },
    ],
  },
];

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getSubCategoryBySlug(categorySlug: string, subSlug: string): SubCategory | undefined {
  const cat = getCategoryBySlug(categorySlug);
  return cat?.subCategories.find((s) => s.slug === subSlug);
}

export function getTotalProducts(): number {
  return categories.reduce((sum, c) => sum + c.productCount, 0);
}
