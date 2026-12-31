import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import { requestUploadSchema } from "../validation/files.schemas.js";
import { completeFileUpload, requestUploadUrl } from "../controllers/files.controller.js";

const router = Router();

router.use(requireAuth);

router.post("/upload-url", validate(requestUploadSchema), requestUploadUrl);
router.post("/:id/complete", completeFileUpload)


export default router;