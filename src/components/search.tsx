"use client";

import React, { useState, useEffect, useRef } from 'react';
import type { Term } from '@/lib/marketing-data';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search as SearchIcon } from 'lucide-react';

export function Search({ terms }: { terms: Term[] }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Term[]>([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (query.length > 1) {
      const filteredResults = terms.filter(
        (term) =>
          term.term.toLowerCase().includes(query.toLowerCase()) ||
          term.definition.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filteredResults);
      setShowResults(true);
    } else {
      setShowResults(false);
      setResults([]);
    }
  }, [query, terms]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowResults(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchRef]);

  const handleSelectTerm = (termId: string) => {
    setQuery('');
    setShowResults(false);
    router.push(`/term/${termId}`);
  };

  return (
    <div className="relative w-full" ref={searchRef}>
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for a marketing term..."
          className="w-full pl-10 text-base py-6 rounded-lg shadow-inner"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 1 && setShowResults(true)}
          aria-label="Search for a marketing term"
        />
      </div>
      {showResults && results.length > 0 && (
        <Card className="absolute top-full mt-2 w-full z-50 max-h-80 overflow-y-auto shadow-lg">
          <CardContent className="p-2">
            <ul>
              {results.map((term) => (
                <li key={term.id}>
                  <button
                    onClick={() => handleSelectTerm(term.id)}
                    className="w-full text-left p-3 rounded-md hover:bg-accent/50 transition-colors"
                  >
                    <div className="font-semibold text-primary">
                      {term.term}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {term.definition}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
      {showResults && results.length === 0 && query.length > 1 && (
        <Card className="absolute top-full mt-2 w-full z-50 shadow-lg">
          <CardContent className="p-4 text-center text-muted-foreground">
            No results found for "{query}"
          </CardContent>
        </Card>
      )}
    </div>
  );
}
