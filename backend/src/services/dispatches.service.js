import mongoose from "mongoose";
import { File } from "../models/File.js";
import { Collection } from "../models/Collection.js";
import { Dispatch } from "../models/Dispatch.js";
import { Recipient } from "../models/Recipient.js";
import { httpError } from "../utils/httpError.js";
import { isObjectId } from "../utils/objectId.js";
import { generateToken } from "../utils/tokens.js";
import { dispatchStatus } from "../utils/dispatchStatus.js";
import { MAX_DISPATCH_FILES } from "../config/limits.js";

const clientUrl = process.env.CLIENT_URL;
if (!clientUrl) {
  throw new Error("CLIENT_URL is not set. Add it to backend/.env");
}

function buildLink(token) {
  return `${clientUrl.replace(/\/$/, "")}/d/${token}`;
}

function toDto(d) {
  return {
    id: d._id,
    title: d.title,
    message: d.message,
    fileCount: d.files.length,
    status: dispatchStatus(d),
    expiresAt: d.expiresAt,
    revokedAt: d.revokedAt,
    createdAt: d.createdAt,
  };
}

export async function resolveSelection(ownerId, { fileIds, collectionIds }) {
  const wanted = new Set();

  const directIds = [...new Set(fileIds)];
  if (directIds.length > 0) {
    const direct = await File.find({ _id: { $in: directIds }, owner: ownerId, status: "ready" });
    if (direct.length !== directIds.length) throw httpError(404, "File not found");
    direct.forEach((f) => wanted.add(String(f._id)));
  }

  const pickedIds = [...new Set(collectionIds)];
  if (pickedIds.length > 0) {
    const picked = await Collection.find({ _id: { $in: pickedIds }, owner: ownerId });
    if (picked.length !== pickedIds.length) throw httpError(404, "Collection not found");

    const visited = new Set(pickedIds);
    let level = pickedIds;
    for (let depth = 0; level.length > 0 && depth < 50; depth++) {
      const children = await Collection.find({ owner: ownerId, parent: { $in: level } });
      level = children.map((c) => String(c._id)).filter((id) => !visited.has(id));
      level.forEach((id) => visited.add(id));
    }

    const inside = await File.find({
      owner: ownerId,
      parent: { $in: [...visited] },
      status: "ready",
    });
    inside.forEach((f) => wanted.add(String(f._id)));
  }

  if (wanted.size === 0) throw httpError(400, "There are no files to send in that selection");
  if (wanted.size > MAX_DISPATCH_FILES) throw httpError(400, "Too many files in one dispatch");

  return [...wanted];
}

export async function createDispatch(
  ownerId,
  { title, message, fileIds, collectionIds, recipients, expiresAt }
) {
  const files = await resolveSelection(ownerId, { fileIds, collectionIds });
  const prepared = recipients.map((r) => ({ ...r, ...generateToken() }));

  const dispatch = await Dispatch.create({
    owner: ownerId,
    title,
    message: message ?? "",
    files,
    expiresAt: expiresAt ? new Date(expiresAt) : null,
  });

  try {
    const saved = await Recipient.insertMany(
      prepared.map((r) => ({
        dispatch: dispatch._id,
        owner: ownerId,
        name: r.name ?? "",
        email: r.email,
        tokenHash: r.tokenHash,
      }))
    );

    return {
      dispatch: toDto(dispatch),
      recipients: saved.map((doc, i) => ({
        id: doc._id,
        name: doc.name,
        email: doc.email,
        link: buildLink(prepared[i].token),
      })),
    };
  } catch (err) {
    await Recipient.deleteMany({ dispatch: dispatch._id });
    await dispatch.deleteOne();
    throw err;
  }
}

export async function listDispatches(ownerId) {
  const dispatches = await Dispatch.find({ owner: ownerId })
    .sort({ createdAt: -1 })
    .limit(100);

  // aggregate() does NOT cast strings to ObjectIds the way find() does,
  // so the owner id must be converted by hand.
  const counts = await Recipient.aggregate([
    {
      $match: {
        owner: new mongoose.Types.ObjectId(ownerId),
        dispatch: { $in: dispatches.map((d) => d._id) },
      },
    },
    { $group: { _id: "$dispatch", count: { $sum: 1 } } },
  ]);
  const countById = new Map(counts.map((c) => [String(c._id), c.count]));

  return dispatches.map((d) => ({
    ...toDto(d),
    recipientCount: countById.get(String(d._id)) ?? 0,
  }));
}

export async function getDispatch(ownerId, id) {
  if (!isObjectId(id)) throw httpError(404, "Dispatch not found");

  const dispatch = await Dispatch.findOne({ _id: id, owner: ownerId });
  if (!dispatch) throw httpError(404, "Dispatch not found");

  const recipients = await Recipient.find({ owner: ownerId, dispatch: dispatch._id }).sort({
    createdAt: 1,
  });
  const files = await File.find({ owner: ownerId, _id: { $in: dispatch.files } }).sort({
    name: 1,
  });

  return {
    dispatch: toDto(dispatch),
    recipients: recipients.map((r) => ({ id: r._id, name: r.name, email: r.email })),
    files: files.map((f) => ({
      id: f._id,
      name: f.name,
      size: f.size,
      mimeType: f.mimeType,
    })),
  };
}

export async function revokeDispatch(ownerId, id) {
  if (!isObjectId(id)) throw httpError(404, "Dispatch not found");

  const dispatch = await Dispatch.findOne({ _id: id, owner: ownerId });
  if (!dispatch) throw httpError(404, "Dispatch not found");

  // Idempotent: revoking twice keeps the first revocation time.
  if (!dispatch.revokedAt) {
    dispatch.revokedAt = new Date();
    await dispatch.save();
  }

  return toDto(dispatch);
}