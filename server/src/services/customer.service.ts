import prisma from "../lib/prisma.js";
import type {
  CreateCustomerInput,
  UpdateCustomerInput,
} from "../schemas/customer.schema.js";

export const createCustomer = async (
  data: CreateCustomerInput,
  userId: string
) => {
  const customer = await prisma.customer.create({
    data: {
      companyName: data.companyName,
      contactName: data.contactName,
      email: data.email ?? null,
      phone: data.phone ?? null,
      industry: data.industry ?? null,
      address: data.address ?? null,
      notes: data.notes ?? null,
      assignedToId: data.assignedToId ?? userId,
      leadId: data.leadId ?? null,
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
      lead: {
        select: {
          id: true,
          companyName: true,
          contactName: true,
          source: true,
          status: true,
        },
      },
    },
  });

  return customer;
};

export const getCustomers = async () => {
  return prisma.customer.findMany({
    orderBy: {
      createdAt: "desc",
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
      lead: {
        select: {
          id: true,
          companyName: true,
          contactName: true,
          source: true,
          status: true,
        },
      },
    },
  });
};

export const getCustomerById = async (id: string) => {
  return prisma.customer.findUnique({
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
      lead: {
        select: {
          id: true,
          companyName: true,
          contactName: true,
          source: true,
          status: true,
        },
      },
      opportunities: true,
      activities: true,
    },
  });
};

export const updateCustomer = async (
  id: string,
  data: UpdateCustomerInput
) => {
  return prisma.customer.update({
    where: { id },
    data: {
      ...(data.companyName !== undefined && {
        companyName: data.companyName,
      }),
      ...(data.contactName !== undefined && {
        contactName: data.contactName,
      }),
      ...(data.email !== undefined && {
        email: data.email,
      }),
      ...(data.phone !== undefined && {
        phone: data.phone,
      }),
      ...(data.industry !== undefined && {
        industry: data.industry,
      }),
      ...(data.address !== undefined && {
        address: data.address,
      }),
      ...(data.notes !== undefined && {
        notes: data.notes,
      }),
      ...(data.assignedToId !== undefined && {
        assignedToId: data.assignedToId,
      }),
      ...(data.leadId !== undefined && {
        leadId: data.leadId,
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
      lead: {
        select: {
          id: true,
          companyName: true,
          contactName: true,
          source: true,
          status: true,
        },
      },
    },
  });
};

export const deleteCustomer = async (id: string) => {
  return prisma.customer.delete({
    where: { id },
  });
};