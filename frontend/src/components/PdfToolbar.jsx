import styles from "../styles/PdfToolbar.module.css";

const PdfToolbar = ({
    onSave,
    onClear,
    onColorChange,
    isSaveDisabled,
    onSearch,
    pageNumber,
    numPages,
    onPrevPage,
    onNextPage,
    onZoomIn,
    onZoomOut,
    onGoBack,
    isDeleteMode,
    onToggleDeleteMode,
}) => {
    return (
        <div className={styles.toolbar}>
            <div className={styles.toolGroup}>
                <button className={styles.button} onClick={onGoBack}>
                    &larr; Back to Library
                </button>
                <span
                    style={{ borderLeft: "1px solid #6c757d", height: "24px" }}
                ></span>

                <button
                    className={styles.primaryButton}
                    onClick={onSave}
                    disabled={isSaveDisabled}
                >
                    Save Highlights
                </button>
                <button className={styles.button} onClick={onClear}>
                    Clear All
                </button>
                <button
                    className={styles.button}
                    onClick={onToggleDeleteMode}
                    style={{
                        backgroundColor: isDeleteMode ? "#d32f2f" : undefined,
                        color: isDeleteMode ? "white" : undefined,
                    }}
                >
                    Delete Mode: {isDeleteMode ? "ON" : "OFF"}
                </button>
            </div>
            <div className={styles.spacer} />
            <div className={styles.toolGroup}>
                <button
                    className={styles.button}
                    onClick={onPrevPage}
                    disabled={pageNumber <= 1}
                >
                    Prev
                </button>
                <span className={styles.pageInfo}>
                    Page {pageNumber} of {numPages}
                </span>
                <button
                    className={styles.button}
                    onClick={onNextPage}
                    disabled={pageNumber >= numPages}
                >
                    Next
                </button>
                <div className={styles.spacer} />
                <button className={styles.button} onClick={onZoomOut}>
                    -
                </button>
                <span>Zoom</span>
                <button className={styles.button} onClick={onZoomIn}>
                    +
                </button>
            </div>
            <div className={styles.spacer} />
            <div className={styles.toolGroup}>
                <label className={styles.colorPickerLabel}>
                    Color:
                    <input
                        type="color"
                        defaultValue="#FFFF00"
                        onChange={(e) => onColorChange(e.target.value)}
                        className={styles.colorPickerInput}
                    />
                </label>
                <input
                    type="search"
                    placeholder="Search highlights..."
                    onChange={(e) => onSearch(e.target.value)}
                    className={styles.searchInput}
                />
            </div>
        </div>
    );
};

export default PdfToolbar;
