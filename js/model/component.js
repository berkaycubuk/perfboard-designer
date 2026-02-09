let nextComponentId = 1;

export class Component {
    constructor(typeId, col, row, rotation = 0) {
        this.id = `component-${nextComponentId++}`;
        this.typeId = typeId;
        this.col = col; // Pin 1 position (anchor)
        this.row = row;
        this.rotation = rotation; // 0, 90, 180, or 270
        this.label = ''; // e.g., "R1", "LED1"
        this.value = ''; // e.g., "10kΩ", "Red"
    }

    // Get the component type definition from the library
    getType(library) {
        return library.getType(this.typeId);
    }

    // Get all pin positions after rotation
    getPins(library) {
        const type = this.getType(library);
        if (!type) return [];

        return type.pins.map(pin => {
            const {col, row} = this.rotateOffset(pin.col, pin.row);
            return {
                col: this.col + col,
                row: this.row + row,
                label: pin.label
            };
        });
    }

    // Transform pin offset based on rotation
    // Rotation is clockwise: 90deg -> (-row, col), 180deg -> (-col, -row), 270deg -> (row, -col)
    rotateOffset(colOffset, rowOffset) {
        switch (this.rotation) {
            case 90:
                return { col: -rowOffset, row: colOffset };
            case 180:
                return { col: -colOffset, row: -rowOffset };
            case 270:
                return { col: rowOffset, row: -colOffset };
            default: // 0
                return { col: colOffset, row: rowOffset };
        }
    }

    // Rotate the component by 90 degrees clockwise
    rotate() {
        this.rotation = (this.rotation + 90) % 360;
    }

    // Move the component to a new position
    moveTo(col, row) {
        this.col = col;
        this.row = row;
    }

    // Get bounding box for hit testing (in grid coordinates)
    getBounds(library) {
        const pins = this.getPins(library);
        if (pins.length === 0) return null;

        let minCol = pins[0].col;
        let maxCol = pins[0].col;
        let minRow = pins[0].row;
        let maxRow = pins[0].row;

        for (const pin of pins) {
            minCol = Math.min(minCol, pin.col);
            maxCol = Math.max(maxCol, pin.col);
            minRow = Math.min(minRow, pin.row);
            maxRow = Math.max(maxRow, pin.row);
        }

        return { minCol, maxCol, minRow, maxRow };
    }

    // Check if a point is inside the component's bounds
    containsPoint(col, row, library) {
        const bounds = this.getBounds(library);
        if (!bounds) return false;

        return col >= bounds.minCol && col <= bounds.maxCol &&
               row >= bounds.minRow && row <= bounds.maxRow;
    }

    // Serialize to JSON
    toJSON() {
        return {
            id: this.id,
            typeId: this.typeId,
            col: this.col,
            row: this.row,
            rotation: this.rotation,
            label: this.label,
            value: this.value
        };
    }

    // Deserialize from JSON
    static fromJSON(data) {
        const component = new Component(data.typeId, data.col, data.row, data.rotation);
        component.id = data.id;
        component.label = data.label || '';
        component.value = data.value || '';

        // Update nextComponentId to avoid conflicts
        const idNum = parseInt(data.id.split('-')[1]);
        if (idNum >= nextComponentId) {
            nextComponentId = idNum + 1;
        }

        return component;
    }
}
