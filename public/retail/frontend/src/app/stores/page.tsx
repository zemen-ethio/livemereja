'use client';

import { useEffect, useState } from 'react';
import { getStores, Store } from '@/lib/api';
import LoadingSpinner from '@/components/LoadingSpinner';

const storeColors = [
  'bg-blue-50 border-blue-100',
  'bg-green-50 border-green-100',
  'bg-purple-50 border-purple-100',
  'bg-amber-50 border-amber-100',
  'bg-teal-50 border-teal-100',
  'bg-red-50 border-red-100',
  'bg-indigo-50 border-indigo-100',
  'bg-pink-50 border-pink-100',
];

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStores().then((data) => {
      setStores(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Stores</h1>
        <p className="text-sm text-gray-500 mt-1">
          Browse all supermarkets and retailers we track across the UAE
        </p>
      </div>

      {loading ? (
        <div className="py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stores.map((store, i) => (
            <div
              key={store.id}
              className={`rounded-xl border-2 p-5 transition-all hover:shadow-md ${storeColors[i % storeColors.length]}`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900 text-lg">{store.name}</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white text-gray-600 border border-gray-200">
                  {store.emirate}
                </span>
              </div>
              <p className="text-sm text-gray-500">{store.location}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
