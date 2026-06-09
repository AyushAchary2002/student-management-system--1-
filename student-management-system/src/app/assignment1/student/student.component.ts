import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <div class="student-container">
      <h2>Student Information</h2>
      <div class="student-info">
        <p><strong>Name:</strong> {{ student.name }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
        <p><strong>Course:</strong> {{ student.course }}</p>
        <p><strong>Mobile Number:</strong> {{ student.mobileNumber }}</p>
      </div>
    </div>
  `,
  styles: [`
    .student-container {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
      margin: 20px 0;
    }
    .student-info {
      background: white;
      padding: 15px;
      border-radius: 5px;
      border-left: 4px solid #007bff;
    }
    p {
      margin: 10px 0;
    }
  `]
})
export class StudentComponent {
  student = {
    name: 'Silly Joe',
    email: 'sillyjoe@gmail.com',
    course: 'Angular',
    mobileNumber: '9876543210'
  };
}
