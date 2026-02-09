import { Board } from '../model/board.js';
import { Component } from '../model/component.js';
import { Wire } from '../model/wire.js';

export class Storage {
    constructor(app) {
        this.app = app;
        this.autoSaveKey = 'perfboard-designer-autosave';
        this.autoSaveInterval = 30000; // 30 seconds
        this.autoSaveTimer = null;
    }

    // Start auto-save timer
    startAutoSave() {
        this.autoSaveTimer = setInterval(() => {
            this.saveToLocalStorage();
        }, this.autoSaveInterval);
    }

    // Stop auto-save timer
    stopAutoSave() {
        if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer);
            this.autoSaveTimer = null;
        }
    }

    // Save to localStorage
    saveToLocalStorage() {
        try {
            const data = this.app.board.toJSON();
            localStorage.setItem(this.autoSaveKey, JSON.stringify(data));
            console.log('Auto-saved to localStorage');
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
        }
    }

    // Load from localStorage
    loadFromLocalStorage() {
        try {
            const json = localStorage.getItem(this.autoSaveKey);
            if (!json) return false;

            const data = JSON.parse(json);
            this.loadBoardData(data);
            console.log('Loaded from localStorage');
            return true;
        } catch (e) {
            console.error('Failed to load from localStorage:', e);
            return false;
        }
    }

    // Clear localStorage
    clearLocalStorage() {
        localStorage.removeItem(this.autoSaveKey);
    }

    // Save to file
    saveToFile(filename) {
        const data = this.app.board.toJSON();
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = filename || `${this.app.board.name || 'untitled'}.perfboard.json`;
        a.click();

        URL.revokeObjectURL(url);
    }

    // Load from file
    loadFromFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    this.loadBoardData(data);
                    resolve();
                } catch (err) {
                    reject(err);
                }
            };

            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };

            reader.readAsText(file);
        });
    }

    // Load board data from JSON
    loadBoardData(data) {
        // Clear current board
        this.app.board.clear();
        this.app.history.clear();

        // Set board properties
        this.app.board.cols = data.cols || 60;
        this.app.board.rows = data.rows || 40;
        this.app.board.name = data.name || 'Untitled';

        // Load components
        if (data.components) {
            for (const compData of data.components) {
                const component = Component.fromJSON(compData);
                this.app.board.addComponent(component);
            }
        }

        // Load wires
        if (data.wires) {
            for (const wireData of data.wires) {
                const wire = Wire.fromJSON(wireData);
                this.app.board.addWire(wire);
            }
        }

        // Reset camera
        this.app.camera.fitBoard(this.app.board.cols, this.app.board.rows);

        // Clear any selections
        this.app.renderer.clearSelection();

        // Update UI
        this.app.toolbar.updateUndoRedoButtons();
        this.app.render();
    }
}
