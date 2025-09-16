import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import "./App.css";

function App() {
    return (
        <>
            <Toaster position="top-center" reverseOrder={false} />
            <Router>
                <nav style={{ padding: "10px" }}>
                    <Link to="/login">Login</Link> |{" "}
                    <Link to="/register">Register</Link>
                </nav>

                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Routes>
            </Router>
        </>
    );
}

export default App;
