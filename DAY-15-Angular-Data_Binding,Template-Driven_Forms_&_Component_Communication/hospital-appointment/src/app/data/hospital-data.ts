import { DepartmentData } from '../models/appointment.model';

export const HOSPITAL_INFO = {
  name: 'CityCare Multispeciality Hospital',
  tagline: 'Compassionate Care, Advanced Medicine',
  description:
    'CityCare Multispeciality Hospital offers 24/7 emergency services, experienced specialists across 5 major departments, and seamless digital appointment booking.',
  phone: '+91 98765 43210',
  email: 'support@citycarehospital.com',
  address: '123 Health Avenue, Vijayawada, Andhra Pradesh',
  imageUrl:
    'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80'
};

export const DEPARTMENTS: DepartmentData[] = [
  {
    name: 'General Medicine',
    doctors: ['Dr. Anil Sharma', 'Dr. Priya Nair', 'Dr. Suresh Reddy']
  },
  {
    name: 'Cardiology',
    doctors: ['Dr. Rajesh Rao', 'Dr. Meera Iyer', 'Dr. Vikram Verma']
  },
  {
    name: 'Dermatology',
    doctors: ['Dr. Kavitha Menon', 'Dr. Arjun Kapoor', 'Dr. Sneha Patel']
  },
  {
    name: 'Orthopedics',
    doctors: ['Dr. Karthik Kumar', 'Dr. Deepa Joshi', 'Dr. Rohan Das']
  },
  {
    name: 'Neurology',
    doctors: ['Dr. Lakshmi Prasad', 'Dr. Nikhil Jain', 'Dr. Ananya Sen']
  }
];

export const TIME_SLOTS: string[] = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM'
];
