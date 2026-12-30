import { z } from "zod";

const name = z
  .string({ error: "Collection name is required" })
  .trim()
  .min(1, "Collection name is required")
  .max(100, "Collection name must be 100 characters or fewer");

const parentId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid parent");

export const createCollectionSchema = z.object({
  name,
  parent: parentId.nullish(),
});

export const updateCollectionSchema = z
  .object({
    name: name.optional(),
    parent: parentId.nullish(),
  })
  .refine(
    (data) => data.name !== undefined || data.parent !== undefined,
    "Provide a name or a parent to update"
  );