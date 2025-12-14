'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { investmentProjects } from '@/lib/placeholder-data';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { IndianRupee, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useEffect } from 'react';
import { userInvestments } from '@/lib/placeholder-data';


type UserInvestment = {
  id: string;
  projectId: string;
  amountInvested: number;
  dateInvested: string;
};

export function MyCrops() {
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
      // Seed placeholder data if no investments exist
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
        image: PlaceHolderImages.find((img) => img.id === project.imageId)
      };
    }).filter(Boolean);


  return (
    <Card>
      <CardHeader>
        <CardTitle>My Crops</CardTitle>
        <CardDescription>An overview of your current agricultural investments.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoading && Array.from({ length: 3 }).map((_, i) => (
             <div key={i} className="flex items-center space-x-4 p-2 rounded-lg border">
                <Skeleton className="h-16 w-16 rounded-md" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                   <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
          ))}

          {!isLoading && combinedData?.map((item) => {
            if (!item) return null;
            const isPositive = item.gainLoss >= 0;

            return (
              <div key={item.id} className="flex items-center space-x-4 p-4 rounded-lg border bg-muted/20">
                {item.image && (
                  <Image
                    src={item.image.imageUrl}
                    alt={item.project.title}
                    width={64}
                    height={64}
                    className="rounded-md object-cover h-16 w-16"
                  />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold">{item.project.title}</h3>
                   <p className="text-sm text-muted-foreground">
                    Invested: {new Date(item.dateInvested).toLocaleDateString()}
                  </p>
                   <div className="text-sm font-bold flex items-center gap-1">
                     <IndianRupee className="h-3.5 w-3.5" />
                     {item.currentValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                     <span className="text-xs font-normal text-muted-foreground ml-1">
                        (now)
                     </span>
                  </div>
                   <p className={cn(
                        "text-xs flex items-center",
                        isPositive ? "text-green-600" : "text-red-600"
                    )}>
                      {isPositive ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                      {item.gainLoss.toLocaleString('en-IN', { maximumFractionDigits: 0 })} ({item.gainLossPercent.toFixed(1)}%)
                    </p>
                </div>
              </div>
            );
          })}
           {!isLoading && combinedData?.length === 0 && (
            <p className="text-muted-foreground col-span-full text-center py-8">
              You haven't invested in any crops yet.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
