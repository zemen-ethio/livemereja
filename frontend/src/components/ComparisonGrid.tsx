'use client';

import { useMemo } from 'react';
import { ProductWithPrices, StorePrice } from '@/lib/api';

interface ComparisonGridProps {
  products: ProductWithPrices[];
}

function formatPrice(price: number): string {
  return `AED ${price.toFixed(2)}`;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-AE', { day: 'numeric', month: 'short' });
}

export default function ComparisonGrid({ products }: ComparisonGridProps) {
  const storeNames = useMemo(() => {
    const names = Array.from(
      new Set(products.flatMap((p) => p.prices.map((pr) => pr.store_name)))
    );
    return names.sort();
  }, [products]);

  const priceMap = useMemo(() => {
    const map = new Map<string, StorePrice>();
    for (const product of products) {
      for (const price of product.prices) {
        map.set(`${product.product_id}-${price.store_name}`, price);
      }
    }
    return map;
  }, [products]);

  if (products.length === 0) return null;

  return (
    <div className="table-scroll border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
      <table className="w-full text-sm border-collapse min-w-[700px]">
        <thead>
          <tr className="bg-gray-900 text-white">
            <th className="text-left py-3 px-4 font-semibold text-sm sticky left-0 bg-gray-900 z-10 min-w-[200px]">
              Product
            </th>
            <th className="text-left py-3 px-2 font-medium text-xs text-gray-300 min-w-[100px]">
              Unit
            </th>
            {storeNames.map((store) => (
              <th
                key={store}
                className="text-center py-3 px-3 font-semibold text-sm min-w-[130px]"
              >
                {store}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product, rowIdx) => {
            const pricesForProduct = storeNames.map(
              (store) => priceMap.get(`${product.product_id}-${store}`) || null
            );
            const validPrices = pricesForProduct
              .filter((p): p is StorePrice => p !== null)
              .map((p) => p.price);
            const cheapest = validPrices.length > 0 ? Math.min(...validPrices) : null;

            return (
              <tr
                key={product.product_id}
                className={`border-b border-gray-100 transition-colors hover:bg-blue-50/50 ${
                  rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                }`}
              >
                <td className="py-3 px-4 sticky left-0 z-10 bg-inherit">
                  <div>
                    <span className="font-semibold text-gray-900">
                      {product.product_name}
                    </span>
                    <span className="ml-2 text-xs text-gray-400">{product.category}</span>
                  </div>
                </td>
                <td className="py-3 px-2 text-gray-500 text-xs">{product.unit}</td>
                {pricesForProduct.map((price, colIdx) => {
                  if (!price) {
                    return (
                      <td
                        key={colIdx}
                        className="py-3 px-3 text-center text-gray-300"
                      >
                        -
                      </td>
                    );
                  }

                  const isCheapest = cheapest !== null && price.price === cheapest;
                  const hasDiscount =
                    price.original_price !== null && price.original_price > price.price;
                  const savingsPercent = hasDiscount
                    ? Math.round(
                        ((price.original_price! - price.price) /
                          price.original_price!) *
                          100
                      )
                    : 0;

                  return (
                    <td
                      key={colIdx}
                      className={`py-3 px-3 text-center font-medium transition-colors ${
                        isCheapest
                          ? 'bg-green-50'
                          : ''
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <span
                          className={`text-sm ${
                            isCheapest
                              ? 'text-green-700 font-bold text-base'
                              : price.in_stock
                              ? 'text-gray-900'
                              : 'text-gray-400'
                          }`}
                        >
                          {formatPrice(price.price)}
                        </span>
                        {hasDiscount && (
                          <div className="flex items-center gap-1 mt-0.5">
                            <span className="text-[10px] text-gray-400 line-through">
                              {formatPrice(price.original_price!)}
                            </span>
                            <span className="text-[10px] font-bold text-red-500">
                              -{savingsPercent}%
                            </span>
                          </div>
                        )}
                        {isCheapest && (
                          <span className="mt-1 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-600 text-white leading-none">
                            CHEAPEST
                          </span>
                        )}
                        {!price.in_stock && (
                          <span className="mt-1 text-[10px] text-red-400 font-medium">
                            Out of stock
                          </span>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
