import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Appointment } from '../../models/appointment.model';
import { DEPARTMENTS, TIME_SLOTS } from '../../data/hospital-data';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.html'
})
export class AppointmentFormComponent {
  @Output() appointmentCreated = new EventEmitter<Omit<Appointment, 'id' | 'status'>>();

  // References for @ViewChild actions from parent
  @ViewChild('appointmentForm') appointmentForm!: NgForm;
  @ViewChild('patientNameInput') patientNameInput!: ElementRef<HTMLInputElement>;

  departments = DEPARTMENTS;
  timeSlots = TIME_SLOTS;
  availableDoctors: string[] = [];

  // Minimum selectable date = today (YYYY-MM-DD)
  todayDate: string = new Date().toISOString().split('T')[0];

  formModel = this.getEmptyModel();

  private getEmptyModel(): Omit<Appointment, 'id' | 'status'> {
    return {
      patientName: '',
      email: '',
      phone: '',
      age: null as unknown as number,
      gender: '',
      department: '',
      doctorName: '',
      date: '',
      time: '',
      reason: '',
      termsAccepted: false
    };
  }

  onDepartmentChange(departmentName: string): void {
    const dept = this.departments.find((d) => d.name === departmentName);
    this.availableDoctors = dept ? dept.doctors : [];
    this.formModel.doctorName = '';
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    // Emit a copy of the valid appointment data to the parent
    this.appointmentCreated.emit({ ...this.formModel });
    this.resetAppointmentForm();
  }

  // Public method called by Parent using @ViewChild
  public resetAppointmentForm(): void {
    this.formModel = this.getEmptyModel();
    this.availableDoctors = [];
    if (this.appointmentForm) {
      this.appointmentForm.resetForm(this.getEmptyModel());
    }
  }

  // Public method called by Parent using @ViewChild
  public focusPatientName(): void {
    if (this.patientNameInput) {
      this.patientNameInput.nativeElement.focus();
      this.patientNameInput.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }
}
