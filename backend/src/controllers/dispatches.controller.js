import {
  createDispatch,
  listDispatches,
  getDispatch,
  revokeDispatch,
} from "../services/dispatches.service.js";

export async function createNewDispatch(req, res) {
  const result = await createDispatch(req.session.userId, req.body);
  res.set("Cache-Control", "no-store");
  res.status(201).json(result);
}

export async function listMyDispatches(req, res) {
  const dispatches = await listDispatches(req.session.userId);
  res.json({ dispatches });
}

export async function getOneDispatch(req, res) {
  const result = await getDispatch(req.session.userId, req.params.id);
  res.json(result);
}

export async function revokeOneDispatch(req, res) {
  const dispatch = await revokeDispatch(req.session.userId, req.params.id);
  res.json({ dispatch });
}