
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { investmentProjects } from '@/lib/placeholder-data';
import { IndianRupee } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CropPricesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Crop Prices</CardTitle>
        <CardDescription>
          Live market prices for various crops per quintal.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Crop</TableHead>
              <TableHead>Risk Level</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {investmentProjects.sort((a, b) => a.title.localeCompare(b.title)).map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.title}</TableCell>
                <TableCell>
                   <Badge variant={{
                    Low: 'default',
                    Medium: 'secondary',
                    High: 'destructive',
                  }[project.risk] as 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined}>{project.risk}</Badge>
                </TableCell>
                <TableCell className="text-right font-medium flex items-center justify-end gap-1">
                  <IndianRupee className="h-4 w-4 text-muted-foreground" />
                  {project.currentPrice.toLocaleString('en-IN')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
