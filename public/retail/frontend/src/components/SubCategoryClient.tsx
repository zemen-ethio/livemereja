'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { type CategoryItem, type SubCategory } from '@/lib/categories-data';
import { getProductsBySubCategory } from '@/lib/products-data';
import ProductCard from '@/components/ProductCard';

export default function SubCategoryClient({
  categorySlug,
  subSlug,
  category,
  subCategory,
}: {
  categorySlug: string;
  subSlug: string;
  category: CategoryItem;
  subCategory: SubCategory;
}) {
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'name'>('popular');

  const products = useMemo(() => getProductsBySubCategory(categorySlug, subSlug), [categorySlug, subSlug]);

  const sorted = useMemo(() => {
    switch (sortBy) {
      case 'price-low':
        return [...products].sort(
          (a, b) => Math.min(...a.prices.map((p) => p.price)) - Math.min(...b.prices.map((p) => p.price))
        );
      case 'price-high':
        return [...products].sort(
          (a, b) => Math.min(...b.prices.map((p) => p.price)) - Math.min(...a.prices.map((p) => p.price))
        );
      case 'name':
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return [...products].sort((a, b) => b.reviewCount - a.reviewCount);
    }
  }, [products, sortBy]);

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-primary">Categories</Link>
            <span>/</span>
            <Link href={`/categories/${categorySlug}`} className="hover:text-primary">{category.name}</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{subCategory.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex gap-6">
          {/* Left sidebar */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden sticky top-4">
              <div className="p-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-900">{category.name}</h3>
              </div>
              <div className="p-2">
                {category.subCategories.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/categories/${categorySlug}/${sub.slug}`}
                    className={`block px-3 py-2 rounded text-sm transition ${
                      sub.slug === subSlug
                        ? 'bg-primary/10 text-primary font-bold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="text-sm">{sub.icon}</span>
                      <span>{sub.name}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{subCategory.icon}</span>
                <div>
                  <h1 className="text-lg font-black text-gray-900">{subCategory.name}</h1>
                  <p className="text-xs text-gray-500">{sorted.length} products</p>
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

            {sorted.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
                <div className="text-4xl mb-3">📦</div>
                <h3 className="text-base font-bold text-gray-900 mb-1">No Products Found</h3>
                <p className="text-sm text-gray-500">Products for this subcategory are coming soon.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {sorted.map((product) => (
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
