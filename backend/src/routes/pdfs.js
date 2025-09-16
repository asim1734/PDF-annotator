const express = require("express");
const multer = require("multer");
const { v4: uuidv4 } = require("uuid");
const path = require("path");
const authMiddleware = require("../middleware/authMiddleware");
const pdfController = require("../controllers/pdfController"); // Make sure this is imported

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) =>
        cb(null, `${uuidv4()}${path.extname(file.originalname)}`),
});
const upload = multer({ storage });

router.get("/", authMiddleware, pdfController.getUserPdfs);
router.get("/:id", authMiddleware, pdfController.getPdfById);

router.post("/:id/highlights", authMiddleware, pdfController.addHighlight);
router.post(
    "/upload",
    authMiddleware,
    upload.single("pdfFile"),
    pdfController.uploadPdf
);

router.delete("/:id", authMiddleware, pdfController.deletePdf);

router.put("/:id/highlights", authMiddleware, pdfController.updateHighlights);
router.put("/:id", authMiddleware, pdfController.renamePdf);

module.exports = router;
