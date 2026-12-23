import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Appointment } from '../../models/appointment.model';
import { AppointmentFormComponent } from '../appointment-form/appointment-form';
import { AppointmentListComponent } from '../appointment-list/appointment-list';
import { AppointmentSummaryComponent } from '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    CommonModule,
    AppointmentFormComponent,
    AppointmentListComponent,
    AppointmentSummaryComponent
  ],
  templateUrl: './appointments.html'
})
export class AppointmentsComponent {
  @ViewChild(AppointmentFormComponent)
  appointmentFormComp!: AppointmentFormComponent;

  nextId = 1002;
  appointments: Appointment[] = [
    {
      id: 1001,
      patientName: 'Ramesh Babu',
      email: 'ramesh@example.com',
      phone: '9876543210',
      age: 42,
      gender: 'Male',
      department: 'Cardiology',
      doctorName: 'Dr. Rajesh Rao',
      date: new Date().toISOString().split('T')[0],
      time: '10:00 AM',
      reason: 'Routine heart checkup and ECG review.',
      termsAccepted: true,
      status: 'Confirmed'
    }
  ];

  addAppointment(newData: Omit<Appointment, 'id' | 'status'>): void {
    const newAppointment: Appointment = {
      ...newData,
      id: this.nextId++,
      status: 'Confirmed'
    };
    this.appointments = [newAppointment, ...this.appointments];
  }

  cancelAppointment(id: number): void {
    this.appointments = this.appointments.map((appt) =>
      appt.id === id ? { ...appt, status: 'Cancelled' } : appt
    );
  }

  // @ViewChild parent controls
  clearFormFromParent(): void {
    this.appointmentFormComp.resetAppointmentForm();
  }

  focusNameFromParent(): void {
    this.appointmentFormComp.focusPatientName();
  }
}

