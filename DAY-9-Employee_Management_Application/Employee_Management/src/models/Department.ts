// ========================================
// DEPARTMENT CLASS
// ========================================

// Department Interface
export interface DepartmentDetails {
    departmentId: number;
    departmentName: string;
    location: string;
}

// Department Class
export class Department {

    departmentId: number;

    departmentName: string;

    location: string;

    // Constructor
    constructor(
        departmentId: number,
        departmentName: string,
        location: string
    ) {

        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.location = location;

    }

    // Display Department Details
    displayDepartment(): void {

        console.log("\n========== DEPARTMENT DETAILS ==========");

        console.log("Department ID: " + this.departmentId);
        console.log("Department Name: " + this.departmentName);
        console.log("Location: " + this.location);

    }

}

