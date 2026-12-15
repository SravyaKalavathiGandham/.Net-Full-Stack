// ========================================
// MULTILEVEL INHERITANCE
// Person -> Student -> GraduateStudent
// ========================================

// Parent Class
class Person {

    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayPerson(): void {
        console.log("Person Name: " + this.name);
        console.log("Person Age: " + this.age);
    }
}

// Child Class 1
class Student extends Person {

    rollNo: number;
    course: string;

    constructor(name: string, age: number, rollNo: number, course: string) {

        super(name, age);

        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log("Student Roll Number: " + this.rollNo);
        console.log("Student Course: " + this.course);
        console.log(this.name + " is attending the class.");
    }
}

// Child Class 2
class GraduateStudent extends Student {

    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string,
        researchTopic: string
    ) {

        super(name, age, rollNo, course);

        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log("Research Topic: " + this.researchTopic);
        console.log(this.name + " has submitted the thesis.");
    }

    publishPaper(): void {
        console.log(this.name + " has published a research paper.");
    }
}

// ========================================
// OBJECT CREATION
// ========================================

const graduate1 = new GraduateStudent(
    "Kalavathi",
    22,
    101,
    "Computer Science",
    "Artificial Intelligence"
);

// Calling Person Method
graduate1.displayPerson();

// Calling Student Method
graduate1.attendClass();

// Calling GraduateStudent Methods
graduate1.submitThesis();
graduate1.publishPaper();