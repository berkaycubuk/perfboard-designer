import { Tool } from '../toolManager.js';
import { Component } from '../../model/component.js';
import { AddComponentCommand } from '../../model/history.js';

export class PlaceTool extends Tool {
    constructor(app) {
        super(app);
        this.name = 'place';
        this.componentTypeId = null;
        this.previewComponent = null;
        this.rotation = 0;
    }

    activate() {
        this.app.canvas.style.cursor = 'crosshair';
        if (this.componentTypeId) {
            this.createPreview();
        }
    }

    deactivate() {
        this.clearPreview();
        this.rotation = 0;
    }

    setComponentType(typeId) {
        this.componentTypeId = typeId;
        if (this.app.toolManager.getActiveTool() === this) {
            this.createPreview();
        }
    }

    createPreview() {
        if (!this.componentTypeId) {
            this.clearPreview();
            return;
        }

        this.previewComponent = new Component(this.componentTypeId, 0, 0, this.rotation);
        this.app.renderer.setPreviewComponent(this.previewComponent);
    }

    clearPreview() {
        this.previewComponent = null;
        this.app.renderer.clearPreview();
    }

    onMouseMove(e, worldPos, gridPos) {
        if (this.previewComponent && this.isValidGridPos(gridPos)) {
            this.previewComponent.col = gridPos.col;
            this.previewComponent.row = gridPos.row;
        }
    }

    onClick(e, worldPos, gridPos) {
        if (!this.componentTypeId || !this.isValidGridPos(gridPos)) {
            return;
        }

        // Check if placement is valid (not overlapping another component)
        if (this.isValidPlacement(gridPos)) {
            const component = new Component(this.componentTypeId, gridPos.col, gridPos.row, this.rotation);
            const command = new AddComponentCommand(this.app.board, component);
            this.app.history.execute(command);

            // Auto-generate label
            this.autoLabel(component);

            // Reset rotation after placement
            this.rotation = 0;
            this.createPreview();
        }
    }

    onKeyDown(e) {
        // R key - rotate preview
        if (e.key === 'r' || e.key === 'R') {
            this.rotation = (this.rotation + 90) % 360;
            this.createPreview();
            e.preventDefault();
        }

        // Escape - clear component type and go back to select tool
        if (e.key === 'Escape') {
            this.componentTypeId = null;
            this.clearPreview();
            this.app.toolManager.setActiveTool('select');
        }
    }

    isValidPlacement(gridPos) {
        if (!this.previewComponent) return false;

        // Get all pin positions for the preview
        const pins = this.previewComponent.getPins(this.app.library);

        // Check if all pins are within board bounds
        for (const pin of pins) {
            if (pin.col < 0 || pin.col >= this.app.board.cols ||
                pin.row < 0 || pin.row >= this.app.board.rows) {
                return false;
            }
        }

        // Check for overlaps with existing components (optional - allow overlaps for now)
        // This can be enabled if strict placement is desired

        return true;
    }

    autoLabel(component) {
        const type = component.getType(this.app.library);
        if (!type) return;

        // Determine prefix based on component type
        let prefix = 'C';

        if (type.id.includes('resistor')) prefix = 'R';
        else if (type.id.includes('led')) prefix = 'LED';
        else if (type.id.includes('diode')) prefix = 'D';
        else if (type.id.includes('transistor')) prefix = 'Q';
        else if (type.id.includes('dip') || type.id.includes('ic')) prefix = 'U';
        else if (type.id.includes('capacitor')) prefix = 'C';
        else if (type.id.includes('header') || type.id.includes('connector')) prefix = 'J';
        else if (type.id.includes('potentiometer')) prefix = 'RV';
        else if (type.id.includes('button') || type.id.includes('switch')) prefix = 'SW';
        else if (type.id.includes('crystal')) prefix = 'Y';

        // Find highest number for this prefix
        let maxNum = 0;
        for (const comp of this.app.board.components) {
            if (comp.label && comp.label.startsWith(prefix)) {
                const numStr = comp.label.substring(prefix.length);
                const num = parseInt(numStr);
                if (!isNaN(num) && num > maxNum) {
                    maxNum = num;
                }
            }
        }

        component.label = `${prefix}${maxNum + 1}`;
    }
}
