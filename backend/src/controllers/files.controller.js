import { requestUpload, completeUpload } from "../services/files.service.js";

export async function requestUploadUrl(req, res) {
  const result = await requestUpload(req.session.userId, req.body);
  res.status(201).json(result);
}

export async function completeFileUpload(req, res) {
  const file = await completeUpload(req.session.userId, req.params.id);
  res.json({ file });
}