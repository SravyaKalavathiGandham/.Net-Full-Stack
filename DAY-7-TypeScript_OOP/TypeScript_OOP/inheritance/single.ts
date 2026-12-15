// ========================================
// SINGLE INHERITANCE
// Person -> Student
// ========================================

// Parent Class
class Person {

    // Properties
    name: string;
    age: number;

    // Constructor
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    // Method
    displayPerson(): void {
        console.log("Person Name: " + this.name);
        console.log("Person Age: " + this.age);
    }
}

// Child Class
class Student extends Person {

    // Additional Properties
    rollNo: number;
    course: string;

    // Constructor
    constructor(name: string, age: number, rollNo: number, course: string) {

        // Calling Parent Constructor
        super(name, age);

        this.rollNo = rollNo;
        this.course = course;
    }

    // Method
    attendClass(): void {
        console.log("Student Roll Number: " + this.rollNo);
        console.log("Student Course: " + this.course);
        console.log(this.name + " is attending the class.");
    }
}

// ========================================
// OBJECT CREATION
// ========================================

const student1 = new Student("Kalavathi", 22, 101, "Computer Science");

// Calling Parent Class Method
student1.displayPerson();

// Calling Child Class Method
student1.attendClass();