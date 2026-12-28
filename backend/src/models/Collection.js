import mongoose from "mongoose";

const collectionSchema = new mongoose.Schema(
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

        parent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Collection",
            default: null
        }
    },
    { timestamps: true }
);

collectionSchema.index({ owner: 1, parent: 1, name: 1 }, { unique: true });

export const Collection = mongoose.model("Collection", collectionSchema);