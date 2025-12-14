import { Logo } from '@/components/icons/logo';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Link href="/dashboard">
            <Logo />
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
