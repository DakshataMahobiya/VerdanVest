'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { investmentProjects } from '@/lib/placeholder-data';
import { IndianRupee, Calculator, Leaf, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type CostItem = {
  id: number;
  name: string;
  amount: number;
};

export function ProfitCalculator() {
  const [selectedCropId, setSelectedCropId] = useState<string>('');
  const [salePrice, setSalePrice] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [costs, setCosts] = useState<CostItem[]>([
    { id: 1, name: 'Seeds', amount: 0 },
    { id: 2, name: 'Fertilizer', amount: 0 },
    { id: 3, name: 'Labor', amount: 0 },
  ]);
  const [profit, setProfit] = useState<number | null>(null);

  const handleCalculate = () => {
    const revenue = salePrice * quantity;
    const totalCosts = costs.reduce((acc, cost) => acc + cost.amount, 0);
    setProfit(revenue - totalCosts);
  };

  const handleCostChange = (id: number, field: 'name' | 'amount', value: string) => {
    const newCosts = costs.map(cost => {
      if (cost.id === id) {
        if (field === 'amount') {
          return { ...cost, amount: parseFloat(value) || 0 };
        }
        return { ...cost, name: value };
      }
      return cost;
    });
    setCosts(newCosts);
  };
  
  const addCostItem = () => {
    setCosts([...costs, { id: Date.now(), name: '', amount: 0 }]);
  };

  const removeCostItem = (id: number) => {
    setCosts(costs.filter(cost => cost.id !== id));
  };
  
  const selectedProject = investmentProjects.find(p => p.id === selectedCropId);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator /> Profitability Calculator
        </CardTitle>
        <CardDescription>
          Estimate your potential profit for a crop by entering expected prices and costs.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
            <div>
                 <Label htmlFor="crop" className="flex items-center gap-2 mb-2"><Leaf /> Crop</Label>
                <Select onValueChange={(value) => {
                    setSelectedCropId(value);
                    const project = investmentProjects.find(p => p.id === value);
                    if (project) {
                        setSalePrice(project.currentPrice);
                    }
                }}>
                    <SelectTrigger id="crop">
                        <SelectValue placeholder="Select a crop" />
                    </SelectTrigger>
                    <SelectContent>
                        {investmentProjects.map(p => (
                            <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="salePrice">Expected Sale Price (per quintal)</Label>
                    <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="salePrice" type="number" value={salePrice} onChange={e => setSalePrice(parseFloat(e.target.value) || 0)} className="pl-8" />
                    </div>
                </div>
                 <div>
                    <Label htmlFor="quantity">Quantity (in quintals)</Label>
                    <Input id="quantity" type="number" value={quantity} onChange={e => setQuantity(parseFloat(e.target.value) || 0)} />
                </div>
            </div>

            <div>
                <Label>Cultivation & Other Costs</Label>
                <div className="space-y-2 mt-2">
                    {costs.map(cost => (
                        <div key={cost.id} className="flex items-center gap-2">
                            <Input placeholder="Cost name (e.g., Seeds)" value={cost.name} onChange={(e) => handleCostChange(cost.id, 'name', e.target.value)} />
                             <div className="relative">
                                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input type="number" placeholder="Amount" value={cost.amount} onChange={(e) => handleCostChange(cost.id, 'amount', e.target.value)} className="pl-8 w-32" />
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => removeCostItem(cost.id)} disabled={costs.length <= 1}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                </div>
                <Button variant="outline" size="sm" onClick={addCostItem} className="mt-2">
                    <Plus className="mr-2" /> Add Cost Item
                </Button>
            </div>
        </div>
        <div className="flex flex-col items-center justify-center bg-muted/50 rounded-lg p-8 space-y-4">
            <h3 className="text-lg font-medium text-muted-foreground">Estimated Profit</h3>
            {profit === null ? (
                <p className="text-2xl font-bold text-muted-foreground/70">Calculate to see profit</p>
            ) : (
                 <div className={cn(
                  "text-5xl font-bold font-headline flex items-center",
                  profit >= 0 ? "text-green-600" : "text-red-600"
              )}>
                <IndianRupee className="h-10 w-10" />
                {profit.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
            )}
             <Button onClick={handleCalculate} size="lg">
                <Calculator className="mr-2" /> Calculate Profit
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
