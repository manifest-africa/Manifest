import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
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
        }
    },
    { timestamps: true }
);

export const File = mongoose.model("File", fileSchema);