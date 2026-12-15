"use strict";
// ========================================
// MULTILEVEL INHERITANCE
// Person -> Student -> GraduateStudent
// ========================================
// Parent Class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log("Person Name: " + this.name);
        console.log("Person Age: " + this.age);
    }
}
// Child Class 1
class Student extends Person {
    constructor(name, age, rollNo, course) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    attendClass() {
        console.log("Student Roll Number: " + this.rollNo);
        console.log("Student Course: " + this.course);
        console.log(this.name + " is attending the class.");
    }
}
// Child Class 2
class GraduateStudent extends Student {
    constructor(name, age, rollNo, course, researchTopic) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log("Research Topic: " + this.researchTopic);
        console.log(this.name + " has submitted the thesis.");
    }
    publishPaper() {
        console.log(this.name + " has published a research paper.");
    }
}
// ========================================
// OBJECT CREATION
// ========================================
const graduate1 = new GraduateStudent("Kalavathi", 22, 101, "Computer Science", "Artificial Intelligence");
// Calling Person Method
graduate1.displayPerson();
// Calling Student Method
graduate1.attendClass();
// Calling GraduateStudent Methods
graduate1.submitThesis();
graduate1.publishPaper();
