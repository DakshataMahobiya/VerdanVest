'use server';
import { getPriceForecast, type PriceForecastOutput } from '@/ai/flows/price-forecast-flow';

export type PriceForecastState = {
  data: PriceForecastOutput | null;
  error: string | null;
};

export async function generateForecast(
  prevState: PriceForecastState,
  formData: FormData
): Promise<PriceForecastState> {
  const cropName = formData.get('cropName') as string;
  if (!cropName || cropName.trim().length === 0) {
    return { data: null, error: 'Please select a crop to analyze.' };
  }
  
  try {
    const result = await getPriceForecast({ cropName });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: 'Failed to generate forecast. Please try again later.',
    };
  }
}
