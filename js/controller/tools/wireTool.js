import { Tool } from '../toolManager.js';
import { Wire } from '../../model/wire.js';
import { AddWireCommand } from '../../model/history.js';

export class WireTool extends Tool {
    constructor(app) {
        super(app);
        this.name = 'wire';
        this.currentWire = null;
        this.isDrawing = false;
        this.currentColor = '#FF0000'; // Default red

        // Available wire colors
        this.colors = [
            { name: 'Red', value: '#FF0000' },
            { name: 'Blue', value: '#0000FF' },
            { name: 'Green', value: '#00AA00' },
            { name: 'Yellow', value: '#FFD700' },
            { name: 'Black', value: '#000000' },
            { name: 'Orange', value: '#FF8800' },
            { name: 'White', value: '#CCCCCC' },
            { name: 'Purple', value: '#AA00FF' }
        ];
    }

    activate() {
        this.app.canvas.style.cursor = 'crosshair';
        this.isDrawing = false;
        this.currentWire = null;
        this.app.renderer.clearCurrentWire();
    }

    deactivate() {
        this.cancelDrawing();
    }

    onClick(e, worldPos, gridPos) {
        if (!this.isValidGridPos(gridPos)) return;

        if (!this.isDrawing) {
            // Start drawing a new wire
            this.startDrawing(gridPos);
        } else {
            // Check if clicking the starting point to close the wire
            const startPoint = this.currentWire.points[0];
            if (startPoint.col === gridPos.col && startPoint.row === gridPos.row && this.currentWire.points.length > 2) {
                // Clicking start point finishes the wire
                this.finishDrawing();
            } else {
                // Check if clicking near the last placed point (finish wire)
                // The preview point is at the end, so check second-to-last
                if (this.currentWire.points.length >= 2) {
                    const secondLast = this.currentWire.points[this.currentWire.points.length - 2];
                    if (secondLast.col === gridPos.col && secondLast.row === gridPos.row) {
                        // Clicking same point again finishes the wire
                        this.finishDrawing();
                        return;
                    }
                }
                // Add point to current wire
                this.addPoint(gridPos);
            }
        }
    }

    onMouseMove(e, worldPos, gridPos) {
        if (this.isDrawing && this.currentWire && this.isValidGridPos(gridPos)) {
            // Update preview point
            const lastPoint = this.currentWire.points[this.currentWire.points.length - 1];

            // Replace the last point (preview point) or add new point
            if (this.currentWire.points.length > 1) {
                this.currentWire.points[this.currentWire.points.length - 1] = { col: gridPos.col, row: gridPos.row };
            } else {
                this.currentWire.points.push({ col: gridPos.col, row: gridPos.row });
            }
        }
    }

    onKeyDown(e) {
        if (this.isDrawing) {
            // Escape - cancel current wire
            if (e.key === 'Escape') {
                this.cancelDrawing();
                e.preventDefault();
            }

            // Enter or double-click - finish wire
            if (e.key === 'Enter') {
                this.finishDrawing();
                e.preventDefault();
            }

            // Backspace - remove last point
            if (e.key === 'Backspace') {
                this.removeLastPoint();
                e.preventDefault();
            }
        } else {
            // Escape - go back to select tool
            if (e.key === 'Escape') {
                this.app.toolManager.setActiveTool('select');
            }
        }
    }

    onMouseDown(e, worldPos, gridPos) {
        // Double-click to finish wire
        if (this.isDrawing && e.detail === 2) {
            this.finishDrawing();
        }
    }

    startDrawing(gridPos) {
        this.currentWire = new Wire([], this.currentColor);
        this.currentWire.addPoint(gridPos.col, gridPos.row);
        this.isDrawing = true;

        this.app.renderer.setCurrentWire(this.currentWire);
    }

    addPoint(gridPos) {
        if (!this.currentWire) return;

        this.currentWire.addPoint(gridPos.col, gridPos.row);
    }

    removeLastPoint() {
        if (!this.currentWire || this.currentWire.points.length <= 1) {
            this.cancelDrawing();
            return;
        }

        this.currentWire.removeLastPoint();
    }

    finishDrawing() {
        if (!this.currentWire || this.currentWire.points.length < 2) {
            this.cancelDrawing();
            return;
        }

        // Remove the preview point if it's the same as the previous point
        const len = this.currentWire.points.length;
        if (len >= 2) {
            const last = this.currentWire.points[len - 1];
            const secondLast = this.currentWire.points[len - 2];
            if (last.col === secondLast.col && last.row === secondLast.row) {
                this.currentWire.removeLastPoint();
            }
        }

        // Only add wire if it has at least 2 points
        if (this.currentWire.points.length >= 2) {
            const command = new AddWireCommand(this.app.board, this.currentWire);
            this.app.history.execute(command);
        }

        this.isDrawing = false;
        this.currentWire = null;
        this.app.renderer.clearCurrentWire();
    }

    cancelDrawing() {
        this.isDrawing = false;
        this.currentWire = null;
        this.app.renderer.clearCurrentWire();
    }

    setColor(color) {
        this.currentColor = color;

        // If currently drawing, update the color of the current wire
        if (this.currentWire) {
            this.currentWire.color = color;
        }
    }

    getColor() {
        return this.currentColor;
    }

    getColors() {
        return this.colors;
    }
}
