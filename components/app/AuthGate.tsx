"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { useAuth } from "@/app/providers";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { state } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (state.status === "signed-out") {
      router.replace("/login");
    }
  }, [router, state.status]);

  if (state.status === "loading") {
    return (
      <div className="min-h-screen bg-zinc-50 p-6 dark:bg-black">
        <div className="mx-auto w-full max-w-3xl">
          <Card className="flex items-center justify-center gap-3">
            <Spinner />
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              Loading session…
            </span>
          </Card>
        </div>
      </div>
    );
  }

  if (state.status === "signed-out") return null;

  return <>{children}</>;
}
