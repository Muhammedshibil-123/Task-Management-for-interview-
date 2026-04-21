"use client";

import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  sortDirectionOptions,
  taskStatusOptions,
} from "@/lib/tasks";
import { type SortDirection, type StatusFilter } from "@/types/task";

type TaskFiltersProps = {
  query: string;
  statusFilter: StatusFilter;
  sortDirection: SortDirection;
  totalCount: number;
  visibleCount: number;
  onQueryChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
  onSortDirectionChange: (value: SortDirection) => void;
  onCreateTask: () => void;
};

export function TaskFilters({
  query,
  statusFilter,
  sortDirection,
  totalCount,
  visibleCount,
  onQueryChange,
  onStatusFilterChange,
  onSortDirectionChange,
  onCreateTask,
}: TaskFiltersProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-5 pt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Tasks
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              Board
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Showing {visibleCount} of {totalCount} tasks
            </p>
          </div>

          <Button type="button" onClick={onCreateTask}>
            <Plus className="size-4" />
            New task
          </Button>
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_220px_220px]">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">Search</p>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Search by task title"
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">Status</p>
            <Select
              value={statusFilter}
              onValueChange={(value) =>
                onStatusFilterChange(value as StatusFilter)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                {taskStatusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">Sort</p>
            <Select
              value={sortDirection}
              onValueChange={(value) =>
                onSortDirectionChange(value as SortDirection)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Sort by due date" />
              </SelectTrigger>
              <SelectContent>
                {sortDirectionOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
