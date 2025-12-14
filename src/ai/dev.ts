import { config } from 'dotenv';
config();

import '@/ai/flows/investment-project-recommendation.ts';
import '@/ai/flows/market-trend-summarization.ts';
import '@/ai/flows/price-forecast-flow.ts';
import '@/ai/flows/chatbot-flow.ts';
import '@/services/market-data-service.ts';
