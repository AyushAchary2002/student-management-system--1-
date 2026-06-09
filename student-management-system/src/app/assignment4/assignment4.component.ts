import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from './user.service';

@Component({
  selector: 'app-assignment4',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  providers: [UserService],
  template: `
    <div class="container">
      <h1>Assignment 4: User List Application</h1>
      
      <div *ngIf="loading" class="loading">
        <p>Loading users...</p>
      </div>

      <div *ngIf="error" class="error">
        <p>Error: {{ error }}</p>
      </div>

      <div *ngIf="!loading && users.length > 0" class="user-list">
        <h2>Users from JSONPlaceholder API ({{ users.length }})</h2>
        <table class="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Website</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users" class="user-row">
              <td>{{ user.id }}</td>
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td>
                <a [href]="'https://' + user.website" target="_blank" class="website-link">
                  {{ user.website }}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1000px;
      margin: 20px auto;
      padding: 20px;
    }
    h1 {
      color: #007bff;
      text-align: center;
    }
    h2 {
      color: #333;
      margin-top: 20px;
      margin-bottom: 15px;
    }
    .loading, .error {
      text-align: center;
      padding: 20px;
      border-radius: 5px;
      margin-top: 20px;
    }
    .loading {
      background: #d1ecf1;
      color: #0c5460;
      border: 1px solid #bee5eb;
    }
    .error {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
    .user-list {
      margin-top: 20px;
    }
    .users-table {
      width: 100%;
      border-collapse: collapse;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    th {
      background-color: #007bff;
      color: white;
      padding: 12px;
      text-align: left;
      font-weight: bold;
    }
    td {
      padding: 10px 12px;
      border-bottom: 1px solid #ddd;
    }
    .user-row:hover {
      background-color: #f5f5f5;
    }
    .website-link {
      color: #007bff;
      text-decoration: none;
    }
    .website-link:hover {
      text-decoration: underline;
    }
  `]
})
export class Assignment4Component implements OnInit {
  users: any[] = [];
  loading = true;
  error: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load users. Please try again.';
        this.loading = false;
        console.error('Error fetching users:', err);
      }
    });
  }
}
