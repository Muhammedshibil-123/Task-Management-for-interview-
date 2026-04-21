"use client";

import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatTaskDate, formatTaskTimestamp, getDueDateLabel, getDueDateTone } from "@/lib/date";
import { taskStatusLabels } from "@/lib/tasks";
import { type Task, type TaskStatus, taskStatuses } from "@/types/task";

type TaskTableProps = {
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

export function TaskTable({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskTableProps) {
  return (
    <div className="overflow-hidden rounded-[calc(var(--radius)+0.2rem)] border bg-card shadow-[var(--surface-shadow)]">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Task</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Due date</TableHead>
            <TableHead>Last updated</TableHead>
            <TableHead className="w-20 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => {
            const tone = getDueDateTone(task.dueDate, task.status);

            return (
              <TableRow key={task.id}>
                <TableCell className="min-w-0">
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">{task.title}</p>
                    <p className="line-clamp-2 max-w-xl text-sm leading-6 text-muted-foreground">
                      {task.description}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <Select
                    value={task.status}
                    onValueChange={(value) =>
                      onStatusChange(task.id, value as TaskStatus)
                    }
                  >
                    <SelectTrigger className="w-[10.5rem]">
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
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">
                      {formatTaskDate(task.dueDate)}
                    </p>
                    <p className={`text-sm ${toneClasses[tone]}`}>
                      {getDueDateLabel(task.dueDate, task.status)}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="max-w-48 text-sm leading-6 text-muted-foreground">
                    {formatTaskTimestamp(task.updatedAt)}
                  </p>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button type="button" variant="ghost" size="icon">
                        <MoreHorizontal className="size-4" />
                        <span className="sr-only">Open task actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => onEdit(task)}>
                        Edit task
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={() => onDelete(task)}
                        className="text-destructive focus:text-destructive"
                      >
                        Delete task
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
