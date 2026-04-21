"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppLoader } from "@/components/common/app-loader";
import { useSessionStore } from "@/store/use-session-store";

export function RootRedirect() {
  const router = useRouter();
  const hasHydrated = useSessionStore((state) => state.hasHydrated);
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    router.replace(isAuthenticated ? "/dashboard" : "/login");
  }, [hasHydrated, isAuthenticated, router]);

  return (
    <AppLoader
      title="Opening your workspace"
      description="Checking your backend session so we can send you to the right screen."
    />
  );
}
