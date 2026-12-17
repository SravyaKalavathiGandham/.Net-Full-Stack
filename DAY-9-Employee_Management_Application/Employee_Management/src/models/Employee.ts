// ========================================
// EMPLOYEE MANAGEMENT APPLICATION
// EMPLOYEE CLASS
// ========================================

// Import Decorators
import { LogClass } from "../decorators/LogClass";
import {
    Required,
    getRequiredProperties
} from "../decorators/Required";
// ========================================
// INTERFACE
// ========================================

// Interface for Employee Details
export interface EmployeeDetails {
    employeeId: number;
    employeeName: string;
    email: string;
    age: number;
    department: string;
}

// ========================================
// TYPE ALIAS
// ========================================

// Employee Role Type
export type EmployeeRole = "Developer" | "Tester" | "HR" | "Manager";

// Employee Status Type (Union Type)
export type EmployeeStatus = "Active" | "Inactive" | "On Leave";

// ========================================
// CLASS DECORATOR
// ========================================

@LogClass
export class Employee {

    // ========================================
    // PROPERTY DECORATORS
    // ========================================

    @Required
    employeeId: number;

    @Required
    employeeName: string;

    @Required
    email: string;

    // ========================================
    // PRIMITIVE TYPES
    // ========================================

    age: number;

    department: string;

    isActive: boolean;

    // ========================================
    // UNION TYPE
    // ========================================

    role: EmployeeRole;

    status: EmployeeStatus;

    // ========================================
    // OPTIONAL PROPERTY
    // ========================================

    phoneNumber?: string;

    // ========================================
    // ARRAY
    // ========================================

    skills: string[];

    // ========================================
    // OBJECT TYPE
    // ========================================

    address: {
        city: string;
        state: string;
    };

    // ========================================
    // CONSTRUCTOR
    // ========================================

    constructor(
        employeeId: number,
        employeeName: string,
        email: string,
        age: number,
        department: string,
        role: EmployeeRole,
        status: EmployeeStatus,
        skills: string[],
        city: string,
        state: string,
        phoneNumber?: string
    ) {

        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.email = email;
        this.age = age;
        this.department = department;
        this.role = role;
        this.status = status;
        this.skills = skills;
        this.address = {
            city: city,
            state: state
        };

        this.phoneNumber = phoneNumber;

        this.isActive = status === "Active";
    }

// ========================================
// PROPERTY VALIDATION
// ========================================

validateEmployee(): boolean {

    let isValid = true;

    console.log("\n========== EMPLOYEE VALIDATION ==========");

    // Retrieve properties marked with @Required
    const requiredFields = getRequiredProperties(
        Object.getPrototypeOf(this)
    );

    // Validate required properties dynamically
    for (const field of requiredFields) {

        const value = (this as any)[field];

        if (
            value === null ||
            value === undefined ||
            (typeof value === "string" && value.trim() === "")
        ) {

            console.log(field + " is required!");
            isValid = false;

        } else {

            console.log(field + " is valid.");

        }

    }

    // Employee ID validation
    if (this.employeeId <= 0) {

        console.log("Employee ID must be greater than zero!");
        isValid = false;

    }

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email)) {

        console.log("Invalid Email Address!");
        isValid = false;

    }

    // Final validation result
    if (isValid) {

        console.log("Employee validation successful!");

    } else {

        console.log("Employee validation failed!");

    }

    return isValid;

}

    // ========================================
    // DISPLAY EMPLOYEE DETAILS
    // ========================================

    displayDetails(): void {

        console.log("\n========== EMPLOYEE DETAILS ==========");

        console.log("Employee ID: " + this.employeeId);
        console.log("Employee Name: " + this.employeeName);
        console.log("Email: " + this.email);
        console.log("Age: " + this.age);
        console.log("Department: " + this.department);
        console.log("Role: " + this.role);
        console.log("Status: " + this.status);
        console.log("Active: " + this.isActive);
        console.log("Skills: " + this.skills.join(", "));
        console.log("City: " + this.address.city);
        console.log("State: " + this.address.state);

        console.log(
            "Phone Number: " + (this.phoneNumber ?? "Not Provided")
        );
    }

}

// ========================================
// DEFAULT EXPORT
// ========================================

export default Employee;