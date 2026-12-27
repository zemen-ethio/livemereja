'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCategories, Category } from '@/lib/api';
import LoadingSpinner from '@/components/LoadingSpinner';

const categoryIcons: Record<string, string> = {
  'Fresh Produce': '🥬',
  'Dairy & Eggs': '🥛',
  'Beverages': '🥤',
  'Pantry': '🫙',
  'Snacks': '🍿',
  'Meat & Seafood': '🥩',
  'Bakery': '🍞',
  'Household': '🧹',
};

const categoryColors = [
  'bg-green-50 border-green-100 hover:border-green-300',
  'bg-blue-50 border-blue-100 hover:border-blue-300',
  'bg-orange-50 border-orange-100 hover:border-orange-300',
  'bg-amber-50 border-amber-100 hover:border-amber-300',
  'bg-purple-50 border-purple-100 hover:border-purple-300',
  'bg-red-50 border-red-100 hover:border-red-300',
  'bg-yellow-50 border-yellow-100 hover:border-yellow-300',
  'bg-teal-50 border-teal-100 hover:border-teal-300',
];

export default function CategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        <p className="text-sm text-gray-500 mt-1">
          Browse products by category to find the best deals
        </p>
      </div>

      {loading ? (
        <div className="py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => router.push(`/search?q=${encodeURIComponent(cat.name)}`)}
              className={`text-left rounded-xl border-2 p-6 transition-all hover:shadow-md cursor-pointer ${categoryColors[i % categoryColors.length]}`}
            >
              <span className="text-3xl block mb-3">
                {categoryIcons[cat.name] || '📦'}
              </span>
              <h3 className="font-semibold text-gray-900">{cat.name}</h3>
              <p className="text-sm text-gray-500 mt-1">
                {cat.product_count.toLocaleString()} products
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
