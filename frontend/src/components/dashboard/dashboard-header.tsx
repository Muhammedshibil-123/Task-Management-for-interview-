"use client";

import { LogOut } from "lucide-react";
import { BrandMark } from "@/components/common/brand-mark";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getInitials } from "@/lib/auth";

type DashboardHeaderProps = {
  name: string;
  email: string;
  onLogout: () => void;
};

export function DashboardHeader({
  name,
  email,
  onLogout,
}: DashboardHeaderProps) {
  const firstName = name.split(" ")[0] ?? name;
  const initials = getInitials(name);

  return (
    <Card>
      <CardContent className="flex flex-col gap-6 pt-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4 sm:items-center">
            <BrandMark />
            <div className="flex items-center gap-3 lg:hidden">
              <ThemeToggle />
              <Button type="button" variant="outline" onClick={onLogout}>
                <LogOut className="size-4" />
                Logout
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Overview
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Welcome back, {firstName}
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
              Review what is due next, update statuses quickly, and keep new work
              moving without leaving the page.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 rounded-[calc(var(--radius)+0.15rem)] border bg-secondary/40 p-5 lg:max-w-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">{name}</p>
              <p className="text-sm text-muted-foreground">{email}</p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {initials}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-[calc(var(--radius)+0.05rem)] border bg-card px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Workspace
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                API-backed task board
              </p>
            </div>
            <div className="rounded-[calc(var(--radius)+0.05rem)] border bg-card px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Storage
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                Django + JWT session
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Button type="button" variant="outline" onClick={onLogout}>
              <LogOut className="size-4" />
              Logout
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
