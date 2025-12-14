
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
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';


const detailsFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  state: z.string().min(1, 'State is required'),
  district: z.string().min(1, 'District is required'),
  soilType: z.string().min(1, 'Soil type is required'),
});

type DetailsFormValues = z.infer<typeof detailsFormSchema>;

const indianStates = [
    { value: 'AN', label: 'Andaman and Nicobar Islands' },
    { value: 'AP', label: 'Andhra Pradesh' },
    { value: 'AR', label: 'Arunachal Pradesh' },
    { value: 'AS', label: 'Assam' },
    { value: 'BR', label: 'Bihar' },
    { value: 'CH', label: 'Chandigarh' },
    { value: 'CT', label: 'Chhattisgarh' },
    { value: 'DN', label: 'Dadra and Nagar Haveli and Daman and Diu' },
    { value: 'DL', label: 'Delhi' },
    { value: 'GA', label: 'Goa' },
    { value: 'GJ', label: 'Gujarat' },
    { value: 'HR', label: 'Haryana' },
    { value: 'HP', label: 'Himachal Pradesh' },
    { value: 'JK', label: 'Jammu and Kashmir' },
    { value: 'JH', label: 'Jharkhand' },
    { value: 'KA', label: 'Karnataka' },
    { value: 'KL', label: 'Kerala' },
    { value: 'LA', label: 'Ladakh' },
    { value: 'LD', label: 'Lakshadweep' },
    { value: 'MP', label: 'Madhya Pradesh' },
    { value: 'MH', label: 'Maharashtra' },
    { value: 'MN', label: 'Manipur' },
    { value: 'ML', label: 'Meghalaya' },
    { value: 'MZ', label: 'Mizoram' },
    { value: 'NL', label: 'Nagaland' },
    { value: 'OR', label: 'Odisha' },
    { value: 'PY', label: 'Puducherry' },
    { value: 'PB', label: 'Punjab' },
    { value: 'RJ', label: 'Rajasthan' },
    { value: 'SK', label: 'Sikkim' },
    { value: 'TN', label: 'Tamil Nadu' },
    { value: 'TG', label: 'Telangana' },
    { value: 'TR', label: 'Tripura' },
    { value: 'UP', label: 'Uttar Pradesh' },
    { value: 'UT', label: 'Uttarakhand' },
    { value: 'WB', label: 'West Bengal' },
];

const districtsByState: Record<string, { value: string, label: string }[]> = {
    AN: [{ value: 'port_blair', label: 'Port Blair' }],
    AP: [{ value: 'visakhapatnam', label: 'Visakhapatnam' }, { value: 'vijayawada', label: 'Vijayawada' }, { value: 'guntur', label: 'Guntur' }],
    AR: [{ value: 'itanagar', label: 'Itanagar' }, { value: 'tawang', label: 'Tawang' }],
    AS: [{ value: 'guwahati', label: 'Guwahati' }, { value: 'dibrugarh', label: 'Dibrugarh' }, { value: 'silchar', label: 'Silchar' }],
    BR: [{ value: 'patna', label: 'Patna' }, { value: 'gaya', label: 'Gaya' }, { value: 'muzaffarpur', label: 'Muzaffarpur' }],
    CH: [{ value: 'chandigarh', label: 'Chandigarh' }],
    CT: [{ value: 'raipur', label: 'Raipur' }, { value: 'bilaspur', label: 'Bilaspur' }, { value: 'durg', label: 'Durg' }],
    DN: [{ value: 'daman', label: 'Daman' }, { value: 'diu', label: 'Diu' }, { value: 'silvassa', label: 'Silvassa' }],
    DL: [{ value: 'new_delhi', label: 'New Delhi' }, { value: 'north_delhi', label: 'North Delhi' }],
    GA: [{ value: 'north_goa', label: 'North Goa' }, { value: 'south_goa', label: 'South Goa' }],
    GJ: [{ value: 'ahmedabad', label: 'Ahmedabad' }, { value: 'surat', label: 'Surat' }, { value: 'vadodara', label: 'Vadodara' }],
    HR: [{ value: 'gurugram', label: 'Gurugram' }, { value: 'faridabad', label: 'Faridabad' }, { value: 'panipat', label: 'Panipat' }],
    HP: [{ value: 'shimla', label: 'Shimla' }, { value: 'manali', label: 'Manali' }, { value: 'dharamshala', label: 'Dharamshala' }],
    JK: [{ value: 'srinagar', label: 'Srinagar' }, { value: 'jammu', label: 'Jammu' }],
    JH: [{ value: 'ranchi', label: 'Ranchi' }, { value: 'jamshedpur', label: 'Jamshedpur' }, { value: 'dhanbad', label: 'Dhanbad' }],
    KA: [{ value: 'bangalore', label: 'Bangalore' }, { value: 'mysore', label: 'Mysore' }, { value: 'hubli', label: 'Hubli' }],
    KL: [{ value: 'thiruvananthapuram', label: 'Thiruvananthapuram' }, { value: 'kochi', label: 'Kochi' }, { value: 'kozhikode', label: 'Kozhikode' }],
    LA: [{ value: 'leh', label: 'Leh' }, { value: 'kargil', label: 'Kargil' }],
    LD: [{ value: 'kavaratti', label: 'Kavaratti' }],
    MP: [{ value: 'indore', label: 'Indore' }, { value: 'bhopal', label: 'Bhopal' }, { value: 'jabalpur', label: 'Jabalpur' }],
    MH: [{ value: 'pune', label: 'Pune' }, { value: 'mumbai', label: 'Mumbai' }, { value: 'nagpur', label: 'Nagpur' }],
    MN: [{ value: 'imphal', label: 'Imphal' }],
    ML: [{ value: 'shillong', label: 'Shillong' }],
    MZ: [{ value: 'aizawl', label: 'Aizawl' }],
    NL: [{ value: 'kohima', label: 'Kohima' }, { value: 'dimapur', label: 'Dimapur' }],
    OR: [{ value: 'bhubaneswar', label: 'Bhubaneswar' }, { value: 'cuttack', label: 'Cuttack' }, { value: 'puri', label: 'Puri' }],
    PY: [{ value: 'puducherry', label: 'Puducherry' }],
    PB: [{ value: 'amritsar', label: 'Amritsar' }, { value: 'ludhiana', label: 'Ludhiana' }, { value: 'jalandhar', label: 'Jalandhar' }],
    RJ: [{ value: 'jaipur', label: 'Jaipur' }, { value: 'jodhpur', label: 'Jodhpur' }, { value: 'udaipur', label: 'Udaipur' }],
    SK: [{ value: 'gangtok', label: 'Gangtok' }],
    TN: [{ value: 'chennai', label: 'Chennai' }, { value: 'coimbatore', label: 'Coimbatore' }, { value: 'madurai', label: 'Madurai' }],
    TG: [{ value: 'hyderabad', label: 'Hyderabad' }, { value: 'warangal', label: 'Warangal' }],
    TR: [{ value: 'agartala', label: 'Agartala' }],
    UP: [{ value: 'lucknow', label: 'Lucknow' }, { value: 'kanpur', label: 'Kanpur' }, { value: 'agra', label: 'Agra' }],
    UT: [{ value: 'dehradun', label: 'Dehradun' }, { value: 'haridwar', label: 'Haridwar' }],
    WB: [{ value: 'kolkata', label: 'Kolkata' }, { value: 'darjeeling', label: 'Darjeeling' }, { value: 'howrah', label: 'Howrah' }],
};

