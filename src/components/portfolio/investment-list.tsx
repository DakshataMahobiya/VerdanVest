
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { investmentProjects } from '@/lib/placeholder-data';
import { IndianRupee } from 'lucide-react';
import { format } from 'date-fns';

type UserInvestment = {
  id: string;
  projectId: string;
  amountInvested: number;
  dateInvested: string; // Stored as yyyy-MM-dd
};

export function InvestmentList() {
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

  const combinedData = investments
    ?.map((investment) => {
      const project = investmentProjects.find(
        (p) => p.id === investment.projectId
      );
      if (!project) return null;

      return {
        ...investment,
        project,
      };
    })
    .filter(Boolean)
    .sort((a,b) => new Date(b!.dateInvested).getTime() - new Date(a!.dateInvested).getTime());

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Investment Portfolio</CardTitle>
        <CardDescription>
          A list of all your current crop investments.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Crop Project</TableHead>
              <TableHead className="text-right">Amount Invested</TableHead>
              <TableHead>Investment Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading &&
              Array.from({ length: 3 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Skeleton className="h-5 w-32" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24 ml-auto" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-28" />
                  </TableCell>
                </TableRow>
              ))}

            {!isLoading && combinedData && combinedData.length > 0 &&
              combinedData.map((item) => (
                <TableRow key={item!.id}>
                  <TableCell className="font-medium">{item!.project.title}</TableCell>
                  <TableCell className="text-right flex items-center justify-end gap-1">
                     <IndianRupee className="h-4 w-4 text-muted-foreground" />
                    {item!.amountInvested.toLocaleString('en-IN')}
                  </TableCell>
                  <TableCell>
                    {format(new Date(item!.dateInvested), 'PPP')}
                  </TableCell>
                </TableRow>
              ))}

             {!isLoading && (!combinedData || combinedData.length === 0) && (
                <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                        You have not added any investments yet.
                    </TableCell>
                </TableRow>
             )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
