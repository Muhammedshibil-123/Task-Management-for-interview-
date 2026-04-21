import { Plus, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type EmptyStateProps = {
  hasFilters: boolean;
  onCreateTask: () => void;
};

export function EmptyState({ hasFilters, onCreateTask }: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center px-6 py-14 text-center">
        <span className="flex size-14 items-center justify-center rounded-[calc(var(--radius)+0.1rem)] bg-primary/10 text-primary">
          <SearchX className="size-6" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
          {hasFilters ? "No tasks match this view" : "No tasks yet"}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
          {hasFilters
            ? "Adjust the search, filter, or sort options to bring tasks back into view."
            : "Create your first task to start tracking work, due dates, and progress."}
        </p>
        <Button type="button" className="mt-6" onClick={onCreateTask}>
          <Plus className="size-4" />
          Add task
        </Button>
      </CardContent>
    </Card>
  );
}
