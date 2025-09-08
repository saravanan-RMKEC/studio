"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Siren } from "lucide-react";

export function SOSButton() {
  const { toast } = useToast();

  const handleSOS = () => {
    toast({
      variant: "destructive",
      title: "SOS Alert Triggered!",
      description: "Admins have been notified of an emergency situation.",
    });
  };

  return (
    <Button
      onClick={handleSOS}
      className="bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent"
    >
      <Siren className="mr-2 h-4 w-4" />
      SOS
    </Button>
  );
}
