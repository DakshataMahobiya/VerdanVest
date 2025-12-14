import { TrendAnalyzer } from '@/components/market-insights/trend-analyzer';

export default function MarketInsightsPage() {
  return (
    <div className="flex flex-col gap-4">
       <div>
        <p className="text-lg text-muted-foreground">
          Leverage our AI to analyze market data. Enter a market or sector to get a concise summary of the latest trends and inform your investment decisions.
        </p>
      </div>
      <TrendAnalyzer />
    </div>
  );
}
