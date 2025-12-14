'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { investmentProjects, userInvestments } from '@/lib/placeholder-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IndianRupee, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from '../ui/skeleton';
import { useEffect } from 'react';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

type UserInvestment = {
  id: string;
  projectId: string;
  amountInvested: number;
  dateInvested: string;
};

export function OverallProfitSummary() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const investmentsColRef = useMemoFirebase(
    () => (user ? collection(firestore, `users/${user.uid}/investments`) : null),
    [user, firestore]
  );
  
  const {
    data: investments,
    isLoading: areInvestmentsLoading,
  } = useCollection<UserInvestment>(investmentsColRef);

  const isLoading = isUserLoading || areInvestmentsLoading;

  const combinedData = investments?.map(investment => {
      const project = investmentProjects.find(p => p.id === investment.projectId);
      if (!project) return null;

      const currentValue = investment.amountInvested * (1 + project.roi / 100);
      const gainLoss = currentValue - investment.amountInvested;
      
      return {
        ...investment,
        project,
        currentValue,
        gainLoss,
      };
    }).filter(Boolean);

    const totalInvestment = combinedData?.reduce((acc, item) => acc + (item?.amountInvested || 0), 0) || 0;
    const totalCurrentValue = combinedData?.reduce((acc, item) => acc + (item?.currentValue || 0), 0) || 0;
    const totalGainLoss = totalCurrentValue - totalInvestment;
    const isPositive = totalGainLoss >= 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Overall Profit Summary</CardTitle>
        <CardDescription>
          A summary of your total investment performance.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
             {investments && investments.length > 0 ? (
              <>
                 <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Net Profit/Loss</p>
                  <div className={cn(
                      "text-3xl font-bold font-headline flex items-center",
                      isPositive ? "text-green-600" : "text-red-600"
                  )}>
                    {isPositive ? <TrendingUp className="mr-2 h-7 w-7" /> : <TrendingDown className="mr-2 h-7 w-7" />}
                    <IndianRupee className="h-7 w-7" />
                    {totalGainLoss.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                    <div className="text-muted-foreground">Total Investment</div>
                    <div className="font-medium text-right flex items-center justify-end gap-1">
                        <IndianRupee className="h-4 w-4" />
                        {totalInvestment.toLocaleString('en-IN')}
                    </div>
                    <div className="text-muted-foreground">Total Current Value</div>
                    <div className="font-medium text-right flex items-center justify-end gap-1">
                        <IndianRupee className="h-4 w-4" />
                        {totalCurrentValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </div>
                </div>
              </>
            ) : (
              <p className="text-center text-muted-foreground w-full py-4">You have no investments to summarize.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
