
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useRouter } from 'next/navigation';

export default function DetailsPage() {
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.push('/dashboard');
    }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Tell us about your farm</CardTitle>
          <CardDescription>
            This information will help us tailor recommendations for you.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
            <CardContent className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="state">State</Label>
                <Select name="state">
                <SelectTrigger id="state">
                    <SelectValue placeholder="Select your state" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="maharashtra">Maharashtra</SelectItem>
                    <SelectItem value="karnataka">Karnataka</SelectItem>
                    <SelectItem value="punjab">Punjab</SelectItem>
                </SelectContent>
                </Select>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="district">District</Label>
                <Select name="district">
                <SelectTrigger id="district">
                    <SelectValue placeholder="Select your district" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="pune">Pune</SelectItem>
                    <SelectItem value="bangalore">Bangalore</SelectItem>
                    <SelectItem value="amritsar">Amritsar</SelectItem>
                </SelectContent>
                </Select>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="soil">Soil Type</Label>
                <Input id="soil" placeholder="e.g., Alluvial, Black, Red" />
            </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" type="submit">Continue to Dashboard</Button>
            </CardFooter>
        </form>
      </Card>
    </div>
  );
}
