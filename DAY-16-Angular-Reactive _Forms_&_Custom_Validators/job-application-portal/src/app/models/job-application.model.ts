export interface Skill {
  skillName: string;
  proficiencyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Project {
  projectTitle: string;
  technologiesUsed: string;
  projectDescription: string;
  githubUrl?: string;
}

export interface PersonalInformation {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  city: string;
  pinCode: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  collegeName: string;
  graduationYear: number;
  percentage: number;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: 'Fresher' | 'Experienced';
  yearsOfExperience?: number | null;
  previousCompany?: string | null;
  expectedSalary: number;
  preferredLocation: string;
  noticePeriod?: string | null;
}

export interface AccountInformation {
  username: string;
  termsAccepted: boolean;
}

export interface JobApplication {
  id: string;
  submittedAt: Date;
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  accountInformation: AccountInformation;
  skills: Skill[];
  projects: Project[];
}
