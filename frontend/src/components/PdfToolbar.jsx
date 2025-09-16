import React from "react";

const PdfToolbar = ({
    onUndo,
    onSave,
    onColorChange,
    isSaveDisabled,
    onClear,
}) => {
    return (
        <div
            className="toolbar"
            style={{
                padding: "0.5rem 1rem",
                background: "#333",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                position: "sticky",
                top: 0,
                zIndex: 1000,
            }}
        >
            <button onClick={onUndo}>Undo</button>
            <button onClick={onClear}>Clear All</button>
            <button onClick={onSave} disabled={isSaveDisabled}>
                Save Highlights
            </button>

            <label htmlFor="colorPicker">Highlight Color:</label>
            <input
                type="color"
                id="colorPicker"
                defaultValue="#FFFF00"
                onChange={(e) => onColorChange(e.target.value)}
            />
        </div>
    );
};

export default PdfToolbar;
