interface EmptyStateProps {
  title?: string;
  message?: string;
  suggestions?: string[];
}

export default function EmptyState({
  title = 'No results found',
  message = 'We couldn\'t find any products matching your search.',
  suggestions = [
    'Check your spelling',
    'Try a more general search term',
    'Remove some filters',
    'Search for a different product',
  ],
}: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-4">
      <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-6">{message}</p>
      {suggestions.length > 0 && (
        <div className="max-w-sm mx-auto">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Suggestions</p>
          <ul className="text-sm text-gray-500 space-y-1">
            {suggestions.map((s, i) => (
              <li key={i} className="flex items-center justify-center gap-1.5">
                <svg className="w-3 h-3 text-gray-300 flex-shrink-0" fill="currentColor" viewBox="0 0 8 8">
                  <circle cx="4" cy="4" r="3" />
                </svg>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
