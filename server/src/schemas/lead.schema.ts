import { z } from "zod";

export const createLeadSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Invalid email").optional(),
  phone: z.string().min(5, "Invalid phone number").optional(),
  source: z
    .enum([
      "WEBSITE",
      "REFERRAL",
      "SOCIAL_MEDIA",
      "COLD_CALL",
      "EMAIL",
      "OTHER",
    ])
    .optional(),
  notes: z.string().optional(),
  assignedToId: z.string().optional(),
});

export const updateLeadSchema = z.object({
  companyName: z.string().min(2).optional(),
  contactName: z.string().min(2).optional(),
  email: z.string().email("Invalid email").optional(),
  phone: z.string().min(5).optional(),
  source: z
    .enum([
      "WEBSITE",
      "REFERRAL",
      "SOCIAL_MEDIA",
      "COLD_CALL",
      "EMAIL",
      "OTHER",
    ])
    .optional(),
  status: z
    .enum([
      "NEW",
      "CONTACTED",
      "QUALIFIED",
      "UNQUALIFIED",
      "CONVERTED",
    ])
    .optional(),
  notes: z.string().optional(),
  assignedToId: z.string().nullable().optional(),
});

export const leadQuerySchema = z.object({
  status: z
    .enum([
      "NEW",
      "CONTACTED",
      "QUALIFIED",
      "UNQUALIFIED",
      "CONVERTED",
    ])
    .optional(),

  source: z
    .enum([
      "WEBSITE",
      "REFERRAL",
      "SOCIAL_MEDIA",
      "COLD_CALL",
      "EMAIL",
      "OTHER",
    ])
    .optional(),

  assignedToId: z.string().optional(),

  search: z.string().optional(),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type UpdateLeadInput = z.infer<typeof updateLeadSchema>;
export type LeadQueryInput = z.infer<typeof leadQuerySchema>;