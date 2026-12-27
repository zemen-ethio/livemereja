'use client';

import { Product, getLowestPrice, getHighestPrice } from '@/lib/products-data';

export default function ProductCard({ product }: { product: Product }) {
  const lowestPrice = getLowestPrice(product);
  const highestPrice = getHighestPrice(product);
  const hasDiscount = product.prices.some((p) => p.originalPrice && p.originalPrice > p.price);
  const maxSaving = Math.max(
    ...product.prices.filter((p) => p.originalPrice).map((p) => p.originalPrice! - p.price),
    0
  );

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
      <div className="relative p-3 pb-0">
        {hasDiscount && (
          <span className="absolute top-2 left-2 z-10 px-2 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded">
            Save AED {maxSaving.toFixed(2)}
          </span>
        )}
        <div className="aspect-square flex items-center justify-center p-2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
            onError={(e) => {
              const t = e.target as HTMLImageElement;
              t.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiNGM0Y0RjYiLz48cGF0aCBkPSJNMTAwIDYwQzExNi41NjkgNjAgMTMwIDczLjQzMSAxMzAgOTBDMTMwIDEwNi41NjkgMTE2LjU2OSAxMjAgMTAwIDEyMEM4My40MzEyIDEyMCA3MCAxMDYuNTY5IDcwIDkwQzcwIDczLjQzMSA4My40MzEyIDYwIDEwMCA2MFoiIGZpbGw9IiNENUQ4REMiLz48L3N2Zz4=';
            }}
          />
        </div>
      </div>

      <div className="px-3 pb-3 flex flex-col flex-1">
        <p className="text-[11px] text-gray-500 font-medium leading-tight mb-0.5">{product.brand}</p>
        <h3 className="text-sm font-bold text-gray-900 leading-tight mb-0.5 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>
        <p className="text-[11px] text-gray-400 mb-2">{product.size}</p>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-lg font-black text-primary">
              AED {lowestPrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through">
                AED {highestPrice.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className={`w-3 h-3 ${star <= Math.round(product.rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[11px] text-gray-400">{product.rating.toFixed(1)}</span>
            <span className="text-[11px] text-gray-400">({product.reviewCount})</span>
          </div>

          <button className="w-full py-2 bg-primary text-white text-sm font-bold rounded hover:bg-primary/90 transition text-center">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
