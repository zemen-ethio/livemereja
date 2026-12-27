'use client';

import { CompareProduct, BranchPrice, getCheapestBranch } from '@/lib/compare-data';

interface ComparisonTableProps {
  products: CompareProduct[];
  selectedBranches: string[];
  branchMap: Record<string, BranchPrice[]>;
}

export default function ComparisonTable({ products, selectedBranches, branchMap }: ComparisonTableProps) {
  const activeBranches = selectedBranches.filter((id) => branchMap[id]?.length > 0);

  if (activeBranches.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
        <div className="text-4xl mb-3">🏪</div>
        <h3 className="text-base font-bold text-gray-900 mb-1">No Branches Selected</h3>
        <p className="text-sm text-gray-500">
          Select branches from the left sidebar to compare prices.
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
        <div className="text-4xl mb-3">📦</div>
        <h3 className="text-base font-bold text-gray-900 mb-1">No Products Found</h3>
        <p className="text-sm text-gray-500">
          No products match your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-bold text-gray-900 text-xs uppercase tracking-wider min-w-[180px] sticky left-0 bg-gray-50 z-10">
                Product
              </th>
              <th className="text-left px-3 py-3 font-bold text-gray-900 text-xs uppercase tracking-wider w-[80px] sticky left-[180px] bg-gray-50 z-10">
                Unit
              </th>
              {activeBranches.map((branchId) => {
                const prices = branchMap[branchId];
                const first = prices?.[0];
                return (
                  <th
                    key={branchId}
                    className="text-center px-3 py-3 font-bold text-gray-900 text-xs uppercase tracking-wider min-w-[140px]"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] text-primary font-bold">{first?.brandName}</span>
                      <span className="text-[11px] text-gray-600 font-medium leading-tight">{first?.branchName}</span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {products.map((product, idx) => {
              const cheapest = getCheapestBranch(product);
              return (
                <tr
                  key={product.id}
                  className={`border-b border-gray-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} hover:bg-primary/5 transition-colors`}
                >
                  <td className="px-4 py-3 sticky left-0 z-10" style={{ backgroundColor: idx % 2 === 0 ? 'white' : 'rgba(249,250,251,0.5)' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const t = e.target as HTMLImageElement;
                            t.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9IiNGM0Y0RjYiLz48L3N2Zz4=';
                          }}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{product.name}</p>
                        <p className="text-[10px] text-gray-400">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-xs text-gray-500 font-medium sticky left-[180px] z-10" style={{ backgroundColor: idx % 2 === 0 ? 'white' : 'rgba(249,250,251,0.5)' }}>
                    {product.unit}
                  </td>
                  {activeBranches.map((branchId) => {
                    const priceEntry = product.prices.find((p) => p.branchId === branchId);
                    const isCheapest = cheapest?.branchId === branchId && priceEntry !== undefined;

                    return (
                      <td key={branchId} className="px-3 py-3 text-center">
                        {priceEntry ? (
                          <div className="flex flex-col items-center">
                            <div className="flex items-baseline gap-1">
                              {priceEntry.originalPrice && (
                                <span className="text-[11px] text-gray-400 line-through">
                                  {priceEntry.originalPrice.toFixed(2)}
                                </span>
                              )}
                              <span className={`text-sm font-bold ${isCheapest ? 'text-emerald-600' : 'text-gray-900'}`}>
                                AED {priceEntry.price.toFixed(2)}
                              </span>
                            </div>
                            {isCheapest && (
                              <span className="mt-1 inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-500 text-white text-[9px] font-black rounded uppercase tracking-wider">
                                <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                CHEAPEST
                              </span>
                            )}
                            {priceEntry.originalPrice && !isCheapest && (
                              <span className="mt-0.5 text-[9px] text-red-500 font-bold">
                                Save AED {(priceEntry.originalPrice - priceEntry.price).toFixed(2)}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
