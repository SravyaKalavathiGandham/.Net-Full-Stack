// ==========================================
// 1. JAVASCRIPT INTRODUCTION AND TOKENS
// ==========================================

// Identifier: studentName
// Keyword: let
// Literal: "Kalavathi"
// Operator: =
// Separator: ; 

let studentName = "Kalavathi";
let studentAge = 22;

// Displaying output using console.log()
console.log("===== JAVASCRIPT TOKENS =====");

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);

// Demonstrating operators
console.log("Age after 1 year:", studentAge + 1);

// Demonstrating separators
console.log("Student Details:", studentName, studentAge);

// This is a single-line comment

/* This is a multi-line comment.
    comments help explain the program.
*/



// ==========================================
// 2. VARIABLES : var, let and const
// ==========================================

console.log("===== VARIABLES =====");

// VAR example
var college = "SRGEC";

console.log("Original College:", college);

// Reassignment is allowed
college = "SRGEC Gudlavalleru";

console.log("Reassigned College:", college);

// Redeclaration is allowed
var college = "Seshadri Rao Gudlavalleru Engineering College";

console.log("Redeclared College:", college);


// LET example
let course = "B.Tech";

console.log("Original Course:", course);

// Reassignment is allowed
course = "B.Tech CSE";

console.log("Reassigned Course:", course);

// Redeclaration using let in the same scope is not allowed.
// let course = "M.Tech"; // Uncommenting causes an error.


// CONST example
const rollNumber = "22A81A0561";

console.log("Roll Number:", rollNumber);

// Reassignment is not allowed for const.
// rollNumber = "22A81A06XX"; //  causes an error.

// Redeclaration is also not allowed.
// const rollNumber = "22A81A05YY"; // Causes an error.


// Demonstrating block scope
if (true) {
    var department = "CSE";
    let section = "A8";
    const year = "Final Year";

    console.log("Inside Block:", department, section, year);
}

console.log("Var outside block:", department);

// let and const cannot be accessed outside their block.\


// ==========================================
// 3. HOISTING with var, let and const
// ==========================================

console.log("===== HOISTING WITH VAR =====");

console.log(studentYear);
var studentYear = 4;
console.log("Student Year:", studentYear);


console.log("===== HOISTING WITH LET =====");
try {
    console.log(studentSection);
} catch (error) {
    console.log("Let Hoisting:", error.name);
}
// Accessing before declaration causes ReferenceError.
// console.log(studentSection);
let studentSection = "A8";
console.log("Student Section:", studentSection);


console.log("===== HOISTING WITH CONST =====");
try {
    console.log(studentBranch);
} catch (error) {
    console.log("Const Hoisting:", error.name);
}
// Accessing before declaration causes ReferenceError.
// console.log(studentBranch);
const studentBranch = "Computer Science";
console.log("Student Branch:", studentBranch);



// ==========================================
// 4. JAVASCRIPT DATA TYPES
// ==========================================

console.log("===== DATA TYPES =====");
// 1. Number
let age = 22;

// 2. String
let name = "Kalavathi";

// 3. Boolean
let isEnrolled = true;

// 4. Undefined
let studentEmail;

// 5. Null
let mentor = null;

// 6. BigInt
let studentID = 12345678901234567890n;

// 7. Symbol
let uniqueID = Symbol("StudentID");

// 8. Object
let student = {
    name: "Kalavathi",
    age: 22,
    department: "CSE",
    year: 4
};

// Display values and their data types
console.log("Age:", age, typeof age);
console.log("Name:", name, typeof name);
console.log("Enrollment:", isEnrolled, typeof isEnrolled);
console.log("Email:", studentEmail, typeof studentEmail);
console.log("Mentor:", mentor, typeof mentor);
console.log("Student ID:", studentID, typeof studentID);
console.log("Unique ID:", uniqueID, typeof uniqueID);
console.log("Student Object:", student, typeof student);



// ==========================================
// 5. ARRAYS AND ARRAY BUILT-IN FUNCTIONS
// ==========================================

