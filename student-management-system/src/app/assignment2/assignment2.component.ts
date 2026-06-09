import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assignment2',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="container">
      <h1>Assignment 2: User Registration Form</h1>
      <div class="form-section">
        <h2>Registration Form</h2>
        <form>
          <div class="form-group">
            <label for="name">Name:</label>
            <input 
              type="text" 
              id="name" 
              [(ngModel)]="formData.name" 
              name="name" 
              placeholder="Enter your name"
            />
          </div>
          <div class="form-group">
            <label for="email">Email:</label>
            <input 
              type="email" 
              id="email" 
              [(ngModel)]="formData.email" 
              name="email" 
              placeholder="Enter your email"
            />
          </div>
          <div class="form-group">
            <label for="age">Age:</label>
            <input 
              type="number" 
              id="age" 
              [(ngModel)]="formData.age" 
              name="age" 
              placeholder="Enter your age"
            />
          </div>
          <div class="form-group">
            <label for="course">Course:</label>
            <input 
              type="text" 
              id="course" 
              [(ngModel)]="formData.course" 
              name="course" 
              placeholder="Enter your course"
            />
          </div>
        </form>
      </div>
      
      <div class="display-section" *ngIf="formData.name || formData.email || formData.age || formData.course">
        <h2>Entered Data:</h2>
        <div class="data-display">
          <p><strong>Name:</strong> {{ formData.name || 'N/A' }}</p>
          <p><strong>Email:</strong> {{ formData.email || 'N/A' }}</p>
          <p><strong>Age:</strong> {{ formData.age || 'N/A' }}</p>
          <p><strong>Course:</strong> {{ formData.course || 'N/A' }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 20px auto;
      padding: 20px;
    }
    h1 {
      color: #007bff;
      text-align: center;
    }
    h2 {
      margin-top: 20px;
      border-bottom: 2px solid #007bff;
      padding-bottom: 10px;
    }
    .form-group {
      margin-bottom: 15px;
    }
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
      color: #333;
    }
    input {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 14px;
      box-sizing: border-box;
    }
    input:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
    }
    .display-section {
      margin-top: 30px;
      background: #f9f9f9;
      padding: 15px;
      border-radius: 5px;
      border-left: 4px solid #28a745;
    }
    .data-display {
      background: white;
      padding: 10px;
      border-radius: 3px;
    }
    .data-display p {
      margin: 8px 0;
    }
  `]
})
export class Assignment2Component {
  formData = {
    name: '',
    email: '',
    age: '',
    course: ''
  };
}
