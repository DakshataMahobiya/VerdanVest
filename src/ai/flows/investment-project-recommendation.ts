'use server';

/**
 * @fileOverview AI-driven investment project recommendations flow.
 *
 * - getInvestmentProjectRecommendations - A function that returns investment project recommendations.
 * - InvestmentProjectRecommendationInput - The input type for the getInvestmentProjectRecommendations function.
 * - InvestmentProjectRecommendationOutput - The return type for the getInvestmentProjectRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InvestmentProjectRecommendationInputSchema = z.object({
  riskProfile: z
    .string()
    .describe(
      'The user risk profile, can be conservative, moderate, or aggressive.'
    ),
  investmentGoals: z
    .string()
    .describe(
      'The investment goals of the user, such as long-term growth, or dividends.'
    ),
  marketConditions: z
    .string()
    .describe('The current market conditions, such as bull market, or bear market.'),
});
export type InvestmentProjectRecommendationInput = z.infer<
  typeof InvestmentProjectRecommendationInputSchema
>;

const InvestmentProjectRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      project: z.string().describe('The name of the project.'),
      description: z.string().describe('A short description of the project.'),
      roiProjection: z.number().describe('The projected ROI of the project.'),
      riskAssessment: z.string().describe('The risk assessment of the project.'),
    })
  ),
});
export type InvestmentProjectRecommendationOutput = z.infer<
  typeof InvestmentProjectRecommendationOutputSchema
>;

export async function getInvestmentProjectRecommendations(
  input: InvestmentProjectRecommendationInput
): Promise<InvestmentProjectRecommendationOutput> {
  return investmentProjectRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'investmentProjectRecommendationPrompt',
  input: {schema: InvestmentProjectRecommendationInputSchema},
  output: {schema: InvestmentProjectRecommendationOutputSchema},
  prompt: `You are an AI investment advisor specializing in agricultural projects.

Based on the user's risk profile, investment goals, and current market conditions, you will recommend a list of investment projects.

Risk Profile: {{{riskProfile}}}
Investment Goals: {{{investmentGoals}}}
Market Conditions: {{{marketConditions}}}

Recommend a diverse set of projects.

Format your output as a valid JSON array of investment project recommendations.
`,
});

const investmentProjectRecommendationFlow = ai.defineFlow(
  {
    name: 'investmentProjectRecommendationFlow',
    inputSchema: InvestmentProjectRecommendationInputSchema,
    outputSchema: InvestmentProjectRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
