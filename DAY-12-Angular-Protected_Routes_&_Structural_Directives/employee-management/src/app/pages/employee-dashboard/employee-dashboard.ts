import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Auth } from '../../services/auth';
import { Employee } from '../../models/employee.model';
import { EMPLOYEES } from '../../models/employee-data';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  employee: Employee | undefined;

  constructor(private authService: Auth) {

    const user = this.authService.getCurrentUser();

    if (user) {

      // Find employee using logged-in email
      this.employee = EMPLOYEES.find(
        emp => emp.email === user.email
      );

    }

  }
}