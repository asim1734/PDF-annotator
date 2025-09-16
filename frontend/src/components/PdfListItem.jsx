import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "../styles/PdfListItem.module.css";

const PdfListItem = ({ pdf, onRename, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editingName, setEditingName] = useState(pdf.originalName);

    const handleRenameStart = () => setIsEditing(true);
    const handleRenameCancel = () => {
        setIsEditing(false);
        setEditingName(pdf.originalName);
    };
    const handleSaveClick = () => {
        onRename(pdf._id, editingName);
        setIsEditing(false);
    };

    return (
        <li className={styles.listItem}>
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className={styles.editInput}
                        autoFocus
                    />
                    <button
                        onClick={handleSaveClick}
                        className={styles.saveButton}
                    >
                        Save
                    </button>
                    <button
                        onClick={handleRenameCancel}
                        className={styles.button}
                    >
                        Cancel
                    </button>
                </>
            ) : (
                <>
                    <Link to={`/view/${pdf._id}`} className={styles.pdfLink}>
                        {pdf.originalName}
                    </Link>
                    <div className={styles.actions}>
                        <button
                            onClick={handleRenameStart}
                            className={styles.button}
                        >
                            Rename
                        </button>
                        <button
                            onClick={() => onDelete(pdf)}
                            className={styles.deleteButton}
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
