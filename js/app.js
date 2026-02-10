import { Board } from './model/board.js';
import { Component } from './model/component.js';
import { History, RemoveComponentCommand, RemoveWireCommand } from './model/history.js';
import { Camera } from './view/camera.js';
import { Renderer } from './view/renderer.js';
import { ComponentLibrary } from './components/library.js';
import { componentDefinitions } from './components/definitions.js';
import { ToolManager } from './controller/toolManager.js';
import { SelectTool } from './controller/tools/selectTool.js';
import { PlaceTool } from './controller/tools/placeTool.js';
import { WireTool } from './controller/tools/wireTool.js';
import { DeleteTool } from './controller/tools/deleteTool.js';
import { Toolbar } from './ui/toolbar.js';
import { Sidebar } from './ui/sidebar.js';
import { StatusBar } from './ui/statusBar.js';
import { Storage } from './io/storage.js';
import { Exporter } from './io/export.js';
import { Modal } from './ui/modal.js';

class App {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');

        // Initialize models
        this.board = new Board(60, 40);
        this.library = new ComponentLibrary();
        this.history = new History();

        // Load component definitions
        for (const def of componentDefinitions) {
            this.library.register(def);
        }

        // Initialize view
        this.camera = new Camera(this.canvas);
        this.renderer = new Renderer(this.canvas, this.camera, this.board, this.library);

        // Initialize controller
        this.toolManager = new ToolManager(this);
        this.toolManager.registerTool('select', new SelectTool(this));
        this.toolManager.registerTool('place', new PlaceTool(this));
        this.toolManager.registerTool('wire', new WireTool(this));
        this.toolManager.registerTool('delete', new DeleteTool(this));
        this.toolManager.setActiveTool('select');

        // Initialize IO
        this.storage = new Storage(this);
        this.exporter = new Exporter(this);

        // Initialize UI
        this.toolbar = new Toolbar(this);
        this.sidebar = new Sidebar(this);
        this.statusBar = new StatusBar(this);

        // Setup canvas size
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Initialize camera position
        this.camera.fitBoard(this.board.cols, this.board.rows);

        // Setup interaction handlers
        this.setupInteraction();

        // Setup keyboard shortcuts
        this.setupKeyboardShortcuts();

        // Setup file input handler
        this.setupFileInput();

        // Try to load from localStorage
        const loaded = this.storage.loadFromLocalStorage();

        // If nothing was loaded, add test components
        if (!loaded) {
            this.addTestComponents();
        }

        // Start auto-save
        this.storage.startAutoSave();

        // Update UI
        this.toolbar.updateUndoRedoButtons();

        // Start render loop
        this.render();
    }

    resizeCanvas() {
        const container = document.getElementById('canvas-container');
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
        this.camera.canvas = this.canvas;
    }

    setupInteraction() {
        let isPanning = false;
        let lastMouseX = 0;
        let lastMouseY = 0;

        // Mouse down
        this.canvas.addEventListener('mousedown', (e) => {
            if (e.button === 1 || e.button === 2 || (e.button === 0 && e.shiftKey)) {
                // Middle mouse, Right mouse, or Shift+Left mouse = Pan
                isPanning = true;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                this.canvas.style.cursor = 'grabbing';
                e.preventDefault();
            }
        });

        // Prevent context menu on right-click
        this.canvas.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });

        // Mouse move
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Update cursor position display
            const world = this.camera.screenToWorld(x, y);
            const grid = this.camera.snapToGrid(world.x, world.y);

            // Check if position is valid
            if (grid.col >= 0 && grid.col < this.board.cols && grid.row >= 0 && grid.row < this.board.rows) {
                document.getElementById('cursor-pos').textContent = `Position: ${grid.col}, ${grid.row}`;
            } else {
                document.getElementById('cursor-pos').textContent = 'Position: -';
            }

            if (isPanning) {
                const dx = lastMouseX - e.clientX;
                const dy = lastMouseY - e.clientY;
                this.camera.pan(dx, dy);
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                this.render();
            }
        });

        // Mouse up
        this.canvas.addEventListener('mouseup', (e) => {
            if (isPanning) {
                isPanning = false;
                this.canvas.style.cursor = 'crosshair';
            }
        });

        // Mouse wheel - zoom
        this.canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.camera.zoomAt(x, y, -e.deltaY);
            this.updateZoomDisplay();
            this.render();
        });
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Skip if typing in input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            // Tool shortcuts
            if (e.key === 's' || e.key === 'S') {
                if (!e.ctrlKey && !e.metaKey) {
                    this.toolManager.setActiveTool('select');
                    e.preventDefault();
                }
            } else if (e.key === 'p' || e.key === 'P') {
                this.toolManager.setActiveTool('place');
                e.preventDefault();
            } else if (e.key === 'w' || e.key === 'W') {
                this.toolManager.setActiveTool('wire');
                e.preventDefault();
            } else if (e.key === 'd' || e.key === 'D') {
                this.toolManager.setActiveTool('delete');
                e.preventDefault();
            }

            // Undo/Redo
            if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
                if (e.shiftKey) {
                    this.toolbar.onRedo();
                } else {
                    this.toolbar.onUndo();
                }
                e.preventDefault();
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
                this.toolbar.onRedo();
                e.preventDefault();
            }

            // Save
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                this.toolbar.onSave();
                e.preventDefault();
            }

            // Export
            if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
                this.toolbar.onExport();
                e.preventDefault();
            }
        });
    }

    setupFileInput() {
        const fileInput = document.getElementById('file-input');
        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            try {
                await this.storage.loadFromFile(file);
                console.log('File loaded successfully');
            } catch (err) {
                console.error('Failed to load file:', err);
                Modal.alert('Failed to load file: ' + err.message, 'Error Loading File');
            }

            // Clear the input so the same file can be loaded again
            fileInput.value = '';
        });
    }

    updateZoomDisplay() {
        const zoomPercent = Math.round(this.camera.zoom * 100);
        document.getElementById('zoom-level').textContent = `Zoom: ${zoomPercent}%`;
    }

    updatePropertiesPanel(component) {
        this.sidebar.updatePropertiesPanel(component);
    }

    saveToFile() {
        this.storage.saveToFile();
    }

    exportToPNG() {
        this.exporter.exportToPNG();
    }

    deleteComponent(component) {
        const command = new RemoveComponentCommand(this.board, component);
        this.history.execute(command);
    }

    deleteWire(wire) {
        const command = new RemoveWireCommand(this.board, wire);
        this.history.execute(command);
    }

    addTestComponents() {
        // Add a few test components to verify rendering
        const resistor = new Component('resistor', 10, 10, 0);
        resistor.label = 'R1';
        resistor.value = '10kΩ';
        this.board.addComponent(resistor);

        const led = new Component('led', 20, 10, 0);
        led.label = 'LED1';
        this.board.addComponent(led);

        const dip8 = new Component('dip-8', 30, 15, 0);
        dip8.label = 'U1';
        this.board.addComponent(dip8);

        const resistor2 = new Component('resistor', 15, 20, 90);
        resistor2.label = 'R2';
        this.board.addComponent(resistor2);
    }

    render() {
        this.renderer.render();
        this.toolbar.updateUndoRedoButtons();
    }
}

// Start the application
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
