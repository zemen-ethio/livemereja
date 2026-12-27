'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  defaultValue?: string;
}

export default function SearchBar({ onSearch, defaultValue = '' }: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-stretch bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm hover:border-gray-400 transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20">
        {/* Search icon */}
        <div className="flex items-center pl-4 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products (e.g., MILK, RICE, CHOCOLATE)..."
          className="flex-1 px-3 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none bg-transparent min-w-0"
        />

        {/* Search button */}
        <button
          type="submit"
          className="px-6 py-3 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search
        </button>
      </div>
    </form>
  );
}
