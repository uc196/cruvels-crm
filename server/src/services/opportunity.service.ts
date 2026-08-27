import prisma from "../lib/prisma.js";
import type {
  CreateOpportunityInput,
  UpdateOpportunityInput,
} from "../schemas/opportunity.schema.js";

export const createOpportunity = async (
  data: CreateOpportunityInput,
  userId: string,
) => {
  const customer = await prisma.customer.findUnique({
    where: {
      id: data.customerId,
    },
  });

  if (!customer) {
    throw new Error("Customer not found");
  }

  const opportunity = await prisma.opportunity.create({
    data: {
      title: data.title,
      value: data.value,
      stage: data.stage ?? "QUALIFICATION",
      probability: data.probability ?? 20,
      expectedCloseDate: data.expectedCloseDate ?? null,
      notes: data.notes ?? null,
      customerId: data.customerId,
      assignedToId: data.assignedToId ?? userId,
    },
    include: {
      customer: true,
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

  return opportunity;
};

export const getOpportunities = async () => {
  return prisma.opportunity.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      customer: true,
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
};

export const getOpportunityById = async (id: string) => {
  return prisma.opportunity.findUnique({
    where: {
      id,
    },
    include: {
      customer: true,
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
      activities: true,
    },
  });
};

export const updateOpportunity = async (
  id: string,
  data: UpdateOpportunityInput,
) => {
  const existing = await prisma.opportunity.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Opportunity not found");
  }

  if (data.customerId !== undefined) {
    const customer = await prisma.customer.findUnique({
      where: {
        id: data.customerId,
      },
    });

    if (!customer) {
      throw new Error("Customer not found");
    }
  }

  return prisma.opportunity.update({
    where: {
      id,
    },

    data: {
      ...(data.title !== undefined && {
        title: data.title,
      }),

      ...(data.value !== undefined && {
        value: data.value,
      }),

      ...(data.stage !== undefined && {
        stage: data.stage,
      }),

      ...(data.probability !== undefined && {
        probability: data.probability,
      }),

      ...(data.expectedCloseDate !== undefined && {
        expectedCloseDate: data.expectedCloseDate,
      }),

      ...(data.notes !== undefined && {
        notes: data.notes,
      }),

      ...(data.customerId !== undefined && {
        customerId: data.customerId,
      }),

      ...(data.assignedToId !== undefined && {
        assignedToId: data.assignedToId,
      }),
    },

    include: {
      customer: true,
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
};

export const deleteOpportunity = async (id: string) => {
  const existing = await prisma.opportunity.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Opportunity not found");
  }

  await prisma.opportunity.delete({
    where: {
      id,
    },
  });
};