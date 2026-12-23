import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment-card.html'
})
export class AppointmentCardComponent {
  @Input() appointment!: Appointment;
  @Output() cancel = new EventEmitter<number>();

  onCancel(): void {
    this.cancel.emit(this.appointment.id);
  }
}
