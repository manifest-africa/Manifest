import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import { requestUploadSchema, updateFileSchema } from "../validation/files.schemas.js";
import {
  requestUploadUrl,
  completeFileUpload,
  listFilesInFolder,
  getFileDownloadUrl,
  updateFileDetails,
  removeFile,
} from "../controllers/files.controller.js";

const router = Router();

router.use(requireAuth);

router.get("/", listFilesInFolder);
router.post("/upload-url", validate(requestUploadSchema), requestUploadUrl);
router.post("/:id/complete", completeFileUpload);
router.get("/:id/download-url", getFileDownloadUrl);
router.patch("/:id", validate(updateFileSchema), updateFileDetails);
router.delete("/:id", removeFile);

export default router;