console.log("===== ARRAY METHODS =====");

// Creating an array with 10 student names
let students = [
    "Kalavathi",
    "Sravya",
    "Anjali",
    "Priya",
    "Keerthi",
    "Divya",
    "Harika",
    "Sneha",
    "Pavani",
    "Bhavya"
];
let originalStudents = [...students]; // Copy of original array for display
// Display original array
console.log("Original Student Array:", students);

// 1. push() - Adds an element at the end
students.push("Ramya");
console.log("After push():", students);

// 2. pop() - Removes the last element
students.pop();
console.log("After pop():", students);

// 3. shift() - Removes the first element
students.shift();
console.log("After shift():", students);

// 4. unshift() - Adds an element at the beginning
students.unshift("Kavya");
console.log("After unshift():", students);

// 5. slice() - Extracts elements without changing original
console.log("Before slice():", students);
let selectedStudents = students.slice(0, 3);
console.log("After slice():", selectedStudents);
console.log("Original Array after slice():", students);

// 6. splice() - Replaces an element
students.splice(2, 1, "Manasa");
console.log("After splice():", students);

// 7. indexOf()
let position = students.indexOf("Priya");
console.log("Index of Priya:", position);

// 8. includes()
let exists = students.includes("Anjali");
console.log("Is Anjali present?", exists);

// 9. join()
let studentList = students.join(", ");
console.log("After join():", studentList);

// 10. concat()
let newStudents = ["Ravi", "Kiran"];
let allStudents = students.concat(newStudents);
console.log("After concat():", allStudents);

// 11. reverse()
let reversedStudents = [...students].reverse();
console.log("After reverse():", reversedStudents);

// 12. sort()
let sortedStudents = [...students].sort();
console.log("After sort():", sortedStudents);

// 13. forEach()
console.log("Using forEach():");
students.forEach(function(name) {
    console.log("Student Name:", name);
});

// 14. map()
console.log("Before map():", students);
let upperCaseStudents = students.map(function(name) {
    return name.toUpperCase();
});
console.log("After map():", upperCaseStudents);

// 15. filter()
let filteredStudents = students.filter(function(name) {
    return name.length > 6;
});
console.log("After filter():", filteredStudents);

// 16. find()
let foundStudent = students.find(function(name) {
    return name.startsWith("S");
});
console.log("After find():", foundStudent);
  


// ==========================================
// DISPLAYING INFORMATION ON HTML PAGE
// ==========================================

// Display student details
document.getElementById("studentDetails").innerHTML = `
    <p><b>Name:</b> ${student.name}</p>
    <p><b>Age:</b> ${student.age}</p>
    <p><b>Department:</b> ${student.department}</p>
    <p><b>Year:</b> ${student.year}</p>
`;



// ==========================================
// DISPLAYING INFORMATION ON HTML PAGE
// ==========================================

// Display student details
document.getElementById("studentDetails").innerHTML = `
    <p><b>Name:</b> ${student.name}</p>
    <p><b>Age:</b> ${student.age}</p>
    <p><b>Department:</b> ${student.department}</p>
    <p><b>Year:</b> ${student.year}</p>
`;

// Display original student names
document.getElementById("originalStudents").innerHTML =
    "<ul>" +
    originalStudents.map(name => `<li>${name}</li>`).join("") +
    "</ul>";

// Display modified student names
document.getElementById("studentNames").innerHTML =
    "<ul>" +
    students.map(name => `<li>${name}</li>`).join("") +
    "</ul>";

/*
// Display student names
document.getElementById("studentNames").innerHTML =
    "<ul>" +
    students.map(name => `<li>${name}</li>`).join("") +
    "</ul>";

// Display original and final arrays separately
document.getElementById("originalStudents").innerHTML =
    "<ul>" +
    originalStudents.map(name => `<li>${name}</li>`).join("") +
    "</ul>";

document.getElementById("studentNames").innerHTML =
    "<ul>" +
    students.map(name => `<li>${name}</li>`).join("") +
    "</ul>";  */