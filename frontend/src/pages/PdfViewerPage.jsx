import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";
import { usePdfViewer } from "../hooks/usePdfViewer";
import PdfToolbar from "../components/PdfToolbar";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

const PdfViewerPage = () => {
    const {
        // We only need 'allHighlights' now, not the old 'highlights'
        allHighlights,
        handleUndo,
        handleSave,
        handleColorChange,
        isSaveDisabled,
        pdfDetails,
        numPages,
        pageNumber,
        scale,
        onDocumentLoadSuccess,
        handleMouseUp,
        goToPrevPage,
        goToNextPage,
        zoomIn,
        zoomOut,
        pdfContainerRef,
    } = usePdfViewer();

    if (!pdfDetails) {
        return <div>Loading PDF...</div>;
    }

    const pdfUrl = `http://localhost:5001/files/${pdfDetails.storageName}`;

    return (
        <div>
            <PdfToolbar
                onUndo={handleUndo}
                onSave={handleSave}
                onColorChange={handleColorChange}
                isSaveDisabled={isSaveDisabled}
            />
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

                    {/* CORRECTED: Use 'allHighlights' and the dynamic 'highlight.color' */}
                    {allHighlights
                        .filter((h) => h.page === pageNumber)
                        .map((highlight, index) => (
                            <div
                                key={index}
                                style={{
                                    position: "absolute",
                                    backgroundColor:
                                        highlight.color ||
                                        "rgba(255, 255, 0, 0.4)",
                                    border: `1px solid ${
                                        highlight.color || "#ff0"
                                    }`,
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
