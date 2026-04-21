"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppLoader } from "@/components/common/app-loader";
import { useSessionStore } from "@/store/use-session-store";
import { useTaskStore } from "@/store/use-task-store";

type AuthGuardProps = {
  children: ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const hasHydrated = useSessionStore((state) => state.hasHydrated);
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated);
  const resetTasks = useTaskStore((state) => state.reset);

  useEffect(() => {
    if (!hasHydrated || isAuthenticated) {
      return;
    }

    resetTasks();
    router.replace("/login");
  }, [hasHydrated, isAuthenticated, resetTasks, router]);

  if (!hasHydrated || !isAuthenticated) {
    return (
      <AppLoader
        title="Preparing your dashboard"
        description="Verifying your authenticated session before we open the task board."
      />
    );
  }

  return <>{children}</>;
}
