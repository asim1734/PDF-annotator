import React from "react";
import { useParams } from "react-router-dom";

const PdfViewerPage = () => {
    const { id } = useParams();

    return (
        <div>
            <h1>PDF Viewer</h1>
            <p>Displaying PDF with ID: {id}</p>
        </div>
    );
};

export default PdfViewerPage;
