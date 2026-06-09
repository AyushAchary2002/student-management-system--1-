import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-assignment7',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard">
      <h1>Assignment 7: Employee Dashboard</h1>
      
      <div class="dashboard-cards">
        <div class="card total-employees">
          <div class="card-icon">👥</div>
          <div class="card-content">
            <h3>Total Employees</h3>
            <p class="card-number">{{ employees.length }}</p>
          </div>
        </div>
        
        <div class="card active-employees">
          <div class="card-icon">✓</div>
          <div class="card-content">
            <h3>Active Employees</h3>
            <p class="card-number">{{ activeEmployeeCount }}</p>
          </div>
        </div>
        
        <div class="card departments">
          <div class="card-icon">🏢</div>
          <div class="card-content">
            <h3>Departments</h3>
            <p class="card-number">{{ uniqueDepartments }}</p>
          </div>
        </div>
        
        <div class="card average-salary">
          <div class="card-icon">💰</div>
          <div class="card-content">
            <h3>Average Salary</h3>
            <p class="card-number">\${{ averageSalary | number:'1.0-0' }}k</p>
          </div>
        </div>
      </div>

      <div class="search-section">
        <h2>Employee List</h2>
        <div class="search-box">
          <input 
            type="text" 
            [(ngModel)]="searchTerm" 
            placeholder="Search by employee name..."
            class="search-input"
          />
        </div>
      </div>

      <div class="table-section">
        <div *ngIf="filteredEmployees.length === 0" class="no-results">
          <p>No employees found matching "{{ searchTerm }}"</p>
        </div>
        
        <table *ngIf="filteredEmployees.length > 0" class="employees-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let employee of filteredEmployees" class="employee-row" [class.inactive]="employee.status === 'Inactive'">
              <td>{{ employee.id }}</td>
              <td>{{ employee.name }}</td>
              <td>{{ employee.department }}</td>
              <td>\${{ employee.salary }}k</td>
              <td>
                <span class="status-badge" [class.active]="employee.status === 'Active'" [class.inactive]="employee.status === 'Inactive'">
                  {{ employee.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }
    h1 {
      color: white;
      text-align: center;
      margin-bottom: 30px;
      font-size: 28px;
    }
    .dashboard-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }
    .card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 15px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }
    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
    }
    .card-icon {
      font-size: 40px;
      min-width: 50px;
      text-align: center;
    }
    .card-content {
      flex: 1;
    }
    .card-content h3 {
      margin: 0;
      color: #666;
      font-size: 14px;
      font-weight: 600;
    }
    .card-number {
      margin: 5px 0 0;
      font-size: 28px;
      font-weight: bold;
      color: #333;
    }
    .total-employees { border-left: 4px solid #667eea; }
    .active-employees { border-left: 4px solid #28a745; }
    .departments { border-left: 4px solid #ffc107; }
    .average-salary { border-left: 4px solid #17a2b8; }
    
    .search-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .search-section h2 {
      margin: 0 0 15px 0;
      color: #333;
    }
    .search-box {
      margin-bottom: 15px;
    }
    .search-input {
      width: 100%;
      padding: 12px;
      border: 2px solid #ddd;
      border-radius: 5px;
      font-size: 14px;
      box-sizing: border-box;
    }
    .search-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
    }
    .table-section {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .no-results {
      padding: 30px;
      text-align: center;
      color: #999;
    }
    .employees-table {
      width: 100%;
      border-collapse: collapse;
    }
    th {
      background-color: #667eea;
      color: white;
      padding: 12px;
      text-align: left;
      font-weight: bold;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #eee;
    }
    .employee-row:hover {
      background-color: #f9f9f9;
    }
    .employee-row.inactive {
      opacity: 0.7;
    }
    .status-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
    }
    .status-badge.active {
      background-color: #d4edda;
      color: #155724;
    }
    .status-badge.inactive {
      background-color: #f8d7da;
      color: #721c24;
    }
    @media (max-width: 768px) {
      .dashboard-cards {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 480px) {
      .dashboard-cards {
        grid-template-columns: 1fr;
      }
      .employees-table {
        font-size: 14px;
      }
      td, th {
        padding: 8px;
      }
    }
  `]
})
export class Assignment7Component implements OnInit {
  searchTerm = '';
  employees: Employee[] = [
    { id: 1, name: 'Alice Johnson', department: 'IT', salary: 50, status: 'Active' },
    { id: 2, name: 'Bob Smith', department: 'HR', salary: 45, status: 'Active' },
    { id: 3, name: 'Charlie Brown', department: 'Finance', salary: 55, status: 'Active' },
    { id: 4, name: 'Diana Prince', department: 'IT', salary: 60, status: 'Active' },
    { id: 5, name: 'Eve Davis', department: 'Marketing', salary: 48, status: 'Inactive' },
    { id: 6, name: 'Frank Miller', department: 'Finance', salary: 52, status: 'Active' },
    { id: 7, name: 'Grace Lee', department: 'IT', salary: 58, status: 'Active' },
    { id: 8, name: 'Henry Wilson', department: 'Sales', salary: 46, status: 'Active' }
  ];

  get filteredEmployees(): Employee[] {
    if (!this.searchTerm.trim()) {
      return this.employees;
    }
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get activeEmployeeCount(): number {
    return this.employees.filter(emp => emp.status === 'Active').length;
  }

  get uniqueDepartments(): number {
    return new Set(this.employees.map(emp => emp.department)).size;
  }

  get averageSalary(): number {
    if (this.employees.length === 0) return 0;
    const total = this.employees.reduce((sum, emp) => sum + emp.salary, 0);
    return total / this.employees.length;
  }

  ngOnInit(): void {
    console.log('Assignment 7: Employee Dashboard loaded');
  }
}
