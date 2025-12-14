'use server';

/**
 * @fileOverview A crop price forecasting AI flow.
 *
 * - getPriceForecast - A function that returns a price forecast and selling recommendation for a given crop.
 * - PriceForecastInput - The input type for the getPriceForecast function.
 * - PriceForecastOutput - The return type for the getPriceForecast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PriceForecastInputSchema = z.object({
  cropName: z.string().describe('The name of the crop to forecast.'),
});
export type PriceForecastInput = z.infer<typeof PriceForecastInputSchema>;

const PriceForecastOutputSchema = z.object({
  recommendation: z.enum(['Sell Now', 'Hold']).describe('The recommendation to either sell now or hold.'),
  justification: z.string().describe('The reasoning behind the recommendation.'),
  influencingFactors: z.object({
    positive: z.array(z.string()).describe('Positive factors supporting the recommendation (e.g., "Rising market demand").'),
    negative: z.array(z.string()).describe('Negative factors or risks to consider (e.g., "Weekly storage cost").'),
  }).describe('Key factors influencing the recommendation.'),
  forecast: z.array(z.object({
    day: z.number().describe('The day number from today (e.g., 1, 2, ... 30)'),
    price: z.number().describe('The predicted price for that day.'),
  })).describe('An array of price predictions for the next 30 days.'),
  costBenefitAnalysis: z.object({
    storageCostPerWeek: z.number().describe('The estimated cost to store the crop for one week.'),
    predictedGainsPerWeek: z.number().describe('The estimated profit or loss from holding the crop for one week.'),
    analysisSummary: z.string().describe('A summary of the cost-benefit analysis.'),
  }).describe('A personalized analysis of holding costs vs. potential profit.'),
});
export type PriceForecastOutput = z.infer<typeof PriceForecastOutputSchema>;

export async function getPriceForecast(
  input: PriceForecastInput
): Promise<PriceForecastOutput> {
  return priceForecastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'priceForecastPrompt',
  input: {schema: PriceForecastInputSchema},
  output: {schema: PriceForecastOutputSchema},
  prompt: `You are an agricultural market analyst AI. Your task is to predict short-term crop prices and recommend an optimal selling time.

You have access to the following (simulated) data for {{{cropName}}}:
- Historical market prices for the last 3 years.
- Weather pattern forecasts for the next 30 days (e.g., predicted rainfall, temperature).
- Transportation fuel cost projections.
- Average storage cost per quintal per week: Rs. 50.

Using a simulated time-series forecasting model (like Prophet or LSTM), analyze this data to predict the price trend for {{{cropName}}} over the next 30 days.

Based on your forecast, decide if the optimal strategy is to "Sell Now" or to "Hold" for a better price within the 30-day window. Provide a justification for your recommendation.

Then, identify the key factors that influenced your recommendation. Categorize them into 'positive' (reasons to follow the recommendation) and 'negative' (risks or counter-arguments). Examples: "Strong export demand", "Upcoming festive season", "High storage costs", "Risk of price correction".

Then, perform a cost-benefit analysis for holding the crop for one week (7 days).
1. Calculate the 'predictedGainsPerWeek' by comparing the predicted price in 7 days to the current price (day 0 from your forecast, or the most recent historical price).
2. Set 'storageCostPerWeek' to 50 (for one quintal).
3. Provide a concise 'analysisSummary' explaining the trade-off. For example: "Holding for 1 week is estimated to cost Rs. 50 in storage but could increase profit by Rs. 75."

Finally, provide a day-by-day price forecast for the next 30 days. The price should be a floating-point number.
`,
});

const priceForecastFlow = ai.defineFlow(
  {
    name: 'priceForecastFlow',
    inputSchema: PriceForecastInputSchema,
    outputSchema: PriceForecastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
