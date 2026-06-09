import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assignment3',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Assignment 3: Employee Directory</h1>
      
      <div class="controls">
        <button (click)="addEmployee()" class="add-btn">Add Test Employee</button>
        <button (click)="clearEmployees()" class="clear-btn">Clear All</button>
      </div>

      <div class="employee-list">
        <div *ngIf="employees.length === 0" class="no-employees">
          <p>No Employees Available</p>
        </div>
        
        <div *ngIf="employees.length > 0" class="list">
          <h2>Employee List ({{ employees.length }})</h2>
          <ul>
            <li *ngFor="let employee of employees" class="employee-item">
              <div class="emp-name">{{ employee.id }}. {{ employee.name }}</div>
              <div class="emp-details">
                <span><strong>Email:</strong> {{ employee.email }}</span>
                <span><strong>Department:</strong> {{ employee.department }}</span>
                <span><strong>Salary:</strong> \${{ employee.salary }}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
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
    }
    .controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      justify-content: center;
    }
    button {
      padding: 10px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      transition: background-color 0.3s;
    }
    .add-btn {
      background-color: #28a745;
      color: white;
    }
    .add-btn:hover {
      background-color: #218838;
    }
    .clear-btn {
      background-color: #dc3545;
      color: white;
    }
    .clear-btn:hover {
      background-color: #c82333;
    }
    .no-employees {
      background: #fff3cd;
      border: 1px solid #ffc107;
      padding: 30px;
      text-align: center;
      border-radius: 5px;
      margin-top: 20px;
    }
    .no-employees p {
      font-size: 18px;
      color: #856404;
      margin: 0;
    }
    .list {
      margin-top: 20px;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    .employee-item {
      background: white;
      border: 1px solid #ddd;
      border-radius: 5px;
      padding: 15px;
      margin-bottom: 10px;
      transition: box-shadow 0.3s;
    }
    .employee-item:hover {
      box-shadow: 0 2px 8px rgba(0, 123, 255, 0.2);
    }
    .emp-name {
      font-weight: bold;
      font-size: 16px;
      color: #007bff;
      margin-bottom: 10px;
    }
    .emp-details {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      font-size: 14px;
      color: #555;
    }
    .emp-details span {
      display: flex;
      gap: 5px;
    }
  `]
})
export class Assignment3Component {
  employees = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', department: 'IT', salary: 50000 },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', department: 'HR', salary: 45000 },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', department: 'Finance', salary: 55000 }
  ];

  addEmployee(): void {
    const newId = this.employees.length + 1;
    this.employees.push({
      id: newId,
      name: `Employee ${newId}`,
      email: `employee${newId}@example.com`,
      department: 'Sales',
      salary: 48000
    });
  }

  clearEmployees(): void {
    this.employees = [];
  }
}
