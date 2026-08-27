import { z } from "zod";

export const createCustomerSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Invalid email").optional(),
  phone: z.string().optional(),
  industry: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
  assignedToId: z.string().optional(),
  leadId: z.string().optional(),
});

export const updateCustomerSchema = createCustomerSchema.partial();

export type CreateCustomerInput = z.infer<typeof createCustomerSchema>;
export type UpdateCustomerInput = z.infer<typeof updateCustomerSchema>;