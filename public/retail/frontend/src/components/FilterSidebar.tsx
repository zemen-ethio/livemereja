'use client';

import { useState, useMemo } from 'react';
import { brands, emirates, type Brand, type Branch } from '@/lib/brands-data';

interface FilterSidebarProps {
  selectedEmirates: string[];
  selectedBranches: string[];
  onEmirateToggle: (emirate: string) => void;
  onBranchToggle: (branchId: string) => void;
  onSelectAllBranches: (branchIds: string[]) => void;
  onClearAll: () => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

export default function FilterSidebar({
  selectedEmirates,
  selectedBranches,
  onEmirateToggle,
  onBranchToggle,
  onSelectAllBranches,
  onClearAll,
  sortBy,
  onSortChange,
}: FilterSidebarProps) {
  const [expandedEmirates, setExpandedEmirates] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    if (selectedEmirates.includes('Sharjah')) initial.add('Sharjah');
    return initial;
  });
  const [expandedBrands, setExpandedBrands] = useState<Set<string>>(new Set());

  const brandsByEmirate = useMemo(() => {
    const map: Record<string, Brand[]> = {};
    for (const em of emirates) {
      map[em] = brands.filter((b) => b.branches.some((br) => br.emirate === em));
    }
    return map;
  }, []);

  const branchesByBrandEmirate = useMemo(() => {
    const map: Record<string, Branch[]> = {};
    for (const brand of brands) {
      for (const em of emirates) {
        const key = `${brand.id}__${em}`;
        map[key] = brand.branches.filter((br) => br.emirate === em);
      }
    }
    return map;
  }, []);

  const toggleEmirateExpand = (emirate: string) => {
    setExpandedEmirates((prev) => {
      const next = new Set(prev);
      if (next.has(emirate)) next.delete(emirate);
      else next.add(emirate);
      return next;
    });
  };

  const toggleBrandExpand = (key: string) => {
    setExpandedBrands((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const getBranchesForBrandEmirate = (brandId: string, emirate: string): Branch[] => {
    return branchesByBrandEmirate[`${brandId}__${emirate}`] || [];
  };

  const allBranchesForEmirate = (emirate: string): string[] => {
    const ids: string[] = [];
    for (const brand of brandsByEmirate[emirate] || []) {
      for (const br of getBranchesForBrandEmirate(brand.id, emirate)) {
        ids.push(br.id);
      }
    }
    return ids;
  };

  const allBranchesSelectedForEmirate = (emirate: string): boolean => {
    const all = allBranchesForEmirate(emirate);
    return all.length > 0 && all.every((id) => selectedBranches.includes(id));
  };

  const someBranchesSelectedForEmirate = (emirate: string): boolean => {
    const all = allBranchesForEmirate(emirate);
    return all.some((id) => selectedBranches.includes(id)) && !allBranchesSelectedForEmirate(emirate);
  };

  const totalSelected = selectedBranches.length;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-sm font-black text-gray-900">Filters</h3>
        {totalSelected > 0 && (
          <button
            onClick={onClearAll}
            className="text-[11px] text-primary font-bold hover:underline"
          >
            Clear all ({totalSelected})
          </button>
        )}
      </div>

      {/* Sort By */}
      <div className="px-4 py-3 border-b border-gray-100">
        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded text-sm bg-white focus:border-primary outline-none"
        >
          <option value="popular">Most Popular</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      {/* Emirates */}
      <div className="px-4 py-3">
        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
          Emirates
        </label>
        <div className="space-y-0.5">
          {emirates.map((emirate) => {
            const isExpanded = expandedEmirates.has(emirate);
            const brandList = brandsByEmirate[emirate] || [];
            const isEmirateSelected = selectedEmirates.includes(emirate);
            const allSelected = allBranchesSelectedForEmirate(emirate);
            const someSelected = someBranchesSelectedForEmirate(emirate);

            return (
              <div key={emirate}>
                {/* Emirate row */}
                <div className="flex items-center gap-2 py-1.5 group">
                  <button
                    onClick={() => toggleEmirateExpand(emirate)}
                    className="w-4 h-4 flex items-center justify-center text-gray-400 hover:text-gray-600 flex-shrink-0"
                  >
                    <svg
                      className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <label className="flex items-center gap-2 cursor-pointer flex-1 min-w-0">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = someSelected;
                      }}
                      onChange={() => {
                        const all = allBranchesForEmirate(emirate);
                        if (allSelected) {
                          all.forEach((id) => {
                            if (selectedBranches.includes(id)) onBranchToggle(id);
                          });
                        } else {
                          onSelectAllBranches(all.filter((id) => !selectedBranches.includes(id)));
                        }
                        if (!isEmirateSelected) onEmirateToggle(emirate);
                      }}
                      className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700 font-medium truncate">{emirate}</span>
                    <span className="text-[10px] text-gray-400 ml-auto flex-shrink-0">
                      {brandList.length} brand{brandList.length !== 1 ? 's' : ''}
                    </span>
                  </label>
                </div>

                {/* Nested brands + branches */}
                {isExpanded && (
                  <div className="ml-6 border-l-2 border-gray-100 pl-3 mb-2">
                    {brandList.length === 0 ? (
                      <p className="text-xs text-gray-400 py-1">No stores found</p>
                    ) : (
                      brandList.map((brand) => {
                        const branchList = getBranchesForBrandEmirate(brand.id, emirate);
                        const brandKey = `${brand.id}__${emirate}`;
                        const isBrandExpanded = expandedBrands.has(brandKey);
                        const allBranchesSelected = branchList.every((br) =>
                          selectedBranches.includes(br.id)
                        );
                        const someBranchesSelected =
                          branchList.some((br) => selectedBranches.includes(br.id)) &&
                          !allBranchesSelected;

                        return (
                          <div key={brand.id}>
                            {/* Brand row */}
                            <div className="flex items-center gap-2 py-1">
                              <button
                                onClick={() => toggleBrandExpand(brandKey)}
                                className="w-4 h-4 flex items-center justify-center text-gray-400 hover:text-gray-600 flex-shrink-0"
                              >
                                <svg
                                  className={`w-3 h-3 transition-transform ${isBrandExpanded ? 'rotate-90' : ''}`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </button>

                              <label className="flex items-center gap-2 cursor-pointer flex-1 min-w-0">
                                <input
                                  type="checkbox"
                                  checked={allBranchesSelected}
                                  ref={(el) => {
                                    if (el) el.indeterminate = someBranchesSelected;
                                  }}
                                  onChange={() => {
                                    const ids = branchList.map((br) => br.id);
                                    if (allBranchesSelected) {
                                      ids.forEach((id) => {
                                        if (selectedBranches.includes(id)) onBranchToggle(id);
                                      });
                                    } else {
                                      onSelectAllBranches(ids.filter((id) => !selectedBranches.includes(id)));
                                    }
                                  }}
                                  className="w-3.5 h-3.5 rounded border-gray-300 text-primary focus:ring-primary accent-primary flex-shrink-0"
                                />
                                <span className="text-xs text-gray-600 font-medium truncate">
                                  {brand.logo} {brand.name}
                                </span>
                                <span className="text-[10px] text-gray-400 ml-auto flex-shrink-0">
                                  {branchList.length}
                                </span>
                              </label>
                            </div>

                            {/* Branches */}
                            {isBrandExpanded && (
                              <div className="ml-5 border-l-2 border-gray-50 pl-3 mb-1">
                                {branchList.map((branch) => (
                                  <label
                                    key={branch.id}
                                    className="flex items-center gap-2 py-1 cursor-pointer"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={selectedBranches.includes(branch.id)}
                                      onChange={() => onBranchToggle(branch.id)}
                                      className="w-3 h-3 rounded border-gray-300 text-primary focus:ring-primary accent-primary flex-shrink-0"
                                    />
                                    <span className="text-[11px] text-gray-500 truncate">
                                      {branch.name}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
