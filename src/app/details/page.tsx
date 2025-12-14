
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
import { useUser, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useForm, Controller } from 'react-hook-form';

export default function DetailsPage() {
    const router = useRouter();
    const { user } = useUser();
    const firestore = useFirestore();
    const { control, handleSubmit, register } = useForm({
      defaultValues: {
        state: '',
        district: '',
        soilType: '',
      }
    });

    const onSubmit = (data: { state: string; district: string; soilType: string; }) => {
      if (!user) {
        // Should not happen if page is protected
        console.error("No user found");
        return;
      }

      const userProfileRef = doc(firestore, `users/${user.uid}/profile`, user.uid);
      const profileData = {
        id: user.uid,
        ...data
      };

      setDocumentNonBlocking(userProfileRef, profileData, { merge: true });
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
        <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="state">State</Label>
                <Controller
                  name="state"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger id="state">
                          <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="maharashtra">Maharashtra</SelectItem>
                          <SelectItem value="karnataka">Karnataka</SelectItem>
                          <SelectItem value="punjab">Punjab</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="district">District</Label>
                <Controller
                  name="district"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger id="district">
                          <SelectValue placeholder="Select your district" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="pune">Pune</SelectItem>
                          <SelectItem value="bangalore">Bangalore</SelectItem>
                          <SelectItem value="amritsar">Amritsar</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="soilType">Soil Type</Label>
                <Input id="soilType" placeholder="e.g., Alluvial, Black, Red" {...register("soilType")} />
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
