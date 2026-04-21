import {
  AlertTriangle,
  CheckCheck,
  ListTodo,
  TimerReset,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatTaskDate } from "@/lib/date";
import { type Task, type TaskMetrics } from "@/types/task";

type TaskStatsProps = {
  metrics: TaskMetrics;
  nextTask: Task | null;
};

const statConfig = [
  {
    key: "total",
    label: "Total tasks",
    icon: ListTodo,
    iconClassName: "bg-primary/10 text-primary",
  },
  {
    key: "inProgress",
    label: "In progress",
    icon: TimerReset,
    iconClassName: "bg-warning/15 text-[color:var(--warning)]",
  },
  {
    key: "completed",
    label: "Completed",
    icon: CheckCheck,
    iconClassName: "bg-success/15 text-success",
  },
  {
    key: "overdue",
    label: "At risk",
    icon: AlertTriangle,
    iconClassName: "bg-destructive/15 text-destructive",
  },
] as const;

function getStatDescription(
  key: (typeof statConfig)[number]["key"],
  metrics: TaskMetrics,
  nextTask: Task | null,
) {
  if (key === "total") {
    return nextTask
      ? `Next due: ${nextTask.title} on ${formatTaskDate(nextTask.dueDate)}`
      : "All work currently saved on this board.";
  }

  if (key === "overdue") {
    return metrics.overdue > 0
      ? "These tasks are past due and need attention."
      : "Nothing is currently overdue.";
  }

  if (key === "inProgress") {
    return "Tasks actively moving through delivery.";
  }

  return "Finished work captured in the current history.";
}

export function TaskStats({ metrics, nextTask }: TaskStatsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {statConfig.map(({ key, label, icon: Icon, iconClassName }) => (
        <Card key={label}>
          <CardContent className="flex items-start justify-between gap-4 pt-5">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{label}</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                {metrics[key]}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {getStatDescription(key, metrics, nextTask)}
              </p>
            </div>
            <span
              className={`flex size-10 items-center justify-center rounded-lg ${iconClassName}`}
            >
              <Icon className="size-5" />
            </span>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
