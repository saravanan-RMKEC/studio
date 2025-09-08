"use client";

import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ColumnDef } from "@tanstack/react-table";

type Student = {
  id: string;
  name: string;
  class: string;
  parent: string;
  route: string;
};

const students: Student[] = [
  { id: "STU-001", name: "Alice Johnson", class: "5th Grade", parent: "Robert Johnson", route: "Route A" },
  { id: "STU-002", name: "Bob Williams", class: "6th Grade", parent: "Patricia Williams", route: "Route B" },
  { id: "STU-003", name: "Charlie Brown", class: "5th Grade", parent: "James Brown", route: "Route A" },
  { id: "STU-004", name: "Diana Miller", class: "7th Grade", parent: "Jennifer Miller", route: "Route C" },
];

const columns: ColumnDef<Student>[] = [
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
  { accessorKey: "class", header: "Class" },
  { accessorKey: "parent", header: "Parent/Guardian" },
  { accessorKey: "route", header: "Assigned Route" },
];

export default function AdminStudentsPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-lg font-semibold md:text-2xl">Manage Students</h1>
          <p className="text-muted-foreground">View, add, and manage student records.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Student
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Student Roster</CardTitle>
          <CardDescription>A list of all students registered in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={students} />
        </CardContent>
      </Card>
    </>
  );
}
