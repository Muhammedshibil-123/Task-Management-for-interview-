import { LoaderCircle } from "lucide-react";
import { BrandMark } from "@/components/common/brand-mark";

type AppLoaderProps = {
  title?: string;
  description?: string;
};

export function AppLoader({
  title = "Loading workspace",
  description = "Syncing your dashboard, theme, and backend data.",
}: AppLoaderProps) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-[calc(var(--radius)+0.35rem)] border bg-card p-8 shadow-[var(--surface-shadow)]">
        <BrandMark href="/login" />
        <div className="mt-8 flex items-start gap-4 rounded-[calc(var(--radius)+0.15rem)] border bg-secondary/40 p-5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <LoaderCircle className="size-5 animate-spin" />
          </span>
          <div className="space-y-1">
            <p className="text-base font-semibold text-foreground">{title}</p>
            <p className="text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
