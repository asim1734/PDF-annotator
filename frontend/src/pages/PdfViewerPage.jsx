import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import pdfService from "../services/pdfService";

// This is the stable, recommended way to set up the worker.
// It uses a reliable CDN and ensures the version always matches.
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

const PdfViewerPage = () => {
    const { id } = useParams();
    const [pdfDetails, setPdfDetails] = useState(null);
    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1.5);

    useEffect(() => {
        const fetchPdf = async () => {
            const token = localStorage.getItem("token");
            try {
                const details = await pdfService.getPdfById(id, token);
                setPdfDetails(details);
            } catch (error) {
                console.error("Failed to fetch PDF details", error);
            }
        };
        fetchPdf();
    }, [id]);

    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
    };

    const goToPrevPage = () =>
        setPageNumber(pageNumber - 1 < 1 ? 1 : pageNumber - 1);
    const goToNextPage = () =>
        setPageNumber(pageNumber + 1 > numPages ? numPages : pageNumber + 1);

    if (!pdfDetails) {
        return <div>Loading PDF...</div>;
    }

    const pdfUrl = `http://localhost:5001/files/${pdfDetails.storageName}`;

    return (
        <div>
            <div
                className="controls"
                style={{ padding: "1rem", textAlign: "center" }}
            >
                <button onClick={goToPrevPage} disabled={pageNumber <= 1}>
                    Prev
                </button>
                <span>
                    {" "}
                    Page {pageNumber} of {numPages}{" "}
                </span>
                <button
                    onClick={goToNextPage}
                    disabled={pageNumber >= numPages}
                >
                    Next
                </button>
                <button onClick={() => setScale(scale - 0.1)}>-</button>
                <span> Zoom </span>
                <button onClick={() => setScale(scale + 0.1)}>+</button>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
                <Document file={pdfUrl} onLoadSuccess={onDocumentLoadSuccess}>
                    <Page pageNumber={pageNumber} scale={scale} />
                </Document>
            </div>
        </div>
    );
};

export default PdfViewerPage;
