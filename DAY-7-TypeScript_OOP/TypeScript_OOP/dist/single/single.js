"use strict";
// ========================================
// SINGLE INHERITANCE
// Person -> Student
// ========================================
// Parent Class
class Person {
    // Constructor
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    // Method
    displayPerson() {
        console.log("Person Name: " + this.name);
        console.log("Person Age: " + this.age);
    }
}
// Child Class
class Student extends Person {
    // Constructor
    constructor(name, age, rollNo, course) {
        // Calling Parent Constructor
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    // Method
    attendClass() {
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
