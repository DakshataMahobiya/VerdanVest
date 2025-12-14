'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import type { PriceForecastOutput } from '@/ai/flows/price-forecast-flow';

interface InfluencingFactorsProps {
  factors: PriceForecastOutput['influencingFactors'];
}

export function InfluencingFactors({ factors }: InfluencingFactorsProps) {
  if (!factors || (!factors.positive?.length && !factors.negative?.length)) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Key Factors</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="flex items-center gap-2 font-semibold text-green-600">
            <ThumbsUp />
            Pros / Positive Signals
          </h4>
          <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {factors.positive.map((factor, index) => (
              <li key={`pos-${index}`}>{factor}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="flex items-center gap-2 font-semibold text-red-600">
            <ThumbsDown />
            Cons / Risks
          </h4>
          <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {factors.negative.map((factor, index) => (
              <li key={`neg-${index}`}>{factor}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
