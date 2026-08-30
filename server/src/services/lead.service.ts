import prisma from "../lib/prisma.js";
import { createAuditLog } from "./audit.service.js";
import type {
  CreateLeadInput,
  UpdateLeadInput,
  LeadQueryInput,
} from "../schemas/lead.schema.js";

export const convertLeadToCustomer = async (
  leadId: string,
  userId: string
) => {
  const result = await prisma.$transaction(async (tx) => {
    const lead = await tx.lead.findUnique({
      where: { id: leadId },
      include: { customer: true },
    });

    if (!lead) {
      throw new Error("Lead not found");
    }

    // Check if lead was already converted
    if (lead.customer || lead.status === "CONVERTED") {
      throw new Error("This lead has already been converted to a customer.");
    }

    const customer = await tx.customer.create({
      data: {
        companyName: lead.companyName,
        contactName: lead.contactName,
        email: lead.email,
        phone: lead.phone,
        assignedToId: lead.assignedToId,
        leadId: lead.id,
      },
    });

    const updatedLead = await tx.lead.update({
      where: { id: leadId },
      data: {
        status: "CONVERTED",
        convertedAt: new Date(),
      },
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        customer: true,
      },
    });

    return updatedLead;
  });

  await createAuditLog({
    userId,
    action: "LEAD_CONVERTED",
    entity: "Lead",
    entityId: leadId,
    details: { companyName: result.companyName },
  });

  return result;
};

export const createLead = async (
  data: CreateLeadInput,
  userId: string
) => {
  if (data.assignedToId) {
    const assignedUser = await prisma.user.findUnique({
      where: { id: data.assignedToId },
    });

    if (!assignedUser) {
      throw new Error("Assigned user not found");
    }

    if (!assignedUser.isActive) {
      throw new Error("Cannot assign lead to an inactive user");
    }
  }

  const lead = await prisma.lead.create({
    data: {
      companyName: data.companyName,
      contactName: data.contactName,
      email: data.email ?? null,
      phone: data.phone ?? null,
      source: data.source ?? "OTHER",
      notes: data.notes ?? null,
      assignedToId: data.assignedToId ?? userId,
    },
    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });

  await createAuditLog({
    userId,
    action: "LEAD_CREATED",
    entity: "Lead",
    entityId: lead.id,
    details: { companyName: lead.companyName },
  });

  return lead;
};

export const getLeads = async (
  query: LeadQueryInput,
  userId?: string,
  userRole?: string
) => {
  const { status, source, assignedToId, search } = query;

  // Filter leads assigned to user if SALES_REP
  const isSalesRep = userRole === "SALES_REP";

  return prisma.lead.findMany({
    where: {
      ...(status && { status }),
      ...(source && { source }),
      ...(assignedToId && { assignedToId }),
      ...(isSalesRep && userId && { assignedToId: userId }),

      ...(search && {
        OR: [
          { companyName: { contains: search, mode: "insensitive" } },
          { contactName: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ],
      }),
    },

    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getLeadById = async (id: string) => {
  return prisma.lead.findUnique({
    where: { id },
    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
      activities: {
        orderBy: {
          createdAt: "desc",
        },
      },
      customer: true,
    },
  });
};

export const updateLead = async (
  id: string,
  data: UpdateLeadInput,
  userId?: string
) => {
  const existingLead = await prisma.lead.findUnique({
    where: { id },
  });

  if (!existingLead) {
    throw new Error("Lead not found");
  }

  if (data.assignedToId) {
    const assignedUser = await prisma.user.findUnique({
      where: { id: data.assignedToId },
    });

    if (!assignedUser) {
      throw new Error("Assigned user not found");
    }

    if (!assignedUser.isActive) {
      throw new Error("Cannot assign lead to an inactive user");
    }
  }

  const updatedLead = await prisma.lead.update({
    where: { id },
    data: {
      ...(data.companyName !== undefined && { companyName: data.companyName }),
      ...(data.contactName !== undefined && { contactName: data.contactName }),
      ...(data.email !== undefined && { email: data.email }),
      ...(data.phone !== undefined && { phone: data.phone }),
      ...(data.source !== undefined && { source: data.source }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.notes !== undefined && { notes: data.notes }),
      ...(data.assignedToId !== undefined && { assignedToId: data.assignedToId }),
    },
    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });

  if (userId) {
    await createAuditLog({
      userId,
      action: "LEAD_UPDATED",
      entity: "Lead",
      entityId: id,
      details: { companyName: updatedLead.companyName },
    });
  }

  return updatedLead;
};

export const deleteLead = async (id: string, userId?: string) => {
  const lead = await prisma.lead.findUnique({
    where: { id },
  });

  if (!lead) {
    throw new Error("Lead not found");
  }

  await prisma.lead.delete({
    where: { id },
  });

  if (userId) {
    await createAuditLog({
      userId,
      action: "LEAD_DELETED",
      entity: "Lead",
      entityId: id,
      details: { companyName: lead.companyName },
    });
  }

  return {
    message: "Lead deleted successfully",
  };
};