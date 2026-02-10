export class Renderer {
    constructor(canvas, camera, board, library) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.camera = camera;
        this.board = board;
        this.library = library;

        // Selection state
        this.selectedComponent = null;
        this.selectedWire = null;

        // Preview state (for placing components)
        this.previewComponent = null;

        // Wire drawing state
        this.currentWire = null;
    }

    /**
     * Calculate the relative luminance of a color
     * Returns a value between 0 (darkest) and 1 (lightest)
     */
    getLuminance(color) {
        // Parse hex color
        const hex = color.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16) / 255;
        const g = parseInt(hex.substr(2, 2), 16) / 255;
        const b = parseInt(hex.substr(4, 2), 16) / 255;

        // Apply sRGB gamma correction
        const rsRGB = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
        const gsRGB = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
        const bsRGB = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);

        // Calculate relative luminance
        return 0.2126 * rsRGB + 0.7152 * gsRGB + 0.0722 * bsRGB;
    }

    /**
     * Get contrasting text color (white or black) based on background
     */
    getContrastingColor(backgroundColor) {
        const luminance = this.getLuminance(backgroundColor);
        // Use white text on dark backgrounds (luminance < 0.5)
        // Use black text on light backgrounds (luminance >= 0.5)
        return luminance < 0.5 ? '#FFFFFF' : '#000000';
    }

    // Main render function
    render() {
        this.clear();
        this.drawGrid();
        this.drawWires();
        this.drawComponents();
        this.drawPreview();
    }

    clear() {
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawGrid() {
        const bounds = this.camera.getVisibleBounds();
        const cellSize = this.camera.cellSize;

        this.ctx.fillStyle = '#CCCCCC';

        // Draw grid dots for each hole
        for (let col = Math.max(0, bounds.minCol); col <= Math.min(this.board.cols - 1, bounds.maxCol); col++) {
            for (let row = Math.max(0, bounds.minRow); row <= Math.min(this.board.rows - 1, bounds.maxRow); row++) {
                const screen = this.camera.worldToScreen(col, row);

                // Draw hole
                this.ctx.beginPath();
                this.ctx.arc(screen.x, screen.y, 2, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }

        // Draw board border
        this.ctx.strokeStyle = '#999999';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(
            this.camera.worldToScreen(-0.5, -0.5).x,
            this.camera.worldToScreen(-0.5, -0.5).y,
            this.board.cols * cellSize,
            this.board.rows * cellSize
        );
    }

    drawWires() {
        for (const wire of this.board.wires) {
            this.drawWire(wire, wire === this.selectedWire);
        }

        // Draw current wire being drawn
        if (this.currentWire) {
            this.drawWire(this.currentWire, false, true);
        }
    }

    drawWire(wire, selected = false, isDrawing = false) {
        if (wire.points.length < 2) return;

        const ctx = this.ctx;
        const cellSize = this.camera.cellSize;

        ctx.strokeStyle = selected ? '#2196F3' : wire.color;
        ctx.lineWidth = selected ? 3 : 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (isDrawing) {
            ctx.setLineDash([5, 5]);
        } else {
            ctx.setLineDash([]);
        }

        ctx.beginPath();
        const start = this.camera.worldToScreen(wire.points[0].col, wire.points[0].row);
        ctx.moveTo(start.x, start.y);

        for (let i = 1; i < wire.points.length; i++) {
            const point = this.camera.worldToScreen(wire.points[i].col, wire.points[i].row);
            ctx.lineTo(point.x, point.y);
        }

        ctx.stroke();
        ctx.setLineDash([]);

        // Draw points
        ctx.fillStyle = selected ? '#2196F3' : wire.color;
        for (const point of wire.points) {
            const screen = this.camera.worldToScreen(point.col, point.row);
            ctx.beginPath();

            // Make points larger and more visible when selected
            const pointRadius = selected ? 5 : 3;
            ctx.arc(screen.x, screen.y, pointRadius, 0, Math.PI * 2);
            ctx.fill();

            // Add white outline to selected wire points for better visibility
            if (selected) {
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        }
    }

    drawComponents() {
        for (const component of this.board.components) {
            this.drawComponent(component, component === this.selectedComponent);
        }
    }

    drawComponent(component, selected = false) {
        const type = component.getType(this.library);
        if (!type) return;

        const ctx = this.ctx;
        const cellSize = this.camera.cellSize;
        const pins = component.getPins(this.library);

        // Draw component body
        this.drawComponentBody(component, type, selected);

        // Draw pins
        ctx.fillStyle = '#666666';
        for (const pin of pins) {
            const screen = this.camera.worldToScreen(pin.col, pin.row);
            ctx.beginPath();
            ctx.arc(screen.x, screen.y, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw pin labels if zoomed in enough
        if (this.camera.zoom > 0.8) {
            // Use contrasting color based on component background
            const textColor = this.getContrastingColor(type.color);
            ctx.fillStyle = textColor;
            ctx.font = `${Math.max(8, cellSize * 0.3)}px monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            // Add text shadow for better readability
            ctx.shadowColor = textColor === '#FFFFFF' ? '#000000' : '#FFFFFF';
            ctx.shadowBlur = 2;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;

            for (const pin of pins) {
                const screen = this.camera.worldToScreen(pin.col, pin.row);
                ctx.fillText(pin.label, screen.x, screen.y - cellSize * 0.4);
            }

            // Reset shadow
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
        }

        // Draw component label
        if (component.label && this.camera.zoom > 0.5) {
            const bounds = component.getBounds(this.library);
            const centerCol = (bounds.minCol + bounds.maxCol) / 2;
            const centerRow = (bounds.minRow + bounds.maxRow) / 2;
            const screen = this.camera.worldToScreen(centerCol, centerRow);

            // Use contrasting color based on component background
            const textColor = this.getContrastingColor(type.color);
            ctx.fillStyle = textColor;
            ctx.font = `${Math.max(10, cellSize * 0.4)}px monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            // Add text shadow for better readability
            ctx.shadowColor = textColor === '#FFFFFF' ? '#000000' : '#FFFFFF';
            ctx.shadowBlur = 3;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;

            ctx.fillText(component.label, screen.x, screen.y);

            // Reset shadow
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
        }

        // Draw selection indicator
        if (selected) {
            const bounds = component.getBounds(this.library);
            const padding = 0.3;
            const topLeft = this.camera.worldToScreen(bounds.minCol - padding, bounds.minRow - padding);
            const bottomRight = this.camera.worldToScreen(bounds.maxCol + padding, bounds.maxRow + padding);

            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.strokeRect(
                topLeft.x,
                topLeft.y,
                bottomRight.x - topLeft.x,
                bottomRight.y - topLeft.y
            );
            ctx.setLineDash([]);
        }
    }

    drawComponentBody(component, type, selected) {
        const ctx = this.ctx;
        const cellSize = this.camera.cellSize;
        const pins = component.getPins(this.library);

        if (pins.length === 0) return;

        // Calculate center position
        let centerCol = 0, centerRow = 0;
        for (const pin of pins) {
            centerCol += pin.col;
            centerRow += pin.row;
        }
        centerCol /= pins.length;
        centerRow /= pins.length;

        const center = this.camera.worldToScreen(centerCol, centerRow);

        ctx.fillStyle = type.color;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;

        switch (type.body.type) {
            case 'rect':
                this.drawRect(center, type.body.width, type.body.height, component.rotation);
                break;
            case 'circle':
                this.drawCircle(center, type.body.radius);
                break;
            case 'dip':
                this.drawDIP(component, type);
                break;
        }
    }

    drawRect(center, width, height, rotation) {
        const ctx = this.ctx;
        const cellSize = this.camera.cellSize;

        ctx.save();
        ctx.translate(center.x, center.y);
        ctx.rotate((rotation * Math.PI) / 180);

        const w = width * cellSize;
        const h = height * cellSize;

        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        ctx.restore();
    }

    drawCircle(center, radius) {
        const ctx = this.ctx;
        const cellSize = this.camera.cellSize;
        const r = radius * cellSize;

        ctx.beginPath();
        ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }

    drawDIP(component, type) {
        const ctx = this.ctx;
        const cellSize = this.camera.cellSize;
        const pins = component.getPins(this.library);

        if (pins.length === 0) return;

        // Get bounds
        const bounds = component.getBounds(this.library);
        const topLeft = this.camera.worldToScreen(bounds.minCol - 0.3, bounds.minRow - 0.3);
        const bottomRight = this.camera.worldToScreen(bounds.maxCol + 0.3, bounds.maxRow + 0.3);

        const width = bottomRight.x - topLeft.x;
        const height = bottomRight.y - topLeft.y;

        // Draw body
        ctx.fillRect(topLeft.x, topLeft.y, width, height);
        ctx.strokeRect(topLeft.x, topLeft.y, width, height);

        // Draw small notch at top center to indicate pin 1 orientation
        const notchRadius = Math.min(width, height) * 0.08;

        // Find pin 1 to determine which edge gets the notch
        const pin1 = pins[0];
        const pin1Screen = this.camera.worldToScreen(pin1.col, pin1.row);

        // Calculate notch position (top center of the chip, above pin 1 side)
        const notchX = topLeft.x + width * 0.35;
        const notchY = topLeft.y;

        // Draw a small semicircular notch
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(notchX, notchY, notchRadius, 0, Math.PI, false);
        ctx.fill();
    }

    drawPreview() {
        if (!this.previewComponent) return;

        const type = this.previewComponent.getType(this.library);
        if (!type) return;

        const ctx = this.ctx;

        // Draw semi-transparent preview
        ctx.globalAlpha = 0.5;
        this.drawComponent(this.previewComponent, false);
        ctx.globalAlpha = 1.0;
    }

    // Set selection
    setSelectedComponent(component) {
        this.selectedComponent = component;
    }

    setSelectedWire(wire) {
        this.selectedWire = wire;
    }

    clearSelection() {
        this.selectedComponent = null;
        this.selectedWire = null;
    }

    // Set preview component for placement
    setPreviewComponent(component) {
        this.previewComponent = component;
    }

    clearPreview() {
        this.previewComponent = null;
    }

    // Set current wire being drawn
    setCurrentWire(wire) {
        this.currentWire = wire;
    }

    clearCurrentWire() {
        this.currentWire = null;
    }
}
