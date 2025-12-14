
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
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const [step, setStep] = useState('phone');
  const router = useRouter();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/details');
  };

  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
        <CardDescription>
          {step === 'phone'
            ? 'Enter your mobile number to receive an OTP.'
            : 'Enter the OTP sent to your mobile.'}
        </CardDescription>
      </CardHeader>
      {step === 'phone' ? (
        <form onSubmit={handleSendOtp}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="phone">Mobile Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit">Send OTP</Button>
          </CardFooter>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="otp">OTP</Label>
              <Input id="otp" type="text" placeholder="XXXXXX" required />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit">Log In</Button>
            <Button variant="link" onClick={() => setStep('phone')}>
              Back to phone number
            </Button>
          </CardFooter>
        </form>
      )}
       <CardFooter className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
