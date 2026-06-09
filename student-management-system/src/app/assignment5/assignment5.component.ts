import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assignment5',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterLinkActive, CommonModule],
  template: `
    <div class="learning-portal">
      <nav class="portal-nav">
        <div class="nav-brand">Online Learning Portal</div>
        <ul class="nav-links">
          <li><a routerLink="/assignment5/home" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a></li>
          <li><a routerLink="/assignment5/courses" routerLinkActive="active">Courses</a></li>
          <li><a routerLink="/assignment5/about" routerLinkActive="active">About</a></li>
          <li><a routerLink="/assignment5/contact" routerLinkActive="active">Contact</a></li>
        </ul>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .learning-portal {
      min-height: 100vh;
      background: #f5f5f5;
    }
    .portal-nav {
      background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      flex-wrap: wrap;
    }
    .nav-brand {
      color: white;
      font-size: 20px;
      font-weight: bold;
    }
    .nav-links {
      list-style: none;
      display: flex;
      gap: 20px;
      margin: 0;
      padding: 0;
    }
    .nav-links a {
      color: white;
      text-decoration: none;
      font-weight: 500;
      padding: 5px 10px;
      border-radius: 5px;
      transition: background-color 0.3s;
    }
    .nav-links a:hover {
      background-color: rgba(255, 255, 255, 0.2);
    }
    .nav-links a.active {
      background-color: rgba(255, 255, 255, 0.3);
      border-bottom: 2px solid white;
    }
    @media (max-width: 600px) {
      .portal-nav {
        flex-direction: column;
        gap: 10px;
      }
      .nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
      }
    }
  `]
})
export class Assignment5Component {}
