import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import { createCollectionSchema } from "../validation/collections.schemas.js";
import { create, get, list, update, remove } from "../controllers/collections.controller.js";
import { updateCollection } from "../services/collections.service.js";

const router = Router();

router.use(requireAuth);

router.post("/", validate(createCollectionSchema), create);
router.get("/", list);
router.get("/:id", get);
router.patch("/:id", validate(updateCollection), update);
router.delete("/:id", remove);

export default router;