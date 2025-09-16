import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import pdfService from "../services/pdfService";
import toast from "react-hot-toast";

export const usePdfViewer = () => {
    const { id } = useParams();
    const [pdfDetails, setPdfDetails] = useState(null);
    const [highlights, setHighlights] = useState([]);
    const [newHighlights, setNewHighlights] = useState([]);
    const [highlightColor, setHighlightColor] = useState(
        "rgba(255, 255, 0, 0.4)"
    );

    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1.5);
    const pdfContainerRef = useRef(null);

    useEffect(() => {
        const fetchPdf = async () => {
            const token = localStorage.getItem("token");
            try {
                const details = await pdfService.getPdfById(id, token);
                setPdfDetails(details);
                setHighlights(details.highlights || []);
            } catch (error) {
                console.error("Failed to fetch PDF details", error);
            }
        };
        if (id) fetchPdf();
    }, [id]);

    const handleMouseUp = () => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed || !pdfContainerRef.current)
            return;

        const range = selection.getRangeAt(0);
        const clientRects = Array.from(range.getClientRects());
        const containerRect = pdfContainerRef.current.getBoundingClientRect();
        const newHighlightRects = clientRects.map((rect) => {
            const relativePosition = {
                top: rect.top - containerRect.top,
                left: rect.left - containerRect.left,
                width: rect.width,
                height: rect.height,
            };

            return {
                text: selection.toString(),
                position: relativePosition,
                page: pageNumber,
                color: highlightColor,
            };
        });

        setNewHighlights((prev) => [...prev, ...newHighlightRects]);
        window.getSelection().removeAllRanges();
    };

    const handleUndo = () => {
        setNewHighlights((prev) => prev.slice(0, -1));
    };

    const handleColorChange = (hexColor) => {
        const r = parseInt(hexColor.slice(1, 3), 16);
        const g = parseInt(hexColor.slice(3, 5), 16);
        const b = parseInt(hexColor.slice(5, 7), 16);
        setHighlightColor(`rgba(${r}, ${g}, ${b}, 0.4)`);
    };

    const handleSave = async () => {
        const allHighlights = [...highlights, ...newHighlights];
        const token = localStorage.getItem("token");

        const savePromise = pdfService.updateHighlights(
            id,
            allHighlights,
            token
        );

        toast.promise(savePromise, {
            loading: "Saving...",
            success: (updatedPdf) => {
                setHighlights(updatedPdf.highlights);
                setNewHighlights([]);
                return "Highlights saved successfully!";
            },
            error: "Failed to save highlights.",
        });
    };

    const onDocumentLoadSuccess = ({ numPages }) => setNumPages(numPages);
    const goToPrevPage = () => setPageNumber((prev) => Math.max(prev - 1, 1));
    const goToNextPage = () =>
        setPageNumber((prev) => Math.min(prev + 1, numPages));
    const zoomIn = () => setScale((prev) => prev + 0.1);
    const zoomOut = () => setScale((prev) => prev - 0.1);

    const allHighlights = [...highlights, ...newHighlights];

    return {
        pdfDetails,
        numPages,
        pageNumber,
        scale,
        pdfContainerRef,
        allHighlights,
        onDocumentLoadSuccess,
        handleMouseUp,
        goToPrevPage,
        goToNextPage,
        zoomIn,
        zoomOut,
        handleUndo,
        handleSave,
        handleColorChange,
        isSaveDisabled: newHighlights.length === 0,
    };
};
