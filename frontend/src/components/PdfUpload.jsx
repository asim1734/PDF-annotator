import React, { useState } from "react";
import pdfService from "../services/pdfService";
import toast from "react-hot-toast";

const PdfUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            toast.error("Please select a file first.");
            return;
        }

        const token = localStorage.getItem("token");
        const uploadPromise = pdfService.uploadPdf(file, token);

        toast.promise(uploadPromise, {
            loading: "Uploading PDF...",
            success: (data) => {
                if (onUploadSuccess && data.pdf) {
                    onUploadSuccess(data.pdf);
                }
                setFile(null);
                document.querySelector('input[type="file"]').value = "";
                return data.message || "Upload successful!";
            },
            error: (err) => err.response?.data?.message || "Upload failed.",
        });
    };

    return (
        <div
            style={{
                marginBottom: "2rem",
                padding: "1rem",
                border: "1px solid #ddd",
                borderRadius: "8px",
            }}
        >
            <h3>Upload a New PDF</h3>
            <form onSubmit={handleSubmit}>
                <input type="file" accept=".pdf" onChange={handleFileChange} />
                <button
                    type="submit"
                    className="auth-button"
                    style={{ marginLeft: "1rem" }}
                >
                    Upload
                </button>
            </form>
        </div>
    );
};

export default PdfUpload;
