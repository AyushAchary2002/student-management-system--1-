import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  assignments = [
    { path: 'assignment1', label: 'Assignment 1: Student Info' },
    { path: 'assignment2', label: 'Assignment 2: Registration' },
    { path: 'assignment3', label: 'Assignment 3: Employees' },
    { path: 'assignment4', label: 'Assignment 4: User List' },
    { path: 'assignment5/home', label: 'Assignment 5: Portal' },
    { path: 'assignment6', label: 'Assignment 6: CRUD' },
    { path: 'dashboard', label: 'Assignment 7: Dashboard' }
  ];
}
