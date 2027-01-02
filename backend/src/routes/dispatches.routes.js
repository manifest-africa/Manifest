import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import { createDispatchSchema } from "../validation/dispatches.schemas.js";
import { createNewDispatch } from "../controllers/dispatches.controller.js";

const router = Router();

router.use(requireAuth);

router.post("/", validate(createDispatchSchema), createNewDispatch);

export default router;