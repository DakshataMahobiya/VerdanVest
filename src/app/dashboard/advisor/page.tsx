import { RecommendationEngine } from '@/components/advisor/recommendation-engine';

export default function AdvisorPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-lg text-muted-foreground">
          Tell our AI about your investment style and let it suggest the best agricultural projects for you.
        </p>
      </div>
      <RecommendationEngine />
    </div>
  );
}
