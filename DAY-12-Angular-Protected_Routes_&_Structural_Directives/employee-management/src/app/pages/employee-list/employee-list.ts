import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Employee } from '../../models/employee.model';
import { EMPLOYEES } from '../../models/employee-data';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees: Employee[] = EMPLOYEES;

}