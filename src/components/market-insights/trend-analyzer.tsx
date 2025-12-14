
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeTrends } from '@/app/dashboard/market-insights/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader, Sparkles, Terminal } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2" />
          Analyze Trends
        </>
      )}
    </Button>
  );
}

export function TrendAnalyzer() {
  const initialState = { summary: '', error: null };
  const [state, formAction] = useActionState(analyzeTrends, initialState);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <form action={formAction} className="flex flex-col gap-4 sm:flex-row">
            <Input
              name="query"
              placeholder="e.g., 'Global coffee bean market' or 'US organic vegetables'"
              className="flex-grow"
              required
            />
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

      {state.summary && (
        <Card className="animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Sparkles className="text-primary" />
              AI Market Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-foreground/90">{state.summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
