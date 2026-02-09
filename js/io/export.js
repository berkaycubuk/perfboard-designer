export class Exporter {
    constructor(app) {
        this.app = app;
    }

    // Export canvas to PNG
    exportToPNG(filename) {
        // Create a temporary canvas with white background
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = this.app.canvas.width;
        tempCanvas.height = this.app.canvas.height;
        const tempCtx = tempCanvas.getContext('2d');

        // Fill with white background
        tempCtx.fillStyle = '#FFFFFF';
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

        // Draw the main canvas on top
        tempCtx.drawImage(this.app.canvas, 0, 0);

        // Create download link
        const link = document.createElement('a');
        link.download = filename || `${this.app.board.name || 'untitled'}.png`;
        link.href = tempCanvas.toDataURL('image/png');
        link.click();
    }

    // Export with custom size (for high-resolution exports)
    exportToPNGHighRes(filename, scale = 2) {
        // Save current camera state
        const originalZoom = this.app.camera.zoom;
        const originalX = this.app.camera.x;
        const originalY = this.app.camera.y;

        // Create a high-res canvas
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = this.app.canvas.width * scale;
        tempCanvas.height = this.app.canvas.height * scale;

        // Temporarily replace the canvas and context
        const originalCanvas = this.app.canvas;
        const originalCtx = this.app.ctx;

        this.app.canvas = tempCanvas;
        this.app.ctx = tempCanvas.getContext('2d');
        this.app.renderer.canvas = tempCanvas;
        this.app.renderer.ctx = this.app.ctx;
        this.app.camera.canvas = tempCanvas;

        // Scale the camera
        this.app.camera.zoom *= scale;

        // Render at high resolution
        this.app.renderer.render();

        // Create download link
        const link = document.createElement('a');
        link.download = filename || `${this.app.board.name || 'untitled'}.png`;
        link.href = tempCanvas.toDataURL('image/png');
        link.click();

        // Restore original canvas and camera
        this.app.canvas = originalCanvas;
        this.app.ctx = originalCtx;
        this.app.renderer.canvas = originalCanvas;
        this.app.renderer.ctx = this.app.ctx;
        this.app.camera.canvas = originalCanvas;
        this.app.camera.zoom = originalZoom;
        this.app.camera.x = originalX;
        this.app.camera.y = originalY;

        // Re-render at original resolution
        this.app.renderer.render();
    }

    // Export board bounds only (cropped to actual content)
    exportBoardArea(filename) {
        // Calculate board bounds in screen coordinates
        const topLeft = this.app.camera.worldToScreen(-0.5, -0.5);
        const bottomRight = this.app.camera.worldToScreen(
            this.app.board.cols - 0.5,
            this.app.board.rows - 0.5
        );

        const width = bottomRight.x - topLeft.x;
        const height = bottomRight.y - topLeft.y;

        // Add some padding
        const padding = 20;

        // Create export canvas
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = width + padding * 2;
        exportCanvas.height = height + padding * 2;
        const exportCtx = exportCanvas.getContext('2d');

        // Fill with white background
        exportCtx.fillStyle = '#FFFFFF';
        exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

        // Draw the board area from the main canvas
        exportCtx.drawImage(
            this.app.canvas,
            topLeft.x, topLeft.y, width, height,
            padding, padding, width, height
        );

        // Create download link
        const link = document.createElement('a');
        link.download = filename || `${this.app.board.name || 'untitled'}.png`;
        link.href = exportCanvas.toDataURL('image/png');
        link.click();
    }
}
