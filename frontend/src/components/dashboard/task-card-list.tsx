"use client";

import { Edit3, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatTaskDate, getDueDateLabel, getDueDateTone } from "@/lib/date";
import { taskStatusLabels } from "@/lib/tasks";
import { type Task, type TaskStatus, taskStatuses } from "@/types/task";
import { StatusBadge } from "@/components/dashboard/status-badge";

type TaskCardListProps = {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
};

const toneClasses = {
  destructive: "text-destructive",
  warning: "text-[color:var(--warning)]",
  neutral: "text-muted-foreground",
  success: "text-success",
};

export function TaskCardList({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardListProps) {
  return (
    <div className="grid gap-4">
      {tasks.map((task) => {
        const tone = getDueDateTone(task.dueDate, task.status);

        return (
          <Card key={task.id}>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <StatusBadge status={task.status} />
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {task.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {task.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 rounded-[calc(var(--radius)+0.1rem)] border bg-secondary/35 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Due date
                  </p>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {formatTaskDate(task.dueDate)}
                  </p>
                  <p className={`mt-1 text-sm ${toneClasses[tone]}`}>
                    {getDueDateLabel(task.dueDate, task.status)}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Change status
                  </p>
                  <Select
                    value={task.status}
                    onValueChange={(value) =>
                      onStatusChange(task.id, value as TaskStatus)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {taskStatuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {taskStatusLabels[status]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onEdit(task)}
                >
                  <Edit3 className="size-4" />
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="text-destructive hover:text-destructive"
                  onClick={() => onDelete(task)}
                >
                  <Trash2 className="size-4" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
