import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import pdfService from "../services/pdfService";

export const usePdfViewer = () => {
    // ALL HOOKS ARE CALLED AT THE TOP, IN THE SAME ORDER EVERY TIME.
    const { id } = useParams();
    const [pdfDetails, setPdfDetails] = useState(null);
    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1.5);
    const [highlights, setHighlights] = useState([]);
    const pdfContainerRef = useRef(null);

    useEffect(() => {
        const fetchPdf = async () => {
            const token = localStorage.getItem("token");
            // We can have conditions inside useEffect, but not the hook itself.
            if (id && token) {
                try {
                    const details = await pdfService.getPdfById(id, token);
                    setPdfDetails(details);
                } catch (error) {
                    console.error("Failed to fetch PDF details", error);
                }
            }
        };
        fetchPdf();
    }, [id]);

    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
    };

    const handleMouseUp = () => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed || !pdfContainerRef.current) {
            return;
        }

        const range = selection.getRangeAt(0);
        const selectionRect = range.getBoundingClientRect();
        const containerRect = pdfContainerRef.current.getBoundingClientRect();

        const relativePosition = {
            top: selectionRect.top - containerRect.top,
            left: selectionRect.left - containerRect.left,
            width: selectionRect.width,
            height: selectionRect.height,
        };

        const newHighlight = {
            text: selection.toString(),
            position: relativePosition,
            page: pageNumber,
        };

        setHighlights((prev) => [...prev, newHighlight]);
        window.getSelection().removeAllRanges();
    };

    const goToPrevPage = () => setPageNumber((prev) => Math.max(prev - 1, 1));
    const goToNextPage = () =>
        setPageNumber((prev) => Math.min(prev + 1, numPages));
    const zoomIn = () => setScale((prev) => prev + 0.1);
    const zoomOut = () => setScale((prev) => prev - 0.1);

    return {
        pdfDetails,
        numPages,
        pageNumber,
        scale,
        highlights,
        pdfContainerRef,
        onDocumentLoadSuccess,
        handleMouseUp,
        goToPrevPage,
        goToNextPage,
        zoomIn,
        zoomOut,
    };
};
