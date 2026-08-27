import prisma from "../lib/prisma.js";

export const getDashboardStats = async () => {
  const [
    totalLeads,
    newLeads,
    qualifiedLeads,
    convertedLeads,
    totalCustomers,
    totalOpportunities,
    openOpportunities,
    wonOpportunities,
    lostOpportunities,
    pipeline,
    wonValue,
    recentActivities,
  ] = await Promise.all([
    prisma.lead.count(),

    prisma.lead.count({
      where: {
        status: "NEW",
      },
    }),

    prisma.lead.count({
      where: {
        status: "QUALIFIED",
      },
    }),

    prisma.lead.count({
      where: {
        status: "CONVERTED",
      },
    }),

    prisma.customer.count(),

    prisma.opportunity.count(),

    prisma.opportunity.count({
      where: {
        stage: {
          notIn: ["WON", "LOST"],
        },
      },
    }),

    prisma.opportunity.count({
      where: {
        stage: "WON",
      },
    }),

    prisma.opportunity.count({
      where: {
        stage: "LOST",
      },
    }),

    prisma.opportunity.aggregate({
      where: {
        stage: {
          notIn: ["WON", "LOST"],
        },
      },
      _sum: {
        value: true,
      },
    }),

    prisma.opportunity.aggregate({
      where: {
        stage: "WON",
      },
      _sum: {
        value: true,
      },
    }),

    prisma.activity.findMany({
      take: 10,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        lead: {
          select: {
            id: true,
            companyName: true,
          },
        },
        customer: {
          select: {
            id: true,
            companyName: true,
          },
        },
        opportunity: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    }),
  ]);

  const conversionRate =
    totalLeads > 0
      ? Number(((convertedLeads / totalLeads) * 100).toFixed(2))
      : 0;

  return {
    leads: {
      total: totalLeads,
      new: newLeads,
      qualified: qualifiedLeads,
      converted: convertedLeads,
      conversionRate,
    },

    customers: {
      total: totalCustomers,
    },

    opportunities: {
      total: totalOpportunities,
      open: openOpportunities,
      won: wonOpportunities,
      lost: lostOpportunities,
    },

    pipeline: {
      value: pipeline._sum.value ?? 0,
      wonValue: wonValue._sum.value ?? 0,
    },

    recentActivities,
  };
};