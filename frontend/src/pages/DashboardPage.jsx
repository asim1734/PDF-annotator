// frontend/src/pages/DashboardPage.jsx
import React, { useState, useEffect } from "react";
// Import Link here
import { useNavigate, Link } from "react-router-dom";
import authService from "../services/authService";
import pdfService from "../services/pdfService";
import PdfUpload from "../components/PdfUpload";

const DashboardPage = () => {
    // ... (keep the existing useState, useEffect, and handleLogout logic) ...
    const [pdfs, setPdfs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPdfs = async () => {
            try {
                const token = localStorage.getItem("token");
                const userPdfs = await pdfService.getPdfs(token);
                setPdfs(userPdfs);
            } catch (error) {
                console.error("Failed to fetch PDFs", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPdfs();
    }, []);

    const handleLogout = () => {
        authService.logout();
        navigate("/login");
    };

    return (
        <div style={{ padding: "2rem" }}>
            {/* ... (keep the header and PdfUpload component) ... */}
            <header
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <h1>My PDF Library</h1>
                <button
                    onClick={handleLogout}
                    className="auth-button"
                    style={{ width: "auto" }}
                >
                    Logout
                </button>
            </header>
            <hr />
            <main>
                <PdfUpload />
                <div className="pdf-list" style={{ marginTop: "2rem" }}>
                    <h2>Uploaded Files</h2>
                    {isLoading ? (
                        <p>Loading...</p>
                    ) : pdfs.length > 0 ? (
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {pdfs.map((pdf) => (
                                // 👇 This is the changed part
                                <li
                                    key={pdf._id}
                                    style={{ marginBottom: "0.5rem" }}
                                >
                                    <Link
                                        to={`/view/${pdf._id}`}
                                        style={{
                                            textDecoration: "none",
                                            color: "#3498db",
                                        }}
                                    >
                                        {pdf.originalName}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>You haven't uploaded any PDFs yet.</p>
                    )}
                </div>
            </main>
        </div>
    );
};

export default DashboardPage;
