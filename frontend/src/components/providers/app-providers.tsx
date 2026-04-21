"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { AuthBootstrap } from "@/components/providers/auth-bootstrap";
import { ThemeProvider } from "@/components/theme/theme-provider";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      themes={["light", "dark"]}
      enableSystem={false}
      disableTransitionOnChange
    >
      <AuthBootstrap />
      {children}
      <Toaster closeButton richColors position="top-right" />
    </ThemeProvider>
  );
}
