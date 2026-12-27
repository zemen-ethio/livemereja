'use client';

import { useState } from 'react';
import Link from 'next/link';
import { categories } from '@/lib/categories-data';

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState<'category' | 'brand'>('category');

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-xl font-black text-gray-900">Browse Categories</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Find exactly what you need across all UAE supermarkets
          </p>
          <div className="flex gap-1 mt-3 bg-gray-100 p-0.5 rounded w-fit">
            <button
              onClick={() => setActiveTab('category')}
              className={`px-4 py-1.5 rounded text-xs font-bold transition ${
                activeTab === 'category' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              By Category
            </button>
            <button
              onClick={() => setActiveTab('brand')}
              className={`px-4 py-1.5 rounded text-xs font-bold transition ${
                activeTab === 'brand' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              By Brand
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'category' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Top categories - horizontal scroll */}
          <section className="mb-8">
            <h2 className="text-base font-bold text-gray-900 mb-3">Top Categories</h2>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="flex-shrink-0 w-[140px] bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group"
                >
                  <div className="aspect-[4/3] bg-gray-50 relative overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        const t = e.target as HTMLImageElement;
                        t.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="text-sm font-bold text-gray-900 leading-tight truncate">{cat.name}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5 truncate">{cat.tagLine}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{cat.productCount.toLocaleString()} products</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* All categories detail list */}
          <section>
            <h2 className="text-base font-bold text-gray-900 mb-3">All Categories</h2>
            <div className="space-y-3">
              {categories.map((cat) => (
                <div key={cat.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="flex items-center gap-4 p-4 hover:bg-gray-50 transition"
                  >
                    <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const t = e.target as HTMLImageElement;
                          t.style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-gray-900">{cat.name}</h3>
                      <p className="text-xs text-gray-500 truncate">{cat.tagLine}</p>
                      <p className="text-[11px] text-primary font-bold mt-0.5">
                        {cat.productCount.toLocaleString()} products
                      </p>
                    </div>
                    <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>

                  {/* Subcategory pills */}
                  <div className="px-4 pb-3 flex flex-wrap gap-1.5">
                    {cat.subCategories.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/categories/${cat.slug}/${sub.slug}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 rounded-full text-[11px] font-medium text-gray-600 hover:bg-primary/10 hover:text-primary transition"
                      >
                        <span>{sub.icon}</span>
                        <span>{sub.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-4xl mb-4">🏬</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Browse by Brand</h3>
          <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">
            Select a brand to see all its branches and compare prices across the UAE.
          </p>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-bold rounded hover:bg-primary/90 transition"
          >
            Go to Brands Page
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}
