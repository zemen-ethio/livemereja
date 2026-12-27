'use client';

import { useState } from 'react';

interface FilterSidebarProps {
  emirates: string[];
  stores: string[];
  selectedEmirates: string[];
  selectedStores: string[];
  sortBy: string;
  onFilterChange: (selectedEmirates: string[], selectedStores: string[], sortBy: string) => void;
}

export default function FilterSidebar({
  emirates,
  stores,
  selectedEmirates,
  selectedStores,
  sortBy,
  onFilterChange,
}: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleEmirate = (emirate: string) => {
    const next = selectedEmirates.includes(emirate)
      ? selectedEmirates.filter((e) => e !== emirate)
      : [...selectedEmirates, emirate];
    onFilterChange(next, selectedStores, sortBy);
  };

  const toggleStore = (store: string) => {
    const next = selectedStores.includes(store)
      ? selectedStores.filter((s) => s !== store)
      : [...selectedStores, store];
    onFilterChange(selectedEmirates, next, sortBy);
  };

  const handleSortChange = (value: string) => {
    onFilterChange(selectedEmirates, selectedStores, value);
  };

  const clearAll = () => {
    onFilterChange([], [], 'lowest_price');
  };

  const hasActiveFilters = selectedEmirates.length > 0 || selectedStores.length > 0 || sortBy !== 'lowest_price';

  const filterContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        {hasActiveFilters && (
          <button onClick={clearAll} className="text-sm text-primary hover:underline">
            Clear All
          </button>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
        >
          <option value="lowest_price">Lowest Price</option>
          <option value="highest_price">Highest Price</option>
          <option value="most_stores">Most Stores</option>
        </select>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Emirate</h4>
        <div className="space-y-1.5">
          {emirates.map((emirate) => (
            <label key={emirate} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedEmirates.includes(emirate)}
                onChange={() => toggleEmirate(emirate)}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900">{emirate}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Store</h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto">
          {stores.map((store) => (
            <label key={store} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedStores.includes(store)}
                onChange={() => toggleStore(store)}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900">{store}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden w-full flex items-center justify-between px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mb-4"
      >
        <span className="font-medium text-sm">Filters</span>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {mobileOpen && (
        <div className="lg:hidden bg-white border border-gray-200 rounded-lg p-4 mb-4">
          {filterContent}
        </div>
      )}

      <div className="hidden lg:block bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
        {filterContent}
      </div>
    </>
  );
}
