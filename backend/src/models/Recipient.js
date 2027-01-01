import mongoose from "mongoose";

const recipientSchema = new mongoose.Schema(
  {
    dispatch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dispatch",
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      trim: true,
      default: "",
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

recipientSchema.index({ dispatch: 1, email: 1 }, { unique: true });

export const Recipient = mongoose.model("Recipient", recipientSchema);