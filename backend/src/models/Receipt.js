import mongoose from "mongoose";

const receiptSchema = new mongoose.Schema(
  {
    dispatch:  {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Dispatch",
        required: true
    },
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Recipient",
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    type: {
        type: String,
        enum: ["opened", "downloaded"],
        required: true
    },
    file: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "File",
        default: null
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

receiptSchema.index({ dispatch: 1, recipient: 1, createdAt: 1 });

export const Receipt = mongoose.model("Receipt", receiptSchema);