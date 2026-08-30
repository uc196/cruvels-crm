import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
  convert,
} from "../controllers/lead.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";

const router = Router();

router.use(authenticate);

router.post("/", create);
router.get("/", getAll);
router.get("/:id", getOne);
router.patch("/:id", update);
router.post("/:id/convert", convert);
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN", "SALES_MANAGER"),
  remove
);

export default router;