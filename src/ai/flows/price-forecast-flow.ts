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
  forecast: z.array(z.object({
    day: z.number().describe('The day number from today (e.g., 1, 2, ... 30)'),
    price: z.number().describe('The predicted price for that day.'),
  })).describe('An array of price predictions for the next 30 days.')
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

Using a simulated time-series forecasting model (like Prophet or LSTM), analyze this data to predict the price trend for {{{cropName}}} over the next 30 days.

Based on your forecast, decide if the optimal strategy is to "Sell Now" or to "Hold" for a better price within the 30-day window.

Provide a justification for your recommendation, mentioning how the simulated weather and fuel costs influenced your decision.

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
