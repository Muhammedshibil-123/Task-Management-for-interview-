import { Badge } from "@/components/ui/badge";
import { taskStatusLabels } from "@/lib/tasks";
import { type TaskStatus } from "@/types/task";

type StatusBadgeProps = {
  status: TaskStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const variant =
    status === "completed"
      ? "success"
      : status === "in-progress"
        ? "default"
        : "secondary";

  return <Badge variant={variant}>{taskStatusLabels[status]}</Badge>;
}
