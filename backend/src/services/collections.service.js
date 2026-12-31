import { Collection } from "../models/Collection.js";
import { File } from "../models/File.js";
import { httpError } from "../utils/httpError.js";
import { isObjectId } from "../utils/objectId.js";

function toDto(c) {
  return {
    id: c._id,
    name: c.name,
    parent: c.parent,
    createdAt: c.createdAt,
    updatedAt: c.updatedAt,
  };
}

export async function createCollection(ownerId, { name, parent }) {
  if (parent) {
    const parentDoc = await Collection.findOne({ _id: parent, owner: ownerId });
    if (!parentDoc) throw httpError(404, "Collection not found");
  }

  try {
    const collection = await Collection.create({
      owner: ownerId,
      name,
      parent: parent ?? null,
    });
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

export async function getCollection(ownerId, id) {
  if (!isObjectId(id)) throw httpError(404, "Collection not found");

  const collection = await Collection.findOne({ _id: id, owner: ownerId });
  if (!collection) throw httpError(404, "Collection not found");

  const breadcrumb = [];
  let current = collection;
  for (let depth = 0; current && depth < 50; depth++) {
    breadcrumb.unshift({ id: current._id, name: current.name });
    current = current.parent
      ? await Collection.findOne({ _id: current.parent, owner: ownerId })
      : null;
  }

  const children = await Collection.find({ owner: ownerId, parent: collection._id }).sort({ name: 1 });

  return { collection: toDto(collection), breadcrumb, collections: children.map(toDto) };
}

export async function updateCollection(ownerId, id, { name, parent }) {
  if (!isObjectId(id)) throw httpError(404, "Collection not found");

  const collection = await Collection.findOne({ _id: id, owner: ownerId });
  if (!collection) throw httpError(404, "Collection not found");

  if (name !== undefined) collection.name = name;

  if (parent !== undefined) {
    if (parent !== null) {
      const target = await Collection.findOne({ _id: parent, owner: ownerId });
      if (!target) throw httpError(404, "Collection not found");

      let cursor = target;
      for (let depth = 0; cursor && depth < 50; depth++) {
        if (cursor._id.equals(collection._id)) {
          throw httpError(
            400,
            "A collection can't be moved into itself or one of its own sub-collections"
          );
        }
        cursor = cursor.parent
          ? await Collection.findOne({ _id: cursor.parent, owner: ownerId })
          : null;
      }
    }
    collection.parent = parent;
  }

  try {
    await collection.save();
    return toDto(collection);
  } catch (err) {
    if (err.code === 11000) {
      throw httpError(409, "A collection with this name already exists here");
    }
    throw err;
  }
}

export async function deleteCollection(ownerId, id) {
  if (!isObjectId(id)) throw httpError(404, "Collection not found");

  const collection = await Collection.findOne({ _id: id, owner: ownerId });
  if (!collection) throw httpError(404, "Collection not found");

  const subCollections = await Collection.countDocuments({
    owner: ownerId,
    parent: collection._id,
  });
  const files = await File.countDocuments({
    owner: ownerId,
    parent: collection._id,
    status: "ready"
  });

  if (subCollections > 0 || files > 0) {
    throw httpError(409, "Move or delete what's inside this collection first");
  }

  await collection.deleteOne();
}