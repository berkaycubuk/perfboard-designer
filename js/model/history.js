export class History {
    constructor(maxSize = 100) {
        this.maxSize = maxSize;
        this.commands = [];
        this.currentIndex = -1;
    }

    execute(command) {
        // Remove any commands after current index (when undoing then doing a new action)
        if (this.currentIndex < this.commands.length - 1) {
            this.commands = this.commands.slice(0, this.currentIndex + 1);
        }

        // Execute the command
        command.execute();

        // Add to history
        this.commands.push(command);
        this.currentIndex++;

        // Limit history size
        if (this.commands.length > this.maxSize) {
            this.commands.shift();
            this.currentIndex--;
        }
    }

    canUndo() {
        return this.currentIndex >= 0;
    }

    canRedo() {
        return this.currentIndex < this.commands.length - 1;
    }

    undo() {
        if (!this.canUndo()) return false;

        this.commands[this.currentIndex].undo();
        this.currentIndex--;
        return true;
    }

    redo() {
        if (!this.canRedo()) return false;

        this.currentIndex++;
        this.commands[this.currentIndex].execute();
        return true;
    }

    clear() {
        this.commands = [];
        this.currentIndex = -1;
    }
}

// Command base class
export class Command {
    execute() {
        throw new Error('execute() must be implemented');
    }

    undo() {
        throw new Error('undo() must be implemented');
    }
}

// Add component command
export class AddComponentCommand extends Command {
    constructor(board, component) {
        super();
        this.board = board;
        this.component = component;
    }

    execute() {
        this.board.addComponent(this.component);
    }

    undo() {
        this.board.removeComponent(this.component.id);
    }
}

// Remove component command
export class RemoveComponentCommand extends Command {
    constructor(board, component) {
        super();
        this.board = board;
        this.component = component;
    }

    execute() {
        this.board.removeComponent(this.component.id);
    }

    undo() {
        this.board.addComponent(this.component);
    }
}

// Move component command
export class MoveComponentCommand extends Command {
    constructor(component, oldCol, oldRow, newCol, newRow) {
        super();
        this.component = component;
        this.oldCol = oldCol;
        this.oldRow = oldRow;
        this.newCol = newCol;
        this.newRow = newRow;
    }

    execute() {
        this.component.moveTo(this.newCol, this.newRow);
    }

    undo() {
        this.component.moveTo(this.oldCol, this.oldRow);
    }
}

// Rotate component command
export class RotateComponentCommand extends Command {
    constructor(component) {
        super();
        this.component = component;
    }

    execute() {
        this.component.rotate();
    }

    undo() {
        // Rotate 3 times to go back (270 degrees)
        this.component.rotate();
        this.component.rotate();
        this.component.rotate();
    }
}

// Update component properties command
export class UpdateComponentCommand extends Command {
    constructor(component, oldProps, newProps) {
        super();
        this.component = component;
        this.oldProps = oldProps;
        this.newProps = newProps;
    }

    execute() {
        Object.assign(this.component, this.newProps);
    }

    undo() {
        Object.assign(this.component, this.oldProps);
    }
}

// Add wire command
export class AddWireCommand extends Command {
    constructor(board, wire) {
        super();
        this.board = board;
        this.wire = wire;
    }

    execute() {
        this.board.addWire(this.wire);
    }

    undo() {
        this.board.removeWire(this.wire.id);
    }
}

// Remove wire command
export class RemoveWireCommand extends Command {
    constructor(board, wire) {
        super();
        this.board = board;
        this.wire = wire;
    }

    execute() {
        this.board.removeWire(this.wire.id);
    }

    undo() {
        this.board.addWire(this.wire);
    }
}

// Move wire point command
export class MoveWirePointCommand extends Command {
    constructor(wire, pointIndex, oldCol, oldRow, newCol, newRow) {
        super();
        this.wire = wire;
        this.pointIndex = pointIndex;
        this.oldCol = oldCol;
        this.oldRow = oldRow;
        this.newCol = newCol;
        this.newRow = newRow;
    }

    execute() {
        this.wire.points[this.pointIndex].col = this.newCol;
        this.wire.points[this.pointIndex].row = this.newRow;
    }

    undo() {
        this.wire.points[this.pointIndex].col = this.oldCol;
        this.wire.points[this.pointIndex].row = this.oldRow;
    }
}
