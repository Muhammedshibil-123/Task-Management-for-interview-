"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppLoader } from "@/components/common/app-loader";
import { useSessionStore } from "@/store/use-session-store";

type GuestGuardProps = {
  children: ReactNode;
};

export function GuestGuard({ children }: GuestGuardProps) {
  const router = useRouter();
  const hasHydrated = useSessionStore((state) => state.hasHydrated);
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!hasHydrated || !isAuthenticated) {
      return;
    }

    router.replace("/dashboard");
  }, [hasHydrated, isAuthenticated, router]);

  if (!hasHydrated) {
    return (
      <AppLoader
        title="Restoring your session"
        description="Checking whether your refresh cookie can restore an active session."
      />
    );
  }

  if (isAuthenticated) {
    return (
      <AppLoader
        title="Sending you back in"
        description="Your account is already authenticated, so we are redirecting you to the dashboard."
      />
    );
  }

  return <>{children}</>;
}
