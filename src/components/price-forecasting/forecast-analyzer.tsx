
'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateForecast } from '@/app/dashboard/price-forecasting/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader, BrainCircuit, Terminal, TrendingUp, TrendingDown, Info, Banknote, Warehouse, Scale, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { investmentProjects } from '@/lib/placeholder-data';
import { ForecastChart } from './forecast-chart';
import { cn } from '@/lib/utils';
import { InfluencingFactors } from './influencing-factors';


function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader className="mr-2 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <BrainCircuit className="mr-2" />
          Generate Forecast
        </>
      )}
    </Button>
  );
}

// This component ensures the Select component is only rendered on the client side
function ClientOnlySelect({ name, options }: { name: string, options: string[] }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // You can return a placeholder or null on the server
    return null;
  }

  return (
    <Select name={name} required>
      <SelectTrigger className="flex-grow">
        <SelectValue placeholder="Select a crop to analyze..." />
      </SelectTrigger>
      <SelectContent>
        {options.map((crop) => (
          <SelectItem key={crop} value={crop}>{crop}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}


export function ForecastAnalyzer() {
  const initialState = { data: null, error: null };
  const [state, formAction] = useActionState(generateForecast, initialState);
  const cropOptions = investmentProjects.map(p => p.title).sort((a,b) => a.localeCompare(b));
  const recommendation = state.data?.recommendation;
  const analysis = state.data?.costBenefitAnalysis;

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <form action={formAction} className="flex flex-col gap-4 sm:flex-row">
             <ClientOnlySelect name="cropName" options={cropOptions} />
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {state.error && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.data && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 animate-in fade-in-50">
          <div className="lg:col-span-1 space-y-6">
            <Card className={cn(
              "flex flex-col items-center justify-center text-center",
              recommendation === 'Sell Now' && 'bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800',
              recommendation === 'Hold' && 'bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800'
            )}>
              <CardHeader>
                  <div className="flex justify-center items-center mb-4">
                    <div className={cn("w-16 h-16 rounded-full flex items-center justify-center",
                       recommendation === 'Sell Now' ? 'bg-green-500' : 'bg-amber-500'
                    )}>
                       {recommendation === 'Sell Now' ? <TrendingUp className="h-8 w-8 text-white" /> : <TrendingDown className="h-8 w-8 text-white" />}
                    </div>
                  </div>
                <CardTitle className="flex items-center justify-center gap-2 font-headline text-2xl">
                  Recommendation: {recommendation}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{state.data.justification}</p>
              </CardContent>
            </Card>

            {state.data.influencingFactors && (
              <InfluencingFactors factors={state.data.influencingFactors} />
            )}

            {analysis && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline text-xl">
                    <Scale />
                    1-Week Cost-Benefit
                  </CardTitle>
                   <CardDescription>Per quintal analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Warehouse className="h-5 w-5" />
                      <span>Storage Cost</span>
                    </div>
                    <span className="font-bold">₹{analysis.storageCostPerWeek.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Banknote className="h-5 w-5" />
                      <span>Predicted Gain/Loss</span>
                    </div>
                    <span className={cn(
                      "font-bold",
                      analysis.predictedGainsPerWeek >= 0 ? "text-green-600" : "text-red-600"
                    )}>
                      ₹{analysis.predictedGainsPerWeek.toFixed(2)}
                    </span>
                  </div>
                  <Alert className="mt-4">
                    <Info className="h-4 w-4" />
                    <AlertDescription>{analysis.analysisSummary}</AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            )}

          </div>
          
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <TrendingUp />
                30-Day Price Forecast
              </CardTitle>
              <CardDescription>
                Projected price trend for the selected crop based on AI analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ForecastChart forecastData={state.data.forecast} />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
