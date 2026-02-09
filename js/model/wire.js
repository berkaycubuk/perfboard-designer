let nextWireId = 1;

export class Wire {
    constructor(points = [], color = '#000000') {
        this.id = `wire-${nextWireId++}`;
        this.points = points; // Array of {col, row}
        this.color = color;
    }

    addPoint(col, row) {
        this.points.push({ col, row });
    }

    removeLastPoint() {
        if (this.points.length > 0) {
            this.points.pop();
        }
    }

    // Check if this wire passes through a specific point
    containsPoint(col, row) {
        return this.points.some(p => p.col === col && p.row === row);
    }

    // Check if a point is near any segment of this wire (for hit testing)
    isNearPoint(col, row, tolerance = 0.5) {
        // Check if point matches any wire point exactly
        if (this.containsPoint(col, row)) {
            return true;
        }

        // Check if point is near any wire segment
        for (let i = 0; i < this.points.length - 1; i++) {
            const p1 = this.points[i];
            const p2 = this.points[i + 1];

            if (this.pointToSegmentDistance(col, row, p1.col, p1.row, p2.col, p2.row) < tolerance) {
                return true;
            }
        }

        return false;
    }

    // Calculate distance from point to line segment
    pointToSegmentDistance(px, py, x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;

        if (dx === 0 && dy === 0) {
            // Segment is a point
            return Math.sqrt((px - x1) ** 2 + (py - y1) ** 2);
        }

        // Calculate the projection of point onto the line
        const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));

        // Calculate the closest point on the segment
        const closestX = x1 + t * dx;
        const closestY = y1 + t * dy;

        // Return distance to closest point
        return Math.sqrt((px - closestX) ** 2 + (py - closestY) ** 2);
    }

    // Get bounding box
    getBounds() {
        if (this.points.length === 0) return null;

        let minCol = this.points[0].col;
        let maxCol = this.points[0].col;
        let minRow = this.points[0].row;
        let maxRow = this.points[0].row;

        for (const point of this.points) {
            minCol = Math.min(minCol, point.col);
            maxCol = Math.max(maxCol, point.col);
            minRow = Math.min(minRow, point.row);
            maxRow = Math.max(maxRow, point.row);
        }

        return { minCol, maxCol, minRow, maxRow };
    }

    // Serialize to JSON
    toJSON() {
        return {
            id: this.id,
            points: this.points,
            color: this.color
        };
    }

    // Deserialize from JSON
    static fromJSON(data) {
        const wire = new Wire(data.points, data.color);
        wire.id = data.id;

        // Update nextWireId to avoid conflicts
        const idNum = parseInt(data.id.split('-')[1]);
        if (idNum >= nextWireId) {
            nextWireId = idNum + 1;
        }

        return wire;
    }
}
