// ========================================
// EMPLOYEE MANAGEMENT SERVICE
// ========================================

// Import Employee Class and Interface
import Employee, { EmployeeDetails } from "../models/Employee";

// Import Method Decorator
import { LogMethod } from "../decorators/LogMethod";

// Employee Service Class
export class EmployeeService {

    // Array to store employees
    private employees: Employee[] = [];

    // Store employee salaries
    private salaries: Map<number, number> = new Map();

    // ========================================
    // ADD EMPLOYEE
    // ========================================

    @LogMethod
    addEmployee(employee: Employee, salary: number): void {

        console.log("\nAdding Employee...");

        // Check duplicate employee ID
        const existingEmployee = this.employees.find(
            emp => emp.employeeId === employee.employeeId
        );

        if (existingEmployee) {
            console.log("Employee ID already exists!");
            return;
        }

        // Validate employee details
        if (!employee.validateEmployee()) {
            console.log("Employee cannot be added.");
            return;
        }

        // Add employee
        this.employees.push(employee);

        // Store salary
        this.salaries.set(employee.employeeId, salary);

        console.log("Employee added successfully!");

    }

    // ========================================
    // DISPLAY ALL EMPLOYEES
    // ========================================

    displayAllEmployees(): void {

        console.log("\n========== ALL EMPLOYEES ==========");

        if (this.employees.length === 0) {
            console.log("No employees available.");
            return;
        }

        this.employees.forEach(employee => {

            employee.displayDetails();

            console.log(
                "Salary: " + this.salaries.get(employee.employeeId)
            );

        });

    }

    // ========================================
    // UPDATE EMPLOYEE SALARY
    // ========================================

    @LogMethod
    updateSalary(employeeId: number, newSalary: number): boolean {

        console.log("\nUpdating Employee Salary...");

        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );

        if (!employee) {
            console.log("Employee not found!");
            return false;
        }

        if (newSalary <= 0) {
            console.log("Invalid salary amount!");
            return false;
        }

        this.salaries.set(employeeId, newSalary);

        console.log("Employee Name: " + employee.employeeName);
        console.log("Updated Salary: " + newSalary);
        console.log("Salary updated successfully!");

        return true;

    }

    // ========================================
    // SEARCH EMPLOYEE
    // ========================================

    searchEmployee(employeeId: number): Employee | undefined {

        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );

        if (employee) {

            console.log("\nEmployee Found!");

            employee.displayDetails();

        } else {

            console.log("\nEmployee Not Found!");

        }

        return employee;

    }

    // ========================================
    // GET EMPLOYEE DETAILS USING INTERFACE
    // ========================================

    getEmployeeDetails(employeeId: number): EmployeeDetails | undefined {

        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );

        if (!employee) {
            return undefined;
        }

        return {
            employeeId: employee.employeeId,
            employeeName: employee.employeeName,
            email: employee.email,
            age: employee.age,
            department: employee.department
        };

    }

    // ========================================
    // REMOVE EMPLOYEE
    // ========================================

    removeEmployee(employeeId: number): boolean {

        const index = this.employees.findIndex(
            emp => emp.employeeId === employeeId
        );

        if (index === -1) {

            console.log("Employee not found!");
            return false;

        }

        this.employees.splice(index, 1);

        this.salaries.delete(employeeId);

        console.log("Employee removed successfully!");

        return true;

    }

}

// Default Export
export default EmployeeService;