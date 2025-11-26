'use client';

import type { Abstract } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import React, { useState, useMemo, useEffect } from 'react';
import { AbstractCard } from './abstract-card';
import { AbstractDetail } from './abstract-detail';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
  const [selectedDay, setSelectedDay] = useState('all');
  const [selectedTime, setSelectedTime] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState('all');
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

  const { uniqueDays, uniqueTimes, uniqueRooms } = useMemo(() => {
    const days = new Set<string>();
    const times = new Set<string>();
    const rooms = new Set<string>();
    abstracts.forEach(abstract => {
      if (abstract.date) days.add(abstract.date);
      if (abstract.time) times.add(abstract.time);
      if (abstract.room) rooms.add(abstract.room);
    });
    return {
      uniqueDays: Array.from(days).sort(),
      uniqueTimes: Array.from(times).sort(),
      uniqueRooms: Array.from(rooms).sort(),
    };
  }, [abstracts]);

  const filteredAbstracts = useMemo(() => {
    const lowercasedQuery = debouncedSearchQuery.toLowerCase();
    
    return abstracts.filter((abstract) => {
      const dayMatch = selectedDay === 'all' || abstract.date === selectedDay;
      const timeMatch = selectedTime === 'all' || abstract.time === selectedTime;
      const roomMatch = selectedRoom === 'all' || abstract.room === selectedRoom;

      const searchMatch = !lowercasedQuery || (
        abstract.title.toLowerCase().includes(lowercasedQuery) ||
        abstract.sessionName.toLowerCase().includes(lowercasedQuery) ||
        abstract.authors.some(author =>
          author.name.toLowerCase().includes(lowercasedQuery) ||
          author.affiliation.toLowerCase().includes(lowercasedQuery)
        ) ||
        (abstract.keywords && abstract.keywords.some(keyword =>
          keyword.toLowerCase().includes(lowercasedQuery)
        ))
      );

      return dayMatch && timeMatch && roomMatch && searchMatch;
    });
  }, [abstracts, debouncedSearchQuery, selectedDay, selectedTime, selectedRoom]);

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
        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <Select value={selectedDay} onValueChange={setSelectedDay}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by day" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Days</SelectItem>
              {uniqueDays.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={selectedTime} onValueChange={setSelectedTime}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Times</SelectItem>
              {uniqueTimes.map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={selectedRoom} onValueChange={setSelectedRoom}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by room" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Rooms</SelectItem>
              {uniqueRooms.map(room => <SelectItem key={room} value={room}>{room}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredAbstracts.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
            Try adjusting your search or filter terms.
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
