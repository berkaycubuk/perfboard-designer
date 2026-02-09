export class Toolbar {
    constructor(app) {
        this.app = app;
        this.setupButtons();
    }

    setupButtons() {
        // Tool buttons are handled by status bar
        // These are just toolbar action buttons

        document.getElementById('btn-new').addEventListener('click', () => {
            this.onNew();
        });

        document.getElementById('btn-open').addEventListener('click', () => {
            this.onOpen();
        });

        document.getElementById('btn-save').addEventListener('click', () => {
            this.onSave();
        });

        document.getElementById('btn-export').addEventListener('click', () => {
            this.onExport();
        });

        document.getElementById('btn-undo').addEventListener('click', () => {
            this.onUndo();
        });

        document.getElementById('btn-redo').addEventListener('click', () => {
            this.onRedo();
        });
    }

    onNew() {
        if (!confirm('Create a new board? Any unsaved changes will be lost.')) {
            return;
        }

        // Ask for board dimensions
        const colsInput = prompt('Enter number of columns (width):', this.app.board.cols);
        if (colsInput === null) return; // User cancelled

        const rowsInput = prompt('Enter number of rows (height):', this.app.board.rows);
        if (rowsInput === null) return; // User cancelled

        // Parse and validate input
        const cols = parseInt(colsInput);
        const rows = parseInt(rowsInput);

        if (isNaN(cols) || isNaN(rows) || cols < 10 || rows < 10 || cols > 200 || rows > 200) {
            alert('Invalid board size. Please enter numbers between 10 and 200.');
            return;
        }

        // Create new board with specified size
        this.app.board.cols = cols;
        this.app.board.rows = rows;
        this.app.board.clear();
        this.app.board.name = 'Untitled';
        this.app.history.clear();

        // Reset camera to fit new board
        this.app.camera.fitBoard(cols, rows);

        // Clear any selections
        this.app.renderer.clearSelection();

        this.updateUndoRedoButtons();
        this.app.render();
    }

    onOpen() {
        // Trigger file input
        const fileInput = document.getElementById('file-input');
        fileInput.click();
    }

    onSave() {
        this.app.saveToFile();
    }

    onExport() {
        this.app.exportToPNG();
    }

    onUndo() {
        if (this.app.history.undo()) {
            this.updateUndoRedoButtons();
            this.app.render();
        }
    }

    onRedo() {
        if (this.app.history.redo()) {
            this.updateUndoRedoButtons();
            this.app.render();
        }
    }

    updateUndoRedoButtons() {
        document.getElementById('btn-undo').disabled = !this.app.history.canUndo();
        document.getElementById('btn-redo').disabled = !this.app.history.canRedo();
    }
}
