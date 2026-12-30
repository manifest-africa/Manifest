import {
  createCollection,
  listCollections,
  getCollection,
  updateCollection,
} from "../services/collections.service.js";

export async function create(req, res) {
  const collection = await createCollection(req.session.userId, req.body);
  res.status(201).json({ collection });
}

export async function list(req, res) {
  const collections = await listCollections(req.session.userId);
  res.json({ collections });
}

export async function get(req, res) {
  const result = await getCollection(req.session.userId, req.params.id);
  res.json(result);
}

export async function update(req, res) {
  const collection = await updateCollection(req.session.userId, req.params.id, req.body);
  res.json({ collection });
}