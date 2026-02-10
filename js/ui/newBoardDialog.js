import { Modal } from './modal.js';

/**
 * New Board Dialog
 * Shows a professional dialog for creating a new board with predefined sizes
 */

export class NewBoardDialog {
    // Predefined board sizes for quick selection
    static PRESETS = [
        { name: 'Small', cols: 30, rows: 20, description: 'Good for simple circuits' },
        { name: 'Medium', cols: 60, rows: 40, description: 'Standard size, most versatile' },
        { name: 'Large', cols: 90, rows: 60, description: 'For complex projects' },
        { name: 'Extra Large', cols: 120, rows: 80, description: 'Maximum workspace' }
    ];

    /**
     * Show the new board dialog
     * @param {number} currentCols - Current board columns
     * @param {number} currentRows - Current board rows
     * @returns {Promise<object|null>} Resolves with {cols, rows} or null if cancelled
     */
    static show(currentCols = 60, currentRows = 40) {
        return new Promise((resolve) => {
            const modal = new Modal();
            const content = this.createContent(currentCols, currentRows);

            modal.show({
                title: 'Create New Board',
                content,
                buttons: [
                    { text: 'Cancel', value: null },
                    {
                        text: 'Create',
                        primary: true,
                        onClick: () => {
                            const result = this.getValues(content);
                            if (result) {
                                return result;
                            }
                            return false; // Don't close if validation fails
                        }
                    }
                ]
            }).then(resolve);
        });
    }

    static createContent(currentCols, currentRows) {
        const container = document.createElement('div');
        container.className = 'new-board-dialog';
        container.innerHTML = `
            <div class="dialog-section">
                <p class="dialog-warning">⚠️ Creating a new board will clear the current workspace. Make sure to save your work first!</p>
            </div>

            <div class="dialog-section">
                <h4 class="section-title">Quick Presets</h4>
                <div class="preset-grid" id="preset-grid">
                    ${this.PRESETS.map((preset, index) => `
                        <div class="preset-card" data-preset="${index}">
                            <div class="preset-name">${preset.name}</div>
                            <div class="preset-size">${preset.cols} × ${preset.rows}</div>
                            <div class="preset-description">${preset.description}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="dialog-section">
                <h4 class="section-title">Custom Size</h4>
                <div class="custom-size-inputs">
                    <div class="input-group">
                        <label for="board-cols">Width (columns)</label>
                        <input type="number" id="board-cols" min="10" max="200" value="${currentCols}" />
                    </div>
                    <div class="input-group">
                        <label for="board-rows">Height (rows)</label>
                        <input type="number" id="board-rows" min="10" max="200" value="${currentRows}" />
                    </div>
                </div>
                <p class="input-hint">Valid range: 10-200 for both dimensions</p>
            </div>
        `;

        // Setup preset selection
        setTimeout(() => {
            const presetCards = container.querySelectorAll('.preset-card');
            const colsInput = container.querySelector('#board-cols');
            const rowsInput = container.querySelector('#board-rows');

            presetCards.forEach(card => {
                card.addEventListener('click', () => {
                    // Remove active class from all cards
                    presetCards.forEach(c => c.classList.remove('active'));
                    // Add active class to clicked card
                    card.classList.add('active');

                    // Update inputs
                    const presetIndex = parseInt(card.dataset.preset);
                    const preset = this.PRESETS[presetIndex];
                    colsInput.value = preset.cols;
                    rowsInput.value = preset.rows;
                });
            });

            // Remove active state when user types in custom inputs
            [colsInput, rowsInput].forEach(input => {
                input.addEventListener('input', () => {
                    presetCards.forEach(c => c.classList.remove('active'));
                });
            });

            // Select medium preset by default
            const mediumPreset = Array.from(presetCards).find(card =>
                parseInt(card.dataset.preset) === 1
            );
            if (mediumPreset && colsInput.value == '60' && rowsInput.value == '40') {
                mediumPreset.classList.add('active');
            }
        }, 0);

        return container;
    }

    static getValues(container) {
        const colsInput = container.querySelector('#board-cols');
        const rowsInput = container.querySelector('#board-rows');

        const cols = parseInt(colsInput.value);
        const rows = parseInt(rowsInput.value);

        // Validate
        if (isNaN(cols) || isNaN(rows)) {
            Modal.alert('Please enter valid numbers for width and height.', 'Invalid Input');
            return null;
        }

        if (cols < 10 || cols > 200 || rows < 10 || rows > 200) {
            Modal.alert('Board dimensions must be between 10 and 200.', 'Invalid Size');
            return null;
        }

        return { cols, rows };
    }
}
