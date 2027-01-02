import { File } from "../models/File.js";
import { Collection } from "../models/Collection.js";
import { httpError } from "../utils/httpError.js";
import { isObjectId } from "../utils/objectId.js";
import {
  buildStorageKey,
  createUploadUrl,
  createDownloadUrl,
  getObjectInfo,
  deleteObject,
} from "../storage/r2.js";
import { Dispatch } from "../models/Dispatch.js";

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

export async function completeUpload(ownerId, id) {
  if (!isObjectId(id)) throw httpError(404, "File not found");

  const file = await File.findOne({ _id: id, owner: ownerId });
  if (!file) throw httpError(404, "File not found");

  // Safe to repeat: a second call for a finished upload just returns it.
  if (file.status === "ready") return toDto(file);

  const info = await getObjectInfo(file.storageKey);
  if (!info) throw httpError(409, "The upload hasn't finished yet");

  if (info.size !== file.size) {
    await deleteObject(file.storageKey);
    await file.deleteOne();
    throw httpError(400, "The uploaded file doesn't match what was declared");
  }

  file.status = "ready";
  await file.save();
  return toDto(file);
}

export async function listFiles(ownerId, parent) {
  if (parent !== undefined && !isObjectId(parent)) {
    throw httpError(404, "Collection not found");
  }

  const files = await File.find({
    owner: ownerId,
    parent: parent ?? null,
    status: "ready",
  }).sort({ name: 1 });

  return files.map(toDto);
}

export async function getDownloadUrl(ownerId, id) {
  if (!isObjectId(id)) throw httpError(404, "File not found");

  const file = await File.findOne({ _id: id, owner: ownerId });
  if (!file) throw httpError(404, "File not found");
  if (file.status !== "ready") throw httpError(409, "File isn't ready yet");

  const url = await createDownloadUrl(file.storageKey, file.name);
  return { url };
}

export async function updateFile(ownerId, id, { name, parent }) {
  if (!isObjectId(id)) throw httpError(404, "File not found");

  const file = await File.findOne({ _id: id, owner: ownerId });
  if (!file) throw httpError(404, "File not found");
  if (file.status !== "ready") throw httpError(409, "File isn't ready yet");

  if (name !== undefined) file.name = name;

  if (parent !== undefined) {
    if (parent !== null) {
      const target = await Collection.findOne({ _id: parent, owner: ownerId });
      if (!target) throw httpError(404, "Collection not found");
    }
    file.parent = parent;
  }

  await file.save();
  return toDto(file);
}

export async function deleteFile(ownerId, id) {
  if (!isObjectId(id)) throw httpError(404, "File not found");

  const file = await File.findOne({ _id: id, owner: ownerId });
  if (!file) throw httpError(404, "File not found");

  const { storageKey } = file;

  await file.deleteOne();

  // A deleted file must also leave every Dispatch it was in.
  await Dispatch.updateMany(
    { owner: ownerId, files: file._id },
    { $pull: { files: file._id } }
  );

  try {
    await deleteObject(storageKey);
  } catch (err) {
    console.error("Could not delete object", storageKey, err);
  }
}