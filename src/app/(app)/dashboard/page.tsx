import type { Metadata } from "next";
import { DriverCard } from "@/components/dashboard/driver-card";
import { LiveMap } from "@/components/dashboard/live-map";
import { AttendanceCard } from "@/components/dashboard/attendance-card";
import { RouteDetails } from "@/components/dashboard/route-details";
import { NotificationFeed } from "@/components/dashboard/notification-feed";
import { SOSButton } from "@/components/dashboard/sos-button";

export const metadata: Metadata = {
  title: "Dashboard - BusGuardian",
  description: "Overview of your child's school bus journey.",
};

export default function DashboardPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Dashboard
        </h1>
        <div className="ml-auto flex items-center gap-2">
           <SOSButton />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 lg:gap-6">
        <div className="lg:col-span-5">
            <LiveMap />
        </div>
        <div className="lg:col-span-2">
            <DriverCard />
        </div>
        <div className="lg:col-span-3">
            <AttendanceCard />
        </div>
        <div className="lg:col-span-2">
            <RouteDetails />
        </div>
        <div className="lg:col-span-2">
            <NotificationFeed />
        </div>
      </div>
    </>
  );
}
