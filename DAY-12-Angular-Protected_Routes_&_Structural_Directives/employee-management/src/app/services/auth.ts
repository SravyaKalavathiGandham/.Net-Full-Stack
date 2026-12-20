import { Injectable } from '@angular/core';
import { AuthUser, Role } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private storageKey = 'loggedInUser';

  // Static login credentials
  private users = [
    {
      name: 'Admin',
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN' as Role
    },
    {
      name: 'Sravya',
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE' as Role
    }
  ];

  // Login functionality
  login(email: string, password: string): boolean {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {

      const loggedInUser: AuthUser = {
        name: user.name,
        email: user.email,
        role: user.role
      };

      localStorage.setItem(
        this.storageKey,
        JSON.stringify(loggedInUser)
      );

      return true;
    }

    return false;
  }

  // Get currently logged-in user
  getCurrentUser(): AuthUser | null {

    const user = localStorage.getItem(this.storageKey);

    return user ? JSON.parse(user) as AuthUser : null;
  }

  // Check whether user is logged in
  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  // Get logged-in user's role
  getUserRole(): Role | null {
    return this.getCurrentUser()?.role ?? null;
  }

  // Logout functionality
  logout(): void {
    localStorage.removeItem(this.storageKey);
  }
}