import { Tool } from '../toolManager.js';
import { MoveComponentCommand, RotateComponentCommand } from '../../model/history.js';

export class SelectTool extends Tool {
    constructor(app) {
        super(app);
        this.name = 'select';
        this.selectedComponent = null;
        this.selectedWire = null;
        this.isDragging = false;
        this.dragStartCol = 0;
        this.dragStartRow = 0;
        this.componentStartCol = 0;
        this.componentStartRow = 0;

        // Wire point editing
        this.isDraggingWirePoint = false;
        this.draggingPointIndex = -1;
        this.wirePointStartCol = 0;
        this.wirePointStartRow = 0;
    }

    activate() {
        this.app.canvas.style.cursor = 'default';
    }

    deactivate() {
        this.clearSelection();
    }

    onMouseDown(e, worldPos, gridPos) {
        if (!this.isValidGridPos(gridPos)) return;

        // Check if clicking on a wire point (if a wire is already selected)
        if (this.selectedWire) {
            const pointIndex = this.findWirePointAt(this.selectedWire, gridPos);
            if (pointIndex !== -1) {
                this.isDraggingWirePoint = true;
                this.draggingPointIndex = pointIndex;
                this.wirePointStartCol = this.selectedWire.points[pointIndex].col;
                this.wirePointStartRow = this.selectedWire.points[pointIndex].row;
                return;
            }
        }

        // Find component or wire at position
        const component = this.findComponentAt(gridPos);
        const wire = this.findWireAt(gridPos);

        if (component) {
            this.selectComponent(component);
            this.isDragging = true;
            this.dragStartCol = gridPos.col;
            this.dragStartRow = gridPos.row;
            this.componentStartCol = component.col;
            this.componentStartRow = component.row;
        } else if (wire) {
            this.selectWire(wire);
        } else {
            this.clearSelection();
        }
    }

    onMouseMove(e, worldPos, gridPos) {
        if (this.isDraggingWirePoint && this.selectedWire && this.isValidGridPos(gridPos)) {
            // Update wire point position while dragging
            this.selectedWire.points[this.draggingPointIndex].col = gridPos.col;
            this.selectedWire.points[this.draggingPointIndex].row = gridPos.row;
            this.app.canvas.style.cursor = 'grabbing';
        } else if (this.isDragging && this.selectedComponent && this.isValidGridPos(gridPos)) {
            const deltaCol = gridPos.col - this.dragStartCol;
            const deltaRow = gridPos.row - this.dragStartRow;

            this.selectedComponent.col = this.componentStartCol + deltaCol;
            this.selectedComponent.row = this.componentStartRow + deltaRow;

            this.app.canvas.style.cursor = 'grabbing';
        } else if (!this.isDragging && !this.isDraggingWirePoint) {
            // Update cursor based on hover
            const component = this.findComponentAt(gridPos);
            const wire = this.findWireAt(gridPos);

            // Check if hovering over a wire point
            if (this.selectedWire) {
                const pointIndex = this.findWirePointAt(this.selectedWire, gridPos);
                if (pointIndex !== -1) {
                    this.app.canvas.style.cursor = 'move';
                    return;
                }
            }

            if (component || wire) {
                this.app.canvas.style.cursor = 'pointer';
            } else {
                this.app.canvas.style.cursor = 'default';
            }
        }
    }

