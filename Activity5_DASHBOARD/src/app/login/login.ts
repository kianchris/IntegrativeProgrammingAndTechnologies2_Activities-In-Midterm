import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  username = '';
  password = '';
  message = '';

  constructor(private router: Router) {}

  validatePassword(pass: string): boolean {
    const upper = /[A-Z]/;
    const lower = /[a-z]/;
    const number = /[0-9]/;

    return upper.test(pass) && lower.test(pass) && number.test(pass);
  }

  login() {
    if (!this.username.trim()) {
      this.message = "Username is required!";
      return;
    }

    if (!this.validatePassword(this.password)) {
      this.message = "Password must contain uppercase, lowercase, and number!";
      return;
    }

    // Check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.username === this.username && u.password === this.password);

    if (user) {
      this.message = "Welcome, " + this.username + "!";
      sessionStorage.setItem('loggedInUser', this.username);
      localStorage.setItem('loggedInUser', this.username);

      // Redirect to dashboard after 1 second
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1000);
    } else {
      this.message = "Invalid username or password!";
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

}
