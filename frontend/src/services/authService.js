import axios from "axios";

const API_URL = "http://localhost:5001/api/auth"; // Your backend auth URL

const register = async (email, password) => {
    const response = await axios.post(`${API_URL}/register`, {
        email,
        password,
    });
    if (response.data.token) {
        localStorage.setItem("token", response.data.token);
    }
    return response.data;
};

const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, {
        email,
        password,
    });
    if (response.data.token) {
        localStorage.setItem("token", response.data.token);
    }
    return response.data;
};

const logout = () => {
    localStorage.removeItem("token");
};

export default {
    register,
    login,
    logout,
};
