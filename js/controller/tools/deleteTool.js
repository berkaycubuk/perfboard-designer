import { Tool } from '../toolManager.js';
import { RemoveComponentCommand, RemoveWireCommand } from '../../model/history.js';

export class DeleteTool extends Tool {
    constructor(app) {
        super(app);
        this.name = 'delete';
    }

    activate() {
        this.app.canvas.style.cursor = 'crosshair';
    }

    deactivate() {
        this.app.canvas.style.cursor = 'default';
    }

    onMouseMove(e, worldPos, gridPos) {
        if (!this.isValidGridPos(gridPos)) {
            this.app.canvas.style.cursor = 'crosshair';
            return;
        }

        // Highlight what would be deleted
        const component = this.findComponentAt(gridPos);
        const wire = this.findWireAt(gridPos);

        if (component || wire) {
            this.app.canvas.style.cursor = 'pointer';
        } else {
            this.app.canvas.style.cursor = 'crosshair';
        }
    }

    onClick(e, worldPos, gridPos) {
        if (!this.isValidGridPos(gridPos)) return;

        // Find and delete component or wire at position
        const component = this.findComponentAt(gridPos);
        if (component) {
            const command = new RemoveComponentCommand(this.app.board, component);
            this.app.history.execute(command);
            return;
        }

        const wire = this.findWireAt(gridPos);
        if (wire) {
            const command = new RemoveWireCommand(this.app.board, wire);
            this.app.history.execute(command);
        }
    }

    onKeyDown(e) {
        // Escape - go back to select tool
        if (e.key === 'Escape') {
            this.app.toolManager.setActiveTool('select');
        }
    }

    findComponentAt(gridPos) {
        for (let i = this.app.board.components.length - 1; i >= 0; i--) {
            const component = this.app.board.components[i];
            if (component.containsPoint(gridPos.col, gridPos.row, this.app.library)) {
                return component;
            }
        }
        return null;
    }

    findWireAt(gridPos) {
        for (let i = this.app.board.wires.length - 1; i >= 0; i--) {
            const wire = this.app.board.wires[i];
            if (wire.isNearPoint(gridPos.col, gridPos.row, 0.3)) {
                return wire;
            }
        }
        return null;
    }
}
