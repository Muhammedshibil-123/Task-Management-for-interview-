export const taskStatuses = ["todo", "in-progress", "completed"] as const;

export type TaskStatus = (typeof taskStatuses)[number];

export const sortDirections = ["asc", "desc"] as const;

export type SortDirection = (typeof sortDirections)[number];

export type StatusFilter = TaskStatus | "all";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
};

export type TaskFormValues = Pick<
  Task,
  "title" | "description" | "status" | "dueDate"
>;

export type TaskMetrics = {
  total: number;
  todo: number;
  inProgress: number;
  completed: number;
  overdue: number;
};
