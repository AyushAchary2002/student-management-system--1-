import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer>
      <p>&copy; 2026 Student Portal</p>
    </footer>
  `,
  styles: [`
    footer {
      background: #333;
      color: white;
      padding: 15px;
      text-align: center;
      margin-top: auto;
      border-top: 2px solid #555;
    }
    p {
      margin: 0;
    }
  `]
})
export class FooterComponent {}
