'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { investmentProjects } from '@/lib/placeholder-data';
import { IndianRupee, Search, TrendingDown, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PriceHistoryChart } from '@/components/crop-prices/price-history-chart';
import { cn } from '@/lib/utils';

export default function CropPricesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = investmentProjects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Crop Prices</CardTitle>
          <CardDescription>
            Live market prices for various crops per quintal, with historical data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for a crop..."
              className="pl-10 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible className="space-y-4">
        {filteredProjects.sort((a, b) => a.title.localeCompare(b.title)).map((project, index) => {
          const priceChange = project.currentPrice - project.priceHistory[project.priceHistory.length - 2].price;
          const priceChangePercent = (priceChange / project.priceHistory[project.priceHistory.length - 2].price) * 100;
          const isPositive = priceChange >= 0;

          const lastYearChange = project.currentPrice - project.lastYearPrice;
          const lastYearChangePercent = (lastYearChange / project.lastYearPrice) * 100;
          const isPositiveLastYear = lastYearChange >= 0;

          return (
            <Card key={project.id} as={AccordionItem} value={`item-${index}`} className="overflow-hidden">
                <div className='p-4'>
                <AccordionTrigger className="p-0 hover:no-underline">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full text-left">
                    <div className="font-medium">{project.title}</div>
                    <div>
                      <Badge variant={{
                        Low: 'default',
                        Medium: 'secondary',
                        High: 'destructive',
                      }[project.risk] as 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined}>{project.risk} Risk</Badge>
                    </div>
                    <div className="font-medium flex items-center gap-1">
                      <IndianRupee className="h-4 w-4 text-muted-foreground" />
                      {project.currentPrice.toLocaleString('en-IN')}
                    </div>
                    <div className={cn(
                        "flex items-center text-sm",
                        isPositive ? "text-green-600" : "text-red-600"
                    )}>
                      {isPositive ? <TrendingUp className="mr-1 h-4 w-4" /> : <TrendingDown className="mr-1 h-4 w-4" />}
                      {priceChange.toFixed(2)} ({priceChangePercent.toFixed(2)}%)
                      <span className="text-muted-foreground ml-1 text-xs">(vs yesterday)</span>
                    </div>
                  </div>
                  </AccordionTrigger>
                </div>

              <AccordionContent>
                <div className="p-6 pt-0 border-t">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                    <div className="md:col-span-2">
                       <h4 className="font-semibold mb-2 text-sm">Last 10 Days Price Trend</h4>
                       <PriceHistoryChart data={project.priceHistory} />
                    </div>
                    <div className="flex flex-col justify-center gap-4">
                      <div className="p-4 rounded-lg bg-muted/50">
                        <div className="text-sm text-muted-foreground">Price Last Year</div>
                        <div className="flex items-center font-bold text-lg">
                           <IndianRupee className="h-5 w-5 mr-1" />
                           {project.lastYearPrice.toLocaleString('en-IN')}
                        </div>
                        <div className={cn("flex items-center text-xs", isPositiveLastYear ? "text-green-600" : "text-red-600")}>
                           {isPositiveLastYear ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                           {lastYearChange.toFixed(2)} ({lastYearChangePercent.toFixed(2)}%) vs today
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </Card>
          );
        })}
      </Accordion>
       {filteredProjects.length === 0 && (
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-muted-foreground">No crops found matching your search.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
