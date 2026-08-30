import { Router } from "express";

import {
  createSalesRep,
  getUsers,
} from "../controllers/user.controller.js";

import {
  authenticate,
  authorize,
} from "../middleware/auth.middleware.js";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  getUsers,
);

router.post(
  "/sales-reps",
  authenticate,
  authorize("ADMIN"),
  createSalesRep,
);

export default router;