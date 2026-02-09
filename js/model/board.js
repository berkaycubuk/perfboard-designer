export class Board {
    constructor(cols = 60, rows = 40, name = 'Untitled') {
        this.cols = cols;
        this.rows = rows;
        this.name = name;
        this.components = [];
        this.wires = [];
    }

    addComponent(component) {
        this.components.push(component);
    }

    removeComponent(componentId) {
        const index = this.components.findIndex(c => c.id === componentId);
        if (index !== -1) {
            this.components.splice(index, 1);
            return true;
        }
        return false;
    }

    getComponent(componentId) {
        return this.components.find(c => c.id === componentId);
    }

    addWire(wire) {
        this.wires.push(wire);
    }

    removeWire(wireId) {
        const index = this.wires.findIndex(w => w.id === wireId);
        if (index !== -1) {
            this.wires.splice(index, 1);
            return true;
        }
        return false;
    }

    getWire(wireId) {
        return this.wires.find(w => w.id === wireId);
    }

    // Check if a grid position is valid
    isValidPosition(col, row) {
        return col >= 0 && col < this.cols && row >= 0 && row < this.rows;
    }

    // Find component at a specific grid position
    findComponentAt(col, row) {
        for (const component of this.components) {
            const pins = component.getPins();
            for (const pin of pins) {
                if (pin.col === col && pin.row === row) {
                    return component;
                }
            }
        }
        return null;
    }

    // Serialize to JSON
    toJSON() {
        return {
            version: 1,
            cols: this.cols,
            rows: this.rows,
            name: this.name,
            components: this.components.map(c => c.toJSON()),
            wires: this.wires.map(w => w.toJSON())
        };
    }

    // Deserialize from JSON
    static fromJSON(data) {
        const board = new Board(data.cols, data.rows, data.name);
        // Components and wires will be loaded by the app
        // after importing the necessary classes
        return board;
    }

    clear() {
        this.components = [];
        this.wires = [];
    }
}
