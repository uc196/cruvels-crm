import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(2, "Task title is required")
    .max(200, "Task title is too long"),

  description: z
    .string()
    .max(2000, "Description is too long")
    .optional(),

  status: z
    .enum([
      "TODO",
      "IN_PROGRESS",
      "COMPLETED",
      "CANCELLED",
    ])
    .optional(),

  priority: z
    .enum([
      "LOW",
      "MEDIUM",
      "HIGH",
      "URGENT",
    ])
    .optional(),

  dueDate: z
    .coerce
    .date()
    .optional(),

  assignedToId: z
    .string()
    .optional(),

  leadId: z
    .string()
    .optional(),

  customerId: z
    .string()
    .optional(),

  opportunityId: z
    .string()
    .optional(),
});

export const updateTaskSchema =
  createTaskSchema.partial();

export const taskQuerySchema = z.object({
  status: z
    .enum([
      "TODO",
      "IN_PROGRESS",
      "COMPLETED",
      "CANCELLED",
    ])
    .optional(),

  priority: z
    .enum([
      "LOW",
      "MEDIUM",
      "HIGH",
      "URGENT",
    ])
    .optional(),

  assignedToId: z
    .string()
    .optional(),

  search: z
    .string()
    .optional(),
});

export type CreateTaskInput =
  z.infer<typeof createTaskSchema>;

export type UpdateTaskInput =
  z.infer<typeof updateTaskSchema>;

export type TaskQueryInput =
  z.infer<typeof taskQuerySchema>;