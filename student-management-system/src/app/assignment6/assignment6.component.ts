import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentManagementService, Student } from './student-management.service';

@Component({
  selector: 'app-assignment6',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [StudentManagementService],
  template: `
    <div class="container">
      <h1>Assignment 6: Student Management System (CRUD)</h1>
      
      <div class="content">
        <div class="form-section">
          <h2>{{ editingId ? 'Edit' : 'Add' }} Student</h2>
          <form (ngSubmit)="submitForm()">
            <div class="form-group">
              <label for="name">Name:</label>
              <input 
                type="text" 
                id="name" 
                [(ngModel)]="studentForm.name" 
                name="name" 
                placeholder="Enter student name"
                required
              />
            </div>
            <div class="form-group">
              <label for="email">Email:</label>
              <input 
                type="email" 
                id="email" 
                [(ngModel)]="studentForm.email" 
                name="email" 
                placeholder="Enter email"
                required
              />
            </div>
            <div class="form-group">
              <label for="course">Course:</label>
              <input 
                type="text" 
                id="course" 
                [(ngModel)]="studentForm.course" 
                name="course" 
                placeholder="Enter course"
                required
              />
            </div>
            <div class="button-group">
              <button type="submit" class="submit-btn">{{ editingId ? 'Update' : 'Add' }} Student</button>
              <button type="button" (click)="resetForm()" class="reset-btn" *ngIf="editingId">Cancel</button>
            </div>
          </form>
        </div>

        <div class="list-section">
          <h2>Students ({{ students.length }})</h2>
          <div *ngIf="students.length === 0" class="no-students">
            <p>No students added yet. Add a new student to get started.</p>
          </div>
          <div *ngIf="students.length > 0" class="table-wrapper">
            <table class="students-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let student of students" class="student-row">
                  <td>{{ student.id }}</td>
                  <td>{{ student.name }}</td>
                  <td>{{ student.email }}</td>
                  <td>{{ student.course }}</td>
                  <td class="actions">
                    <button (click)="editStudent(student)" class="edit-btn">Edit</button>
                    <button (click)="deleteStudent(student.id)" class="delete-btn">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 20px auto;
      padding: 20px;
    }
    h1 {
      color: #007bff;
      text-align: center;
      margin-bottom: 30px;
    }
    h2 {
      color: #333;
      border-bottom: 2px solid #007bff;
      padding-bottom: 10px;
    }
    .content {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 30px;
    }
    .form-section, .list-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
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
      box-sizing: border-box;
    }
    input:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
    }
    .button-group {
      display: flex;
      gap: 10px;
    }
    button {
      padding: 10px 15px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      transition: background-color 0.3s;
    }
    .submit-btn {
      background-color: #28a745;
      color: white;
      flex: 1;
    }
    .submit-btn:hover {
      background-color: #218838;
    }
    .reset-btn {
      background-color: #6c757d;
      color: white;
    }
    .reset-btn:hover {
      background-color: #5a6268;
    }
    .no-students {
      background: #fff3cd;
      border: 1px solid #ffc107;
      padding: 20px;
      border-radius: 5px;
      text-align: center;
      color: #856404;
    }
    .table-wrapper {
      overflow-x: auto;
    }
    .students-table {
      width: 100%;
      border-collapse: collapse;
    }
    th {
      background-color: #007bff;
      color: white;
      padding: 12px;
      text-align: left;
      font-weight: bold;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #ddd;
    }
    .student-row:hover {
      background-color: #f9f9f9;
    }
    .actions {
      display: flex;
      gap: 8px;
    }
    .edit-btn {
      background-color: #007bff;
      color: white;
      padding: 6px 12px;
      font-size: 12px;
    }
    .edit-btn:hover {
      background-color: #0056b3;
    }
    .delete-btn {
      background-color: #dc3545;
      color: white;
      padding: 6px 12px;
      font-size: 12px;
    }
    .delete-btn:hover {
      background-color: #c82333;
    }
    @media (max-width: 768px) {
      .content {
        grid-template-columns: 1fr;
      }
      .actions {
        flex-direction: column;
      }
    }
  `]
})
export class Assignment6Component implements OnInit {
  students: Student[] = [];
  studentForm = { name: '', email: '', course: '' };
  editingId: number | null = null;

  constructor(private service: StudentManagementService) {}

  ngOnInit(): void {
    this.service.students$.subscribe(students => {
      this.students = students;
    });
  }

  submitForm(): void {
    if (!this.studentForm.name || !this.studentForm.email || !this.studentForm.course) {
      alert('Please fill in all fields');
      return;
    }

    if (this.editingId) {
      this.service.updateStudent(this.editingId, this.studentForm);
    } else {
      this.service.addStudent(this.studentForm);
    }

    this.resetForm();
  }

  editStudent(student: Student): void {
    this.editingId = student.id;
    this.studentForm = {
      name: student.name,
      email: student.email,
      course: student.course
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.service.deleteStudent(id);
    }
  }

  resetForm(): void {
    this.studentForm = { name: '', email: '', course: '' };
    this.editingId = null;
  }
}