const stateWebsites: Record<string, { name: string, url: string }[]> = {
    MH: [
        { name: 'Maharashtra State Dept. of Agriculture', url: 'https://krishi.maharashtra.gov.in/' },
        { name: 'MahaAgriNet', url: 'http://www.mahaagri.gov.in/' },
    ],
    KA: [
        { name: 'Karnataka State Dept. of Agriculture', url: 'https://raitamitra.karnataka.gov.in/' },
    ],
    PB: [
        { name: 'Punjab Department of Agriculture', url: 'https://agri.punjab.gov.in/' },
    ]
}


export default function DetailsPage() {
    const router = useRouter();
    const { user } = useUser();
    const firestore = useFirestore();
    const form = useForm<DetailsFormValues>({
      resolver: zodResolver(detailsFormSchema),
      defaultValues: {
        firstName: '',
        lastName: '',
        state: '',
        district: '',
        soilType: '',
      }
    });

    const watchedState = form.watch('state');
    const watchedDistrict = form.watch('district');
    const websites = watchedState ? stateWebsites[watchedState] : [];

    const onSubmit = (data: DetailsFormValues) => {
      if (!user) {
        console.error("No user found");
        return;
      }

      const userProfileRef = doc(firestore, `users/${user.uid}/profile`, user.uid);
      const profileData = {
        id: user.uid,
        email: user.email,
        ...data
      };

      setDocumentNonBlocking(userProfileRef, profileData, { merge: true });
      router.push('/dashboard');
    }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Tell us about yourself</CardTitle>
          <CardDescription>
            This information will help us tailor recommendations for you.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid gap-4">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="First Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Last Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>State</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your state" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {indianStates.map(state => (
                                <SelectItem key={state.value} value={state.value}>{state.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="district"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>District</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!watchedState}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your district" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {(districtsByState[watchedState] || []).map(district => (
                                <SelectItem key={district.value} value={district.value}>{district.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="soilType"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Soil Type</FormLabel>
                    <FormControl>
                        <Input id="soilType" placeholder="e.g., Alluvial, Black, Red" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

                {watchedState && watchedDistrict && websites && websites.length > 0 && (
                    <Card className="mt-4 animate-in fade-in-50">
                        <CardHeader>
                            <CardTitle className="text-lg">State Agricultural Resources</CardTitle>
                            <CardDescription>Here are some helpful websites for {indianStates.find(s => s.value === watchedState)?.label}:</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {websites.map(site => (
                                    <li key={site.url}>
                                        <Link href={site.url} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm text-primary hover:underline">
                                            {site.name}
                                            <ExternalLink className="ml-2 h-4 w-4" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                )}

            </CardContent>
            <CardFooter>
                <Button className="w-full" type="submit" disabled={form.formState.isSubmitting}>Continue to Dashboard</Button>
            </CardFooter>
        </form>
        </Form>
      </Card>
    </div>
  );
}

    