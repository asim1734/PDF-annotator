import React, { useState } from "react";
import pdfService from "../services/pdfService";
import toast from "react-hot-toast";
import styles from "../styles/PdfUpload.module.css";

const PdfUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            toast.error("Please select a file first.");
            return;
        }
        setIsUploading(true);
        const token = localStorage.getItem("token");
        const uploadPromise = pdfService.uploadPdf(file, token);

        toast
            .promise(uploadPromise, {
                loading: "Uploading PDF...",
                success: (data) => {
                    if (onUploadSuccess && data.pdf) {
                        onUploadSuccess(data.pdf);
                    }
                    setFile(null);
                    return data.message || "Upload successful!";
                },
                error: (err) => err.response?.data?.message || "Upload failed.",
            })
            .finally(() => setIsUploading(false));
    };

    return (
        <div className={styles.uploadBox}>
            <h3>Upload a New PDF</h3>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.fileInputWrapper}>
                    <label
                        htmlFor="file-upload"
                        className={styles.fileInputLabel}
                    >
                        Choose File
                    </label>
                    <input
                        id="file-upload"
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className={styles.fileInput}
                    />
                </div>
                <span className={styles.fileName}>
                    {file ? file.name : "No file chosen"}
                </span>
                <button
                    type="submit"
                    className={styles.uploadButton}
                    disabled={!file || isUploading}
                >
                    {isUploading ? "Uploading..." : "Upload"}
                </button>
            </form>
        </div>
    );
};

export default PdfUpload;
