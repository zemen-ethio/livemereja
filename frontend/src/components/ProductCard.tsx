import { ProductWithPrices } from '@/lib/api';
import PriceTable from './PriceTable';

interface ProductCardProps {
  product: ProductWithPrices;
}

function formatPrice(price: number): string {
  return price.toFixed(2);
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">{product.product_name}</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              {product.category} &middot; {product.unit}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">From</div>
            <div className="text-xl font-bold text-cheapest">{formatPrice(product.lowest_price)} AED</div>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
          <span>{product.prices.length} store{product.prices.length !== 1 ? 's' : ''}</span>
          {product.highest_price > product.lowest_price && (
            <span className="text-cheapest">
              Save up to {formatPrice(product.highest_price - product.lowest_price)} AED
            </span>
          )}
        </div>
      </div>
      <PriceTable prices={product.prices} lowest_price={product.lowest_price} />
    </div>
  );
}
