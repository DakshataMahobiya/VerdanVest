'use server';

/**
 * @fileOverview Summarizes market trends using AI to provide concise insights for informed investment decisions.
 *
 * - getMarketTrendSummary - A function that generates a summary of market trends.
 * - MarketTrendSummaryInput - The input type for the getMarketTrendSummary function.
 * - MarketTrendSummaryOutput - The return type for the getMarketTrendSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MarketTrendSummaryInputSchema = z.object({
  query: z
    .string()
    .describe('The specific market or sector to analyze for trends.'),
});
export type MarketTrendSummaryInput = z.infer<typeof MarketTrendSummaryInputSchema>;

const MarketTrendSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the latest market trends and insights for the specified market or sector.'
    ),
});
export type MarketTrendSummaryOutput = z.infer<typeof MarketTrendSummaryOutputSchema>;

export async function getMarketTrendSummary(
  input: MarketTrendSummaryInput
): Promise<MarketTrendSummaryOutput> {
  return marketTrendSummaryFlow(input);
}

const marketTrendSummaryPrompt = ai.definePrompt({
  name: 'marketTrendSummaryPrompt',
  input: {schema: MarketTrendSummaryInputSchema},
  output: {schema: MarketTrendSummaryOutputSchema},
  prompt: `You are an AI assistant expert at summarizing market trends. Please provide a concise summary of the latest market trends for the following market or sector: {{{query}}}. Focus on key insights and relevant data to inform investment decisions.`,
});

const marketTrendSummaryFlow = ai.defineFlow(
  {
    name: 'marketTrendSummaryFlow',
    inputSchema: MarketTrendSummaryInputSchema,
    outputSchema: MarketTrendSummaryOutputSchema,
  },
  async input => {
    const {output} = await marketTrendSummaryPrompt(input);
    return output!;
  }
);
