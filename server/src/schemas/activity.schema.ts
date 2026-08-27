import { z } from "zod";

export const createActivitySchema = z.object({
  type: z.enum([
    "CALL",
    "EMAIL",
    "MEETING",
    "FOLLOW_UP",
    "NOTE",
  ]),

  title: z.string().min(2, "Title is required"),

  description: z.string().optional(),

  dueDate: z.coerce.date().optional(),

  completed: z.boolean().optional(),

  leadId: z.string().optional(),

  customerId: z.string().optional(),

  opportunityId: z.string().optional(),
});

export const updateActivitySchema =
  createActivitySchema.partial();

export type CreateActivityInput = z.infer<
  typeof createActivitySchema
>;

export type UpdateActivityInput = z.infer<
  typeof updateActivitySchema
>;