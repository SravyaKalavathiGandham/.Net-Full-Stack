// ========================================
// CLASS DECORATOR - LogClass
// ========================================

// Class Decorator
export function LogClass(constructor: Function): void {

    console.log("================================");
    console.log("CLASS DECORATOR EXECUTED");
    console.log("Class Name: " + constructor.name);
    console.log("Employee class has been decorated successfully!");
    console.log("================================");

}