// components/SyncGuard.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useEffect } from "react";
import Loader from "@/app/loading";

interface SyncGuardProps {
  children: React.ReactNode;
}

export function SyncGuard({ children }: SyncGuardProps) {
  const router = useRouter();

  const { isLoading, error, data } = useQuery({
    queryKey: ["checkSync"],
    queryFn: async () => {
      const response = await fetch("/api/check-sync");
      if (!response.ok) {
        throw new Error("Failed to check sync status");
      }
      return response.json();
    }
  });

  useEffect(() => {
    if (error) {
      toast.error("Unable to verify account status");
      router.push("/sync");
    }
  }, [error, router]);

  useEffect(() => {
    if (data && !data.synced) {
      toast.error("Account needs to be synced");
      router.push("/sync");
    }
  }, [data, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
       <Loader />
      </div>
    );
  }

  return <>{children}</>;
}
