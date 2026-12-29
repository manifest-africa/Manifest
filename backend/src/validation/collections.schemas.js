import { z } from "zod";

export const createCollectionSchema = z.object({
  name: z
    .string({ error: "Collection name is required" })
    .trim()
    .min(1, "Collection name is required")
    .max(100, "Collection name must be 100 characters or fewer"),
  parent: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid parent")
    .nullish(),
});