import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bell, Check, Smile } from "lucide-react";

const notifications = [
  { icon: <Check className="h-4 w-4" />, text: "Liam Johnson boarded the bus.", time: "8:15 AM" },
  { icon: <Check className="h-4 w-4" />, text: "Olivia Smith boarded the bus.", time: "8:17 AM" },
  { icon: <Smile className="h-4 w-4" />, text: "Trip started successfully.", time: "8:10 AM" },
  { icon: <Bell className="h-4 w-4" />, text: "Route A assigned for today.", time: "7:30 AM" },
];

export function NotificationFeed() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Activity Feed</CardTitle>
        <CardDescription>Recent updates and notifications</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {notifications.map((notification, index) => (
            <li key={index} className="flex items-start">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                {notification.icon}
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm">{notification.text}</p>
                <p className="text-xs text-muted-foreground">{notification.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
