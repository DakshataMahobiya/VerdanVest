'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { getRecommendations } from '@/app/dashboard/advisor/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Loader,
  Sparkles,
  Terminal,
  BarChart,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '../ui/badge';
import type { InvestmentProjectRecommendationOutput } from '@/ai/flows/investment-project-recommendation';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader className="mr-2 animate-spin" />
          Generating Recommendations...
        </>
      ) : (
        <>
          <Sparkles className="mr-2" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

function RecommendationCard({ recommendation }: { recommendation: InvestmentProjectRecommendationOutput['recommendations'][0] }) {
    const riskVariant = {
        Low: 'default',
        Medium: 'secondary',
        High: 'destructive',
    }[recommendation.riskAssessment] as 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined;
    
  return (
    <Card>
      <CardHeader>
        <CardTitle>{recommendation.project}</CardTitle>
        <div className="flex items-center justify-between pt-2">
           <div className="flex items-center gap-2 text-primary">
            <TrendingUp className="h-5 w-5" />
            <span className="text-lg font-bold">{recommendation.roiProjection}% ROI</span>
          </div>
          <Badge variant={riskVariant}>{recommendation.riskAssessment} Risk</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription>{recommendation.description}</CardDescription>
      </CardContent>
    </Card>
  );
}

export function RecommendationEngine() {
  const initialState = { data: null, error: null };
  const [state, formAction] = useActionState(getRecommendations, initialState);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Investment Profile</CardTitle>
          <CardDescription>
            Select your preferences and we'll find the best projects for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="risk-profile" className="flex items-center gap-2">
                <BarChart className="text-muted-foreground" />
                Risk Profile
              </Label>
              {isClient && (
                 <Select name="riskProfile" required>
                  <SelectTrigger id="risk-profile">
                    <SelectValue placeholder="Select your risk tolerance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="conservative">Conservative</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="aggressive">Aggressive</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="investment-goals" className="flex items-center gap-2">
                <Target className="text-muted-foreground" />
                Investment Goals
              </Label>
               {isClient && (
                <Select name="investmentGoals" required>
                    <SelectTrigger id="investment-goals">
                        <SelectValue placeholder="Select your primary goal" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="long-term growth">Long-term Growth</SelectItem>
                        <SelectItem value="stable dividends">Stable Dividends</SelectItem>
                        <SelectItem value="quick returns">Quick Returns</SelectItem>
                    </SelectContent>
                </Select>
               )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="market-conditions" className="flex items-center gap-2">
                <TrendingUp className="text-muted-foreground" />
                Market Conditions
              </Label>
               {isClient && (
                <Select name="marketConditions" required>
                    <SelectTrigger id="market-conditions">
                        <SelectValue placeholder="Select current market trend" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="bull market">Bull Market (Favorable)</SelectItem>
                        <SelectItem value="bear market">Bear Market (Unfavorable)</SelectItem>
                        <SelectItem value="stable market">Stable Market</SelectItem>
                    </SelectContent>
                </Select>
               )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2 space-y-6">
        {useFormStatus().pending && (
           <div className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader className="animate-spin" />
              <span>Analyzing your profile and searching for the best investment opportunities...</span>
            </div>
             <div className="grid sm:grid-cols-2 gap-4">
                <Skeleton className="h-48" />
                <Skeleton className="h-48" />
             </div>
          </div>
        )}

        {state.error && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}

        {state.data && (
          <div className="animate-in fade-in-50">
             <h2 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2">
                <Sparkles className="text-primary" />
                Your Recommended Projects
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
                {state.data.recommendations.map((rec, index) => (
                    <RecommendationCard key={index} recommendation={rec} />
                ))}
            </div>
          </div>
        )}

         {!state.data && !useFormStatus().pending && !state.error && (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-muted/30 rounded-lg">
                <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold">Ready for your recommendations?</h3>
                <p className="text-muted-foreground mt-1">Fill out your profile on the left to get started.</p>
            </div>
        )}
      </div>
    </div>
  );
}
