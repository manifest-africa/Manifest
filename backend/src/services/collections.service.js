import { Collection } from "../models/Collection.js";
import { httpError } from "../utils/httpError.js";

function toDto(c) {
  return { id: c._id, name: c.name, parent: c.parent, createdAt: c.createdAt, updatedAt: c.updatedAt };
}

export async function createCollection(ownerId, { name, parent }) {
  if (parent) {
    const parentDoc = await Collection.findOne({ _id: parent, owner: ownerId });
    if (!parentDoc) throw httpError(404, "Collection not found");
  }

  try {
    const collection = await Collection.create({ owner: ownerId, name, parent: parent ?? null });
    return toDto(collection);
  } catch (err) {
    if (err.code === 11000) {
      throw httpError(409, "A collection with this name already exists here");
    }
    throw err;
  }
}

export async function listCollections(ownerId) {
  const items = await Collection.find({ owner: ownerId, parent: null }).sort({ name: 1 });
  return items.map(toDto);
}