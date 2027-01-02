import { openDispatch, downloadFile } from "../services/public.service.js";

export async function openSharedDispatch(req, res) {
    const result = await openDispatch(req.params.token);
    res.json(result);
}

export async function downloadSharedFile(req, res) {
    const result = await downloadFile(req.params.token, req.params.fileId);
    res.json(result);
}