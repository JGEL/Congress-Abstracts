// This is a server action.
'use server';

/**
 * @fileOverview Provides AI-powered recommendations for abstracts or sessions based on user history.
 *
 * - `getAbstractRecommendations` -  A function that generates abstract recommendations.
 * - `AbstractRecommendationsInput` - The input type for the `getAbstractRecommendations` function.
 * - `AbstractRecommendationsOutput` - The output type for the `getAbstractRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AbstractRecommendationsInputSchema = z.object({
  searchHistory: z
    .array(z.string())
    .describe('The user search history, each item is a search query.'),
  viewedAbstracts: z
    .array(z.string())
    .describe('The list of IDs for abstracts the user has viewed.'),
  currentTopic: z.string().optional().describe('The current topic of interest.'),
});
export type AbstractRecommendationsInput = z.infer<typeof AbstractRecommendationsInputSchema>;

const AbstractRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of recommended abstract or session IDs.'),
});
export type AbstractRecommendationsOutput = z.infer<typeof AbstractRecommendationsOutputSchema>;

export async function getAbstractRecommendations(input: AbstractRecommendationsInput): Promise<AbstractRecommendationsOutput> {
  return abstractRecommendationsFlow(input);
}

const abstractRecommendationsPrompt = ai.definePrompt({
  name: 'abstractRecommendationsPrompt',
  input: {schema: AbstractRecommendationsInputSchema},
  output: {schema: AbstractRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides recommendations for abstracts or sessions in a medical conference.

  Based on the user's search history, viewed abstracts, and current topic of interest, recommend a list of abstract or session IDs that might be relevant to the user.

  Search History: {{searchHistory}}
  Viewed Abstracts: {{viewedAbstracts}}
  Current Topic: {{currentTopic}}

  Consider the intersection of different fields, for example, if the user is interested in cardiovascular topics and diabetes, recommend content about the intersection of those fields.

  Return only a list of abstract or session IDs.`,
});

const abstractRecommendationsFlow = ai.defineFlow(
  {
    name: 'abstractRecommendationsFlow',
    inputSchema: AbstractRecommendationsInputSchema,
    outputSchema: AbstractRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await abstractRecommendationsPrompt(input);
    return output!;
  }
);
