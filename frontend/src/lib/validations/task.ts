import { z } from "zod";
import { taskStatuses } from "@/types/task";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(80, "Title must be 80 characters or less"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(240, "Description must be 240 characters or less"),
  status: z.enum(taskStatuses),
  dueDate: z
    .string()
    .min(1, "Due date is required")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Enter a valid date"),
});

export type TaskSchemaValues = z.infer<typeof taskSchema>;
