'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  brands,
  emirates,
  areasByEmirate,
  popularAreas,
  findNearbyBranches,
  type Brand,
  type Branch,
  type NearbyResult,
} from '@/lib/brands-data';

const typeColors: Record<string, string> = {
  hypermarket: 'bg-blue-50 text-blue-700 border-blue-200',
  supermarket: 'bg-green-50 text-green-700 border-green-200',
  grocery: 'bg-amber-50 text-amber-700 border-amber-200',
  discount: 'bg-red-50 text-red-700 border-red-200',
  organic: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  wholesale: 'bg-purple-50 text-purple-700 border-purple-200',
};

const typeLabels: Record<string, string> = {
  hypermarket: 'Hypermarket',
  supermarket: 'Supermarket',
  grocery: 'Grocery',
  discount: 'Discount',
  organic: 'Organic',
  wholesale: 'Wholesale/Co-op',
};

export default function BrandsPage() {
  const router = useRouter();
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedEmirate, setSelectedEmirate] = useState<string>('All');
  const [searchBrand, setSearchBrand] = useState('');
  const [nearbyMode, setNearbyMode] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [nearbyRadius, setNearbyRadius] = useState<number>(10);
  const [nearbyResults, setNearbyResults] = useState<NearbyResult[]>([]);
  const [selectedBrandsForCompare, setSelectedBrandsForCompare] = useState<string[]>([]);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);

  const filteredBrands = useMemo(() => {
    if (!searchBrand) return brands;
    const q = searchBrand.toLowerCase();
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.type.toLowerCase().includes(q) ||
        b.branches.some(
          (br) =>
            br.emirate.toLowerCase().includes(q) ||
            br.area.toLowerCase().includes(q)
        )
    );
  }, [searchBrand]);

  const selectedBranches = useMemo(() => {
    if (!selectedBrand) return [];
    if (selectedEmirate === 'All') return selectedBrand.branches;
    return selectedBrand.branches.filter((b) => b.emirate === selectedEmirate);
  }, [selectedBrand, selectedEmirate]);

  const branchesByEmirate = useMemo(() => {
    if (!selectedBrand) return {};
    const grouped: Record<string, Branch[]> = {};
    selectedBrand.branches.forEach((b) => {
      if (!grouped[b.emirate]) grouped[b.emirate] = [];
      grouped[b.emirate].push(b);
    });
    return grouped;
  }, [selectedBrand]);

  const handleSelectBrand = useCallback((brand: Brand) => {
    setSelectedBrand(brand);
    setSelectedEmirate('All');
    setNearbyMode(false);
    setSelectedBrandsForCompare([]);
  }, []);

  const handleUseGps = useCallback(() => {
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserCoords({ lat: latitude, lng: longitude });
        const nearest = popularAreas.reduce((prev, curr) => {
          const d1 = Math.abs(prev.lat - latitude) + Math.abs(prev.lng - longitude);
          const d2 = Math.abs(curr.lat - latitude) + Math.abs(curr.lng - longitude);
          return d2 < d1 ? curr : prev;
        });
        setSelectedLocation(nearest.name);
        const results = findNearbyBranches(latitude, longitude, nearbyRadius);
        setNearbyResults(results);
        setNearbyMode(true);
        setGpsLoading(false);
      },
      () => {
        setGpsLoading(false);
        alert('Could not get your location. Please select from the list.');
      }
    );
  }, [nearbyRadius]);

  const handleSelectLocation = useCallback(
    (locationName: string) => {
      setSelectedLocation(locationName);
      if (locationName === 'custom') {
        setUserCoords(null);
        setNearbyResults([]);
        setNearbyMode(false);
        return;
      }
      const area = popularAreas.find((a) => a.name === locationName);
      if (area) {
        setUserCoords({ lat: area.lat, lng: area.lng });
        const results = findNearbyBranches(area.lat, area.lng, nearbyRadius);
        setNearbyResults(results);
        setNearbyMode(true);
      }
    },
    [nearbyRadius]
  );

  useEffect(() => {
    if (nearbyMode && userCoords) {
      const results = findNearbyBranches(userCoords.lat, userCoords.lng, nearbyRadius);
      setNearbyResults(results);
    }
  }, [nearbyRadius, nearbyMode, userCoords]);

  const toggleCompareBrand = useCallback((brandId: string) => {
    setSelectedBrandsForCompare((prev) =>
      prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId]
    );
  }, []);

  const handleCompare = useCallback(() => {
    if (selectedBrandsForCompare.length === 0) return;
    router.push(`/search?q=compare&stores=${selectedBrandsForCompare.join(',')}`);
  }, [selectedBrandsForCompare, router]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-white to-primary/10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            UAE Retail Brands
          </h1>
          <p className="text-gray-500 text-lg mb-6">
            Browse all supermarkets, hypermarkets & grocery stores across the 7 emirates.
            Compare prices near you.
          </p>

          {/* Search bar */}
          <div className="relative max-w-xl">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search brands, emirates, or areas..."
              value={searchBrand}
              onChange={(e) => setSearchBrand(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            />
            {searchBrand && (
              <button
                onClick={() => setSearchBrand('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left sidebar: Brand list */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl p-4 sticky top-24 max-h-[80vh] overflow-y-auto">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Retail Brands ({filteredBrands.length})
              </h2>
              <div className="space-y-1">
                {filteredBrands.map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => handleSelectBrand(brand)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all ${
                      selectedBrand?.id === brand.id
                        ? 'bg-primary/10 border border-primary/20 ring-1 ring-primary/30'
                        : 'hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    <span className="text-xl flex-shrink-0">{brand.logo}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-gray-900 truncate">
                        {brand.name}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full border ${
                            typeColors[brand.type]
                          }`}
                        >
                          {typeLabels[brand.type]}
                        </span>
                        <span className="text-[11px] text-gray-400">
                          {brand.branches.length} branch
                          {brand.branches.length !== 1 ? 'es' : ''}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right content area */}
          <div className="flex-1 min-w-0">
            {/* Nearby mode */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Find Stores Near Me
                </h2>
                <button
                  onClick={handleUseGps}
                  disabled={gpsLoading}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 disabled:opacity-50 transition"
                >
                  {gpsLoading ? (
                    <span className="animate-spin">⟳</span>
                  ) : (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  )}
                  {gpsLoading ? 'Locating...' : 'Use GPS'}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <div className="flex-1">
                  <label className="text-xs font-medium text-gray-500 mb-1 block">
                    Select Area / Landmark
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => handleSelectLocation(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="">Choose your area...</option>
                    {emirates.map((emirate) => (
                      <optgroup key={emirate} label={emirate}>
                        {popularAreas
                          .filter((a) => a.emirate === emirate)
                          .map((area) => (
                            <option key={area.name} value={area.name}>
                              {area.name}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div className="w-full sm:w-40">
                  <label className="text-xs font-medium text-gray-500 mb-1 block">
                    Radius
                  </label>
                  <select
                    value={nearbyRadius}
                    onChange={(e) => setNearbyRadius(Number(e.target.value))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value={3}>3 km</option>
                    <option value={5}>5 km</option>
                    <option value={10}>10 km</option>
                    <option value={20}>20 km</option>
                    <option value={50}>50 km</option>
                  </select>
                </div>
              </div>

              {/* Nearby results */}
              {nearbyMode && nearbyResults.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-gray-700">
                      {nearbyResults.length} store{nearbyResults.length !== 1 ? 's' : ''} within{' '}
                      {nearbyRadius} km
                    </h3>
                    {selectedBrandsForCompare.length > 1 && (
                      <button
                        onClick={handleCompare}
                        className="px-3 py-1.5 bg-primary text-white text-xs font-medium rounded-lg hover:bg-primary/90 transition"
                      >
                        Compare {selectedBrandsForCompare.length} Brands
                      </button>
                    )}
                  </div>
                  <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                    {nearbyResults.map((result) => (
                      <div
                        key={`${result.brand.id}-${result.branch.id}`}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-primary/30 transition"
                      >
                        <input
                          type="checkbox"
                          checked={selectedBrandsForCompare.includes(result.brand.id)}
                          onChange={() => toggleCompareBrand(result.brand.id)}
                          className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary flex-shrink-0"
                        />
                        <span className="text-lg flex-shrink-0">{result.brand.logo}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 truncate">
                            {result.brand.name}
                          </div>
                          <div className="text-xs text-gray-500 truncate">
                            {result.branch.name} — {result.branch.area}, {result.branch.emirate}
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-sm font-bold text-primary">
                            {result.distance} km
                          </div>
                          <button
                            onClick={() => {
                              setSelectedBrand(result.brand);
                              setSelectedEmirate('All');
                              setNearbyMode(false);
                            }}
                            className="text-[11px] text-primary/70 hover:text-primary underline"
                          >
                            View branches
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {nearbyMode && nearbyResults.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-3xl mb-2">📍</div>
                  <p className="text-sm text-gray-500">
                    No stores found within {nearbyRadius} km. Try a larger radius.
                  </p>
                </div>
              )}

              {!nearbyMode && (
                <div className="text-center py-6">
                  <div className="text-3xl mb-2">📍</div>
                  <p className="text-sm text-gray-500">
                    Select your area or use GPS to find stores and compare prices near you.
                  </p>
                </div>
              )}
            </div>

            {/* Brand detail view */}
            {selectedBrand && (
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                {/* Brand header */}
                <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{selectedBrand.logo}</span>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        {selectedBrand.name}
                      </h2>
                      <div className="flex items-center gap-3 mt-1">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                            typeColors[selectedBrand.type]
                          }`}
                        >
                          {typeLabels[selectedBrand.type]}
                        </span>
                        <span className="text-sm text-gray-500">
                          {selectedBrand.branches.length} branches across{' '}
                          {new Set(selectedBrand.branches.map((b) => b.emirate)).size} emirates
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Emirate filter tabs */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <button
                      onClick={() => setSelectedEmirate('All')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                        selectedEmirate === 'All'
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      All ({selectedBrand.branches.length})
                    </button>
                    {Object.entries(branchesByEmirate).map(([emirate, branchList]) => (
                      <button
                        key={emirate}
                        onClick={() => setSelectedEmirate(emirate)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                          selectedEmirate === emirate
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {emirate} ({branchList.length})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Branches list */}
                <div className="divide-y divide-gray-50">
                  {selectedBranches.map((branch) => (
                    <div
                      key={branch.id}
                      className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-5 h-5 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">
                          {branch.name}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {branch.area}, {branch.emirate}
                        </div>
                        {branch.address && (
                          <div className="text-xs text-gray-400 mt-0.5 truncate">
                            {branch.address}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {userCoords && (
                          <span className="text-xs text-gray-400">
                            {(
                              Math.round(
                                Math.sqrt(
                                  Math.pow((userCoords.lat - branch.lat) * 111, 2) +
                                    Math.pow(
                                      (userCoords.lng - branch.lng) * 111 * Math.cos((branch.lat * Math.PI) / 180),
                                      2
                                    )
                                ) * 10
                            ) / 10
                          ).toFixed(1)}{' '}
                            km
                          </span>
                        )}
                        <button
                          onClick={() =>
                            router.push(
                              `/search?q=compare&stores=${encodeURIComponent(selectedBrand.name)}`
                            )
                          }
                          className="px-3 py-1.5 text-xs font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition"
                        >
                          Compare Prices
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!selectedBrand && (
              <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                <div className="text-5xl mb-4">🏪</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Select a Brand to Explore
                </h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  Choose any brand from the left panel to see all branches across the UAE.
                  Use the location finder above to discover stores near you and compare prices.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
