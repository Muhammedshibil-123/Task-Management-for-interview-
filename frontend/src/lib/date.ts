import {
  format,
  formatDistanceToNowStrict,
  isBefore,
  isToday,
  isTomorrow,
  parseISO,
  startOfDay,
} from "date-fns";
import { type TaskStatus } from "@/types/task";

export function formatTaskDate(value: string) {
  return format(parseISO(value), "MMM d, yyyy");
}

export function formatTaskTimestamp(value: string) {
  return format(new Date(value), "MMM d, yyyy 'at' h:mm a");
}

export function getDueDateLabel(dueDate: string, status: TaskStatus) {
  const parsedDate = startOfDay(parseISO(dueDate));

  if (status === "completed") {
    return "Completed";
  }

  if (isToday(parsedDate)) {
    return "Due today";
  }

  if (isTomorrow(parsedDate)) {
    return "Due tomorrow";
  }

  return `Due ${formatDistanceToNowStrict(parsedDate, { addSuffix: true })}`;
}

export function getDueDateTone(
  dueDate: string,
  status: TaskStatus,
): "destructive" | "warning" | "neutral" | "success" {
  const parsedDate = startOfDay(parseISO(dueDate));

  if (status === "completed") {
    return "success";
  }

  if (isToday(parsedDate)) {
    return "warning";
  }

  if (isBefore(parsedDate, startOfDay(new Date()))) {
    return "destructive";
  }

  return "neutral";
}
