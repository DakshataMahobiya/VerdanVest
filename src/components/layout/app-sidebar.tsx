'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons/logo';
import { Separator } from '@/components/ui/separator';
import { LayoutDashboard, Sprout, LineChart, Bell, Settings, BrainCircuit, User, Home } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/investments', icon: Sprout, label: 'Investments' },
  { href: '/dashboard/market-insights', icon: LineChart, label: 'Market Insights' },
  { href: '/dashboard/price-forecasting', icon: BrainCircuit, label: 'Price Forecasting' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="block">
          <Logo />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  as="a"
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto">
        <Separator className="my-2" />
        <SidebarMenu>
           <SidebarMenuItem>
             <Link href="/dashboard/profile" legacyBehavior passHref>
                <SidebarMenuButton as="a" isActive={pathname === '/dashboard/profile'} tooltip={{ children: 'Profile' }}>
                  <User />
                  <span>Profile</span>
                </SidebarMenuButton>
              </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <Link href="/dashboard/notifications" legacyBehavior passHref>
                <SidebarMenuButton as="a" isActive={pathname === '/dashboard/notifications'} tooltip={{ children: 'Notifications' }}>
                  <Bell />
                  <span>Notifications</span>
                </SidebarMenuButton>
              </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
              <Link href="/dashboard/settings" legacyBehavior passHref>
                <SidebarMenuButton as="a" isActive={pathname === '/dashboard/settings'} tooltip={{ children: 'Settings' }}>
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
