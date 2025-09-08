import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin } from "lucide-react";

const routeStops = [
  { name: "Greenwood Park", time: "8:05 AM" },
  { name: "Oak Street & 2nd Ave", time: "8:12 AM" },
  { name: "Maple Creek Apartments", time: "8:18 AM" },
  { name: "Sunflower Elementary", time: "8:30 AM" },
];

export function RouteDetails() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Assigned Route</CardTitle>
        <CardDescription>Route A - Morning Pickup</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative pl-6">
          <div className="absolute left-[30px] top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
          {routeStops.map((stop, index) => (
            <div key={index} className="relative mb-6 flex items-start">
              <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="ml-4">
                <p className="font-semibold">{stop.name}</p>
                <p className="text-sm text-muted-foreground">{stop.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
