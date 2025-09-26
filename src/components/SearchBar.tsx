'use client';

import { useState, useEffect } from 'react';
import Fuse from 'fuse.js';
import { Article } from '@/types';

interface SearchBarProps {
  articles: Article[];
  onResults: (results: Article[]) => void;
}

const SearchBar = ({ articles, onResults }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [fuse, setFuse] = useState<Fuse<Article> | null>(null);

  useEffect(() => {
    const fuseInstance = new Fuse(articles, {
      keys: [
        { name: 'title', weight: 2 },
        { name: 'excerpt', weight: 1.5 },
        { name: 'tags', weight: 1 },
        { name: 'category', weight: 1 },
        { name: 'content', weight: 0.5 }
      ],
      threshold: 0.3,
      distance: 100,
    });
    setFuse(fuseInstance);
  }, [articles]);

  useEffect(() => {
    if (!fuse) return;

    if (query.trim() === '') {
      onResults(articles);
    } else {
      const results = fuse.search(query).map(result => result.item);
      onResults(results);
    }
  }, [query, fuse, articles, onResults]);

  return (
    <div className="max-w-2xl mx-auto mb-12">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Cerca articoli, tag, categorie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-gray-900"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      {query && (
        <p className="mt-2 text-sm text-gray-600 text-center">
          Ricerca per: &quot;{query}&quot;
        </p>
      )}
    </div>
  );
};

export default SearchBar;
