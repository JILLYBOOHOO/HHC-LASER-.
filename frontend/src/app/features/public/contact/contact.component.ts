import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SettingsService } from '../../../core/services/settings.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatInputModule, MatFormFieldModule, ReactiveFormsModule],
  template: `
    <div class="pt-24 pb-16 min-h-screen" style="background: var(--color-cream)">
      <div class="max-w-6xl mx-auto px-4">
        
        <!-- Header -->
        <div class="text-center mb-16">
          <span class="section-label">Get in Touch</span>
          <div class="divider-gold"></div>
          <h1 class="mt-4 font-heading text-4xl md:text-5xl text-charcoal-800">
            Contact <span class="text-gold-500">Us</span>
          </h1>
          <p class="mt-4 max-w-2xl mx-auto text-charcoal-500 leading-relaxed">
            Whether you have questions about our treatments, booking process, or personalized care options, our team is happy to assist you. Expect a response from our team within 24 hours.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          <!-- Contact Info & Map -->
          <div>
            <div class="space-y-8 mb-12">
              <!-- Address from settings -->
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center flex-shrink-0 text-gold-600">
                  <mat-icon>location_on</mat-icon>
                </div>
                <div>
                  <h3 class="font-heading text-xl text-charcoal-800 mb-1">Our Location</h3>
                  <p class="text-charcoal-500 whitespace-pre-line">{{ settingsService.settings().address }}</p>
                </div>
              </div>
              
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center flex-shrink-0 text-gold-600">
                  <mat-icon>phone</mat-icon>
                </div>
                <div>
                  <h3 class="font-heading text-xl text-charcoal-800 mb-1">Call Us</h3>
                  <a [href]="'tel:' + settingsService.settings().phone" class="block text-charcoal-500 hover:text-gold-600 transition-colors">{{ settingsService.settings().phone }}</a>
                  @if (settingsService.settings().whatsapp) {
                    <a [href]="'https://wa.me/' + settingsService.settings().whatsapp" class="block text-charcoal-500 hover:text-gold-600 transition-colors">WhatsApp: {{ settingsService.settings().whatsapp }}</a>
                  }
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center flex-shrink-0 text-gold-600">
                  <mat-icon>email</mat-icon>
                </div>
                <div>
                  <h3 class="font-heading text-xl text-charcoal-800 mb-1">Email Us</h3>
                  <a [href]="'mailto:' + settingsService.settings().email" class="text-charcoal-500 hover:text-gold-600 transition-colors">{{ settingsService.settings().email }}</a>
                </div>
              </div>

              <div class="flex items-start gap-4 pt-4 border-t border-cream-200">
                <div class="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center flex-shrink-0 text-gold-600">
                  <mat-icon>schedule</mat-icon>
                </div>
                <div>
                  <h3 class="font-heading text-xl text-charcoal-800 mb-1">Visit Us</h3>
                  <p class="text-charcoal-500 text-sm mb-3">
                    Our team is available throughout the week to provide personalized care and support. Schedule your consultation during our business hours:
                  </p>
                  <div class="grid grid-cols-2 gap-y-1 text-sm text-charcoal-600">
                    <span class="font-medium">Monday – Friday:</span><span>9:00 AM – 6:00 PM</span>
                    <span class="font-medium">Saturday:</span><span>9:00 AM – 5:00 PM</span>
                    <span class="font-medium">Sunday:</span><span>Closed</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Map Placeholder -->
            <div class="h-64 bg-charcoal-200 rounded-xl overflow-hidden flex items-center justify-center border border-cream-300">
              <div class="text-center text-charcoal-500">
                <mat-icon class="!text-4xl text-charcoal-400 mb-2">map</mat-icon>
                <p>Google Maps Integration Here</p>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="bg-white p-8 rounded-2xl shadow-xl border border-cream-200">
            <h3 class="font-heading text-2xl text-charcoal-800 mb-6">Send a Message</h3>
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Full Name</mat-label>
                <input matInput formControlName="name">
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Email Address</mat-label>
                <input matInput type="email" formControlName="email">
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Message</mat-label>
                <textarea matInput rows="4" formControlName="message"></textarea>
              </mat-form-field>
              
              <button type="submit" class="btn-primary w-full" [disabled]="contactForm.invalid">
                Send Message
              </button>
            </form>
          </div>

        </div>

        <!-- FAQ Section -->
        <div class="mt-32">
          <div class="text-center mb-12">
            <span class="section-label">Common Questions</span>
            <div class="divider-gold"></div>
            <h2 class="mt-4 font-heading text-3xl md:text-4xl text-charcoal-800">FAQ</h2>
          </div>
          
          <div class="max-w-3xl mx-auto space-y-4">
            @for (faq of faqs; track faq.q) {
              <div class="bg-white p-6 rounded-xl shadow-sm border border-cream-200">
                <h4 class="font-heading text-lg text-charcoal-800 mb-2">{{ faq.q }}</h4>
                <p class="text-charcoal-500 text-sm">{{ faq.a }}</p>
              </div>
            }
          </div>
        </div>

      </div>
    </div>
  `
})
export class ContactComponent {
  settingsService = inject(SettingsService);
  contactForm: FormGroup;
  
  faqs = [
    { q: 'What is the preparation for Laser Hair Removal?', a: 'Please shave the area 24 hours before your appointment. Do not wax or pluck for 4 weeks prior.' },
    { q: 'Is there any downtime after a chemical peel?', a: 'Depending on the depth of the peel, you may experience mild peeling for 3-5 days. Sun protection is mandatory.' },
    { q: 'How do I cancel or reschedule?', a: 'You can manage your bookings in the customer portal. We require 24 hours notice for cancellations.' }
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      alert('Message sent successfully! (Demo)');
      this.contactForm.reset();
    }
  }
}
