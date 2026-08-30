import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";

import {
  createTaskSchema,
  updateTaskSchema,
  taskQuerySchema,
} from "../schemas/task.schemas.js";

import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from "../services/task.service.js";

export const create = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication required",
      });
    }

    const data =
      createTaskSchema.parse(
        req.body,
      );

    const task = await createTask(
      data,
      req.user.userId,
    );

    return res.status(201).json({
      success: true,
      message:
        "Task created successfully",
      data: task,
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
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const query =
      taskQuerySchema.parse(
        req.query,
      );

    const tasks =
      await getTasks(query);

    return res.status(200).json({
      success: true,
      data: tasks,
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

export const getOne = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const task =
      await getTaskById(
        req.params.id as string,
      );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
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
    const data =
      updateTaskSchema.parse(
        req.body,
      );

    const task =
      await updateTask(
        req.params.id as string,
        data,
      );

    return res.status(200).json({
      success: true,
      message:
        "Task updated successfully",
      data: task,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message ===
        "Task not found"
      ) {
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
    await deleteTask(
      req.params.id as string,
    );

    return res.status(200).json({
      success: true,
      message:
        "Task deleted successfully",
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message ===
        "Task not found"
      ) {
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