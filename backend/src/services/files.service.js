import { File } from "../models/File.js";
import { Collection } from "../models/Collection.js";
import { httpError } from "../utils/httpError.js";
import { buildStorageKey, createUploadUrl } from "../storage/r2.js";

function toDto(f) {
  return {
    id: f._id,
    name: f.name,
    size: f.size,
    mimeType: f.mimeType,
    parent: f.parent,
    status: f.status,
    createdAt: f.createdAt,
    updatedAt: f.updatedAt,
  };
}

export async function requestUpload(ownerId, { name, size, mimeType, parent }) {
  if (parent) {
    const parentDoc = await Collection.findOne({ _id: parent, owner: ownerId });
    if (!parentDoc) throw httpError(404, "Collection not found");
  }

  const storageKey = buildStorageKey(ownerId);

  const file = await File.create({
    owner: ownerId,
    name,
    size,
    mimeType,
    storageKey,
    parent: parent ?? null,
    status: "pending",
  });

  const uploadUrl = await createUploadUrl(storageKey, mimeType, size);

  return { file: toDto(file), uploadUrl };
}