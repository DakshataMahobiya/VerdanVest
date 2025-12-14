import { StatsCard } from '@/components/dashboard/stats-card';
import { PerformanceChart } from '@/components/dashboard/performance-chart';
import { ResourceUtilizationChart } from '@/components/dashboard/resource-utilization-chart';
import { EnvironmentalConditions } from '@/components/dashboard/environmental-conditions';
import { MyCrops } from '@/components/dashboard/my-crops';
import { Separator } from '@/components/ui/separator';
import { ProjectedROICard } from '@/components/dashboard/projected-roi-card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2">
          <StatsCard
            title="Total Investment"
            value="₹9,25,00,000"
            change="+12.5%"
            changeType='positive'
          />
        <ProjectedROICard />
      </div>
      
      <MyCrops />
      <Separator />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <PerformanceChart className="lg:col-span-2" />
        <ResourceUtilizationChart />
      </div>

      <EnvironmentalConditions />
    </div>
  );
}
