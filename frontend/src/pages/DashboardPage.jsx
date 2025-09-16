import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";
import pdfService from "../services/pdfService";
import PdfUpload from "../components/PdfUpload";

const DashboardPage = () => {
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
                <div className="pdf-list">
                    <h2>Uploaded Files</h2>
                    {isLoading ? (
                        <p>Loading...</p>
                    ) : pdfs.length > 0 ? (
                        <ul>
                            {pdfs.map((pdf) => (
                                <li key={pdf._id}>{pdf.originalName}</li>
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
