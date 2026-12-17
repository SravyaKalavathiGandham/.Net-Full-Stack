// ========================================
// METHOD DECORATOR - LogMethod
// ========================================

// Method Decorator
export function LogMethod(
    target: Object,
    propertyKey: string,
    descriptor: PropertyDescriptor
): PropertyDescriptor {

    // Store the original method
    const originalMethod = descriptor.value;

    // Replace the original method
    descriptor.value = function (...args: any[]) {

        console.log("--------------------------------");
        console.log("METHOD DECORATOR EXECUTED");
        console.log("Method Name: " + propertyKey);
        console.log("Executing Method: " + propertyKey);
        console.log("--------------------------------");

        // Execute the original method
        return originalMethod.apply(this, args);
    };

    return descriptor;
}