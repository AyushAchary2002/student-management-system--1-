import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { StudentComponent } from './student/student.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-assignment1',
  standalone: true,
  imports: [HeaderComponent, StudentComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main>
      <app-student></app-student>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    main {
      flex: 1;
      overflow-y: auto;
    }
  `]
})
export class Assignment1Component {}
