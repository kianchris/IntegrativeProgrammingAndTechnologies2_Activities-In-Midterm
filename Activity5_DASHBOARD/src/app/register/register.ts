import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  message = '';
  messageType: 'success' | 'error' = 'error';

  constructor(private router: Router) {}

  validatePassword(pass: string): boolean {
    const upper = /[A-Z]/;
    const lower = /[a-z]/;
    const number = /[0-9]/;

    return upper.test(pass) && lower.test(pass) && number.test(pass);
  }

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  register() {
    // Validation
    if (!this.username.trim()) {
      this.message = 'Username is required!';
      this.messageType = 'error';
      return;
    }

    if (!this.email.trim()) {
      this.message = 'Email is required!';
      this.messageType = 'error';
      return;
    }

    if (!this.validateEmail(this.email)) {
      this.message = 'Please enter a valid email!';
      this.messageType = 'error';
      return;
    }

    if (!this.password.trim()) {
      this.message = 'Password is required!';
      this.messageType = 'error';
      return;
    }

    if (!this.validatePassword(this.password)) {
      this.message = 'Password must contain uppercase, lowercase, and number!';
      this.messageType = 'error';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match!';
      this.messageType = 'error';
      return;
    }

    // Success
    this.message = 'Registration successful! Redirecting to login...';
    this.messageType = 'success';

    // Save user data to localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push({
      username: this.username,
      email: this.email,
      password: this.password
    });
    localStorage.setItem('users', JSON.stringify(users));

    // Redirect to login after 2 seconds
    setTimeout(() => {
      this.router.navigate(['/']);
    }, 2000);
  }

  goToLogin() {
    this.router.navigate(['/']);
  }
}
