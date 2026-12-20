import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';

  errorMessage: string = '';

  constructor(
    private authService: Auth,
    private router: Router
  ) {}

  login(): void {

    // Clear previous error message
    this.errorMessage = '';

    // Validate login credentials
    const success = this.authService.login(
      this.email,
      this.password
    );

    if (success) {

      // Get logged-in user's role
      const role = this.authService.getUserRole();

      // Redirect based on role
      if (role === 'ADMIN') {

        this.router.navigate(['/admin/dashboard']);

      } else if (role === 'EMPLOYEE') {

        this.router.navigate(['/employee/dashboard']);

      }

    } else {

      // Display error message
      this.errorMessage = 'Invalid email or password! Please try again.';

    }
  }
}