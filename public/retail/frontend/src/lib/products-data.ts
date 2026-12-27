export interface ProductPrice {
  store: string;
  location: string;
  emirate: string;
  price: number;
  originalPrice: number | null;
  inStock: boolean;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  size: string;
  categorySlug: string;
  subCategorySlug: string;
  image: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  prices: ProductPrice[];
}

export const products: Product[] = [
  // Fruits & Vegetables
  { id: 1, name: 'Kenyan Avocado', brand: 'Fresh', size: '1 pc', categorySlug: 'fruits-vegetables', subCategorySlug: 'fresh-fruits', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300&q=80', rating: 4.5, reviewCount: 234, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 4.10, originalPrice: 5.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 3.95, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 5.20, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 4.00, originalPrice: null, inStock: true },
    { store: 'Al Raya', location: 'Al Majaz', emirate: 'Sharjah', price: 3.85, originalPrice: null, inStock: true },
  ]},
  { id: 2, name: 'Red Apple (Royal Gala)', brand: 'Fresh', size: '1 kg', categorySlug: 'fruits-vegetables', subCategorySlug: 'fresh-fruits', image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300&q=80', rating: 4.3, reviewCount: 189, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 8.90, originalPrice: 10.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 7.95, originalPrice: 8.90, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 9.75, originalPrice: null, inStock: true },
    { store: 'Choithrams', location: 'Deira', emirate: 'Dubai', price: 8.50, originalPrice: null, inStock: true },
  ]},
  { id: 3, name: 'Fresh Banana', brand: 'Fresh', size: '1 bunch', categorySlug: 'fruits-vegetables', subCategorySlug: 'fresh-fruits', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80', rating: 4.6, reviewCount: 312, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 3.50, originalPrice: null, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 2.95, originalPrice: 3.50, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 3.25, originalPrice: null, inStock: true },
  ]},
  { id: 4, name: 'Tomato', brand: 'Fresh', size: '1 kg', categorySlug: 'fruits-vegetables', subCategorySlug: 'fresh-vegetables', image: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=300&q=80', rating: 4.4, reviewCount: 267, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 5.50, originalPrice: 6.90, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 4.95, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 6.25, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 5.00, originalPrice: null, inStock: true },
    { store: 'Al Raya', location: 'Al Majaz', emirate: 'Sharjah', price: 4.75, originalPrice: null, inStock: true },
  ]},
  { id: 5, name: 'Cucumber', brand: 'Fresh', size: '1 kg', categorySlug: 'fruits-vegetables', subCategorySlug: 'fresh-vegetables', image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=300&q=80', rating: 4.2, reviewCount: 156, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 4.25, originalPrice: null, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 3.90, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 3.75, originalPrice: null, inStock: true },
  ]},
  { id: 6, name: 'Organic Banana', brand: 'Farm Fresh', size: '1 kg', categorySlug: 'fruits-vegetables', subCategorySlug: 'organic-produce', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80', rating: 4.7, reviewCount: 98, tags: ['Halal', 'Organic'], prices: [
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 8.50, originalPrice: null, inStock: true },
    { store: 'Choithrams', location: 'Deira', emirate: 'Dubai', price: 7.95, originalPrice: null, inStock: true },
  ]},

  // Dairy, Chilled & Eggs
  { id: 10, name: 'Almarai Full Cream Milk', brand: 'Almarai', size: '2 L', categorySlug: 'dairy-chilled-eggs', subCategorySlug: 'fresh-milk', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&q=80', rating: 4.6, reviewCount: 892, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 11.20, originalPrice: 13.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 10.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 9.30, originalPrice: null, inStock: true },
    { store: 'Choithrams', location: 'Deira', emirate: 'Dubai', price: 11.95, originalPrice: null, inStock: true },
    { store: 'Al Raya', location: 'Al Majaz', emirate: 'Sharjah', price: 10.80, originalPrice: null, inStock: true },
  ]},
  { id: 11, name: 'Almarai Low Fat Milk', brand: 'Almarai', size: '2 L', categorySlug: 'dairy-chilled-eggs', subCategorySlug: 'fresh-milk', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&q=80', rating: 4.5, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 10.90, originalPrice: 12.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 9.75, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 9.10, originalPrice: null, inStock: true },
  ]},
  { id: 12, name: 'Almarai Fresh Yoghurt', brand: 'Almarai', size: '650 g', categorySlug: 'dairy-chilled-eggs', subCategorySlug: 'yogurt', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&q=80', rating: 4.4, reviewCount: 345, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 6.50, originalPrice: null, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 5.95, originalPrice: 6.50, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 5.75, originalPrice: null, inStock: true },
  ]},
  { id: 13, name: 'Philadelphia Cream Cheese', brand: 'Philadelphia', size: '500 g', categorySlug: 'dairy-chilled-eggs', subCategorySlug: 'cheese', image: 'https://images.unsplash.com/photo-1634487359989-3e8c1f5e0e15?w=300&q=80', rating: 4.7, reviewCount: 456, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 14.90, originalPrice: 17.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 13.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 15.25, originalPrice: null, inStock: true },
  ]},
  { id: 14, name: 'Fresh Eggs (Brown)', brand: 'Al Ain', size: '30 pcs', categorySlug: 'dairy-chilled-eggs', subCategorySlug: 'eggs', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&q=80', rating: 4.3, reviewCount: 678, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 18.90, originalPrice: 22.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 16.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 17.25, originalPrice: null, inStock: true },
    { store: 'Al Raya', location: 'Al Majaz', emirate: 'Sharjah', price: 16.00, originalPrice: null, inStock: true },
  ]},
  { id: 15, name: 'Lurpak Butter', brand: 'Lurpak', size: '200 g', categorySlug: 'dairy-chilled-eggs', subCategorySlug: 'butter-cream', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&q=80', rating: 4.8, reviewCount: 312, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 11.90, originalPrice: null, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 10.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 12.75, originalPrice: null, inStock: true },
  ]},

  // Meat & Seafood
  { id: 20, name: 'Whole Chicken (Fresh)', brand: 'Al Ain', size: '1.2 kg', categorySlug: 'meat-seafood', subCategorySlug: 'fresh-chicken', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=300&q=80', rating: 4.4, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 16.50, originalPrice: 19.90, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 14.90, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 15.50, originalPrice: null, inStock: true },
  ]},
  { id: 21, name: 'Beef Mince (Lean)', brand: 'Al Ain', size: '500 g', categorySlug: 'meat-seafood', subCategorySlug: 'red-meat', image: 'https://images.unsplash.com/photo-1602470591798-945e0e847348?w=300&q=80', rating: 4.3, reviewCount: 345, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 19.90, originalPrice: 24.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 17.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 22.00, originalPrice: null, inStock: true },
  ]},
  { id: 22, name: 'Fresh Salmon Fillet', brand: 'Norsea', size: '300 g', categorySlug: 'meat-seafood', subCategorySlug: 'seafood', image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=300&q=80', rating: 4.5, reviewCount: 234, tags: [], prices: [
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 32.50, originalPrice: 38.00, inStock: true },
    { store: 'Choithrams', location: 'Deira', emirate: 'Dubai', price: 29.90, originalPrice: null, inStock: true },
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 34.00, originalPrice: null, inStock: true },
  ]},

  // Drinks
  { id: 30, name: 'Al Ain Water', brand: 'Al Ain', size: '12 x 500 ml', categorySlug: 'drinks', subCategorySlug: 'water', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&q=80', rating: 4.2, reviewCount: 892, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 10.50, originalPrice: 13.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 9.25, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 9.50, originalPrice: null, inStock: true },
    { store: 'Al Raya', location: 'Al Majaz', emirate: 'Sharjah', price: 9.00, originalPrice: null, inStock: true },
  ]},
  { id: 31, name: 'Coca-Cola', brand: 'Coca-Cola', size: '6 x 330 ml', categorySlug: 'drinks', subCategorySlug: 'soft-drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300&q=80', rating: 4.5, reviewCount: 1234, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 11.50, originalPrice: 14.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 10.25, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 10.50, originalPrice: null, inStock: true },
  ]},
  { id: 32, name: 'Almarai Fresh Juice (Mango)', brand: 'Almarai', size: '1 L', categorySlug: 'drinks', subCategorySlug: 'juices', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&q=80', rating: 4.4, reviewCount: 456, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 7.90, originalPrice: 9.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 6.95, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 7.25, originalPrice: null, inStock: true },
  ]},
  { id: 33, name: 'Nescafe Classic', brand: 'Nescafe', size: '100 g', categorySlug: 'drinks', subCategorySlug: 'tea-coffee', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&q=80', rating: 4.6, reviewCount: 789, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 22.90, originalPrice: 26.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 20.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 24.25, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 21.00, originalPrice: null, inStock: true },
  ]},
  { id: 34, name: 'Lipton Yellow Label Tea', brand: 'Lipton', size: '100 bags', categorySlug: 'drinks', subCategorySlug: 'tea-coffee', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&q=80', rating: 4.5, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 14.50, originalPrice: 17.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 12.90, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 13.50, originalPrice: null, inStock: true },
  ]},

  // Rice, Noodles & Cooking
  { id: 40, name: 'Basmati Rice (Long Grain)', brand: 'Daawat', size: '5 kg', categorySlug: 'rice-noodles-cooking', subCategorySlug: 'rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&q=80', rating: 4.7, reviewCount: 1456, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 28.90, originalPrice: 34.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 25.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 26.75, originalPrice: null, inStock: true },
    { store: 'Al Raya', location: 'Al Majaz', emirate: 'Sharjah', price: 24.90, originalPrice: null, inStock: true },
  ]},
  { id: 41, name: 'Maggi Noodles (Chicken)', brand: 'Maggi', size: '5 x 70 g', categorySlug: 'rice-noodles-cooking', subCategorySlug: 'pasta-noodles', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&q=80', rating: 4.3, reviewCount: 678, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 5.50, originalPrice: 6.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 4.95, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 5.00, originalPrice: null, inStock: true },
  ]},
  { id: 42, name: 'Afia Sunflower Oil', brand: 'Afia', size: '1.5 L', categorySlug: 'rice-noodles-cooking', subCategorySlug: 'cooking-oil', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&q=80', rating: 4.4, reviewCount: 345, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 12.90, originalPrice: 15.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 11.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 12.00, originalPrice: null, inStock: true },
  ]},
  { id: 43, name: 'Himalayan Pink Salt', brand: 'Bragg', size: '500 g', categorySlug: 'rice-noodles-cooking', subCategorySlug: 'spices-seasonings', image: 'https://images.unsplash.com/photo-1518110925495-5fe2c8e5be83?w=300&q=80', rating: 4.6, reviewCount: 234, tags: ['Halal'], prices: [
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 12.50, originalPrice: null, inStock: true },
    { store: 'Choithrams', location: 'Deira', emirate: 'Dubai', price: 11.90, originalPrice: null, inStock: true },
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 13.25, originalPrice: 15.00, inStock: true },
  ]},
  { id: 44, name: 'Luna Canned Tuna', brand: 'Luna', size: '3 x 185 g', categorySlug: 'rice-noodles-cooking', subCategorySlug: 'canned-food', image: 'https://images.unsplash.com/photo-1534483509719-8c9e4b528d3f?w=300&q=80', rating: 4.3, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 12.90, originalPrice: 15.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 11.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 11.90, originalPrice: null, inStock: true },
  ]},
  { id: 45, name: 'Heinz Tomato Ketchup', brand: 'Heinz', size: '910 g', categorySlug: 'rice-noodles-cooking', subCategorySlug: 'sauces-condiments', image: 'https://images.unsplash.com/photo-1572818850343-f0e982f714fa?w=300&q=80', rating: 4.5, reviewCount: 892, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 13.90, originalPrice: 16.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 12.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 14.75, originalPrice: null, inStock: true },
  ]},

  // Snacks & Confectionery
  { id: 50, name: "Lay's Classic Salted Chips", brand: "Lay's", size: '170 g', categorySlug: 'snacks-confectionery', subCategorySlug: 'chips-crisps', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&q=80', rating: 4.4, reviewCount: 678, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 6.50, originalPrice: 8.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 5.95, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 6.00, originalPrice: null, inStock: true },
  ]},
  { id: 51, name: 'Oreo Original', brand: 'Oreo', size: '432 g', categorySlug: 'snacks-confectionery', subCategorySlug: 'biscuits', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&q=80', rating: 4.6, reviewCount: 892, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 12.90, originalPrice: 15.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 11.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 13.75, originalPrice: null, inStock: true },
  ]},
  { id: 52, name: 'Cadbury Dairy Milk', brand: 'Cadbury', size: '160 g', categorySlug: 'snacks-confectionery', subCategorySlug: 'chocolate', image: 'https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=300&q=80', rating: 4.7, reviewCount: 1234, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 9.90, originalPrice: 12.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 8.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 8.75, originalPrice: null, inStock: true },
  ]},
  { id: 53, name: 'Almonds (Roasted)', brand: 'Kirkland', size: '500 g', categorySlug: 'snacks-confectionery', subCategorySlug: 'nuts-dried-fruits', image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=300&q=80', rating: 4.5, reviewCount: 456, tags: ['Halal'], prices: [
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 24.90, originalPrice: 29.50, inStock: true },
    { store: 'Choithrams', location: 'Deira', emirate: 'Dubai', price: 22.50, originalPrice: null, inStock: true },
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 26.00, originalPrice: null, inStock: true },
  ]},

  // Household
  { id: 60, name: 'Tide Liquid Detergent', brand: 'Tide', size: '3 L', categorySlug: 'household', subCategorySlug: 'laundry', image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=300&q=80', rating: 4.5, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 34.90, originalPrice: 42.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 31.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 32.75, originalPrice: null, inStock: true },
  ]},
  { id: 61, name: 'Dettol Disinfectant', brand: 'Dettol', size: '500 ml', categorySlug: 'household', subCategorySlug: 'cleaning', image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=300&q=80', rating: 4.6, reviewCount: 345, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 14.90, originalPrice: 17.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 13.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 15.25, originalPrice: null, inStock: true },
  ]},
  { id: 62, name: 'Fairy Dishwashing Liquid', brand: 'Fairy', size: '1 L', categorySlug: 'household', subCategorySlug: 'kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80', rating: 4.4, reviewCount: 678, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 11.90, originalPrice: 14.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 10.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 11.00, originalPrice: null, inStock: true },
  ]},
  { id: 63, name: 'Kitchen Towel (6 rolls)', brand: 'Fiora', size: '6 x 100 sheets', categorySlug: 'household', subCategorySlug: 'tissues-paper', image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=300&q=80', rating: 4.3, reviewCount: 234, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 14.50, originalPrice: 18.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 12.90, originalPrice: null, inStock: true },
  ]},

  // Beauty & Personal Care
  { id: 70, name: 'Colgate Total Toothpaste', brand: 'Colgate', size: '150 ml', categorySlug: 'beauty-personal-care', subCategorySlug: 'oral-care', image: 'https://images.unsplash.com/photo-1559599238-308793637427?w=300&q=80', rating: 4.5, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 12.90, originalPrice: 15.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 11.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 12.00, originalPrice: null, inStock: true },
  ]},
  { id: 71, name: 'Pantene Shampoo', brand: 'Pantene', size: '400 ml', categorySlug: 'beauty-personal-care', subCategorySlug: 'hair-care', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=300&q=80', rating: 4.4, reviewCount: 456, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 19.90, originalPrice: 24.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 17.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 21.25, originalPrice: null, inStock: true },
  ]},
  { id: 72, name: 'Nivea Body Lotion', brand: 'Nivea', size: '400 ml', categorySlug: 'beauty-personal-care', subCategorySlug: 'skin-care', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&q=80', rating: 4.6, reviewCount: 345, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 16.90, originalPrice: 20.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 15.50, originalPrice: null, inStock: true },
  ]},
  { id: 73, name: 'Dettol Body Wash', brand: 'Dettol', size: '500 ml', categorySlug: 'beauty-personal-care', subCategorySlug: 'body-wash', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&q=80', rating: 4.5, reviewCount: 234, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 14.90, originalPrice: 17.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 13.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 14.00, originalPrice: null, inStock: true },
  ]},

  // Health & Wellness
  { id: 80, name: 'Centrum Multivitamin', brand: 'Centrum', size: '30 tablets', categorySlug: 'health-wellness', subCategorySlug: 'vitamins', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80', rating: 4.7, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 42.90, originalPrice: 52.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 39.50, originalPrice: null, inStock: true },
    { store: 'Spinneys', location: 'Marina', emirate: 'Dubai', price: 44.75, originalPrice: null, inStock: true },
  ]},

  // Baby, Child & Toys
  { id: 90, name: 'Huggies Diapers (Gold)', brand: 'Huggies', size: 'M (6-11 kg) x 84', categorySlug: 'baby-child-toys', subCategorySlug: 'diapers', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300&q=80', rating: 4.6, reviewCount: 892, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 59.90, originalPrice: 72.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 54.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 56.00, originalPrice: null, inStock: true },
  ]},
  { id: 91, name: 'Nestle NAN Pro 2', brand: 'Nestle', size: '800 g', categorySlug: 'baby-child-toys', subCategorySlug: 'baby-food', image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=300&q=80', rating: 4.5, reviewCount: 678, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 64.90, originalPrice: 75.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 59.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 61.00, originalPrice: null, inStock: true },
  ]},

  // Frozen
  { id: 100, name: 'Igloo Vanilla Ice Cream', brand: 'Igloo', size: '1 L', categorySlug: 'frozen', subCategorySlug: 'ice-cream', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300&q=80', rating: 4.4, reviewCount: 567, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 12.90, originalPrice: 15.50, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 11.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 12.00, originalPrice: null, inStock: true },
  ]},
  { id: 101, name: 'Frozen Mixed Vegetables', brand: 'Americana', size: '900 g', categorySlug: 'frozen', subCategorySlug: 'frozen-vegetables', image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=300&q=80', rating: 4.3, reviewCount: 345, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 14.50, originalPrice: 17.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 12.90, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 13.50, originalPrice: null, inStock: true },
  ]},
  { id: 102, name: 'Chicken Nuggets', brand: 'Americana', size: '400 g', categorySlug: 'frozen', subCategorySlug: 'frozen-snacks', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=300&q=80', rating: 4.5, reviewCount: 678, tags: ['Halal'], prices: [
    { store: 'Carrefour', location: 'Dubai Mall', emirate: 'Dubai', price: 16.90, originalPrice: 20.00, inStock: true },
    { store: 'Lulu', location: 'Al Barsha', emirate: 'Dubai', price: 15.50, originalPrice: null, inStock: true },
    { store: 'Nesto', location: 'Al Nahda', emirate: 'Dubai', price: 16.00, originalPrice: null, inStock: true },
  ]},
];

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySubCategory(categorySlug: string, subCategorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug && p.subCategorySlug === subCategorySlug);
}

export function searchAllProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.categorySlug.toLowerCase().includes(q)
  );
}

export function getLowestPrice(product: Product): number {
  return Math.min(...product.prices.map((p) => p.price));
}

export function getHighestPrice(product: Product): number {
  return Math.max(...product.prices.map((p) => p.price));
}

export function getStoreCount(product: Product): number {
  return product.prices.length;
}
