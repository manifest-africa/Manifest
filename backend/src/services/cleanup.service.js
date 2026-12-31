import { File } from "../models/File.js";
import { deleteObject } from "../storage/r2.js";
import { STALE_PENDING_MS } from "../config/limits.js";

export async function removeStalePendingFiles() {
  const cutoff = new Date(Date.now() - STALE_PENDING_MS);

  const stale = await File.find({
    status: "pending",
    createdAt: { $lt: cutoff },
  }).limit(100);

  for (const file of stale) {
    const { storageKey } = file;
    await file.deleteOne();
    try {
      await deleteObject(storageKey);
    } catch (err) {
      console.error("Could not delete object", storageKey, err);
    }
  }

  return stale.length;
}