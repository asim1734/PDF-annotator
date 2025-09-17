import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { useNavigate } from "react-router-dom";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";
import { usePdfViewer } from "../hooks/usePdfViewer";
import PdfToolbar from "../components/PdfToolbar";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

const PdfViewerPage = () => {
    const navigate = useNavigate();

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
        searchQuery,
        searchResults,
        handleSearch,
        isDeleteMode,
        toggleDeleteMode,
    } = usePdfViewer();

    if (!pdfDetails) {
        return <div>Loading PDF...</div>;
    }

    const handleGoBack = () => {
        navigate("/dashboard");
    };

    const pdfUrl = `http://localhost:5001/files/${pdfDetails.storageName}`;

    return (
        <div>
            <PdfToolbar
                onSave={handleSave}
                onClear={handleClear}
                onColorChange={handleColorChange}
                isSaveDisabled={isSaveDisabled}
                onSearch={handleSearch}
                pageNumber={pageNumber}
                numPages={numPages}
                onPrevPage={goToPrevPage}
                onNextPage={goToNextPage}
                onZoomIn={zoomIn}
                onZoomOut={zoomOut}
                onGoBack={handleGoBack}
                isDeleteMode={isDeleteMode}
                onToggleDeleteMode={toggleDeleteMode}
            />

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "1rem",
                }}
            >
                <div
                    ref={pdfContainerRef}
                    style={{ position: "relative" }}
                    onMouseUp={handleMouseUp}
                >
                    <Document
                        file={pdfUrl}
                        onLoadSuccess={onDocumentLoadSuccess}
                    >
                        <Page pageNumber={pageNumber} scale={scale}>
                            {currentHighlights
                                .filter((h) => h.page === pageNumber)
                                .map((highlight) => {
                                    const isSearchResult = searchResults.some(
                                        (r) => r.id === highlight.id
                                    );
                                    const isSearching = searchQuery.length > 0;

                                    return (
                                        <div
                                            key={highlight.id}
                                            onClick={() => {
                                                if (isDeleteMode) {
                                                    handleDeleteHighlight(
                                                        highlight.groupId
                                                    );
                                                }
                                            }}
                                            style={{
                                                cursor: "pointer",
                                                position: "absolute",
                                                backgroundColor:
                                                    highlight.color ||
                                                    "rgba(255, 255, 0, 0.4)",
                                                border: `1px solid ${
                                                    highlight.color || "#ff0"
                                                }`,

                                                zIndex: 2,
                                                opacity:
                                                    isSearching &&
                                                    !isSearchResult
                                                        ? 0.2
                                                        : 1,
                                                transition:
                                                    "opacity 0.2s ease-in-out",
                                                ...highlight.position,
                                            }}
                                        />
                                    );
                                })}
                        </Page>
                    </Document>
                </div>
            </div>
        </div>
    );
};

export default PdfViewerPage;
