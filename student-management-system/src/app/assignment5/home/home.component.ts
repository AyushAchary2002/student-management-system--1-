import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="page-content">
      <h2>Home</h2>
      <p>Welcome to our Online Learning Portal!</p>
      <p>We provide comprehensive courses on various technologies including Angular, React, Vue.js, and more.</p>
      <div class="features">
        <div class="feature-item">
          <h3>Expert Instructors</h3>
          <p>Learn from industry experts with years of experience.</p>
        </div>
        <div class="feature-item">
          <h3>Flexible Learning</h3>
          <p>Study at your own pace with lifetime access to course materials.</p>
        </div>
        <div class="feature-item">
          <h3>Certificates</h3>
          <p>Get certified upon course completion to boost your career.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-content {
      padding: 20px;
    }
    h2 {
      color: #007bff;
    }
    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }
    .feature-item {
      background: #f9f9f9;
      padding: 15px;
      border-radius: 5px;
      border-left: 4px solid #007bff;
    }
    .feature-item h3 {
      margin-top: 0;
      color: #007bff;
    }
  `]
})
export class HomeComponent {}
