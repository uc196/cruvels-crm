import { Router } from "express";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../controllers/customer.controller.js";

import { authenticate ,authorize} from "../middleware/auth.middleware.js";

const router = Router();

router.use(authenticate);

router.post("/", create);
router.get("/", getAll);
router.get("/:id", getOne);
router.patch("/:id", update);
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN", "SALES_MANAGER"),
  remove,
);
export default router;