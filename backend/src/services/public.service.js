import { Recipient } from "../models/Recipient.js";
import { Dispatch } from "../models/Dispatch.js";
import { File } from "../models/File.js";
import { User } from "../models/User.js";
import { Receipt } from "../models/Receipt.js";
import { httpError } from "../utils/httpError.js";
import { isObjectId } from "../utils/objectId.js";
import { hashToken } from "../utils/tokens.js";
import { dispatchStatus } from "../utils/dispatchStatus.js";
import { createDownloadUrl } from "../storage/r2.js";

const TOKEN_SHAPE = /^[A-Za-z0-9_-]{43}$/;

async function findAccess(token) {
  if (!TOKEN_SHAPE.test(token)) throw httpError(404, "This link isn't valid");

  const recipient = await Recipient.findOne({ tokenHash: hashToken(token) });
  if (!recipient) throw httpError(404, "This link isn't valid");

  const dispatch = await Dispatch.findById(recipient.dispatch);
  if (!dispatch) throw httpError(404, "This link isn't valid");

  const status = dispatchStatus(dispatch);
  if (status === "revoked") throw httpError(410, "This delivery has been revoked");
  if (status === "expired") throw httpError(410, "This delivery has expired");

  return { recipient, dispatch };
}

export async function openDispatch(token) {
  const { recipient, dispatch } = await findAccess(token);

  const [sender, files] = await Promise.all([
    User.findById(dispatch.owner).select("name"),
    File.find({ _id: { $in: dispatch.files }, owner: dispatch.owner, status: "ready" }).sort({ name: 1 }),
  ]);

  await Receipt.create({
    dispatch: dispatch._id,
    recipient: recipient._id,
    owner: dispatch.owner,
    type: "opened",
  });

  return {
    dispatch: { title: dispatch.title, message: dispatch.message, expiresAt: dispatch.expiresAt },
    sender: { name: sender?.name ?? "" },
    recipient: { name: recipient.name },
    files: files.map((f) => ({ id: f._id, name: f.name, size: f.size, mimeType: f.mimeType })),
  };
}

export async function downloadFile(token, fileId) {
  if (!isObjectId(fileId)) throw httpError(404, "File not found");

  const { recipient, dispatch } = await findAccess(token);

  // THE IMPORTANT CHECK: the file must be one of this dispatch's files.
  const inDispatch = dispatch.files.some((id) => String(id) === String(fileId));
  if (!inDispatch) throw httpError(404, "File not found");

  const file = await File.findOne({ _id: fileId, owner: dispatch.owner, status: "ready" });
  if (!file) throw httpError(404, "File not found");

  const url = await createDownloadUrl(file.storageKey, file.name);

  await Receipt.create({
    dispatch: dispatch._id,
    recipient: recipient._id,
    owner: dispatch.owner,
    type: "downloaded",
    file: file._id,
  });

  return { url };
}