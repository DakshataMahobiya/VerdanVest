import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

type StatsCardProps = {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
};

export function StatsCard({ title, value, change, changeType }: StatsCardProps) {
  const isPositive = changeType === 'positive';
  const isNegative = changeType === 'negative';

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{value}</div>
        <p className={cn(
          "text-xs text-muted-foreground flex items-center",
          isPositive && "text-green-600",
          isNegative && "text-red-600"
        )}>
          {isPositive && <ArrowUpRight className="h-4 w-4 mr-1" />}
          {isNegative && <ArrowDownRight className="h-4 w-4 mr-1" />}
          {change}
        </p>
      </CardContent>
    </Card>
  );
}
