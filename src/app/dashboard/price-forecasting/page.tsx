import { ForecastAnalyzer } from '@/components/price-forecasting/forecast-analyzer';

export default function PriceForecastingPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-lg text-muted-foreground">
          Select a crop to generate a 30-day price forecast and receive an AI-powered recommendation on when to sell.
        </p>
      </div>
      <ForecastAnalyzer />
    </div>
  );
}
