import { isBefore, parseISO, startOfDay } from "date-fns";
import {
  type SortDirection,
  type StatusFilter,
  type Task,
  type TaskMetrics,
  type TaskStatus,
} from "@/types/task";

export const taskStatusLabels: Record<TaskStatus, string> = {
  todo: "Todo",
  "in-progress": "In Progress",
  completed: "Completed",
};

export const taskStatusOptions: Array<{
  label: string;
  value: StatusFilter;
}> = [
  { label: "All statuses", value: "all" },
  { label: "Todo", value: "todo" },
  { label: "In Progress", value: "in-progress" },
  { label: "Completed", value: "completed" },
];

export const sortDirectionOptions: Array<{
  label: string;
  value: SortDirection;
}> = [
  { label: "Nearest first", value: "asc" },
  { label: "Latest first", value: "desc" },
];

export function isTaskOverdue(task: Task) {
  return (
    task.status !== "completed" &&
    isBefore(startOfDay(parseISO(task.dueDate)), startOfDay(new Date()))
  );
}

export function getTaskMetrics(tasks: Task[]): TaskMetrics {
  return tasks.reduce<TaskMetrics>(
    (metrics, task) => {
      metrics.total += 1;

      if (task.status === "todo") {
        metrics.todo += 1;
      }

      if (task.status === "in-progress") {
        metrics.inProgress += 1;
      }

      if (task.status === "completed") {
        metrics.completed += 1;
      }

      if (isTaskOverdue(task)) {
        metrics.overdue += 1;
      }

      return metrics;
    },
    {
      total: 0,
      todo: 0,
      inProgress: 0,
      completed: 0,
      overdue: 0,
    },
  );
}

type FilterAndSortTasksOptions = {
  query: string;
  status: StatusFilter;
  sortDirection: SortDirection;
};

export function filterAndSortTasks(
  tasks: Task[],
  { query, status, sortDirection }: FilterAndSortTasksOptions,
) {
  const normalizedQuery = query.trim().toLowerCase();
  const direction = sortDirection === "asc" ? 1 : -1;

  return tasks
    .filter((task) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        task.title.toLowerCase().includes(normalizedQuery);
      const matchesStatus = status === "all" || task.status === status;

      return matchesQuery && matchesStatus;
    })
    .sort((firstTask, secondTask) => {
      const dueDateDelta =
        (parseISO(firstTask.dueDate).getTime() -
          parseISO(secondTask.dueDate).getTime()) *
        direction;

      if (dueDateDelta !== 0) {
        return dueDateDelta;
      }

      return (
        new Date(secondTask.updatedAt).getTime() -
        new Date(firstTask.updatedAt).getTime()
      );
    });
}
