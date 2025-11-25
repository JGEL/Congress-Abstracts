'use client';

import type { Abstract } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import React, { useState, useMemo, useEffect } from 'react';
import { AbstractCard } from './abstract-card';
import { AbstractDetail } from './abstract-detail';
import { Recommendations } from './recommendations';

const VIEWED_ABSTRACTS_KEY = 'viewedAbstracts';

function addToViewedHistory(abstractId: string) {
  if (typeof window === 'undefined') return;
  try {
    const stored = localStorage.getItem(VIEWED_ABSTRACTS_KEY);
    const viewedIds = stored ? new Set(JSON.parse(stored)) : new Set();
    viewedIds.add(abstractId);
    localStorage.setItem(VIEWED_ABSTRACTS_KEY, JSON.stringify(Array.from(viewedIds)));
  } catch (error) {
    console.error("Failed to update viewed history:", error);
  }
}

type AbstractListProps = {
  abstracts: Abstract[];
};

export function AbstractList({ abstracts }: AbstractListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAbstract, setSelectedAbstract] = useState<Abstract | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(searchQuery);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  const filteredAbstracts = useMemo(() => {
    const lowercasedQuery = debouncedSearchQuery.toLowerCase();
    if (!lowercasedQuery) {
      return abstracts;
    }
    return abstracts.filter((abstract) => {
      const isMatch =
        abstract.title.toLowerCase().includes(lowercasedQuery) ||
        abstract.sessionName.toLowerCase().includes(lowercasedQuery) ||
        abstract.authors.some(author =>
          author.name.toLowerCase().includes(lowercasedQuery) ||
          author.affiliation.toLowerCase().includes(lowercasedQuery)
        ) ||
        abstract.keywords.some(keyword =>
          keyword.toLowerCase().includes(lowercasedQuery)
        );
      return isMatch;
    });
  }, [abstracts, debouncedSearchQuery]);

  const handleViewDetail = (abstract: Abstract) => {
    setSelectedAbstract(abstract);
    setIsDetailOpen(true);
    addToViewedHistory(abstract.id);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setTimeout(() => {
      setSelectedAbstract(null);
    }, 300);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search abstracts"
            placeholder="Search by title, author, keyword..."
            className="pl-10 text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Recommendations allAbstracts={abstracts} onViewDetail={handleViewDetail} />
      </div>

      {filteredAbstracts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAbstracts.map((abstract) => (
            <AbstractCard
              key={abstract.id}
              abstract={abstract}
              onViewDetail={handleViewDetail}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-headline font-semibold">No Results Found</h2>
          <p className="text-muted-foreground mt-2">
            Try adjusting your search terms.
          </p>
        </div>
      )}

      <AbstractDetail
        abstract={selectedAbstract}
        isOpen={isDetailOpen}
        onClose={handleCloseDetail}
      />
    </div>
  );
}
