// ========================================
// EMPLOYEE MANAGEMENT APPLICATION
// MAIN FILE
// ========================================

// Import Employee Class (Default Import)
// Import Employee Types (Named Imports)
import Employee, {
    EmployeeRole,
    EmployeeStatus
} from "./models/Employee";

// Import Department Class (Named Import)
import { Department } from "./models/Department";

// Import Manager Class (Default Import)
import Manager from "./models/Manager";

// Import Employee Service (Named Import)
import { EmployeeService } from "./services/EmployeeService";

// ========================================
// APPLICATION START
// ========================================

console.log("\n");
console.log("========================================");
console.log("   EMPLOYEE MANAGEMENT APPLICATION");
console.log("========================================");

// ========================================
// CREATE DEPARTMENT
// ========================================

const department1 = new Department(
    101,
    "Computer Science",
    "Hyderabad"
);

department1.displayDepartment();

// ========================================
// CREATE EMPLOYEE SERVICE
// ========================================

const employeeService = new EmployeeService();

// ========================================
// CREATE EMPLOYEES
// ========================================

const employee1 = new Employee(
    1,
    "Kala",
    "kala@gmail.com",
    22,
    "Computer Science",
    "Developer",
    "Active",
    ["Java", "TypeScript", "SQL"],
    "Vijayawada",
    "Andhra Pradesh",
    "9876543210"
);

const employee2 = new Employee(
    2,
    "Sravya",
    "sravya@gmail.com",
    23,
    "Human Resources",
    "HR",
    "Active",
    ["Communication", "Management"],
    "Hyderabad",
    "Telangana"
);

// ========================================
// ADD EMPLOYEES
// ========================================

employeeService.addEmployee(employee1, 45000);

employeeService.addEmployee(employee2, 50000);

// ========================================
// DISPLAY ALL EMPLOYEES
// ========================================

employeeService.displayAllEmployees();

// ========================================
// SEARCH EMPLOYEE
// ========================================

employeeService.searchEmployee(1);

// ========================================
// UPDATE EMPLOYEE SALARY
// ========================================

employeeService.updateSalary(1, 60000);

// ========================================
// GET EMPLOYEE DETAILS
// ========================================

console.log("\n========== EMPLOYEE SUMMARY ==========");

const employeeDetails = employeeService.getEmployeeDetails(1);

if (employeeDetails) {

    console.log("Employee ID: " + employeeDetails.employeeId);
    console.log("Employee Name: " + employeeDetails.employeeName);
    console.log("Email: " + employeeDetails.email);
    console.log("Department: " + employeeDetails.department);

}

// ========================================
// CREATE MANAGER
// ========================================

const manager1 = new Manager(
    3,
    "Rahul",
    "rahul@gmail.com",
    35,
    "Software Development",
    ["Leadership", "Java", "Management"],
    "Bangalore",
    "Karnataka",
    10
);

// Display Manager Details
manager1.displayManagerDetails();

// ========================================
// REMOVE EMPLOYEE
// ========================================

employeeService.removeEmployee(2);

// ========================================
// DISPLAY FINAL EMPLOYEE LIST
// ========================================

employeeService.displayAllEmployees();

// ========================================
// INVALID EMPLOYEE VALIDATION TEST
// ========================================

console.log("\n========== INVALID EMPLOYEE TEST ==========");

const invalidEmployee = new Employee(
    0,
    "",
    "invalid-email",
    25,
    "Testing",
    "Tester",
    "Active",
    ["Manual Testing"],
    "Chennai",
    "Tamil Nadu"
);

employeeService.addEmployee(invalidEmployee, 30000);

// ========================================
// APPLICATION END
// ========================================

console.log("\n========================================");
console.log("EMPLOYEE MANAGEMENT APPLICATION COMPLETED");
console.log("========================================");