'use server';
import {
  getInvestmentProjectRecommendations,
  type InvestmentProjectRecommendationOutput,
} from '@/ai/flows/investment-project-recommendation';

export type RecommendationState = {
  data: InvestmentProjectRecommendationOutput | null;
  error: string | null;
};

export async function getRecommendations(
  prevState: RecommendationState,
  formData: FormData
): Promise<RecommendationState> {
  const riskProfile = formData.get('riskProfile') as string;
  const investmentGoals = formData.get('investmentGoals') as string;
  const marketConditions = formData.get('marketConditions') as string;

  if (!riskProfile || !investmentGoals || !marketConditions) {
    return { data: null, error: 'Please fill out all fields.' };
  }

  try {
    const result = await getInvestmentProjectRecommendations({
      riskProfile,
      investmentGoals,
      marketConditions,
    });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: 'Failed to get recommendations. Please try again later.',
    };
  }
}
