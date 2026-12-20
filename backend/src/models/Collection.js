import mongoose from "mongoose";

const collectionSchema = new mongoose.Schema(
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

        files: [{ type: mongoose.Schema.Types.ObjectId, ref: "File" }]
    },
    { timestamps: true }
);

export const Collection = mongoose.model("Collection", collectionSchema);