    onMouseUp(e, worldPos, gridPos) {
        if (this.isDraggingWirePoint && this.selectedWire) {
            const currentCol = this.selectedWire.points[this.draggingPointIndex].col;
            const currentRow = this.selectedWire.points[this.draggingPointIndex].row;

            // Only create command if point actually moved
            if (currentCol !== this.wirePointStartCol || currentRow !== this.wirePointStartRow) {
                // Import the command dynamically
                import('../../model/history.js').then(module => {
                    const command = new module.MoveWirePointCommand(
                        this.selectedWire,
                        this.draggingPointIndex,
                        this.wirePointStartCol,
                        this.wirePointStartRow,
                        currentCol,
                        currentRow
                    );

                    // Undo the move first, then execute through history
                    this.selectedWire.points[this.draggingPointIndex].col = this.wirePointStartCol;
                    this.selectedWire.points[this.draggingPointIndex].row = this.wirePointStartRow;

                    this.app.history.execute(command);
                    this.app.render();
                });
            }

            this.isDraggingWirePoint = false;
            this.draggingPointIndex = -1;
            this.app.canvas.style.cursor = 'pointer';
        } else if (this.isDragging && this.selectedComponent) {
            const deltaCol = this.selectedComponent.col - this.componentStartCol;
            const deltaRow = this.selectedComponent.row - this.componentStartRow;

            // Only create command if component actually moved
            if (deltaCol !== 0 || deltaRow !== 0) {
                const command = new MoveComponentCommand(
                    this.selectedComponent,
                    this.componentStartCol,
                    this.componentStartRow,
                    this.selectedComponent.col,
                    this.selectedComponent.row
                );

                // We need to undo the move first, then execute through history
                this.selectedComponent.col = this.componentStartCol;
                this.selectedComponent.row = this.componentStartRow;

                this.app.history.execute(command);
            }

            this.isDragging = false;
            this.app.canvas.style.cursor = 'pointer';
        }
    }

    onKeyDown(e) {
        // R key - rotate selected component
        if (e.key === 'r' || e.key === 'R') {
            if (this.selectedComponent) {
                const command = new RotateComponentCommand(this.selectedComponent);
                this.app.history.execute(command);
                e.preventDefault();
            }
        }

        // Delete or Backspace - delete selected item
        if (e.key === 'Delete' || e.key === 'Backspace') {
            if (this.selectedComponent) {
                this.app.deleteComponent(this.selectedComponent);
                this.clearSelection();
                e.preventDefault();
            } else if (this.selectedWire) {
                this.app.deleteWire(this.selectedWire);
                this.clearSelection();
                e.preventDefault();
            }
        }

        // Escape - clear selection
        if (e.key === 'Escape') {
            this.clearSelection();
        }
    }

    selectComponent(component) {
        this.selectedComponent = component;
        this.selectedWire = null;
        this.app.renderer.setSelectedComponent(component);
        this.app.renderer.setSelectedWire(null);
        this.app.updatePropertiesPanel(component);
    }

    selectWire(wire) {
        this.selectedWire = wire;
        this.selectedComponent = null;
        this.app.renderer.setSelectedWire(wire);
        this.app.renderer.setSelectedComponent(null);
        this.app.updatePropertiesPanel(null);
    }

    clearSelection() {
        this.selectedComponent = null;
        this.selectedWire = null;
        this.isDragging = false;
        this.isDraggingWirePoint = false;
        this.draggingPointIndex = -1;
        this.app.renderer.clearSelection();
        this.app.updatePropertiesPanel(null);
    }

    findComponentAt(gridPos) {
        // Search in reverse order (top component first)
        for (let i = this.app.board.components.length - 1; i >= 0; i--) {
            const component = this.app.board.components[i];
            if (component.containsPoint(gridPos.col, gridPos.row, this.app.library)) {
                return component;
            }
        }
        return null;
    }

    findWireAt(gridPos) {
        // Search in reverse order
        for (let i = this.app.board.wires.length - 1; i >= 0; i--) {
            const wire = this.app.board.wires[i];
            if (wire.isNearPoint(gridPos.col, gridPos.row, 0.3)) {
                return wire;
            }
        }
        return null;
    }

    findWirePointAt(wire, gridPos) {
        // Check if clicking exactly on a wire point
        for (let i = 0; i < wire.points.length; i++) {
            const point = wire.points[i];
            if (point.col === gridPos.col && point.row === gridPos.row) {
                return i;
            }
        }
        return -1;
    }

    getSelectedComponent() {
        return this.selectedComponent;
    }

    getSelectedWire() {
        return this.selectedWire;
    }
}
