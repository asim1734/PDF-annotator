import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import authService from "../services/authService";
import pdfService from "../services/pdfService";
import PdfUpload from "../components/PdfUpload";
import toast from "react-hot-toast";

const DashboardPage = () => {
    const [pdfs, setPdfs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [pdfToDelete, setPdfToDelete] = useState(null);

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

    const openDeleteModal = (pdf) => {
        setPdfToDelete(pdf);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setPdfToDelete(null);
        setShowDeleteModal(false);
    };

    const handleDeleteConfirm = async () => {
        if (!pdfToDelete) return;

        const token = localStorage.getItem("token");
        const deletePromise = pdfService.deletePdf(pdfToDelete._id, token);

        toast.promise(deletePromise, {
            loading: "Deleting PDF...",
            success: () => {
                setPdfs(pdfs.filter((p) => p._id !== pdfToDelete._id));
                closeDeleteModal();
                return "PDF deleted successfully!";
            },
            error: "Failed to delete PDF.",
        });
    };

    const handleLogout = () => {
        authService.logout();
        navigate("/login");
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>My PDF Library</h1>
                <button
                    onClick={handleLogout}
                    className="auth-button"
                    style={{ width: "auto" }} // Keeping this one as it's a minor override
                >
                    Logout
                </button>
            </header>
            <main>
                <PdfUpload />
                <div className="pdf-list-container">
                    <h2>Uploaded Files</h2>
                    {isLoading ? (
                        <p>Loading...</p>
                    ) : (
                        <ul className="pdf-list">
                            {pdfs.map((pdf) => (
                                <li key={pdf._id} className="pdf-list-item">
                                    <Link
                                        to={`/view/${pdf._id}`}
                                        className="pdf-link"
                                    >
                                        {pdf.originalName}
                                    </Link>
                                    <button
                                        onClick={() => openDeleteModal(pdf)}
                                        className="delete-btn"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>

            {showDeleteModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Are you sure?</h3>
                        <p>
                            Do you really want to delete "
                            {pdfToDelete?.originalName}"?
                        </p>
                        <div className="modal-actions">
                            <button onClick={closeDeleteModal}>Cancel</button>
                            <button
                                onClick={handleDeleteConfirm}
                                className="delete-btn"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;
