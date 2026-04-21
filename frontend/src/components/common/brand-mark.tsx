import Link from "next/link";
import { CheckSquare } from "lucide-react";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  href?: string;
  className?: string;
};

export function BrandMark({
  href = "/dashboard",
  className,
}: BrandMarkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-3 text-left text-sm font-semibold tracking-[0.08em] text-foreground",
        className,
      )}
    >
      <span className="flex size-10 items-center justify-center rounded-xl border border-primary/15 bg-primary text-primary-foreground">
        <CheckSquare className="size-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="uppercase">Task</span>
        <span className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Management
        </span>
      </span>
    </Link>
  );
}
