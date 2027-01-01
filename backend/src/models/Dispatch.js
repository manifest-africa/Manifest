import mongoose from "mongoose";

const dispatchSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
      default: "",
    },
    files: [{ type: mongoose.Schema.Types.ObjectId, ref: "File" }],
    expiresAt: {
      type: Date,
      default: null,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

dispatchSchema.index({ owner: 1, createdAt: -1 });

export const Dispatch = mongoose.model("Dispatch", dispatchSchema);