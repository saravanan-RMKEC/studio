import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";

const attendanceData = [
  { name: "Liam Johnson", status: "Boarded", avatar: "https://picsum.photos/40/40?random=1", data_ai_hint:"child face" },
  { name: "Olivia Smith", status: "Boarded", avatar: "https://picsum.photos/40/40?random=2", data_ai_hint:"child face" },
  { name: "Noah Williams", status: "Absent", avatar: "https://picsum.photos/40/40?random=3", data_ai_hint:"child face" },
  { name: "Emma Brown", status: "Boarded", avatar: "https://picsum.photos/40/40?random=4", data_ai_hint:"child face" },
  { name: "Oliver Jones", status: "Pending", avatar: "https://picsum.photos/40/40?random=5", data_ai_hint:"child face" },
];

const statusIcons = {
  Boarded: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  Absent: <XCircle className="h-5 w-5 text-red-500" />,
  Pending: <AlertCircle className="h-5 w-5 text-yellow-500" />,
};

export function AttendanceCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Child Attendance</CardTitle>
        <CardDescription>Status for today's trip</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {attendanceData.map((student, index) => (
            <div key={index} className="flex items-center">
              <Avatar className="h-9 w-9">
                <AvatarImage src={student.avatar} alt={student.name} data-ai-hint={student.data_ai_hint} />
                <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{student.name}</p>
                <p className="text-sm text-muted-foreground">{student.status}</p>
              </div>
              <div className="ml-auto font-medium">
                {statusIcons[student.status as keyof typeof statusIcons]}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
