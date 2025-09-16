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
        currentHighlights,
        handleDeleteHighlight,
        handleSave,
        handleClear,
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
        // --- ADDED: Get the new search values from the hook ---
        searchQuery,
        searchResults,
        handleSearch,
    } = usePdfViewer();

    if (!pdfDetails) {
        return <div>Loading PDF...</div>;
    }

    const pdfUrl = `http://localhost:5001/files/${pdfDetails.storageName}`;

    return (
        <div>
            <PdfToolbar
                onSave={handleSave}
                onColorChange={handleColorChange}
                isSaveDisabled={isSaveDisabled}
                onClear={handleClear}
                onSearch={handleSearch} // --- ADDED: Pass the search handler to the toolbar ---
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
                    {currentHighlights
                        .filter((h) => h.page === pageNumber)
                        .map((highlight) => {
                            // --- ADDED: Logic to determine styling based on search ---
                            const isSearchResult = searchResults.some(
                                (r) => r.id === highlight.id
                            );
                            const isSearching = searchQuery.length > 0;

                            return (
                                <div
                                    key={highlight.id}
                                    onClick={() =>
                                        handleDeleteHighlight(highlight.id)
                                    }
                                    style={{
                                        cursor: "pointer",
                                        position: "absolute",
                                        backgroundColor:
                                            highlight.color ||
                                            "rgba(255, 255, 0, 0.4)",
                                        border: `1px solid ${
                                            highlight.color || "#ff0"
                                        }`,
                                        // Dim the highlight if we're searching and it's not a result
                                        opacity:
                                            isSearching && !isSearchResult
                                                ? 0.2
                                                : 1,
                                        transition: "opacity 0.2s ease-in-out",
                                        ...highlight.position,
                                    }}
                                />
                            );
                        })}
                </div>
            </div>
        </div>
    );
};

export default PdfViewerPage;
