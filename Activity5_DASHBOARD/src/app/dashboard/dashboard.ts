import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  username = '';
  users: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    // Check if user is logged in
    const loggedInUser = sessionStorage.getItem('loggedInUser') || localStorage.getItem('loggedInUser');
    
    if (!loggedInUser) {
      // Redirect to login if not authenticated
      this.router.navigate(['/']);
      return;
    }
    
    this.username = loggedInUser;
    
    // Load users from localStorage
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
  }

  logout() {
    sessionStorage.removeItem('loggedInUser');
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/']);
  }

  deleteUser(index: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users.splice(index, 1);
      localStorage.setItem('users', JSON.stringify(this.users));
    }
  }

  getTotalUsers(): number {
    return this.users.length;
  }

  refreshUsers() {
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
  }
}
