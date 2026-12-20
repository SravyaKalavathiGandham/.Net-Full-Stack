import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Auth } from '../../services/auth';
import { EMPLOYEES } from '../../models/employee-data';
import { EmployeeList } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, EmployeeList],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  adminName: string = '';

  employees = EMPLOYEES;

  constructor(private authService: Auth) {

    const user = this.authService.getCurrentUser();

    if (user) {
      this.adminName = user.name;
    }

  }
}