import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";

import {
  createActivitySchema,
  updateActivitySchema,
} from "../schemas/activity.schema.js";

import {
  createActivity,
  deleteActivity,
  getActivities,
  getActivityById,
  updateActivity,
} from "../services/activity.service.js";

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

    const data = createActivitySchema.parse(req.body);

    const activity = await createActivity(
      data,
      req.user.userId,
    );

    return res.status(201).json({
      success: true,
      message: "Activity created successfully",
      data: activity,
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
    const activities = await getActivities();

    return res.status(200).json({
      success: true,
      data: activities,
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
    const activity = await getActivityById(req.params.id as string);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: activity,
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
    const data = updateActivitySchema.parse(req.body);

    const activity = await updateActivity(
      req.params.id as string,
      data,
    );

    return res.status(200).json({
      success: true,
      message: "Activity updated successfully",
      data: activity,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Activity not found") {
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
    await deleteActivity(req.params.id as string);

    return res.status(200).json({
      success: true,
      message: "Activity deleted successfully",
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Activity not found") {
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