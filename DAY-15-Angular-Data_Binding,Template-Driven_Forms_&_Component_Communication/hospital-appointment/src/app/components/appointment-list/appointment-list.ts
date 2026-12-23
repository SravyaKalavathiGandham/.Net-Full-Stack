import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../../models/appointment.model';
import { DEPARTMENTS } from '../../data/hospital-data';
import { AppointmentCardComponent } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, AppointmentCardComponent],
  templateUrl: './appointment-list.html'
})
export class AppointmentListComponent {
  @Input() appointments: Appointment[] = [];
  @Output() cancelAppointment = new EventEmitter<number>();

  departments = DEPARTMENTS;
  searchQuery = '';
  selectedDepartment = '';

  get filteredAppointments(): Appointment[] {
    return this.appointments.filter((app) => {
      const matchesName = app.patientName
        .toLowerCase()
        .includes(this.searchQuery.trim().toLowerCase());
      const matchesDept =
        !this.selectedDepartment || app.department === this.selectedDepartment;
      return matchesName && matchesDept;
    });
  }

  onCancelForward(id: number): void {
    this.cancelAppointment.emit(id);
  }
}
