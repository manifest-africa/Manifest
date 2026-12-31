import { z } from "zod";
import { MAX_FILE_SIZE } from "../config/limits.js";

const fileName = z
  .string({ error: "File name is required" })
  .trim()
  .min(1, "File name is required")
  .max(255, "File name must be 255 characters or fewer");

const parentId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid parent");


export const requestUploadSchema = z.object({
  name: fileName,
  size: z
    .number({ error: "File size is required" })
    .int("Invalid file size")
    .positive("File is empty")
    .max(MAX_FILE_SIZE, "File is too large"),

  mimeType: z
    .string({ error: "File type is required" })
    .regex(/^[\w.+-]+\/[\w.+-]+$/, "Invalid file type"),
    
  parent: parentId.nullish()
});

export const updateFileSchema = z
  .object({
    name: fileName.optional(),
    parent: parentId.nullish(),
  })
  .refine(
    (data) => data.name !== undefined || data.parent !== undefined,
    "Provide a name or a parent to update"
  );