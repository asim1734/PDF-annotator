const Pdf = require("../models/Pdf");
const fs = require("fs");
const path = require("path");

const uploadPdf = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded." });
        }

        const newPdf = new Pdf({
            originalName: req.file.originalname,
            storageName: req.file.filename,
            user: req.user.id,
        });

        await newPdf.save();
        res.status(201).json({
            message: "File uploaded successfully",
            pdfId: newPdf._id,
        });
    } catch (error) {
        console.error("Error uploading file:", error);
        res.status(500).json({ message: "Server error during file upload." });
    }
};

const getUserPdfs = async (req, res) => {
    try {
        const pdfs = await Pdf.find({ user: req.user.id }).sort({
            createdAt: -1,
        });
        res.status(200).json(pdfs);
    } catch (error) {
        console.error("Error fetching PDFs:", error);
        res.status(500).json({ message: "Server error fetching PDFs." });
    }
};

const getPdfById = async (req, res) => {
    try {
        const pdf = await Pdf.findOne({
            _id: req.params.id,
            user: req.user.id,
        });
        if (!pdf) {
            return res.status(404).json({ message: "PDF not found" });
        }
        res.status(200).json(pdf);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

const addHighlight = async (req, res) => {
    try {
        const pdf = await Pdf.findById(req.params.id);

        if (!pdf || pdf.user.toString() !== req.user.id) {
            return res.status(404).json({ message: "PDF not found" });
        }

        const newHighlight = req.body;
        pdf.highlights.push(newHighlight);
        await pdf.save();

        res.status(201).json(pdf);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error while adding highlight",
        });
    }
};
const updateHighlights = async (req, res) => {
    try {
        const { highlights } = req.body;
        const pdf = await Pdf.findById(req.params.id);

        if (!pdf || pdf.user.toString() !== req.user.id) {
            return res.status(404).json({ message: "PDF not found" });
        }

        pdf.highlights = highlights;
        await pdf.save();

        res.status(200).json(pdf);
    } catch (error) {
        res.status(500).json({
            message: "Server error while updating highlights",
        });
    }
};

const deletePdf = async (req, res) => {
    try {
        const pdf = await Pdf.findById(req.params.id);

        if (!pdf || pdf.user.toString() !== req.user.id) {
            return res.status(404).json({ message: "PDF not found" });
        }

        const filePath = path.join(
            __dirname,
            "..",
            "..",
            "uploads",
            pdf.storageName
        );
        fs.unlink(filePath, async (err) => {
            if (err) {
                console.error("Failed to delete file from disk:", err);
            }

            await Pdf.findByIdAndDelete(req.params.id);

            res.status(200).json({ message: "PDF deleted successfully" });
        });
    } catch (error) {
        res.status(500).json({ message: "Server error while deleting PDF" });
    }
};

module.exports = {
    uploadPdf,
    getUserPdfs,
    getPdfById,
    addHighlight,
    updateHighlights,
    deletePdf,
};
