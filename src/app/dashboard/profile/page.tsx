import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ProfilePage() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>
          This is how others will see you on the site.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <Button variant="outline">Change Photo</Button>
        </div>

        <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" defaultValue="Agri Investor" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="investor@example.com" />
                </div>
            </div>
             <div className="grid gap-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" defaultValue="+91 XXXXX XXXXX" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="state">State</Label>
                    <Input id="state" defaultValue="Maharashtra" />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="district">District</Label>
                    <Input id="district" defaultValue="Pune" />
                </div>
            </div>
             <div className="grid gap-2">
                <Label htmlFor="soil">Soil Type</Label>
                <Input id="soil" defaultValue="Black" />
            </div>
        </div>
        <Button>Update Profile</Button>
      </CardContent>
    </Card>
  );
}