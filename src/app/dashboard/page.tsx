import { StatsCard } from '@/components/dashboard/stats-card';
import { ResourceUtilizationChart } from '@/components/dashboard/resource-utilization-chart';
import { EnvironmentalConditions } from '@/components/dashboard/environmental-conditions';
import { MyCrops } from '@/components/dashboard/my-crops';
import { Separator } from '@/components/ui/separator';
import { ProjectedROICard } from '@/components/dashboard/projected-roi-card';
import { TotalInvestmentCard } from '@/components/dashboard/total-investment-card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2">
          <TotalInvestmentCard />
        <ProjectedROICard />
      </div>
      
      <MyCrops />
      <Separator />

      <div className="grid grid-cols-1 gap-8">
        <ResourceUtilizationChart />
      </div>

      <EnvironmentalConditions />
    </div>
  );
}
