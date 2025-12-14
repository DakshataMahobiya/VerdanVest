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
import { IndianRupee } from 'lucide-react';
import { useEffect } from 'react';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';


type UserInvestment = {
  id: string;
  projectId: string;
  amountInvested: number;
  dateInvested: string;
};

export function TotalInvestmentCard() {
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
      
      return {
        ...investment,
        project,
      };
    }).filter(Boolean);

    const totalInvestment = combinedData?.reduce((acc, item) => acc + (item?.amountInvested || 0), 0) || 0;
    
    // Placeholder for change calculation
    const previousTotalInvestment = totalInvestment * 0.88; // Assume a 12.5% increase for placeholder
    const change = totalInvestment - previousTotalInvestment;
    const changePercent = previousTotalInvestment > 0 ? (change / previousTotalInvestment) * 100 : 0;


    if (isLoading) {
        return <Skeleton className="h-[109px]" />
    }

  return (
     <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            <StatsCard
              title="Total Investment"
              value={`₹${totalInvestment.toLocaleString('en-IN')}`}
              change={`+${changePercent.toFixed(1)}%`}
              changeType="positive"
            />
          </div>
        </TooltipTrigger>
        <TooltipContent>
            <div className="p-2 space-y-2">
                <h4 className="font-semibold text-center mb-2">Investment per Crop</h4>
                {combinedData?.length ? combinedData.map(item => {
                    if (!item) return null;
                    return (
                         <div key={item.id} className="flex justify-between items-center text-xs gap-4">
                            <span>{item.project.title}</span>
                             <span className="font-medium flex items-center">
                                <IndianRupee className="mr-1 h-3 w-3" />
                                {item.amountInvested.toLocaleString('en-IN')}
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