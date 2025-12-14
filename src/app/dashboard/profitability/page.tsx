import { OverallProfitSummary } from "@/components/profit-analysis/overall-profit-summary";
import { ProfitCalculator } from "@/components/profit-analysis/profit-calculator";
import { Separator } from "@/components/ui/separator";

export default function ProfitabilityPage() {
  return (
    <div className="space-y-8">
      <OverallProfitSummary />
      <Separator />
      <ProfitCalculator />
    </div>
  );
}
