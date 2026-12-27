'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { searchProducts, ProductWithPrices } from '@/lib/api';
import SearchBar from '@/components/SearchBar';
import SearchFilterSidebar from '@/components/SearchFilterSidebar';
import ComparisonGrid from '@/components/ComparisonGrid';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';
import { Suspense } from 'react';

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const emiratesParam = searchParams.get('emirates') || '';
  const storesParam = searchParams.get('stores') || '';
  const sortByParam = searchParams.get('sort_by') || 'lowest_price';

  const [results, setResults] = useState<ProductWithPrices[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const selectedEmirates = emiratesParam ? emiratesParam.split(',') : [];
  const selectedStores = storesParam ? storesParam.split(',') : [];

  const updateParams = useCallback(
    (emirates: string[], stores: string[], sortBy: string) => {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (emirates.length > 0) params.set('emirates', emirates.join(','));
      if (stores.length > 0) params.set('stores', stores.join(','));
      if (sortBy !== 'lowest_price') params.set('sort_by', sortBy);
      router.push(`/search?${params.toString()}`);
    },
    [query, router]
  );

  const handleSearch = useCallback((q: string) => {
    const params = new URLSearchParams();
    params.set('q', q);
    router.push(`/search?${params.toString()}`);
  }, [router]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setHasSearched(true);

    searchProducts(query, {
      emirates: emiratesParam ? emiratesParam.split(',') : undefined,
      stores: storesParam ? storesParam.split(',') : undefined,
      sort_by: sortByParam,
    }).then((data) => {
      if (!cancelled) {
        setResults(data.results);
        setTotalResults(data.total_results);
        setLoading(false);
      }
    }).catch(() => {
      if (!cancelled) {
        setLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, [query, emiratesParam, storesParam, sortByParam]);

  const allEmirates = useMemo(
    () => Array.from(new Set(results.flatMap((r) => r.prices.map((p) => p.emirate)))).sort(),
    [results]
  );

  const allStores = useMemo(
    () => Array.from(new Set(results.flatMap((r) => r.prices.map((p) => p.store_name)))).sort(),
    [results]
  );

  const storeCount = allStores.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <SearchBar onSearch={handleSearch} defaultValue={query} />
      </div>

      {query && (
        <div className="mb-4">
          <h1 className="text-xl font-semibold text-gray-900">
            Price Comparison: &ldquo;{query}&rdquo;
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {loading
              ? 'Searching...'
              : `${totalResults} product${totalResults !== 1 ? 's' : ''} across ${storeCount} store${storeCount !== 1 ? 's' : ''}`}
          </p>
        </div>
      )}

      {loading ? (
        <div className="py-20">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-gray-400 text-center mt-4">Comparing prices across stores...</p>
        </div>
      ) : !hasSearched ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 text-gray-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-gray-400">Enter a search term to compare prices</p>
        </div>
      ) : results.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-64 flex-shrink-0">
            <SearchFilterSidebar
              emirates={allEmirates}
              stores={allStores}
              selectedEmirates={selectedEmirates}
              selectedStores={selectedStores}
              sortBy={sortByParam}
              onFilterChange={updateParams}
            />
          </div>
          <div className="flex-1 min-w-0">
            <ComparisonGrid products={results} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20"><LoadingSpinner size="lg" /></div>}>
      <SearchContent />
    </Suspense>
  );
}
