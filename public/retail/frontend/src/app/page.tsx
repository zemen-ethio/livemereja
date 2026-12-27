'use client';

import { useRouter } from 'next/navigation';
import SearchBar from '@/components/SearchBar';

const categories = [
  { name: 'Fresh Produce', icon: '🥬', color: 'bg-green-50 border-green-100 hover:border-green-300' },
  { name: 'Dairy & Eggs', icon: '🥛', color: 'bg-blue-50 border-blue-100 hover:border-blue-300' },
  { name: 'Beverages', icon: '🥤', color: 'bg-orange-50 border-orange-100 hover:border-orange-300' },
  { name: 'Pantry', icon: '🫙', color: 'bg-amber-50 border-amber-100 hover:border-amber-300' },
  { name: 'Snacks', icon: '🍿', color: 'bg-purple-50 border-purple-100 hover:border-purple-300' },
  { name: 'Meat & Seafood', icon: '🥩', color: 'bg-red-50 border-red-100 hover:border-red-300' },
  { name: 'Bakery', icon: '🍞', color: 'bg-yellow-50 border-yellow-100 hover:border-yellow-300' },
  { name: 'Household', icon: '🧹', color: 'bg-teal-50 border-teal-100 hover:border-teal-300' },
];

export default function HomePage() {
  const router = useRouter();

  const handleSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-[calc(100vh-64px)]">
      <section className="max-w-3xl mx-auto px-4 pt-20 pb-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Find the Best Prices
          <br />
          <span className="text-primary">Across UAE Supermarkets</span>
        </h1>
        <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto">
          Compare real-time prices from Carrefour, Lulu, Spinneys, and more. Save money on every grocery run.
        </p>
        <div className="max-w-2xl mx-auto">
          <SearchBar onSearch={handleSearch} />
        </div>
        <p className="text-xs text-gray-400 mt-3">
          Try: avocado, milk, basmati rice, cheddar cheese...
        </p>
        <button
          onClick={() => router.push('/brands')}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-full hover:border-primary/30 hover:text-primary transition shadow-sm"
        >
          <span className="text-lg">🏪</span>
          Browse All Retail Brands
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-20">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider text-center mb-6">
          Popular Categories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => router.push(`/search?q=${encodeURIComponent(cat.name)}`)}
              className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${cat.color}`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-sm font-medium text-gray-700">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 border-y border-gray-100 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">35</div>
              <div className="text-sm text-gray-500">Retail Brands</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">150+</div>
              <div className="text-sm text-gray-500">Store Branches</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">7</div>
              <div className="text-sm text-gray-500">Emirates Covered</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
