import prisma from "../lib/prisma.js";
import type {
  CreateActivityInput,
  UpdateActivityInput,
} from "../schemas/activity.schema.js";

export const createActivity = async (
  data: CreateActivityInput,
  userId: string,
) => {
  // Verify related records before creating the activity
  if (data.leadId) {
    const lead = await prisma.lead.findUnique({
      where: { id: data.leadId },
    });

    if (!lead) {
      throw new Error("Lead not found");
    }
  }

  if (data.customerId) {
    const customer = await prisma.customer.findUnique({
      where: { id: data.customerId },
    });

    if (!customer) {
      throw new Error("Customer not found");
    }
  }

  if (data.opportunityId) {
    const opportunity = await prisma.opportunity.findUnique({
      where: { id: data.opportunityId },
    });

    if (!opportunity) {
      throw new Error("Opportunity not found");
    }
  }

  return prisma.activity.create({
    data: {
      type: data.type,
      title: data.title,
      description: data.description ?? null,
      dueDate: data.dueDate ?? null,
      completed: data.completed ?? false,

      userId,

      ...(data.leadId !== undefined && {
        leadId: data.leadId,
      }),

      ...(data.customerId !== undefined && {
        customerId: data.customerId,
      }),

      ...(data.opportunityId !== undefined && {
        opportunityId: data.opportunityId,
      }),
    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },

      lead: true,
      customer: true,
      opportunity: true,
    },
  });
};

export const getActivities = async () => {
  return prisma.activity.findMany({
    orderBy: {
      createdAt: "desc",
    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },

      lead: true,
      customer: true,
      opportunity: true,
    },
  });
};

export const getActivityById = async (id: string) => {
  return prisma.activity.findUnique({
    where: {
      id,
    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },

      lead: true,
      customer: true,
      opportunity: true,
    },
  });
};

export const updateActivity = async (
  id: string,
  data: UpdateActivityInput,
) => {
  const existing = await prisma.activity.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Activity not found");
  }

  if (data.leadId) {
    const lead = await prisma.lead.findUnique({
      where: {
        id: data.leadId,
      },
    });

    if (!lead) {
      throw new Error("Lead not found");
    }
  }

  if (data.customerId) {
    const customer = await prisma.customer.findUnique({
      where: {
        id: data.customerId,
      },
    });

    if (!customer) {
      throw new Error("Customer not found");
    }
  }

  if (data.opportunityId) {
    const opportunity = await prisma.opportunity.findUnique({
      where: {
        id: data.opportunityId,
      },
    });

    if (!opportunity) {
      throw new Error("Opportunity not found");
    }
  }

  return prisma.activity.update({
    where: {
      id,
    },

    data: {
      ...(data.type !== undefined && {
        type: data.type,
      }),

      ...(data.title !== undefined && {
        title: data.title,
      }),

      ...(data.description !== undefined && {
        description: data.description,
      }),

      ...(data.dueDate !== undefined && {
        dueDate: data.dueDate,
      }),

      ...(data.completed !== undefined && {
        completed: data.completed,
      }),

      ...(data.leadId !== undefined && {
        leadId: data.leadId,
      }),

      ...(data.customerId !== undefined && {
        customerId: data.customerId,
      }),

      ...(data.opportunityId !== undefined && {
        opportunityId: data.opportunityId,
      }),
    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },

      lead: true,
      customer: true,
      opportunity: true,
    },
  });
};

export const deleteActivity = async (id: string) => {
  const existing = await prisma.activity.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Activity not found");
  }

  await prisma.activity.delete({
    where: {
      id,
    },
  });
};