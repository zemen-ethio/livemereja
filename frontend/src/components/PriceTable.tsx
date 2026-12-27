'use client';

interface PriceTableProps {
  prices: {
    store_name: string;
    store_location: string;
    emirate: string;
    price: number;
    original_price: number | null;
    in_stock: boolean;
    last_updated: string;
  }[];
  lowest_price: number;
}

function formatPrice(price: number): string {
  return price.toFixed(2);
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-AE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export default function PriceTable({ prices, lowest_price }: PriceTableProps) {
  const sorted = [...prices].sort((a, b) => a.price - b.price);

  return (
    <div className="table-scroll">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left py-2.5 px-3 font-semibold text-gray-600 uppercase text-xs tracking-wider">Store</th>
            <th className="text-left py-2.5 px-3 font-semibold text-gray-600 uppercase text-xs tracking-wider">Location</th>
            <th className="text-left py-2.5 px-3 font-semibold text-gray-600 uppercase text-xs tracking-wider">Emirate</th>
            <th className="text-right py-2.5 px-3 font-semibold text-gray-600 uppercase text-xs tracking-wider">Price (AED)</th>
            <th className="text-center py-2.5 px-3 font-semibold text-gray-600 uppercase text-xs tracking-wider">Status</th>
            <th className="text-left py-2.5 px-3 font-semibold text-gray-600 uppercase text-xs tracking-wider">Updated</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((price, i) => {
            const isCheapest = price.price === lowest_price;
            const hasDiscount = price.original_price !== null && price.original_price > price.price;
            const savingsPercent = hasDiscount
              ? Math.round(((price.original_price! - price.price) / price.original_price!) * 100)
              : 0;

            return (
              <tr
                key={`${price.store_name}-${price.store_location}-${i}`}
                className={`border-b border-gray-100 transition-colors ${
                  isCheapest ? 'bg-green-50' : 'hover:bg-gray-50'
                }`}
              >
                <td className="py-2.5 px-3 font-medium text-gray-900">
                  <div className="flex items-center gap-2">
                    {price.store_name}
                    {isCheapest && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-cheapest text-white">
                        CHEAPEST
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-2.5 px-3 text-gray-600">{price.store_location}</td>
                <td className="py-2.5 px-3 text-gray-600">{price.emirate}</td>
                <td className="py-2.5 px-3 text-right font-semibold">
                  <span className={isCheapest ? 'text-cheapest text-lg' : 'text-gray-900'}>
                    {formatPrice(price.price)}
                  </span>
                  {hasDiscount && (
                    <div className="flex items-center justify-end gap-1.5 mt-0.5">
                      <span className="text-xs text-gray-400 line-through">
                        {formatPrice(price.original_price!)}
                      </span>
                      <span className="text-xs font-bold text-expensive">
                        -{savingsPercent}%
                      </span>
                    </div>
                  )}
                </td>
                <td className="py-2.5 px-3 text-center">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      price.in_stock
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {price.in_stock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-gray-500 text-xs">{formatDate(price.last_updated)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
