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
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AuthBootstrap />
      {children}
      <Toaster closeButton richColors position="top-right" />
    </ThemeProvider>
  );
}
