import { z } from "zod";

export const createOpportunitySchema = z.object({
  title: z.string().min(2, "Title is required"),

  value: z.coerce
    .number()
    .positive("Value must be greater than 0"),

  stage: z
    .enum([
      "QUALIFICATION",
      "PROPOSAL",
      "NEGOTIATION",
      "WON",
      "LOST",
    ])
    .optional(),

  probability: z.coerce
    .number()
    .int()
    .min(0)
    .max(100)
    .optional(),

  expectedCloseDate: z.coerce
    .date()
    .optional(),

  notes: z.string().optional(),

  customerId: z.string().min(1, "Customer is required"),

  assignedToId: z.string().optional(),
});

export const updateOpportunitySchema =
  createOpportunitySchema.partial();

export type CreateOpportunityInput = z.infer<
  typeof createOpportunitySchema
>;

export type UpdateOpportunityInput = z.infer<
  typeof updateOpportunitySchema
>;