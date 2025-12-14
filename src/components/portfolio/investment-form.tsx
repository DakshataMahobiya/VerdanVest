
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, IndianRupee } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { investmentProjects } from '@/lib/placeholder-data';
import { useUser, useFirestore } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const investmentFormSchema = z.object({
  projectId: z.string().min(1, 'Please select a crop project.'),
  amountInvested: z.coerce
    .number()
    .min(1, 'Investment amount must be greater than 0.'),
  dateInvested: z.date({
    required_error: 'An investment date is required.',
  }),
});

type InvestmentFormValues = z.infer<typeof investmentFormSchema>;

export function InvestmentForm() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<InvestmentFormValues>({
    resolver: zodResolver(investmentFormSchema),
    defaultValues: {
      projectId: '',
      amountInvested: 0,
    },
  });

  async function onSubmit(data: InvestmentFormValues) {
    if (!user || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to add an investment.',
      });
      return;
    }

    const investmentsColRef = collection(
      firestore,
      `users/${user.uid}/investments`
    );

    const dataToSave = {
      ...data,
      dateInvested: format(data.dateInvested, 'yyyy-MM-dd'),
    };
    
    await addDocumentNonBlocking(investmentsColRef, dataToSave);
    
    toast({
      title: 'Investment Added',
      description: `${
        investmentProjects.find((p) => p.id === data.projectId)?.title
      } has been added to your portfolio.`,
    });
    form.reset({ projectId: '', amountInvested: 0, dateInvested: undefined });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <FormField
            control={form.control}
            name="projectId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Crop Project</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a crop to invest in" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {investmentProjects
                      .sort((a, b) => a.title.localeCompare(b.title))
                      .map((project) => (
                        <SelectItem key={project.id} value={project.id}>
                          {project.title}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="amountInvested"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount Invested</FormLabel>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="50,000"
                      {...field}
                      className="pl-8"
                    />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dateInvested"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date of Investment</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={'outline'}
                        className={cn(
                          'w-full pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? (
                          format(field.value, 'PPP')
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date > new Date() || date < new Date('1900-01-01')
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button type="submit">Add Investment</Button>
      </form>
    </Form>
  );
}
