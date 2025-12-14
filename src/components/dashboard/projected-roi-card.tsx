'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { investmentProjects, userInvestments } from '@/lib/placeholder-data';
import { StatsCard } from './stats-card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Skeleton } from '../ui/skeleton';
import { cn } from '@/lib/utils';
import { IndianRupee, TrendingUp, TrendingDown } from 'lucide-react';
import { useEffect } from 'react';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';


type UserInvestment = {
  id: string;
  projectId: string;
  amountInvested: number;
  dateInvested: string;
};

export function ProjectedROICard() {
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

   useEffect(() => {
    if (user && investments?.length === 0) {
      userInvestments.forEach(investment => {
        if(investmentsColRef) {
          addDocumentNonBlocking(investmentsColRef, investment);
        }
      });
    }
  }, [user, investments, investmentsColRef]);

  const isLoading = isUserLoading || areInvestmentsLoading;

  const combinedData = investments?.map(investment => {
      const project = investmentProjects.find(p => p.id === investment.projectId);
      if (!project) return null;

      const currentValue = investment.amountInvested * (1 + project.roi / 100);
      const gainLoss = currentValue - investment.amountInvested;
      const gainLossPercent = (gainLoss / investment.amountInvested) * 100;
      
      return {
        ...investment,
        project,
        currentValue,
        gainLoss,
        gainLossPercent,
      };
    }).filter(Boolean);

    const totalInvestment = combinedData?.reduce((acc, item) => acc + (item?.amountInvested || 0), 0) || 0;
    const totalCurrentValue = combinedData?.reduce((acc, item) => acc + (item?.currentValue || 0), 0) || 0;
    const overallROI = totalInvestment > 0 ? ((totalCurrentValue - totalInvestment) / totalInvestment) * 100 : 0;
    
    if (isLoading) {
        return <Skeleton className="h-[109px]" />
    }

  return (
     <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            <StatsCard
              title="Projected ROI"
              value={`${overallROI.toFixed(1)}%`}
              change="-1.2%"
              changeType="negative"
            />
          </div>
        </TooltipTrigger>
        <TooltipContent>
            <div className="p-2 space-y-2">
                <h4 className="font-semibold text-center mb-2">ROI per Crop</h4>
                {combinedData?.length ? combinedData.map(item => {
                    if (!item) return null;
                    const isPositive = item.gainLossPercent >= 0;
                    return (
                         <div key={item.id} className="flex justify-between items-center text-xs">
                            <span>{item.project.title}</span>
                             <span className={cn(
                                "font-medium flex items-center",
                                isPositive ? "text-green-600" : "text-red-600"
                            )}>
                                {isPositive ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                                {item.gainLossPercent.toFixed(1)}%
                            </span>
                        </div>
                    )
                }) : <p className="text-xs text-muted-foreground">No investments found.</p>}
            </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
