import { Router } from "express";
import { openSharedDispatch, downloadSharedFile } from "../controllers/public.controller.js";

const router = Router();

router.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

router.get("/dispatches/:token", openSharedDispatch);
router.post("/dispatches/:token/files/:fileId/download", downloadSharedFile);

export default router;