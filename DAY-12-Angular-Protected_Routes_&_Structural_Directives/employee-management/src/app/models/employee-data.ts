import { Employee } from './employee.model';

export const EMPLOYEES: Employee[] = [

  {
    id: 1,
    name: 'Sravya',
    email: 'employee@gmail.com',
    department: 'Development',
    designation: 'Software Developer',
    phone: '9876543210',
    tasks: [
      {
        id: 1,
        title: 'Develop Login Page',
        description: 'Create a responsive login page using Angular.',
        status: 'Completed'
      },
      {
        id: 2,
        title: 'Implement Authentication',
        description: 'Implement authentication using LocalStorage.',
        status: 'In Progress'
      },
      {
        id: 3,
        title: 'Testing',
        description: 'Test the employee management application.',
        status: 'Pending'
      }
    ]
  },

  {
    id: 2,
    name: 'Rahul',
    email: 'rahul@gmail.com',
    department: 'Development',
    designation: 'Frontend Developer',
    phone: '9876543211',
    tasks: [
      {
        id: 1,
        title: 'Design Dashboard',
        description: 'Create the admin dashboard interface.',
        status: 'Completed'
      },
      {
        id: 2,
        title: 'Implement Navigation',
        description: 'Implement navigation links.',
        status: 'Pending'
      }
    ]
  },

  {
    id: 3,
    name: 'Priya',
    email: 'priya@gmail.com',
    department: 'Testing',
    designation: 'QA Engineer',
    phone: '9876543212',
    tasks: [
      {
        id: 1,
        title: 'Application Testing',
        description: 'Perform application testing.',
        status: 'In Progress'
      }
    ]
  },

  {
    id: 4,
    name: 'Arjun',
    email: 'arjun@gmail.com',
    department: 'HR',
    designation: 'HR Executive',
    phone: '9876543213',
    tasks: [
      {
        id: 1,
        title: 'Employee Records',
        description: 'Maintain employee records.',
        status: 'Completed'
      }
    ]
  },

  {
    id: 5,
    name: 'Sneha',
    email: 'sneha@gmail.com',
    department: 'Development',
    designation: 'Backend Developer',
    phone: '9876543214',
    tasks: [
      {
        id: 1,
        title: 'Develop APIs',
        description: 'Develop backend APIs for employee management.',
        status: 'Pending'
      }
    ]
  }

];