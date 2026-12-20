export type Role = 'ADMIN' | 'EMPLOYEE';

export interface AuthUser {
  name: string;
  email: string;
  role: Role;
}

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
  tasks: Task[];
}