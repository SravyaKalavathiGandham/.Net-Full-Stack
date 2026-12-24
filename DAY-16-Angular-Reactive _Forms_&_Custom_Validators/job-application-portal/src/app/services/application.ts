import { Injectable } from '@angular/core';
import { JobApplication } from '../models/job-application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private applications: JobApplication[] = [];

  addApplication(rawData: any): JobApplication {
    // Exclude password and confirmPassword before storing
    const { password, confirmPassword, ...safeAccountInfo } = rawData.accountInformation;

    const newApplication: JobApplication = {
      id: 'APP-' + Date.now().toString().slice(-6) + '-' + Math.floor(Math.random() * 1000),
      submittedAt: new Date(),
      personalInformation: { ...rawData.personalInformation },
      educationalInformation: { ...rawData.educationalInformation },
      professionalInformation: { ...rawData.professionalInformation },
      accountInformation: safeAccountInfo,
      skills: [...rawData.skills],
      projects: [...rawData.projects]
    };

    this.applications.push(newApplication);
    return newApplication;
  }

  getAllApplications(): JobApplication[] {
    return this.applications;
  }

  getApplicationById(id: string): JobApplication | undefined {
    return this.applications.find(app => app.id === id);
  }

  deleteApplication(id: string): void {
    this.applications = this.applications.filter(app => app.id !== id);
  }
}
