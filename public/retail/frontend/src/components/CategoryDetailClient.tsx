'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { type CategoryItem } from '@/lib/categories-data';
import { getProductsByCategory } from '@/lib/products-data';
import ProductCard from '@/components/ProductCard';

export default function CategoryDetailClient({
  categorySlug,
  category,
}: {
  categorySlug: string;
  category: CategoryItem;
}) {
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'name'>('popular');
  const [selectedSub, setSelectedSub] = useState<string | null>(null);

  const allProducts = useMemo(() => getProductsByCategory(categorySlug), [categorySlug]);

  const filteredProducts = useMemo(() => {
    let prods = selectedSub
      ? allProducts.filter((p) => p.subCategorySlug === selectedSub)
      : allProducts;

    switch (sortBy) {
      case 'price-low':
        return [...prods].sort(
          (a, b) => Math.min(...a.prices.map((p) => p.price)) - Math.min(...b.prices.map((p) => p.price))
        );
      case 'price-high':
        return [...prods].sort(
          (a, b) => Math.min(...b.prices.map((p) => p.price)) - Math.min(...a.prices.map((p) => p.price))
        );
      case 'name':
        return [...prods].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return [...prods].sort((a, b) => b.reviewCount - a.reviewCount);
    }
  }, [allProducts, sortBy, selectedSub]);

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-primary">Categories</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{category.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex gap-6">
          {/* Left sidebar - Subcategories */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden sticky top-4">
              <div className="p-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-900">Subcategories</h3>
              </div>
              <div className="p-2">
                <button
                  onClick={() => setSelectedSub(null)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition ${
                    selectedSub === null
                      ? 'bg-primary/10 text-primary font-bold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  All ({allProducts.length})
                </button>
                {category.subCategories.map((sub) => {
                  const count = allProducts.filter((p) => p.subCategorySlug === sub.slug).length;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSub(sub.slug)}
                      className={`w-full text-left px-3 py-2 rounded text-sm transition flex items-center justify-between ${
                        selectedSub === sub.slug
                          ? 'bg-primary/10 text-primary font-bold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-sm">{sub.icon}</span>
                        <span>{sub.name}</span>
                      </span>
                      <span className="text-[11px] text-gray-400">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Title + sort */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{category.icon}</span>
                <div>
                  <h1 className="text-lg font-black text-gray-900">{category.name}</h1>
                  <p className="text-xs text-gray-500">{filteredProducts.length} products</p>
                </div>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-1.5 border border-gray-200 rounded text-xs bg-white font-medium focus:border-primary outline-none"
              >
                <option value="popular">Sort by: Most Popular</option>
                <option value="price-low">Sort by: Price Low to High</option>
                <option value="price-high">Sort by: Price High to Low</option>
                <option value="name">Sort by: Name</option>
              </select>
            </div>

            {/* Mobile subcategory pills */}
            <div className="md:hidden flex gap-1.5 overflow-x-auto pb-3 mb-3 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
              <button
                onClick={() => setSelectedSub(null)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                  selectedSub === null ? 'bg-primary text-white' : 'bg-white border border-gray-200 text-gray-600'
                }`}
              >
                All
              </button>
              {category.subCategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSub(sub.slug)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                    selectedSub === sub.slug ? 'bg-primary text-white' : 'bg-white border border-gray-200 text-gray-600'
                  }`}
                >
                  {sub.icon} {sub.name}
                </button>
              ))}
            </div>

            {/* Product grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
                <div className="text-4xl mb-3">📦</div>
                <h3 className="text-base font-bold text-gray-900 mb-1">No Products Found</h3>
                <p className="text-sm text-gray-500">Products for this category are coming soon.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
