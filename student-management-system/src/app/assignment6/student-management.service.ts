import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentManagementService {
  private students = new BehaviorSubject<Student[]>([
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', course: 'Angular' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', course: 'React' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', course: 'Vue.js' }
  ]);

  students$ = this.students.asObservable();

  addStudent(student: Omit<Student, 'id'>): void {
    const current = this.students.value;
    const newId = current.length > 0 ? Math.max(...current.map(s => s.id)) + 1 : 1;
    this.students.next([...current, { ...student, id: newId }]);
  }

  deleteStudent(id: number): void {
    const current = this.students.value;
    this.students.next(current.filter(s => s.id !== id));
  }

  updateStudent(id: number, student: Omit<Student, 'id'>): void {
    const current = this.students.value;
    this.students.next(
      current.map(s => s.id === id ? { ...student, id } : s)
    );
  }

  getStudent(id: number): Student | undefined {
    return this.students.value.find(s => s.id === id);
  }
}
