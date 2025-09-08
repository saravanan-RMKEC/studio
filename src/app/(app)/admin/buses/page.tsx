"use client";

import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ColumnDef } from "@tanstack/react-table";

type Bus = {
  id: string;
  model: string;
  capacity: number;
  driver: string;
  status: string;
};

const buses: Bus[] = [
  { id: "BUS-001", model: "TATA Marcopolo", capacity: 40, driver: "John Doe", status: "Active" },
  { id: "BUS-002", model: "Ashok Leyland", capacity: 52, driver: "Jane Smith", status: "Active" },
  { id: "BUS-003", model: "Eicher Starline", capacity: 40, driver: "Mike Ross", status: "Maintenance" },
  { id: "BUS-004", model: "Swaraj Mazda", capacity: 35, driver: "Harvey Specter", status: "Inactive" },
];

const columns: ColumnDef<Bus>[] = [
  { accessorKey: "id", header: "Bus ID" },
  { accessorKey: "model", header: "Model" },
  { accessorKey: "capacity", header: "Capacity" },
  { accessorKey: "driver", header: "Assigned Driver" },
  { 
    accessorKey: "status", 
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const variant = status === "Active" ? "default" : status === "Maintenance" ? "destructive" : "secondary";
      return <Badge variant={variant as any}>{status}</Badge>
    }
  },
];


export default function AdminBusesPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-lg font-semibold md:text-2xl">Manage Buses</h1>
          <p className="text-muted-foreground">View, add, and manage school buses.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Bus
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Bus Fleet</CardTitle>
          <CardDescription>A list of all buses in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={buses} />
        </CardContent>
      </Card>
    </>
  );
}
