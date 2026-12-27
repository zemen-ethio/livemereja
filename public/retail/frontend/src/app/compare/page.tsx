'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import FilterSidebar from '@/components/FilterSidebar';
import ComparisonTable from '@/components/ComparisonTable';
import { CompareProduct, BranchPrice, getCompareProducts, filterProducts } from '@/lib/compare-data';
import { brands } from '@/lib/brands-data';

function getDefaultSharjahBranches(): string[] {
  const ids: string[] = [];
  for (const brand of brands) {
    for (const branch of brand.branches) {
      if (branch.emirate === 'Sharjah') ids.push(branch.id);
    }
  }
  return ids;
}

export default function ComparePage() {
  const [allProducts, setAllProducts] = useState<CompareProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmirates, setSelectedEmirates] = useState<string[]>(['Sharjah']);
  const [selectedBranches, setSelectedBranches] = useState<string[]>(() => getDefaultSharjahBranches());
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    getCompareProducts().then((prods) => {
      setAllProducts(prods);
      setLoading(false);
    });
  }, []);

  const handleEmirateToggle = useCallback((emirate: string) => {
    setSelectedEmirates((prev) =>
      prev.includes(emirate) ? prev.filter((e) => e !== emirate) : [...prev, emirate]
    );
  }, []);

  const handleBranchToggle = useCallback((branchId: string) => {
    setSelectedBranches((prev) =>
      prev.includes(branchId) ? prev.filter((b) => b !== branchId) : [...prev, branchId]
    );
  }, []);

  const handleSelectAllBranches = useCallback((branchIds: string[]) => {
    setSelectedBranches((prev) => {
      const combined = prev.concat(branchIds);
      return Array.from(new Set(combined));
    });
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedEmirates([]);
    setSelectedBranches([]);
  }, []);

  const filteredProducts = useMemo(() => {
    let prods = filterProducts(allProducts, selectedBranches);

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      prods = prods.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.unit.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-low':
        return [...prods].sort((a, b) => {
          const aMin = Math.min(...a.prices.map((p) => p.price));
          const bMin = Math.min(...b.prices.map((p) => p.price));
          return aMin - bMin;
        });
      case 'price-high':
        return [...prods].sort((a, b) => {
          const aMin = Math.min(...a.prices.map((p) => p.price));
          const bMin = Math.min(...b.prices.map((p) => p.price));
          return bMin - aMin;
        });
      case 'name':
        return [...prods].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return prods;
    }
  }, [searchQuery, selectedBranches, sortBy, allProducts]);

  const branchMap = useMemo(() => {
    const map: Record<string, BranchPrice[]> = {};
    for (const product of allProducts) {
      for (const price of product.prices) {
        if (!map[price.branchId]) map[price.branchId] = [];
        map[price.branchId].push(price);
      }
    }
    return map;
  }, [allProducts]);

  const totalProducts = filteredProducts.length;
  const totalBranches = selectedBranches.length;

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-black text-gray-900">Price Comparison</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                Compare prices across UAE supermarkets in real-time
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs text-gray-500">
              <span>
                <strong className="text-gray-900">{totalProducts}</strong> products
              </span>
              <span className="text-gray-300">|</span>
              <span>
                <strong className="text-gray-900">{totalBranches}</strong> branches selected
              </span>
            </div>
          </div>

          <SearchBar onSearch={setSearchQuery} />
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-gray-500">Loading products...</p>
            </div>
          </div>
        ) : (
          <div className="flex gap-5">
            <aside className="w-72 flex-shrink-0 hidden lg:block">
              <div className="sticky top-4">
                <FilterSidebar
                  selectedEmirates={selectedEmirates}
                  selectedBranches={selectedBranches}
                  onEmirateToggle={handleEmirateToggle}
                  onBranchToggle={handleBranchToggle}
                  onSelectAllBranches={handleSelectAllBranches}
                  onClearAll={handleClearAll}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <div className="lg:hidden mb-4">
                <details className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <summary className="px-4 py-3 text-sm font-bold text-gray-900 cursor-pointer flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                      </svg>
                      Filters
                      {selectedBranches.length > 0 && (
                        <span className="px-1.5 py-0.5 bg-primary text-white text-[10px] font-bold rounded">
                          {selectedBranches.length}
                        </span>
                      )}
                    </span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-4 pb-4">
                    <FilterSidebar
                      selectedEmirates={selectedEmirates}
                      selectedBranches={selectedBranches}
                      onEmirateToggle={handleEmirateToggle}
                      onBranchToggle={handleBranchToggle}
                      onSelectAllBranches={handleSelectAllBranches}
                      onClearAll={handleClearAll}
                      sortBy={sortBy}
                      onSortChange={setSortBy}
                    />
                  </div>
                </details>
              </div>

              {selectedBranches.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {selectedBranches.slice(0, 10).map((branchId) => {
                    const prices = branchMap[branchId];
                    const first = prices?.[0];
                    if (!first) return null;
                    return (
                      <span
                        key={branchId}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-[11px] font-bold rounded-full"
                      >
                        {first.branchName}
                        <button
                          onClick={() => handleBranchToggle(branchId)}
                          className="ml-0.5 hover:text-primary/70"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </span>
                    );
                  })}
                  {selectedBranches.length > 10 && (
                    <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-500 text-[11px] font-bold rounded-full">
                      +{selectedBranches.length - 10} more
                    </span>
                  )}
                </div>
              )}

              <ComparisonTable
                products={filteredProducts}
                selectedBranches={selectedBranches}
                branchMap={branchMap}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
