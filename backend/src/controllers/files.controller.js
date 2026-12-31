import {
  requestUpload,
  completeUpload,
  listFiles,
  getDownloadUrl,
  updateFile,
  deleteFile,
} from "../services/files.service.js";

export async function requestUploadUrl(req, res) {
  const result = await requestUpload(req.session.userId, req.body);
  res.status(201).json(result);
}

export async function completeFileUpload(req, res) {
  const file = await completeUpload(req.session.userId, req.params.id);
  res.json({ file });
}

export async function listFilesInFolder(req, res) {
  const files = await listFiles(req.session.userId, req.query.parent);
  res.json({ files });
}

export async function getFileDownloadUrl(req, res) {
  const result = await getDownloadUrl(req.session.userId, req.params.id);
  res.json(result);
}

export async function updateFileDetails(req, res) {
  const file = await updateFile(req.session.userId, req.params.id, req.body);
  res.json({ file });
}

export async function removeFile(req, res) {
  await deleteFile(req.session.userId, req.params.id);
  res.status(204).end();
}