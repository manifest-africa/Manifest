import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        size: {
            type: Number,
            required: true
        },

        mimeType: {
            type: String,
            required: true
        },

        storageKey: {
            type: String,
            required: true,
            unique: true
        },

        parent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Collection",
            default: null
        },
        status: {
            type: String,
            enum: ["pending", "ready"],
            default: "pending"
        }
    },
    { timestamps: true }
);

fileSchema.index({ owner: 1, parent: 1 });

export const File = mongoose.model("File", fileSchema);