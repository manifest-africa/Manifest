import { createDispatch } from "../services/dispatches.service.js";

export async function createNewDispatch(req, res) {
  const result = await createDispatch(req.session.userId, req.body);
  res.set("Cache-Control", "no-store");
  res.status(201).json(result);
}