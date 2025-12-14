
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Bell, LineChart, TrendingUp } from 'lucide-react';

const notifications = [
  {
    id: 1,
    icon: <TrendingUp className="h-6 w-6 text-primary" />,
    title: 'New Price Forecast Available',
    description: 'A 30-day price forecast for "Sustainable Wheat Farming" is now available.',
    time: '15 minutes ago',
  },
  {
    id: 2,
    icon: <LineChart className="h-6 w-6 text-accent-foreground" />,
    title: 'Market Trend Alert',
    description: 'The global coffee bean market is showing strong bullish signals.',
    time: '2 hours ago',
  },
  {
    id: 3,
    icon: <Bell className="h-6 w-6 text-muted-foreground" />,
    title: 'Profile Update',
    description: 'Your farm details have been successfully updated.',
    time: '1 day ago',
  },
];

export default function NotificationsPage() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>View your recent notifications.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flow-root">
          <ul className="-my-4 divide-y divide-border">
            {notifications.map((notification, index) => (
              <li key={notification.id} className="flex items-center space-x-4 py-4">
                <div className="flex-shrink-0">
                  {notification.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {notification.title}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {notification.description}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{notification.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
