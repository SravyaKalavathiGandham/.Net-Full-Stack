export interface Appointment {
  id: number;
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other' | '';
  department: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  termsAccepted: boolean;
  status: 'Confirmed' | 'Cancelled';
}

export interface DepartmentData {
  name: string;
  doctors: string[];
}
