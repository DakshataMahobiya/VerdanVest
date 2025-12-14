'use server';
import { getMarketTrendSummary } from '@/ai/flows/market-trend-summarization';

type FormState = {
  summary: string;
  error: string | null;
};

export async function analyzeTrends(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const query = formData.get('query') as string;
  if (!query || query.trim().length === 0) {
    return { summary: '', error: 'Please enter a market or sector to analyze.' };
  }
  
  try {
    const result = await getMarketTrendSummary({ query });
    return { summary: result.summary, error: null };
  } catch (e) {
    console.error(e);
    return {
      summary: '',
      error: 'Failed to analyze trends. Please try again later.',
    };
  }
}
