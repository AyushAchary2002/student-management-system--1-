import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header>
      <h1>Student Management System</h1>
    </header>
  `,
  styles: [`
    header {
      background: #007bff;
      color: white;
      padding: 20px;
      text-align: center;
      border-bottom: 3px solid #0056b3;
    }
    h1 {
      margin: 0;
    }
  `]
})
export class HeaderComponent {}
