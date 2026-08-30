import prisma from "../lib/prisma.js";

import type {
  CreateTaskInput,
  UpdateTaskInput,
  TaskQueryInput,
} from "../schemas/task.schemas.js";

export const createTask = async (
  data: CreateTaskInput,
  userId: string,
) => {
  // Helper to ensure empty/blank strings become null for Prisma relations
  const cleanId = (id?: string | null) =>
    id && id.trim() !== "" ? id.trim() : null;

  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description ?? null,
      status: data.status ?? "TODO",
      priority: data.priority ?? "MEDIUM",
      dueDate: data.dueDate ?? null,
      completedAt:
        data.status === "COMPLETED"
          ? new Date()
          : null,

      userId,

      assignedToId: cleanId(data.assignedToId),
      leadId: cleanId(data.leadId),
      customerId: cleanId(data.customerId),
      opportunityId: cleanId(data.opportunityId),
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

      assignedTo: {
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
export const getTasks = async (
  query: TaskQueryInput,
) => {
  const {
    status,
    priority,
    assignedToId,
    search,
  } = query;

  return prisma.task.findMany({
    where: {
      ...(status && {
        status,
      }),

      ...(priority && {
        priority,
      }),

      ...(assignedToId && {
        assignedToId,
      }),

      ...(search && {
        OR: [
          {
            title: {
              contains: search,
              mode: "insensitive",
            },
          },

          {
            description: {
              contains: search,
              mode: "insensitive",
            },
          },

          {
            lead: {
              companyName: {
                contains: search,
                mode: "insensitive",
              },
            },
          },

          {
            customer: {
              companyName: {
                contains: search,
                mode: "insensitive",
              },
            },
          },

          {
            opportunity: {
              title: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
        ],
      }),
    },

    orderBy: [
      {
        status: "asc",
      },
      {
        dueDate: "asc",
      },
      {
        createdAt: "desc",
      },
    ],

    include: {
      assignedTo: {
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

export const getTaskById = async (
  id: string,
) => {
  return prisma.task.findUnique({
    where: {
      id,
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

      lead: true,
      customer: true,
      opportunity: true,
    },
  });
};

export const updateTask = async (
  id: string,
  data: UpdateTaskInput,
) => {
  const existing =
    await prisma.task.findUnique({
      where: {
        id,
      },
    });

  if (!existing) {
    throw new Error("Task not found");
  }

  if (data.assignedToId) {
    const user =
      await prisma.user.findUnique({
        where: {
          id: data.assignedToId,
        },
      });

    if (!user) {
      throw new Error(
        "Assigned user not found",
      );
    }

    if (!user.isActive) {
      throw new Error(
        "Cannot assign task to an inactive user",
      );
    }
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
    const customer =
      await prisma.customer.findUnique({
        where: {
          id: data.customerId,
        },
      });

    if (!customer) {
      throw new Error("Customer not found");
    }
  }

  if (data.opportunityId) {
    const opportunity =
      await prisma.opportunity.findUnique({
        where: {
          id: data.opportunityId,
        },
      });

    if (!opportunity) {
      throw new Error(
        "Opportunity not found",
      );
    }
  }

  let completedAt =
    existing.completedAt;

  if (
    data.status === "COMPLETED"
  ) {
    completedAt =
      existing.completedAt ??
      new Date();
  }

  if (
    data.status &&
    data.status !== "COMPLETED"
  ) {
    completedAt = null;
  }

  return prisma.task.update({
    where: {
      id,
    },

    data: {
      ...(data.title !== undefined && {
        title: data.title,
      }),

      ...(data.description !== undefined && {
        description:
          data.description,
      }),

      ...(data.status !== undefined && {
        status: data.status,
      }),

      ...(data.priority !== undefined && {
        priority: data.priority,
      }),

      ...(data.dueDate !== undefined && {
        dueDate: data.dueDate,
      }),

      ...(data.assignedToId !== undefined && {
        assignedToId:
          data.assignedToId,
      }),

      ...(data.leadId !== undefined && {
        leadId: data.leadId,
      }),

      ...(data.customerId !== undefined && {
        customerId:
          data.customerId,
      }),

      ...(data.opportunityId !==
        undefined && {
        opportunityId:
          data.opportunityId,
      }),

      completedAt,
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

      lead: true,
      customer: true,
      opportunity: true,
    },
  });
};

export const deleteTask = async (
  id: string,
) => {
  const existing =
    await prisma.task.findUnique({
      where: {
        id,
      },
    });

  if (!existing) {
    throw new Error("Task not found");
  }

  await prisma.task.delete({
    where: {
      id,
    },
  });
};