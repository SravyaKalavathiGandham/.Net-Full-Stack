import { AbstractControl, FormArray, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';

// 1. Name Validator
export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;
    if (!value) return null;

    if (value.trim().length === 0) {
      return { invalidName: 'Name must contain only alphabetic characters and spaces.' };
    }
    const regex = /^[A-Za-z ]+$/;
    return regex.test(value)
      ? null
      : { invalidName: 'Name must contain only alphabetic characters and spaces.' };
  };
}

// 2. Parameterized Email Domain Validator
export function emailDomainValidator(allowedDomains: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const email = control.value as string;
    if (!email || !email.includes('@')) return null;

    const domain = email.split('@')[1]?.toLowerCase();
    return allowedDomains.includes(domain)
      ? null
      : { invalidEmailDomain: 'Please enter an email with an allowed domain.' };
  };
}

// 3. Password Strength Validator (returns individual flags for each missing requirement)
export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;
    if (!value) return null;

    const errors: ValidationErrors = {};
    if (value.length < 6) errors['minLength'] = true;
    if (!/[A-Z]/.test(value)) errors['missingUppercase'] = true;
    if (!/[a-z]/.test(value)) errors['missingLowercase'] = true;
    if (!/[0-9]/.test(value)) errors['missingNumber'] = true;
    if (!/[!@#$%^&*(),.?":{}|<>_\-\\[\]\/+=;`~]/.test(value)) errors['missingSpecialChar'] = true;
    if (/\s/.test(value)) errors['hasWhitespace'] = true;

    return Object.keys(errors).length > 0 ? { passwordStrength: errors } : null;
  };
}

// 4. FormGroup-level Confirm Password Validator
export function passwordMatchValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;

    if (!password || !confirmPassword) return null;
    return password === confirmPassword
      ? null
      : { passwordMismatch: 'Password and Confirm Password do not match.' };
  };
}

// 5. Parameterized Minimum Age Validator
export function minimumAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const dob = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dob > today) {
      return { futureDate: 'Date of birth cannot be in the future.' };
    }

    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    return age >= minAge
      ? null
      : { minimumAge: `Applicant must be at least ${minAge} years old.` };
  };
}

// 6. Username Validator
export function usernameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;
    if (!value) return null;

    const regex = /^[A-Za-z][A-Za-z0-9_]*$/;
    return regex.test(value)
      ? null
      : { invalidUsername: 'Username must start with a letter and contain only letters, numbers, and underscores.' };
  };
}

// Bonus: Duplicate Skill Validator (for FormArray)
export function duplicateSkillValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const formArray = control as FormArray;
    if (!formArray || !formArray.controls) return null;

    const seen = new Set<string>();
    for (const grp of formArray.controls) {
      const name = (grp as FormGroup).get('skillName')?.value?.trim().toLowerCase();
      if (name) {
        if (seen.has(name)) {
          return { duplicateSkill: 'Duplicate skill names are not allowed.' };
        }
        seen.add(name);
      }
    }
    return null;
  };
}

// Bonus: Optional URL Validator (for GitHub Repo)
export function optionalUrlValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;
    if (!value || value.trim() === '') return null;

    const urlPattern = /^(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/i;
    return urlPattern.test(value.trim())
      ? null
      : { invalidUrl: 'Please enter a valid GitHub repository URL.' };
  };
}
