// ========================================
// HYBRID INHERITANCE - EXAMPLE 1
// UNIVERSITY MANAGEMENT SYSTEM
// ========================================

// Parent Class
class Person {

    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails(): void {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
}

// Child Class 1
class Student extends Person {

    rollNo: number;

    constructor(name: string, age: number, rollNo: number) {
        super(name, age);
        this.rollNo = rollNo;
    }

    attendClass(): void {
        console.log(this.name + " is attending the class.");
        console.log("Roll Number: " + this.rollNo);
    }
}

// Child Class 2
class Teacher extends Person {

    subject: string;

    constructor(name: string, age: number, subject: string) {
        super(name, age);
        this.subject = subject;
    }

    teach(): void {
        console.log(this.name + " is teaching " + this.subject);
    }
}

// Interface
interface Researcher {

    conductResearch(): void;
}

// Child Class inheriting Student and implementing Researcher
class ResearchStudent extends Student implements Researcher {

    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        researchTopic: string
    ) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log("Research Topic: " + this.researchTopic);
        console.log(this.name + " has submitted the thesis.");
    }

    conductResearch(): void {
        console.log(this.name + " is conducting research.");
    }
}

// ========================================
// OBJECT CREATION
// ========================================

console.log("===== UNIVERSITY MANAGEMENT SYSTEM =====");

// Person Object
const person1 = new Person("Ravi", 45);
person1.displayDetails();

// Student Object
const student1 = new Student("Kiran", 21, 101);
student1.displayDetails();
student1.attendClass();

// Teacher Object
const teacher1 = new Teacher("Suresh", 40, "Computer Science");
teacher1.displayDetails();
teacher1.teach();

// ResearchStudent Object
const researcher1 = new ResearchStudent(
    "Kalavathi",
    22,
    102,
    "Artificial Intelligence"
);

researcher1.displayDetails();
researcher1.attendClass();
researcher1.submitThesis();
researcher1.conductResearch();

// ========================================
// HYBRID INHERITANCE - EXAMPLE 2
// E-COMMERCE APPLICATION
// ========================================

// Parent Class
class User {

    userId: number;
    name: string;

    constructor(userId: number, name: string) {
        this.userId = userId;
        this.name = name;
    }

    login(): void {
        console.log(this.name + " logged in successfully.");
    }

    logout(): void {
        console.log(this.name + " logged out successfully.");
    }
}

// Child Class 1
class Customer extends User {

    placeOrder(): void {
        console.log(this.name + " placed an order.");
    }

    viewOrders(): void {
        console.log(this.name + " is viewing orders.");
    }
}

// Child Class 2
class Seller extends User {

    addProduct(): void {
        console.log(this.name + " added a new product.");
    }

    manageProducts(): void {
        console.log(this.name + " is managing products.");
    }
}

// Child Class of Customer
class PremiumCustomer extends Customer {

    discount: number;

    constructor(userId: number, name: string, discount: number) {
        super(userId, name);
        this.discount = discount;
    }

    applyDiscount(): void {
        console.log("Discount Applied: " + this.discount + "%");
    }
}

// Interface
interface Payable {

    makePayment(): void;
}

// Child Class implementing Payable
class PremiumBuyer extends PremiumCustomer implements Payable {

    membership: string;

    constructor(
        userId: number,
        name: string,
        discount: number,
        membership: string
    ) {
        super(userId, name, discount);
        this.membership = membership;
    }

    buyProduct(): void {
        console.log(this.name + " purchased a product.");
        console.log("Membership: " + this.membership);
    }

    makePayment(): void {
        console.log(this.name + " completed the payment successfully.");
    }
}

// ========================================
// OBJECT CREATION
// ========================================

console.log("\n===== E-COMMERCE APPLICATION =====");

// User Object
const user1 = new User(1, "Rahul");

user1.login();
user1.logout();

// Customer Object
const customer1 = new Customer(2, "Arjun");

customer1.login();
customer1.placeOrder();
customer1.viewOrders();
customer1.logout();

// Seller Object
const seller1 = new Seller(3, "Ramesh");

seller1.login();
seller1.addProduct();
seller1.manageProducts();
seller1.logout();

// PremiumCustomer Object
const premiumCustomer1 = new PremiumCustomer(4, "Priya", 20);

premiumCustomer1.login();
premiumCustomer1.placeOrder();
premiumCustomer1.viewOrders();
premiumCustomer1.applyDiscount();
premiumCustomer1.logout();

// PremiumBuyer Object
const premiumBuyer1 = new PremiumBuyer(
    5,
    "Kalavathi",
    25,
    "Gold"
);

premiumBuyer1.login();
premiumBuyer1.buyProduct();
premiumBuyer1.applyDiscount();
premiumBuyer1.placeOrder();
premiumBuyer1.makePayment();
premiumBuyer1.logout();