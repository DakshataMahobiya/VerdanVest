import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { environmentalConditionsData } from "@/lib/placeholder-data";

export function EnvironmentalConditions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Environmental Conditions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
          {environmentalConditionsData.map((item) => (
            <div key={item.name} className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/50 text-accent-foreground">
                <item.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{item.name}</p>
                <p className="font-semibold font-headline">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
