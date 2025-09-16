import React from "react";
import { Outlet, Link } from "react-router-dom";

const Layout = () => {
    return (
        <div>
            <nav style={{ padding: "10px", background: "#eee" }}>
                <Link to="/login">Login</Link> |{" "}
                <Link to="/register">Register</Link>
            </nav>
            <main>
                <Outlet /> {/* Child routes will be rendered here */}
            </main>
        </div>
    );
};

export default Layout;
