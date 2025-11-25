'use client';

import { getAbstractRecommendations } from "@/ai/flows/abstract-recommendations";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import type { Abstract } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AbstractCard } from "./abstract-card";

const VIEWED_ABSTRACTS_KEY = 'viewedAbstracts';

function getViewedAbstracts(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(VIEWED_ABSTRACTS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to get viewed abstracts from localStorage", error);
    return [];
  }
}

type RecommendationsProps = {
  allAbstracts: Abstract[];
  onViewDetail: (abstract: Abstract) => void;
};

export function Recommendations({ allAbstracts, onViewDetail }: RecommendationsProps) {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<Abstract[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    startTransition(async () => {
      const viewedAbstracts = getViewedAbstracts();

      if (viewedAbstracts.length < 2) {
        toast({
          title: "Not Enough History",
          description: "Please view at least 2 abstracts to get personalized recommendations.",
        });
        return;
      }

      try {
        const result = await getAbstractRecommendations({
          viewedAbstracts: viewedAbstracts,
          searchHistory: [], // Not implemented in this version
        });

        if (result.recommendations && result.recommendations.length > 0) {
          const recommendedAbstracts = allAbstracts.filter(a => result.recommendations.includes(a.id) && !viewedAbstracts.includes(a.id));
          
          if(recommendedAbstracts.length > 0) {
            setRecommendations(recommendedAbstracts);
            setIsDialogOpen(true);
          } else {
             toast({
              title: "Up to Date!",
              description: "We couldn't find any new recommendations based on your history.",
            });
          }
        } else {
          toast({
            title: "No Recommendations Found",
            description: "We couldn't find any recommendations based on your history.",
          });
        }
      } catch (error) {
        console.error("Error getting recommendations:", error);
        toast({
          title: "AI Error",
          description: "Could not fetch recommendations. Please try again later.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <>
      <Button onClick={handleGetRecommendations} disabled={isPending} variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        Get AI Recommendations
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-6xl">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Your Personal Recommendations</DialogTitle>
            <DialogDescription>Based on your viewing history, we think you'll find these interesting.</DialogDescription>
          </DialogHeader>
          {recommendations.length > 0 ? (
            <div className="grid gap-6 py-4 md:grid-cols-2 lg:grid-cols-3 max-h-[70vh] overflow-y-auto">
              {recommendations.map(abstract => (
                <AbstractCard key={abstract.id} abstract={abstract} onViewDetail={(abs) => {
                  setIsDialogOpen(false);
                  onViewDetail(abs);
                }} />
              ))}
            </div>
          ) : (
             <div className="text-center py-10 text-muted-foreground">
               No new recommendations to show.
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
