import { StatsCard } from '@/components/dashboard/stats-card';
import { PerformanceChart } from '@/components/dashboard/performance-chart';
import { ResourceUtilizationChart } from '@/components/dashboard/resource-utilization-chart';
import { EnvironmentalConditions } from '@/components/dashboard/environmental-conditions';
import { MyCrops } from '@/components/dashboard/my-crops';
import { dashboardStats } from '@/lib/placeholder-data';
import { Separator } from '@/components/ui/separator';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
          />
        ))}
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
