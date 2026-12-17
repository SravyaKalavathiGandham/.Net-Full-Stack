// ========================================
// PROPERTY DECORATOR - Required
// ========================================

// Store required properties for each class prototype
const requiredProperties: WeakMap<object, string[]> = new WeakMap();

// Property Decorator
export function Required(
    target: Object,
    propertyKey: string
): void {

    // Get existing required properties
    let properties = requiredProperties.get(target);

    // Initialize array if it doesn't exist
    if (!properties) {
        properties = [];
    }

    // Add property name to the array
    properties.push(propertyKey);

    // Store updated properties
    requiredProperties.set(target, properties);

    console.log("Required Decorator Applied to: " + propertyKey);

}

// ========================================
// GET REQUIRED PROPERTIES
// ========================================

export function getRequiredProperties(target: object): string[] {

    return requiredProperties.get(target) || [];

}