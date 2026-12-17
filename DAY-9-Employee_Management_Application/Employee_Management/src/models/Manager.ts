// ========================================
// MANAGER CLASS
// ========================================

// Import Employee Class
import Employee, { EmployeeRole } from "./Employee";

// Manager Class inherits Employee
export class Manager extends Employee {

    teamSize: number;

    constructor(
        employeeId: number,
        employeeName: string,
        email: string,
        age: number,
        department: string,
        skills: string[],
        city: string,
        state: string,
        teamSize: number
    ) {

        super(
            employeeId,
            employeeName,
            email,
            age,
            department,
            "Manager",
            "Active",
            skills,
            city,
            state
        );

        this.teamSize = teamSize;

    }

    // Display Manager Details
    displayManagerDetails(): void {

        console.log("\n========== MANAGER DETAILS ==========");

        this.displayDetails();

        console.log("Team Size: " + this.teamSize);

    }

}

// Default Export
export default Manager;