import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";
import { usePdfViewer } from "../hooks/usePdfViewer"; // Import our new hook

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

const PdfViewerPage = () => {
    const {
        pdfDetails,
        numPages,
        pageNumber,
        scale,
        highlights,
        onDocumentLoadSuccess,
        handleMouseUp,
        goToPrevPage,
        goToNextPage,
        zoomIn,
        zoomOut,
        pdfContainerRef, // Get the ref from the hook
    } = usePdfViewer();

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
                <button onClick={zoomOut}>-</button>
                <span> Zoom </span>
                <button onClick={zoomIn}>+</button>
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
                {/* This div is our main container for the PDF and its highlights.
                  1. `ref` allows our hook to get its position.
                  2. `position: 'relative'` is crucial for the highlight overlays.
                  3. `onMouseUp` is moved here to ensure coordinates are relative to this div.
                */}
                <div
                    ref={pdfContainerRef}
                    style={{ position: "relative" }}
                    onMouseUp={handleMouseUp}
                >
                    <Document
                        file={pdfUrl}
                        onLoadSuccess={onDocumentLoadSuccess}
                    >
                        <Page pageNumber={pageNumber} scale={scale} />
                    </Document>

                    {/* This is the new part that renders the highlights */}
                    {highlights
                        .filter((h) => h.page === pageNumber)
                        .map((highlight, index) => (
                            <div
                                key={index}
                                style={{
                                    position: "absolute",
                                    backgroundColor: "rgba(255, 255, 0, 0.4)",
                                    border: "1px solid #ff0",
                                    ...highlight.position,
                                }}
                            />
                        ))}
                </div>
            </div>
        </div>
    );
};

export default PdfViewerPage;
