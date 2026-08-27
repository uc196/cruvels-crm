import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";

import {
  createOpportunitySchema,
  updateOpportunitySchema,
} from "../schemas/opportunity.schema.js";

import {
  createOpportunity,
  deleteOpportunity,
  getOpportunityById,
  getOpportunities,
  updateOpportunity,
} from "../services/opportunity.service.js";

export const create = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const data = createOpportunitySchema.parse(req.body);

    const opportunity = await createOpportunity(
      data,
      req.user.userId,
    );

    return res.status(201).json({
      success: true,
      message: "Opportunity created successfully",
      data: opportunity,
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const getAll = async (
  _req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const opportunities = await getOpportunities();

    return res.status(200).json({
      success: true,
      data: opportunities,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const getOne = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const opportunity = await getOpportunityById(
      req.params.id as string,
    );

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: opportunity,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const update = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const data = updateOpportunitySchema.parse(req.body);

    const opportunity = await updateOpportunity(
      req.params.id as string,
      data,
    );

    return res.status(200).json({
      success: true,
      message: "Opportunity updated successfully",
      data: opportunity,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Opportunity not found") {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const remove = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    await deleteOpportunity(req.params.id as string);

    return res.status(200).json({
      success: true,
      message: "Opportunity deleted successfully",
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Opportunity not found") {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};