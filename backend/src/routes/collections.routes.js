import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import { createCollectionSchema } from "../validation/collections.schemas.js";
import { create, get, list } from "../controllers/collections.controller.js";

const router = Router();

router.use(requireAuth);

router.post("/", validate(createCollectionSchema), create);
router.get("/", list);
router.get("/:id", get);

export default router;