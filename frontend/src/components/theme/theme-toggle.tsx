"use client";

import { useSyncExternalStore } from "react";
import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const activeTheme = theme ?? "light";

  if (!mounted) {
    return (
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="rounded-lg"
        aria-label="Toggle theme"
      >
        <SunMedium className="size-4" />
      </Button>
    );
  }

  const isDark = (resolvedTheme ?? activeTheme) === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="rounded-lg"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <MoonStar className="size-4" /> : <SunMedium className="size-4" />}
    </Button>
  );
}
