import { z } from "zod";
import { MAX_DISPATCH_FILES, MAX_RECIPIENTS } from "../config/limits.js";

const id = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id");

const recipient = z.object({
  email: z.string().trim().lowercase().email({ message: "Invalid email address" }),
  name: z.string().trim().max(100, "Name must be 100 characters or fewer").optional(),
});

export const createDispatchSchema = z
  .object({
    title: z.string().trim().min(1).max(100, "Title must be 100 characters or fewer"),
    message: z.string().trim().max(1000, "Message must be 1000 characters or fewer").optional(),
    fileIds: z.array(id).max(MAX_DISPATCH_FILES, "Too many files").default([]),
    collectionIds: z.array(id).max(MAX_DISPATCH_FILES, "Too many collections").default([]),
    recipients: z
      .array(recipient)
      .min(1, "Add at least one recipient")
      .max(MAX_RECIPIENTS, "Too many recipients"),
    expiresAt: z.iso
      .datetime({ error: "Invalid expiry date" })
      .refine((v) => new Date(v) > new Date(), "Expiry must be in the future")
      .nullish(),
  })
  .refine((d) => d.fileIds.length + d.collectionIds.length > 0, {
    message: "Choose at least one file or collection",
    path: ["fileIds"],
  })
  .refine(
    (d) => new Set(d.recipients.map((r) => r.email)).size === d.recipients.length,
    { message: "Each recipient email can only be added once", path: ["recipients"] }
  );