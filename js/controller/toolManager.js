// Base Tool class
export class Tool {
    constructor(app) {
        this.app = app;
        this.name = 'tool';
    }

    // Called when tool becomes active
    activate() {}

    // Called when tool becomes inactive
    deactivate() {}

    // Mouse event handlers
    onMouseDown(e, worldPos, gridPos) {}
    onMouseMove(e, worldPos, gridPos) {}
    onMouseUp(e, worldPos, gridPos) {}
    onClick(e, worldPos, gridPos) {}

    // Keyboard event handlers
    onKeyDown(e) {}
    onKeyUp(e) {}

    // Helper to check if grid position is valid
    isValidGridPos(gridPos) {
        return gridPos.col >= 0 && gridPos.col < this.app.board.cols &&
               gridPos.row >= 0 && gridPos.row < this.app.board.rows;
    }
}

export class ToolManager {
    constructor(app) {
        this.app = app;
        this.tools = new Map();
        this.activeTool = null;
        this.isMouseDown = false;

        this.setupEventHandlers();
    }

    // Register a tool
    registerTool(name, tool) {
        this.tools.set(name, tool);
    }

    // Set active tool
    setActiveTool(name) {
        const tool = this.tools.get(name);
        if (!tool) {
            console.error(`Tool not found: ${name}`);
            return;
        }

        if (this.activeTool) {
            this.activeTool.deactivate();
        }

        this.activeTool = tool;
        this.activeTool.activate();

        // Update UI
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const btn = document.querySelector(`.tool-btn[data-tool="${name}"]`);
        if (btn) {
            btn.classList.add('active');
        }
    }

    getActiveTool() {
        return this.activeTool;
    }

    setupEventHandlers() {
        const canvas = this.app.canvas;

        // Mouse events
        canvas.addEventListener('mousedown', (e) => {
            // Skip if panning (middle mouse, right mouse, or shift+left)
            if (e.button === 1 || e.button === 2 || (e.button === 0 && e.shiftKey)) {
                return;
            }

            this.isMouseDown = true;
            const {worldPos, gridPos} = this.getMousePosition(e);

            if (this.activeTool) {
                this.activeTool.onMouseDown(e, worldPos, gridPos);
                this.app.render();
            }
        });

        canvas.addEventListener('mousemove', (e) => {
            const {worldPos, gridPos} = this.getMousePosition(e);

            if (this.activeTool) {
                this.activeTool.onMouseMove(e, worldPos, gridPos);
                this.app.render();
            }
        });

        canvas.addEventListener('mouseup', (e) => {
            if (!this.isMouseDown) return;

            this.isMouseDown = false;
            const {worldPos, gridPos} = this.getMousePosition(e);

            if (this.activeTool) {
                this.activeTool.onMouseUp(e, worldPos, gridPos);
                this.app.render();
            }
        });

        canvas.addEventListener('click', (e) => {
            // Skip if it was a pan operation
            if (e.button === 1 || e.button === 2 || e.shiftKey) {
                return;
            }

            const {worldPos, gridPos} = this.getMousePosition(e);

            if (this.activeTool) {
                this.activeTool.onClick(e, worldPos, gridPos);
                this.app.render();
            }
        });

        // Keyboard events
        document.addEventListener('keydown', (e) => {
            // Skip if typing in input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            if (this.activeTool) {
                this.activeTool.onKeyDown(e);
                this.app.render();
            }
        });

        document.addEventListener('keyup', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            if (this.activeTool) {
                this.activeTool.onKeyUp(e);
                this.app.render();
            }
        });
    }

    getMousePosition(e) {
        const rect = this.app.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const worldPos = this.app.camera.screenToWorld(x, y);
        const gridPos = this.app.camera.snapToGrid(worldPos.x, worldPos.y);

        return { worldPos, gridPos };
    }
}
