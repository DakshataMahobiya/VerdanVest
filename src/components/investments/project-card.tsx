import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, IndianRupee } from 'lucide-react';
import { cn } from '@/lib/utils';

type Project = {
  id: string;
  title: string;
  description: string;
  roi: number;
  risk: string;
  imageId: string;
};

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === project.imageId);

  const riskVariant = {
    Low: 'default',
    Medium: 'secondary',
    High: 'destructive',
  }[project.risk] as 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined;

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <div className="relative h-48 w-full">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
      </div>
      <CardHeader>
        <CardTitle className="font-headline">{project.title}</CardTitle>
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-primary">
            <IndianRupee className="h-5 w-5" />
            <span className="text-lg font-bold">{project.roi}% ROI</span>
          </div>
          <Badge variant={riskVariant}>{project.risk} Risk</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{project.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          Invest Now <ArrowRight className="ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
}
