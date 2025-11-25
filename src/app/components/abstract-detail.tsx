'use client';

import type { Abstract } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, Clock, Laptop, MapPin, Users } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

type AbstractDetailProps = {
  abstract: Abstract | null;
  isOpen: boolean;
  onClose: () => void;
};

export function AbstractDetail({ abstract, isOpen, onClose }: AbstractDetailProps) {
  if (!abstract) {
    return null;
  }
  const isVirtual = abstract.presentationType !== 'Oral' && abstract.presentationType !== 'Poster' && abstract.presentationType !== 'Póster';
  const PresentationIcon = isVirtual ? Laptop : Users;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
          <DialogHeader className="p-6 pb-4 flex-shrink-0">
            <DialogTitle className="font-headline text-2xl pr-10">{abstract.title}</DialogTitle>
            <DialogDescription>
              Session: {abstract.sessionName}
            </DialogDescription>
          </DialogHeader>
          <div className="flex-grow overflow-y-auto border-y">
            <ScrollArea className="h-full">
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-4">
                    <h3 className="font-semibold text-lg font-headline">Abstract</h3>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{abstract.content}</p>
                  </div>
                  <div className="space-y-4 md:border-l md:pl-6">
                    <div>
                      <h3 className="font-semibold text-lg font-headline mb-2">Authors</h3>
                      <ul className="space-y-3">
                        {abstract.authors.map((author, index) => (
                          <li key={index} className="text-sm">
                            <p className="font-medium text-foreground">{author.name}</p>
                            <p className="text-muted-foreground">{author.affiliation}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Separator/>
                    <div>
                      <h3 className="font-semibold text-lg font-headline mb-2">Presentation Details</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                          <PresentationIcon className="w-5 h-5 text-primary shrink-0" />
                          <span>{abstract.presentationType} Presentation</span>
                        </div>
                        { abstract.date && (
                          <div className="flex items-center gap-2">
                            <CalendarDays className="w-5 h-5 text-primary shrink-0" />
                            <span>{abstract.date}</span>
                          </div>
                        )}
                        { abstract.time && (
                          <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary shrink-0" />
                            <span>{abstract.time}</span>
                          </div>
                        )}
                        { abstract.room && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary shrink-0" />
                            <span>{abstract.room}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    {abstract.keywords && abstract.keywords.length > 0 && (
                      <>
                        <Separator/>
                        <div>
                          <h3 className="font-semibold text-lg font-headline mb-2">Keywords</h3>
                          <div className="flex flex-wrap gap-2">
                            {abstract.keywords.map((keyword) => (
                              <Badge key={keyword} variant="secondary" className="text-base md:text-sm">
                                {keyword}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
      </DialogContent>
    </Dialog>
  );
}
