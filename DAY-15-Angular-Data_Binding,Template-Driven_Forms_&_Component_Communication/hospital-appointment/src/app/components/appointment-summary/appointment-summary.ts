import { Component, Input } from '@angular/core';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-summary',
  standalone: true,
  templateUrl: './appointment-summary.html'
})
export class AppointmentSummaryComponent {
  @Input() appointments: Appointment[] = [];

  get totalCount(): number {
    return this.appointments.length;
  }

  get confirmedCount(): number {
    return this.appointments.filter((a) => a.status === 'Confirmed').length;
  }

  get cancelledCount(): number {
    return this.appointments.filter((a) => a.status === 'Cancelled').length;
  }
}
