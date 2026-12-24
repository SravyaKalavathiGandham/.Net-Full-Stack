import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/job-application.model';
import { SalaryFormatPipe } from '../../pipes/salary-format-pipe';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SalaryFormatPipe],
  templateUrl: './application-list.html'
})
export class ApplicationList implements OnInit {
  applications: JobApplication[] = [];
  searchControl = new FormControl('');
  roleFilterControl = new FormControl('');

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  constructor(private applicationService: ApplicationService) {}

  ngOnInit(): void {
    this.applications = this.applicationService.getAllApplications();
  }

  get filteredApplications(): JobApplication[] {
    const search = (this.searchControl.value || '').toLowerCase().trim();
    const role = this.roleFilterControl.value || '';

    return this.applications.filter(app => {
      const matchesName = app.personalInformation.fullName.toLowerCase().includes(search);
      const matchesRole = !role || app.professionalInformation.jobRole === role;
      return matchesName && matchesRole;
    });
  }

  deleteApplication(id: string): void {
    this.applicationService.deleteApplication(id);
    this.applications = this.applicationService.getAllApplications();
  }
}
