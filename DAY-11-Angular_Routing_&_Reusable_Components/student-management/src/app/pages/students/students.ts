import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { StudentCard } from '../../components/student-card/student-card';
import { Student } from '../../models/student';
import { STUDENTS } from '../../data/students';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCard, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  students: Student[] = STUDENTS;

  filteredStudents: Student[] = STUDENTS;

  selectedDepartment: string = '';

  constructor(private route: ActivatedRoute) {

    this.route.queryParamMap.subscribe(params => {

      this.selectedDepartment = params.get('department') || '';

      if (this.selectedDepartment) {

        this.filteredStudents = this.students.filter(
          student =>
            student.department.toLowerCase() ===
            this.selectedDepartment.toLowerCase()
        );

      } else {

        this.filteredStudents = this.students;

      }

    });

  }

}