import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";
import toast from "react-hot-toast";
import styles from "../styles/Auth.module.css"; // Correct import path

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loginPromise = authService.login(email, password);

        toast.promise(loginPromise, {
            loading: "Logging in...",
            success: (data) => {
                setTimeout(() => {
                    navigate("/dashboard");
                    window.location.reload();
                }, 1000);
                return "Successfully logged in!";
            },
            error: (err) => {
                return err.response?.data?.message || "Failed to log in";
            },
        });
    };

    return (
        // --- All classNames updated to use the 'styles' object ---
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <h2 className={styles.title}>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            className={styles.input} // Corrected
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            className={styles.input} // Corrected
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className={styles.button}>
                        Sign In
                    </button>
                </form>
                <p className={styles.switchLink}>
                    Don't have an account? <Link to="/register">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
