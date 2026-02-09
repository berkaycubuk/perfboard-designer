export class Sidebar {
    constructor(app) {
        this.app = app;
        this.buildLibrary();
        this.setupPropertiesPanel();
    }

    buildLibrary() {
        const libraryContent = document.getElementById('library-content');
        libraryContent.innerHTML = '';

        const categories = this.app.library.getCategoryNames();

        for (const categoryName of categories) {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'library-category';

            const titleDiv = document.createElement('div');
            titleDiv.className = 'library-category-title';
            titleDiv.textContent = categoryName;
            categoryDiv.appendChild(titleDiv);

            const itemsDiv = document.createElement('div');
            itemsDiv.className = 'library-category-items';

            const types = this.app.library.getCategory(categoryName);
            for (const type of types) {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'library-item';
                itemDiv.textContent = type.name;
                itemDiv.dataset.typeId = type.id;

                itemDiv.addEventListener('click', () => {
                    this.onComponentSelected(type.id);
                    this.setActiveLibraryItem(itemDiv);
                });

                itemsDiv.appendChild(itemDiv);
            }

            categoryDiv.appendChild(itemsDiv);
            libraryContent.appendChild(categoryDiv);
        }
    }

    onComponentSelected(typeId) {
        // Switch to place tool
        this.app.toolManager.setActiveTool('place');

        // Set the component type
        const placeTool = this.app.toolManager.tools.get('place');
        if (placeTool) {
            placeTool.setComponentType(typeId);
        }
    }

    setActiveLibraryItem(itemDiv) {
        // Remove active class from all items
        document.querySelectorAll('.library-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to selected item
        itemDiv.classList.add('active');
    }

    setupPropertiesPanel() {
        // Properties will be updated when a component is selected
        this.updatePropertiesPanel(null);
    }

    updatePropertiesPanel(component) {
        const propertiesContent = document.getElementById('properties-content');

        if (!component) {
            propertiesContent.innerHTML = '<p class="no-selection">No component selected</p>';
            return;
        }

        const type = component.getType(this.app.library);

        propertiesContent.innerHTML = `
            <div class="property-row">
                <label class="property-label">Type</label>
                <input type="text" value="${type ? type.name : 'Unknown'}" disabled>
            </div>
            <div class="property-row">
                <label class="property-label">Label</label>
                <input type="text" id="prop-label" value="${component.label}">
            </div>
            <div class="property-row">
                <label class="property-label">Value</label>
                <input type="text" id="prop-value" value="${component.value}">
            </div>
            <div class="property-row">
                <label class="property-label">Rotation</label>
                <select id="prop-rotation">
                    <option value="0" ${component.rotation === 0 ? 'selected' : ''}>0°</option>
                    <option value="90" ${component.rotation === 90 ? 'selected' : ''}>90°</option>
                    <option value="180" ${component.rotation === 180 ? 'selected' : ''}>180°</option>
                    <option value="270" ${component.rotation === 270 ? 'selected' : ''}>270°</option>
                </select>
            </div>
            <div class="property-row">
                <label class="property-label">Position</label>
                <input type="text" value="${component.col}, ${component.row}" disabled>
            </div>
        `;

        // Add event listeners
        const labelInput = document.getElementById('prop-label');
        const valueInput = document.getElementById('prop-value');
        const rotationSelect = document.getElementById('prop-rotation');

        if (labelInput) {
            labelInput.addEventListener('change', (e) => {
                component.label = e.target.value;
                this.app.render();
            });
        }

        if (valueInput) {
            valueInput.addEventListener('change', (e) => {
                component.value = e.target.value;
                this.app.render();
            });
        }

        if (rotationSelect) {
            rotationSelect.addEventListener('change', (e) => {
                component.rotation = parseInt(e.target.value);
                this.app.render();
            });
        }
    }
}
