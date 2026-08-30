// server/src/services/audit.service.ts
import prisma from "../lib/prisma.js";

interface CreateAuditLogInput {
  userId: string;
  action: string;
  entity: string;
  entityId?: string;
  details?: Record<string, unknown> | string;
}

export const createAuditLog = async ({
  userId,
  action,
  entity,
  entityId,
  details,
}: CreateAuditLogInput) => {
  try {
    const serializedDetails =
      typeof details === "object" && details !== null
        ? JSON.stringify(details)
        : details;

    return await prisma.auditLog.create({
      data: {
        userId,
        action,
        entity,
        entityId: entityId ?? null,
        details: serializedDetails ?? null,
      },
    });
  } catch (error) {
    console.error("Failed to create audit log:", error);
  }
};

export const getAuditLogs = async (limit = 50) => {
  return prisma.auditLog.findMany({
    take: limit,
    include: {
      user: {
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