export class StatusBar {
    constructor(app) {
        this.app = app;
        this.setupToolButtons();
        this.setupWireColorSelector();
    }

    setupToolButtons() {
        const toolButtons = document.querySelectorAll('.tool-btn');

        toolButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tool = btn.dataset.tool;
                this.app.toolManager.setActiveTool(tool);
                this.updateWireColorVisibility(tool);
            });
        });
    }

    setupWireColorSelector() {
        const wireTool = this.app.toolManager.tools.get('wire');
        if (!wireTool) return;

        const select = document.getElementById('wire-color');
        const colors = wireTool.getColors();

        // Populate color options
        for (const color of colors) {
            const option = document.createElement('option');
            option.value = color.value;
            option.textContent = color.name;
            select.appendChild(option);
        }

        // Set initial value
        select.value = wireTool.getColor();

        // Handle color change
        select.addEventListener('change', (e) => {
            wireTool.setColor(e.target.value);
        });
    }

    updateWireColorVisibility(tool) {
        const selector = document.getElementById('wire-color-selector');
        if (tool === 'wire') {
            selector.style.display = 'flex';
            selector.style.alignItems = 'center';
            selector.style.gap = '4px';
        } else {
            selector.style.display = 'none';
        }
    }

    updateCursorPosition(col, row) {
        if (col >= 0 && col < this.app.board.cols && row >= 0 && row < this.app.board.rows) {
            document.getElementById('cursor-pos').textContent = `Position: ${col}, ${row}`;
        } else {
            document.getElementById('cursor-pos').textContent = 'Position: -';
        }
    }

    updateZoomLevel(zoom) {
        const zoomPercent = Math.round(zoom * 100);
        document.getElementById('zoom-level').textContent = `Zoom: ${zoomPercent}%`;
    }
}
