'use client';

import { emirates } from '@/lib/brands-data';
import { brands } from '@/lib/brands-data';
import { useMemo } from 'react';

interface SearchFilterSidebarProps {
  emirates: string[];
  stores: string[];
  selectedEmirates: string[];
  selectedStores: string[];
  sortBy: string;
  onFilterChange: (emirates: string[], stores: string[], sortBy: string) => void;
}

export default function SearchFilterSidebar({
  stores,
  selectedEmirates,
  selectedStores,
  sortBy,
  onFilterChange,
}: SearchFilterSidebarProps) {
  const allStores = useMemo(() => {
    const storeSet = new Set<string>();
    for (const brand of brands) {
      for (const branch of brand.branches) {
        storeSet.add(brand.name);
      }
    }
    return Array.from(storeSet).sort();
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <h3 className="text-sm font-black text-gray-900">Filters</h3>
      </div>

      {/* Sort */}
      <div className="px-4 py-3 border-b border-gray-100">
        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => onFilterChange(selectedEmirates, selectedStores, e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded text-sm bg-white focus:border-primary outline-none"
        >
          <option value="lowest_price">Price: Low to High</option>
          <option value="highest_price">Price: High to Low</option>
          <option value="name">Name A-Z</option>
          <option value="popularity">Most Popular</option>
        </select>
      </div>

      {/* Emirates */}
      <div className="px-4 py-3 border-b border-gray-100">
        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
          Emirates
        </label>
        <div className="space-y-1">
          {emirates.map((em) => (
            <label key={em} className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={selectedEmirates.includes(em)}
                onChange={() => {
                  const next = selectedEmirates.includes(em)
                    ? selectedEmirates.filter((e) => e !== em)
                    : [...selectedEmirates, em];
                  onFilterChange(next, selectedStores, sortBy);
                }}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary"
              />
              <span className="text-sm text-gray-700">{em}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Stores */}
      <div className="px-4 py-3">
        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
          Stores
        </label>
        <div className="space-y-1 max-h-60 overflow-y-auto">
          {allStores.map((store) => (
            <label key={store} className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={selectedStores.includes(store)}
                onChange={() => {
                  const next = selectedStores.includes(store)
                    ? selectedStores.filter((s) => s !== store)
                    : [...selectedStores, store];
                  onFilterChange(selectedEmirates, next, sortBy);
                }}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary"
              />
              <span className="text-sm text-gray-700">{store}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
