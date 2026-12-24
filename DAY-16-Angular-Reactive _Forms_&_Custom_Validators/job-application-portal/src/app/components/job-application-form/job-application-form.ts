import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { ApplicationService } from '../../services/application';
import {
  duplicateSkillValidator,
  emailDomainValidator,
  minimumAgeValidator,
  nameValidator,
  optionalUrlValidator,
  passwordMatchValidator,
  passwordStrengthValidator,
  usernameValidator
} from '../../validators/custom-validators';

@Component({
  selector: 'app-job-application-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './job-application-form.html'
})
export class JobApplicationForm implements OnInit {
  applicationForm!: FormGroup;
  currentYear = new Date().getFullYear();
  submittedSuccess = false;
  submittedAppId = '';
  rawValuePreview: any = null;

  qualifications = ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'];
  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];
  proficiencyLevels = ['Beginner', 'Intermediate', 'Advanced'];

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.setupConditionalValidation();
  }

  private initForm(): void {
    this.applicationForm = this.fb.group({
      personalInformation: this.fb.group({
        fullName: new FormControl('', [
          Validators.required,
          Validators.minLength(3),
          nameValidator()
        ]),
        email: ['', [
          Validators.required,
          Validators.email,
          emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])
        ]],
        phoneNumber: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]],
        dateOfBirth: ['', [
          Validators.required,
          minimumAgeValidator(18)
        ]],
        gender: ['', Validators.required],
        address: ['', [
          Validators.required,
          Validators.minLength(10)
        ]],
        city: ['', Validators.required],
        pinCode: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{6}$/)
        ]]
      }),

      educationalInformation: this.fb.group({
        qualification: ['', Validators.required],
        specialization: ['', Validators.required],
        collegeName: ['', Validators.required],
        graduationYear: ['', [
          Validators.required,
          Validators.max(this.currentYear)
        ]],
        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]
      }),

      professionalInformation: this.fb.group({
        jobRole: ['', Validators.required],
        experienceType: ['Fresher', Validators.required],
        yearsOfExperience: [null],
        previousCompany: [''],
        expectedSalary: ['', [
          Validators.required,
          Validators.min(15000)
        ]],
        preferredLocation: ['', Validators.required],
        noticePeriod: ['']
      }),

      accountInformation: this.fb.group(
        {
          username: ['', [
            Validators.required,
            Validators.minLength(5),
            Validators.maxLength(25),
            usernameValidator()
          ]],
          password: ['', [
            Validators.required,
            Validators.minLength(6),
            passwordStrengthValidator()
          ]],
          confirmPassword: ['', Validators.required],
          termsAccepted: [false, Validators.requiredTrue]
        },
        { validators: passwordMatchValidator() }
      ),

      skills: this.fb.array([this.createSkillGroup()], duplicateSkillValidator()),
      projects: this.fb.array([this.createProjectGroup()])
    });
  }

  // Task 5: Conditional Validation using valueChanges, setValidators, clearValidators, updateValueAndValidity
  private setupConditionalValidation(): void {
    const expTypeControl = this.professionalInfo.get('experienceType');
    const yearsControl = this.professionalInfo.get('yearsOfExperience');
    const companyControl = this.professionalInfo.get('previousCompany');
    const noticeControl = this.professionalInfo.get('noticePeriod');

    expTypeControl?.valueChanges.subscribe((type: string) => {
      if (type === 'Experienced') {
        yearsControl?.setValidators([Validators.required, Validators.min(1)]);
        companyControl?.setValidators([Validators.required]);
        noticeControl?.setValidators([Validators.required]);
      } else {
        yearsControl?.clearValidators();
        companyControl?.clearValidators();
        noticeControl?.clearValidators();
        yearsControl?.setValue(null);
        companyControl?.setValue('');
        noticeControl?.setValue('');
      }
      yearsControl?.updateValueAndValidity();
      companyControl?.updateValueAndValidity();
      noticeControl?.updateValueAndValidity();
    });
  }

  // Convenience Getters for Nested FormGroups & FormArrays
  get personalInfo(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }
  get educationalInfo(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }
  get professionalInfo(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }
  get accountInfo(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }
  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }
  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  get isExperienced(): boolean {
    return this.professionalInfo.get('experienceType')?.value === 'Experienced';
  }

  // Dynamic Skills Methods
  createSkillGroup(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiencyLevel: ['Beginner', Validators.required]
    });
  }

  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkillGroup());
    }
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  // Dynamic Projects Methods
  createProjectGroup(): FormGroup {
    return this.fb.group({
      projectTitle: ['', Validators.required],
      technologiesUsed: ['', Validators.required],
      projectDescription: ['', [Validators.required, Validators.minLength(20)]],
      githubUrl: ['', optionalUrlValidator()]
    });
  }

  addProject(): void {
    this.projects.push(this.createProjectGroup());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  // Helper for Bootstrap validation classes
  isInvalid(controlPath: string): boolean {
    const control = this.applicationForm.get(controlPath);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  isValid(controlPath: string): boolean {
    const control = this.applicationForm.get(controlPath);
    return !!(control && control.valid && (control.touched || control.dirty));
  }

  // Task 6: Reactive Forms Methods Demonstration
  loadSampleData(): void {
    // Ensure arrays match length for setValue()
    while (this.skills.length > 1) this.skills.removeAt(0);
    while (this.projects.length > 1) this.projects.removeAt(0);

    this.applicationForm.setValue({
      personalInformation: {
        fullName: 'Sravya Gandham',
        email: 'sravya.dev@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2004-08-01',
        gender: 'Female',
        address: '12-34 MG Road, Near Central Park',
        city: 'Vijayawada',
        pinCode: '520001'
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'SRGEC Gudlavalleru',
        graduationYear: 2026,
        percentage: 88.5
      },
      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: 45000,
        preferredLocation: 'Hyderabad',
        noticePeriod: ''
      },
      accountInformation: {
        username: 'sravya_dev01',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        termsAccepted: true
      },
      skills: [
        { skillName: 'Angular', proficiencyLevel: 'Advanced' }
      ],
      projects: [
        {
          projectTitle: 'Smart Campus Tracker',
          technologiesUsed: 'Angular, Node.js, MongoDB',
          projectDescription: 'A full-stack campus grievance and incident tracking portal with JWT auth.',
          githubUrl: 'https://github.com/example/smart-campus'
        }
      ]
    });
  }

  patchPersonalInfo(): void {
    this.personalInfo.patchValue({
      city: 'Bengaluru',
      phoneNumber: '9988776655'
    });
  }

  showRawValue(): void {
    this.rawValuePreview = this.applicationForm.getRawValue();
  }

  resetForm(): void {
    this.applicationForm.reset({
      professionalInformation: { experienceType: 'Fresher' }
    });
    while (this.skills.length > 1) this.skills.removeAt(1);
    while (this.projects.length > 1) this.projects.removeAt(1);
    this.submittedSuccess = false;
    this.rawValuePreview = null;
  }

  onSubmit(): void {
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    const saved = this.applicationService.addApplication(this.applicationForm.getRawValue());
    this.submittedAppId = saved.id;
    this.submittedSuccess = true;
    this.resetForm();
    this.submittedSuccess = true;
  }

  goToApplications(): void {
    this.router.navigate(['/applications']);
  }
}
