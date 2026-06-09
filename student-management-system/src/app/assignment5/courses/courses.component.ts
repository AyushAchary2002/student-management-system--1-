import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-content">
      <h2>Courses</h2>
      <p>Explore our wide range of courses:</p>
      <div class="courses-grid">
        <div *ngFor="let course of courses" class="course-card">
          <h3>{{ course.name }}</h3>
          <p><strong>Instructor:</strong> {{ course.instructor }}</p>
          <p><strong>Duration:</strong> {{ course.duration }}</p>
          <p><strong>Level:</strong> {{ course.level }}</p>
          <p class="description">{{ course.description }}</p>
          <button class="enroll-btn">Enroll Now</button>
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
    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    .course-card {
      background: white;
      border: 1px solid #ddd;
      border-radius: 5px;
      padding: 15px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s;
    }
    .course-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
    .course-card h3 {
      margin-top: 0;
      color: #007bff;
    }
    .course-card p {
      margin: 8px 0;
      font-size: 14px;
    }
    .description {
      margin-top: 10px !important;
      color: #666;
    }
    .enroll-btn {
      width: 100%;
      padding: 10px;
      background-color: #28a745;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 10px;
      transition: background-color 0.3s;
    }
    .enroll-btn:hover {
      background-color: #218838;
    }
  `]
})
export class CoursesComponent {
  courses = [
    { 
      name: 'Angular Fundamentals', 
      instructor: 'John Doe', 
      duration: '8 weeks', 
      level: 'Beginner',
      description: 'Learn the basics of Angular framework and build dynamic web applications.'
    },
    { 
      name: 'Advanced TypeScript', 
      instructor: 'Jane Smith', 
      duration: '6 weeks', 
      level: 'Intermediate',
      description: 'Master advanced TypeScript concepts for professional development.'
    },
    { 
      name: 'RxJS & Reactive Programming', 
      instructor: 'Mike Johnson', 
      duration: '7 weeks', 
      level: 'Advanced',
      description: 'Deep dive into RxJS and reactive programming patterns.'
    },
    { 
      name: 'Angular Material Design', 
      instructor: 'Sarah Lee', 
      duration: '5 weeks', 
      level: 'Intermediate',
      description: 'Create beautiful UIs using Angular Material components.'
    }
  ];
}
