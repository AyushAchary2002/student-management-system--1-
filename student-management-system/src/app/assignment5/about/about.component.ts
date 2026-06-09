import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="page-content">
      <h2>About Us</h2>
      <div class="about-section">
        <h3>Our Mission</h3>
        <p>We are dedicated to providing high-quality online education to learners worldwide. Our mission is to make quality learning accessible and affordable for everyone.</p>
        
        <h3>Our Vision</h3>
        <p>To become a leading global platform for online learning, offering courses that empower individuals to achieve their career goals and personal growth.</p>
        
        <h3>Why Choose Us?</h3>
        <ul>
          <li>Expert instructors with industry experience</li>
          <li>Comprehensive, up-to-date course content</li>
          <li>Flexible learning schedules</li>
          <li>Lifetime access to course materials</li>
          <li>Community support and networking</li>
          <li>Affordable pricing with no hidden fees</li>
        </ul>
        
        <h3>Our Team</h3>
        <p>Our team consists of passionate educators, developers, and designers committed to creating the best learning experience for our students.</p>
      </div>
    </div>
  `,
  styles: [`
    .page-content {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    h2 {
      color: #007bff;
    }
    h3 {
      color: #333;
      margin-top: 20px;
    }
    .about-section p {
      line-height: 1.6;
      color: #555;
    }
    ul {
      line-height: 1.8;
      color: #555;
      padding-left: 20px;
    }
    li {
      margin-bottom: 10px;
    }
  `]
})
export class AboutComponent {}
