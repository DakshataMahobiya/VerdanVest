
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { InvestmentForm } from '@/components/portfolio/investment-form';
import { InvestmentList } from '@/components/portfolio/investment-list';

export default function MyPortfolioPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Add New Investment</CardTitle>
          <CardDescription>
            Log a new crop investment to track it in your portfolio.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <InvestmentForm />
        </CardContent>
      </Card>
      <InvestmentList />
    </div>
  );
}
