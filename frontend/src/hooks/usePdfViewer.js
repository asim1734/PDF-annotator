import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import pdfService from "../services/pdfService";
import toast from "react-hot-toast";

export const usePdfViewer = () => {
    const { id } = useParams();
    const [pdfDetails, setPdfDetails] = useState(null);
    const [currentHighlights, setCurrentHighlights] = useState([]);
    const [isDirty, setIsDirty] = useState(false);
    const [highlightColor, setHighlightColor] = useState(
        "rgba(255, 255, 0, 0.4)"
    );
    const [isDeleteMode, setIsDeleteMode] = useState(false);
    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1.5);
    const pdfContainerRef = useRef(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => {
        const fetchPdf = async () => {
            const token = localStorage.getItem("token");
            try {
                const details = await pdfService.getPdfById(id, token);
                setPdfDetails(details);
                const highlightsWithIds = (details.highlights || []).map(
                    (h) => ({
                        ...h,
                        id: crypto.randomUUID(),
                    })
                );
                setCurrentHighlights(highlightsWithIds);
                setIsDirty(false);
            } catch (error) {
                console.error("Failed to fetch PDF details", error);
            }
        };
        if (id) fetchPdf();
    }, [id]);

    const toggleDeleteMode = () => {
        setIsDeleteMode((prev) => !prev);
    };

    useEffect(() => {
        if (!searchQuery) {
            setSearchResults([]);
            return;
        }
        const results = currentHighlights.filter((h) =>
            h.text.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSearchResults(results);
    }, [searchQuery, currentHighlights]);

    const handleMouseUp = () => {
        console.log("Container MouseUp fired. Checking for selection..."); // <-- ADD THIS
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed || !pdfContainerRef.current) {
            console.log("Selection was empty. Aborting highlight creation."); // <-- ADD THIS
            return;
        }

        console.log("Selection found! Creating new highlight."); // <-- ADD THIS

        const range = selection.getRangeAt(0);
        const clientRects = Array.from(range.getClientRects());
        const containerRect = pdfContainerRef.current.getBoundingClientRect();

        const groupId = crypto.randomUUID();

        const newHighlightRects = clientRects.map((rect) => ({
            id: crypto.randomUUID(),
            groupId: groupId,
            text: selection.toString(),
            position: {
                top: rect.top - containerRect.top,
                left: rect.left - containerRect.left,
                width: rect.width,
                height: rect.height,
            },
            page: pageNumber,
            color: highlightColor,
        }));

        setCurrentHighlights((prev) => [...prev, ...newHighlightRects]);
        setIsDirty(true);
        window.getSelection().removeAllRanges();
    };

    const handleDeleteHighlight = (groupIdToDelete) => {
        console.log(
            `handleDeleteHighlight called for groupId: ${groupIdToDelete}`
        ); // <-- ADD THIS
        setCurrentHighlights((prev) =>
            prev.filter((h) => h.groupId !== groupIdToDelete)
        );
        setIsDirty(true);
    };

    const handleClear = () => {
        setCurrentHighlights([]);
        setIsDirty(true);
    };

    const handleSave = async () => {
        const token = localStorage.getItem("token");
        const toastId = toast.loading("Saving...");

        try {
            const updatedPdf = await pdfService.updateHighlights(
                id,
                currentHighlights,
                token
            );
            const highlightsWithIds = (updatedPdf.highlights || []).map(
                (h) => ({ ...h, id: crypto.randomUUID() })
            );
            setCurrentHighlights(highlightsWithIds);
            setIsDirty(false);
            toast.success("Highlights saved successfully!", { id: toastId });
        } catch (error) {
            console.error("Save failed:", error.response);
            if (error.response && error.response.status === 413) {
                toast.error(
                    // Cleaned up this message
                    "Too many highlights to save. Please save your work more frequently.",
                    { id: toastId }
                );
            } else {
                toast.error(
                    error.response?.data?.message ||
                        "Failed to save highlights.",
                    { id: toastId }
                );
            }
        }
    };

    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    const onDocumentLoadSuccess = ({ numPages }) => setNumPages(numPages);
    const handleColorChange = (hexColor) => {
        const r = parseInt(hexColor.slice(1, 3), 16),
            g = parseInt(hexColor.slice(3, 5), 16),
            b = parseInt(hexColor.slice(5, 7), 16);
        setHighlightColor(`rgba(${r}, ${g}, ${b}, 0.4)`);
    };
    const goToPrevPage = () => setPageNumber((p) => Math.max(p - 1, 1));
    const goToNextPage = () => setPageNumber((p) => Math.min(p + 1, numPages));
    const zoomIn = () => setScale((s) => s + 0.1);
    const zoomOut = () => setScale((s) => s - 0.1);

    return {
        pdfDetails,
        numPages,
        pageNumber,
        scale,
        pdfContainerRef,
        currentHighlights,
        onDocumentLoadSuccess,
        handleMouseUp,
        goToPrevPage,
        goToNextPage,
        zoomIn,
        zoomOut,
        handleSave,
        handleClear,
        handleColorChange,
        handleDeleteHighlight,
        isSaveDisabled: !isDirty,
        searchQuery,
        searchResults,
        handleSearch,
        isDeleteMode,
        toggleDeleteMode,
    };
};
