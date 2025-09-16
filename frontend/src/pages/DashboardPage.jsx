import React from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";
// import PdfUpload from '../components/PdfUpload'; // We'll use this from before

const DashboardPage = () => {
    const navigate = useNavigate();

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
                {/* <PdfUpload /> */}
                <h1>PDF</h1>
                {/* We will add the list of uploaded PDFs here later */}
            </main>
        </div>
    );
};

export default DashboardPage;
