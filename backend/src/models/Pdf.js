const mongoose = require("mongoose");

const PositionSchema = new mongoose.Schema(
    {
        top: Number,
        left: Number,
        width: Number,
        height: Number,
    },
    { _id: false }
);

const HighlightSchema = new mongoose.Schema(
    {
        text: String,
        position: PositionSchema,
        page: Number,
        color: String,
    },
    { _id: false }
);

const PdfSchema = new mongoose.Schema(
    {
        originalName: {
            type: String,
            required: true,
            trim: true,
        },
        storageName: {
            type: String,
            required: true,
            unique: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        highlights: [HighlightSchema],
    },
    {
        timestamps: true,
    }
);

const Pdf = mongoose.model("Pdf", PdfSchema);

module.exports = Pdf;
