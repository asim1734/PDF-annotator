import React, { useState } from "react";
import { Link } from "react-router-dom";

const PdfListItem = ({ pdf, onRename, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editingName, setEditingName] = useState(pdf.originalName);

    const handleRenameStart = () => {
        setIsEditing(true);
    };

    const handleRenameCancel = () => {
        setIsEditing(false);
        setEditingName(pdf.originalName);
    };

    const handleSaveClick = () => {
        onRename(pdf._id, editingName);
        setIsEditing(false);
    };

    return (
        <li className="pdf-list-item">
            {isEditing ? (
                // --- EDITING VIEW ---
                <>
                    <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        style={{
                            flexGrow: 1,
                            marginRight: "1rem",
                            padding: "0.5rem",
                        }}
                        autoFocus
                    />
                    <button
                        onClick={handleSaveClick}
                        style={{ marginRight: "0.5rem" }}
                    >
                        Save
                    </button>
                    <button onClick={handleRenameCancel}>Cancel</button>
                </>
            ) : (
                // --- DEFAULT VIEW ---
                <>
                    <Link to={`/view/${pdf._id}`} className="pdf-link">
                        {pdf.originalName}
                    </Link>
                    <div>
                        <button
                            onClick={handleRenameStart}
                            style={{ marginRight: "0.5rem" }}
                        >
                            Rename
                        </button>
                        <button
                            onClick={() => onDelete(pdf)}
                            className="delete-btn"
                        >
                            Delete
                        </button>
                    </div>
                </>
            )}
        </li>
    );
};

export default PdfListItem;
