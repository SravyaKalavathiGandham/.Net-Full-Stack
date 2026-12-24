import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/job-application.model';
import { SalaryFormatPipe } from '../../pipes/salary-format-pipe';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [CommonModule, RouterLink, SalaryFormatPipe],
  templateUrl: './application-details.html'
})
export class ApplicationDetails implements OnInit {
  application?: JobApplication;

  constructor(
    private route: ActivatedRoute,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.application = this.applicationService.getApplicationById(id);
    }
  }
}
