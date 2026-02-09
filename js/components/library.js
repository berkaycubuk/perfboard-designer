export class ComponentLibrary {
    constructor() {
        this.types = new Map();
        this.categories = new Map();
    }

    // Register a component type
    register(typeDef) {
        this.types.set(typeDef.id, typeDef);

        // Add to category
        if (!this.categories.has(typeDef.category)) {
            this.categories.set(typeDef.category, []);
        }
        this.categories.get(typeDef.category).push(typeDef);
    }

    // Get a component type by ID
    getType(typeId) {
        return this.types.get(typeId);
    }

    // Get all types in a category
    getCategory(categoryName) {
        return this.categories.get(categoryName) || [];
    }

    // Get all category names
    getCategoryNames() {
        return Array.from(this.categories.keys());
    }

    // Get all types
    getAllTypes() {
        return Array.from(this.types.values());
    }
}
