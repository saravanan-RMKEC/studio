"use client";

import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ColumnDef } from "@tanstack/react-table";

type Trip = {
  id: string;
  date: string;
  route: string;
  driver: string;
  bus: string;
  status: string;
};

const trips: Trip[] = [
  { id: "TRIP-001", date: "2024-07-29", route: "Route A", driver: "John Doe", bus: "BUS-001", status: "Completed" },
  { id: "TRIP-002", date: "2024-07-29", route: "Route B", driver: "Jane Smith", bus: "BUS-002", status: "Completed" },
  { id: "TRIP-003", date: "2024-07-30", route: "Route A", driver: "John Doe", bus: "BUS-001", status: "In Progress" },
  { id: "TRIP-004", date: "2024-07-30", route: "Route C", driver: "Harvey Specter", bus: "BUS-004", status: "Scheduled" },
];

const columns: ColumnDef<Trip>[] = [
  { accessorKey: "id", header: "Trip ID" },
  { accessorKey: "date", header: "Date" },
  { accessorKey: "route", header: "Route" },
  { accessorKey: "driver", header: "Driver" },
  { accessorKey: "bus", header: "Bus" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      let variant: "default" | "secondary" | "outline" | "destructive" = "default";
      if (status === "Completed") variant = "default";
      if (status === "In Progress") variant = "secondary";
      if (status === "Scheduled") variant = "outline";
      
      return <Badge variant={variant as any}>{status}</Badge>;
    }
  },
];

export default function AdminTripsPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-lg font-semibold md:text-2xl">Trip History</h1>
          <p className="text-muted-foreground">View details of past and ongoing trips.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Trips</CardTitle>
          <CardDescription>A log of all trips recorded in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={trips} />
        </CardContent>
      </Card>
    </>
  );
}
