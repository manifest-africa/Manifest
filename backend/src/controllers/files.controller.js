import { requestUpload } from "../services/files.service.js";

export async function requestUploadUrl(req, res) {
  const result = await requestUpload(req.session.userId, req.body);
  res.status(201).json(result);
}