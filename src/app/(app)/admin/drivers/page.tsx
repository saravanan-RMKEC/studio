"use client";

import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ColumnDef } from "@tanstack/react-table";

type Driver = {
  id: string;
  name: string;
  phone: string;
  assignedBus: string;
  status: string;
};

const drivers: Driver[] = [
  { id: "DRV-001", name: "John Doe", phone: "+1234567890", assignedBus: "BUS-001", status: "Active" },
  { id: "DRV-002", name: "Jane Smith", phone: "+1987654321", assignedBus: "BUS-002", status: "Active" },
  { id: "DRV-003", name: "Mike Ross", phone: "+1122334455", assignedBus: "BUS-003", status: "On Leave" },
  { id: "DRV-004", name: "Harvey Specter", phone: "+1554433221", assignedBus: "BUS-004", status: "Inactive" },
];

const columns: ColumnDef<Driver>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return (
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={`https://i.pravatar.cc/40?u=${row.original.id}`} alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span>{name}</span>
        </div>
      );
    },
  },
  { accessorKey: "phone", header: "Phone Number" },
  { accessorKey: "assignedBus", header: "Assigned Bus" },
  { 
    accessorKey: "status", 
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const variant = status === "Active" ? "default" : status === "On Leave" ? "secondary" : "destructive";
      return <Badge variant={variant as any}>{status}</Badge>;
    }
  },
];

export default function AdminDriversPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-lg font-semibold md:text-2xl">Manage Drivers</h1>
          <p className="text-muted-foreground">View, add, and manage bus drivers.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Driver
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Driver Roster</CardTitle>
          <CardDescription>A list of all drivers in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={drivers} />
        </CardContent>
      </Card>
    </>
  );
}
