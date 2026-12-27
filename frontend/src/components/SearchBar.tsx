'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  defaultValue?: string;
  size?: 'normal' | 'large';
}

export default function SearchBar({ onSearch, defaultValue = '', size = 'normal' }: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) onSearch(trimmed);
  };

  const inputClasses = size === 'large'
    ? 'w-full px-6 py-4 text-lg rounded-full border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all'
    : 'w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all';

  return (
    <form onSubmit={handleSubmit} className="relative">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        width={size === 'large' ? 24 : 18}
        height={size === 'large' ? 24 : 18}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for products... (e.g., milk, rice, avocado)"
        className={inputClasses}
      />
      <button
        type="submit"
        className={`absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white font-medium hover:bg-primary-600 transition-colors ${
          size === 'large' ? 'px-6 py-2 text-base' : 'px-4 py-1.5 text-sm'
        } rounded-full`}
      >
        Search
      </button>
    </form>
  );
}
