import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="page-content">
      <h2>Contact Us</h2>
      <div class="contact-container">
        <div class="contact-info">
          <h3>Get in Touch</h3>
          <div class="info-item">
            <strong>Email:</strong> info@onlinelearning.com
          </div>
          <div class="info-item">
            <strong>Phone:</strong> +1 (555) 123-4567
          </div>
          <div class="info-item">
            <strong>Address:</strong> 123 Learning Lane, Education City, EC 12345
          </div>
        </div>
        
        <form class="contact-form" (ngSubmit)="submitForm()">
          <h3>Send us a Message</h3>
          <div class="form-group">
            <label for="name">Name:</label>
            <input 
              type="text" 
              id="name" 
              [(ngModel)]="contactForm.name" 
              name="name" 
              required
            />
          </div>
          <div class="form-group">
            <label for="email">Email:</label>
            <input 
              type="email" 
              id="email" 
              [(ngModel)]="contactForm.email" 
              name="email" 
              required
            />
          </div>
          <div class="form-group">
            <label for="message">Message:</label>
            <textarea 
              id="message" 
              [(ngModel)]="contactForm.message" 
              name="message" 
              rows="5"
              required
            ></textarea>
          </div>
          <button type="submit" class="submit-btn">Send Message</button>
          <p *ngIf="submitted" class="success-msg">Thank you! Your message has been sent.</p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-content {
      padding: 20px;
      max-width: 900px;
      margin: 0 auto;
    }
    h2 {
      color: #007bff;
      text-align: center;
    }
    .contact-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-top: 20px;
    }
    h3 {
      color: #333;
    }
    .info-item {
      background: #f9f9f9;
      padding: 10px;
      margin-bottom: 10px;
      border-radius: 5px;
      border-left: 4px solid #007bff;
    }
    .contact-form {
      background: #f9f9f9;
      padding: 15px;
      border-radius: 5px;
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
    input, textarea {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-family: inherit;
      box-sizing: border-box;
    }
    input:focus, textarea:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
    }
    .submit-btn {
      width: 100%;
      padding: 10px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      transition: background-color 0.3s;
    }
    .submit-btn:hover {
      background-color: #0056b3;
    }
    .success-msg {
      color: #28a745;
      background: #d4edda;
      padding: 10px;
      border-radius: 5px;
      margin-top: 10px;
      text-align: center;
    }
    @media (max-width: 600px) {
      .contact-container {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    message: ''
  };
  submitted = false;

  submitForm(): void {
    console.log('Form submitted:', this.contactForm);
    this.submitted = true;
    this.contactForm = { name: '', email: '', message: '' };
    setTimeout(() => {
      this.submitted = false;
    }, 3000);
  }
}
