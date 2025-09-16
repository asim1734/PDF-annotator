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

const getPdfById = async (id, token) => {
    const response = await axios.get(`${API_URL}/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

const saveHighlight = async (pdfId, highlightData, token) => {
    const response = await axios.post(
        `${API_URL}/${pdfId}/highlights`,
        highlightData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data;
};

const updateHighlights = async (pdfId, highlights, token) => {
    const response = await axios.put(
        `${API_URL}/${pdfId}/highlights`,
        { highlights },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data;
};

const deletePdf = async (pdfId, token) => {
    const response = await axios.delete(`${API_URL}/${pdfId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

const renamePdf = async (pdfId, newName, token) => {
    const response = await axios.put(
        `${API_URL}/${pdfId}`,
        { newName },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data;
};

export default {
    uploadPdf,
    getPdfs,
    getPdfById,
    saveHighlight,
    updateHighlights,
    deletePdf,
    renamePdf,
};
