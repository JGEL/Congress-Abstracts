'use client';

import type { Abstract } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Building, CalendarDays, Laptop, MapPin, Tags, User, Users } from 'lucide-react';
import React from 'react';

type AbstractCardProps = {
  abstract: Abstract;
  onViewDetail: (abstract: Abstract) => void;
};

export function AbstractCard({ abstract, onViewDetail }: AbstractCardProps) {
  const authors = abstract.authors.map(author => author.name).join(', ');
  const affiliations = abstract.authors.map(a => a.affiliation).filter((v, i, a) => a.indexOf(v) === i).join(', ');
  const isVirtual = abstract.presentationType !== 'Oral' && abstract.presentationType !== 'Poster' && abstract.presentationType !== 'Póster';
  const PresentationIcon = isVirtual ? Laptop : Users;

  return (
    <Card className="flex flex-col h-full hover:shadow-accent/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-lg leading-snug">{abstract.title}</CardTitle>
        <CardDescription className="flex items-start gap-2 pt-2 text-ellipsis overflow-hidden whitespace-nowrap">
          <User className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-label="Authors" />
          <span className="flex-1 truncate">{authors}</span>
        </CardDescription>
        <CardDescription className="flex items-start gap-2 text-ellipsis overflow-hidden whitespace-nowrap">
           <Building className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-label="Affiliations" />
           <span className="flex-1 truncate">{affiliations}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <PresentationIcon className="w-4 h-4 shrink-0" />
          <Badge variant={isVirtual ? 'secondary' : 'outline'}>{abstract.presentationType}</Badge>
        </div>
        {abstract.date && abstract.time && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="w-4 h-4 shrink-0" />
            <span>{abstract.date} at {abstract.time}</span>
          </div>
        )}
        {abstract.room && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{abstract.room}</span>
            </div>
        )}
        {abstract.keywords.length > 0 && (
          <div className="flex items-start gap-2 pt-2">
            <Tags className="w-4 h-4 mt-1 shrink-0 text-muted-foreground" />
            <div className="flex flex-wrap gap-1">
              {abstract.keywords.slice(0, 3).map((keyword) => (
                <Badge key={keyword} variant="secondary">
                  {keyword}
                </Badge>
              ))}
              {abstract.keywords.length > 3 && <Badge variant="secondary">...</Badge>}
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={() => onViewDetail(abstract)} className="w-full" variant="outline">
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}

    