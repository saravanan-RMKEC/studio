import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DriverCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Assigned Driver</CardTitle>
        <CardDescription>Details for the current trip</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center text-center">
        <Image
          src="https://picsum.photos/128/128"
          alt="Driver photo"
          data-ai-hint="driver portrait"
          width={128}
          height={128}
          className="mb-4 rounded-full"
        />
        <h3 className="text-lg font-semibold">Johnathan Doe</h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm">
          4.9 <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> (25 reviews)
        </div>
        <Badge variant="secondary" className="mt-2">Bus ID: BUS-001</Badge>
        <p className="text-sm text-muted-foreground mt-2">TATA Marcopolo</p>
        <Button variant="outline" className="mt-4 w-full">
          <Phone className="mr-2 h-4 w-4" /> Contact Driver
        </Button>
      </CardContent>
    </Card>
  );
}
