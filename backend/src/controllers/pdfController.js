const Pdf = require("../models/Pdf");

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

module.exports = {
    uploadPdf,
    getUserPdfs,
};
