import axios from "axios";

const API_URL = "http://localhost:5001/api/pdfs";

const uploadPdf = async (file, token) => {
    const formData = new FormData();

    formData.append("pdfFile", file);
    const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

const getPdfs = async (token) => {
    const response = await axios.get(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export default {
    uploadPdf,
    getPdfs,
};
