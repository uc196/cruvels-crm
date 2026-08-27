import prisma from "../lib/prisma.js";
import type {
  CreateLeadInput,
  UpdateLeadInput,
  LeadQueryInput,
} from "../schemas/lead.schema.js";

export const createLead = async (
  data: CreateLeadInput,
  userId: string,
) => {
  if (data.assignedToId) {
    const assignedUser = await prisma.user.findUnique({
      where: {
        id: data.assignedToId,
      },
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
  return lead;
};

export const getLeads = async (
  query: LeadQueryInput,
) => {
  const { status, source, assignedToId, search } = query;

  return prisma.lead.findMany({
    where: {
      ...(status && { status }),
      ...(source && { source }),
      ...(assignedToId && { assignedToId }),

      ...(search && {
        OR: [
          {
            companyName: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            contactName: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            email: {
              contains: search,
              mode: "insensitive",
            },
          },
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
) => {
  const existingLead = await prisma.lead.findUnique({
    where: {
      id,
    },
  });

  if (!existingLead) {
    throw new Error("Lead not found");
  }

  if (data.assignedToId) {
    const assignedUser = await prisma.user.findUnique({
      where: {
        id: data.assignedToId,
      },
    });

    if (!assignedUser) {
      throw new Error("Assigned user not found");
    }

    if (!assignedUser.isActive) {
      throw new Error("Cannot assign lead to an inactive user");
    }
  }

  return prisma.lead.update({
  where: {
    id,
  },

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

    ...(data.source !== undefined && {
      source: data.source,
    }),

    ...(data.status !== undefined && {
      status: data.status,
    }),

    ...(data.notes !== undefined && {
      notes: data.notes,
    }),

    ...(data.assignedToId !== undefined && {
      assignedToId: data.assignedToId,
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
});
};

export const deleteLead = async (id: string) => {
  const lead = await prisma.lead.findUnique({
    where: {
      id,
    },
  });

  if (!lead) {
    throw new Error("Lead not found");
  }

  await prisma.lead.delete({
    where: {
      id,
    },
  });

  return {
    message: "Lead deleted successfully",
  };
};