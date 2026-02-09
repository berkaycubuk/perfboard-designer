export class Camera {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = 0; // Camera position in world coordinates
        this.y = 0;
        this.zoom = 1.0; // Zoom level (1.0 = 100%)
        this.minZoom = 0.1;
        this.maxZoom = 5.0;

        // Grid cell size in pixels at 100% zoom
        this.baseCellSize = 20;
    }

    get cellSize() {
        return this.baseCellSize * this.zoom;
    }

    // Convert screen coordinates to world (grid) coordinates
    screenToWorld(screenX, screenY) {
        const worldX = (screenX - this.canvas.width / 2) / this.cellSize + this.x;
        const worldY = (screenY - this.canvas.height / 2) / this.cellSize + this.y;
        return { x: worldX, y: worldY };
    }

    // Convert world coordinates to screen coordinates
    worldToScreen(worldX, worldY) {
        const screenX = (worldX - this.x) * this.cellSize + this.canvas.width / 2;
        const screenY = (worldY - this.y) * this.cellSize + this.canvas.height / 2;
        return { x: screenX, y: screenY };
    }

    // Snap world coordinates to grid
    snapToGrid(worldX, worldY) {
        return {
            col: Math.round(worldX),
            row: Math.round(worldY)
        };
    }

    // Pan the camera
    pan(dx, dy) {
        this.x += dx / this.cellSize;
        this.y += dy / this.cellSize;
    }

    // Zoom at a specific point
    zoomAt(screenX, screenY, delta) {
        // Get world position before zoom
        const worldBefore = this.screenToWorld(screenX, screenY);

        // Apply zoom
        const zoomFactor = delta > 0 ? 1.1 : 0.9;
        this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoom * zoomFactor));

        // Get world position after zoom
        const worldAfter = this.screenToWorld(screenX, screenY);

        // Adjust camera position to keep the same world point under the cursor
        this.x += worldBefore.x - worldAfter.x;
        this.y += worldBefore.y - worldAfter.y;
    }

    // Center camera on a specific world position
    centerOn(worldX, worldY) {
        this.x = worldX;
        this.y = worldY;
    }

    // Get the visible world bounds
    getVisibleBounds() {
        const topLeft = this.screenToWorld(0, 0);
        const bottomRight = this.screenToWorld(this.canvas.width, this.canvas.height);

        return {
            minCol: Math.floor(topLeft.x),
            maxCol: Math.ceil(bottomRight.x),
            minRow: Math.floor(topLeft.y),
            maxRow: Math.ceil(bottomRight.y)
        };
    }

    // Reset camera to default position
    reset(boardCols, boardRows) {
        this.x = boardCols / 2;
        this.y = boardRows / 2;
        this.zoom = 1.0;
    }

    // Fit board in view
    fitBoard(boardCols, boardRows) {
        const padding = 2; // Grid cells of padding
        const targetWidth = boardCols + padding * 2;
        const targetHeight = boardRows + padding * 2;

        const zoomX = this.canvas.width / (targetWidth * this.baseCellSize);
        const zoomY = this.canvas.height / (targetHeight * this.baseCellSize);

        this.zoom = Math.min(zoomX, zoomY);
        this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoom));

        this.centerOn(boardCols / 2, boardRows / 2);
    }
}
