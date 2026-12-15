# TypeScript – Inheritance & Polymorphism

## Project Overview

This project demonstrates Object-Oriented Programming concepts using TypeScript classes, objects, constructors, interfaces, and methods.

The assignment covers five types of inheritance and runtime polymorphism through method overriding.

## Technologies Used

- TypeScript
- Node.js
- JavaScript
- VS Code

## Project Structure

```text
TypeScript-OOP/
│
├── inheritance/
│   ├── single.ts
│   ├── multilevel.ts
│   ├── hierarchical.ts
│   ├── multiple.ts
│   └── hybrid.ts
│
├── polymorphism/
│   └── method-overriding.ts
│
└── README.md
```

## Concepts Implemented

### 1. Single Inheritance
Demonstrates inheritance between Person and Student classes.

### 2. Multilevel Inheritance
Demonstrates Person, Student, and GraduateStudent classes.

### 3. Hierarchical Inheritance
Demonstrates BankAccount as a parent class and SavingsAccount and CurrentAccount as child classes.

### 4. Multiple Inheritance
Demonstrates multiple interface implementation using:
- SmartPhone implementing Camera and MusicPlayer.
- Payment implementing Printable and Refundable.

### 5. Hybrid Inheritance
Demonstrates:
- University Management System.
- E-Commerce Application.

Uses class inheritance and interface implementation together.

### 6. Runtime Polymorphism
Demonstrates method overriding through:
- Online Payment Application.
- Food Delivery Application.

## TypeScript Concepts Used

- Classes and Objects
- Constructors
- Properties and Methods
- extends keyword
- implements keyword
- super() keyword
- Interfaces
- Method Overriding
- Runtime Polymorphism

## Installation

Install Node.js and initialize the project.

Install TypeScript:

```bash
npm install -D typescript
```

## Compilation and Execution

Run the following commands from the project root directory.

### Single Inheritance

```bash
npx tsc --ignoreConfig inheritance/single.ts --target ES2020 --module commonjs --outDir dist/single
node dist/single/single.js
```

### Multilevel Inheritance

```bash
npx tsc --ignoreConfig inheritance/multilevel.ts --target ES2020 --module commonjs --outDir dist/multilevel
node dist/multilevel/multilevel.js
```

### Hierarchical Inheritance

```bash
npx tsc --ignoreConfig inheritance/hierarchical.ts --target ES2020 --module commonjs --outDir dist/hierarchical
node dist/hierarchical/hierarchical.js
```

### Multiple Inheritance

```bash
npx tsc --ignoreConfig inheritance/multiple.ts --target ES2020 --module commonjs --outDir dist/multiple
node dist/multiple/multiple.js
```

### Hybrid Inheritance

```bash
npx tsc --ignoreConfig inheritance/hybrid.ts --target ES2020 --module commonjs --outDir dist/hybrid
node dist/hybrid/hybrid.js
```

### Runtime Polymorphism

```bash
npx tsc --ignoreConfig polymorphism/method-overriding.ts --target ES2020 --module commonjs --outDir dist/polymorphism
node dist/polymorphism/method-overriding.js
```

## Conclusion

This project successfully demonstrates inheritance and polymorphism concepts using TypeScript.

All programs are implemented using classes and interfaces and executed successfully using Node.js.