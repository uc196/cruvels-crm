import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import {
  createLeadSchema,
  updateLeadSchema,
  leadQuerySchema,
} from "../schemas/lead.schema.js";
import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  convertLeadToCustomer,
} from "../services/lead.service.js";

export const create = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const data = createLeadSchema.parse(req.body);
    const lead = await createLead(data, req.user.userId);

    return res.status(201).json({
      success: true,
      message: "Lead created successfully",
      data: lead,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to create lead",
    });
  }
};

export const getAll = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const query = leadQuerySchema.parse(req.query);
    const leads = await getLeads(query);

    return res.status(200).json({
      success: true,
      data: leads,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to fetch leads",
    });
  }
};

export const getOne = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const lead = await getLeadById(req.params.id as string);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: lead,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to fetch lead",
    });
  }
};

export const update = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const data = updateLeadSchema.parse(req.body);
    const lead = await updateLead(req.params.id as string, data);

    return res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      data: lead,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to update lead",
    });
  }
};

export const remove = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const result = await deleteLead(req.params.id as string);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to delete lead",
    });
  }
};

export const convert = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const lead = await convertLeadToCustomer(
      req.params.id as string,
      req.user.userId
    );

    return res.status(200).json({
      success: true,
      message: "Lead converted successfully",
      data: lead,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to convert lead",
    });
  }
};