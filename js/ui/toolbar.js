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
        if (confirm('Create a new board? Any unsaved changes will be lost.')) {
            this.app.board.clear();
            this.app.history.clear();
            this.updateUndoRedoButtons();
            this.app.render();
        }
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
