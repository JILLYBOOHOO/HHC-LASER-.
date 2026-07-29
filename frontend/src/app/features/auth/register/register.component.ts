import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';
import { SettingsService } from '../../../core/services/settings.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatIconModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  template: `
    <div class="min-h-screen flex items-center justify-center px-4 py-12"
         style="background: linear-gradient(135deg, #111111 0%, #1a1a1a 60%, #0d0d0d 100%)">
      
      <!-- Back to site -->
      <a routerLink="/" class="absolute top-6 left-6 flex items-center gap-2 text-cream-400 hover:text-gold-400 transition-colors">
        <mat-icon>arrow_back</mat-icon>
        <span class="text-sm font-medium tracking-widest uppercase">Back to Website</span>
      </a>

      <div class="w-full max-w-md">
        <!-- Brand Header -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-900/30 border border-gold-500/30 mb-4">
            <mat-icon class="!text-3xl text-gold-400">spa</mat-icon>
          </div>
          <h1 class="font-heading text-3xl text-white tracking-wide">HHC LASER</h1>
          <p class="text-gold-500 text-sm tracking-widest mt-2 uppercase">Member Registration</p>
        </div>

        <!-- Register Card -->
        <div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h2 class="text-2xl font-heading text-white mb-6 text-center">REGISTER</h2>

          <!-- Google Sign In -->
          <button type="button"
                  class="w-full flex items-center justify-center gap-3 py-3 px-6 rounded-lg mb-6
                         bg-white hover:bg-gray-50 transition-colors text-charcoal-800 font-medium text-sm"
                  (click)="googleLogin()">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="w-5 h-5">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            Continue with Google
          </button>

          <div class="relative mb-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-white/10"></div>
            </div>
            <div class="relative flex justify-center">
              <span class="px-4 text-cream-500 text-xs" style="background: rgba(17,17,17,0.1)">
                or register with email
              </span>
            </div>
          </div>

          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-4">
            
            <div class="grid grid-cols-2 gap-4">
              <mat-form-field appearance="outline" class="w-full form-field-dark">
                <mat-label>First Name</mat-label>
                <input matInput formControlName="firstName">
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="w-full form-field-dark">
                <mat-label>Last Name</mat-label>
                <input matInput formControlName="lastName">
              </mat-form-field>
            </div>

            <mat-form-field appearance="outline" class="w-full form-field-dark">
              <mat-label>Email Address</mat-label>
              <input matInput type="email" formControlName="email">
              <mat-icon matPrefix class="text-cream-400 mr-2">email</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full form-field-dark">
              <mat-label>Phone Number</mat-label>
              <input matInput type="tel" formControlName="phone">
              <mat-icon matPrefix class="text-cream-400 mr-2">phone</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full form-field-dark">
              <mat-label>Password</mat-label>
              <input matInput [type]="hidePassword() ? 'password' : 'text'" formControlName="password">
              <mat-icon matPrefix class="text-cream-400 mr-2">lock</mat-icon>
              <button mat-icon-button matSuffix type="button" (click)="hidePassword.set(!hidePassword())" class="text-cream-400">
                <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
            </mat-form-field>

            <button type="submit" 
                    class="w-full h-12 bg-gold-600 hover:bg-gold-500 text-white rounded-lg font-medium tracking-wide transition-colors mt-2 flex items-center justify-center"
                    [disabled]="registerForm.invalid || isLoading()">
              @if (isLoading()) {
                <mat-spinner diameter="24" class="mr-2"></mat-spinner>
              } @else {
                REGISTER
              }
            </button>
          </form>

          <div class="mt-8 text-center border-t border-white/10 pt-6">
            <p class="text-cream-500 text-sm">
              Already have an account? 
              <a routerLink="/auth/login" class="text-gold-400 hover:text-gold-300 font-medium transition-colors">Sign in here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Dark theme overrides for form fields in login/register */
    ::ng-deep .form-field-dark .mdc-text-field--outlined {
      --mdc-outlined-text-field-container-color: rgba(0,0,0,0.2) !important;
      --mdc-outlined-text-field-outline-color: rgba(255,255,255,0.1) !important;
      --mdc-outlined-text-field-hover-outline-color: rgba(201,169,110,0.5) !important;
      --mdc-outlined-text-field-focus-outline-color: #c9a96e !important;
      --mdc-outlined-text-field-input-text-color: #fff !important;
      --mdc-outlined-text-field-label-text-color: #999 !important;
      --mdc-outlined-text-field-focus-label-text-color: #c9a96e !important;
      caret-color: #c9a96e !important;
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  hidePassword = signal(true);
  isLoading = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    public settingsService: SettingsService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    this.isLoading.set(true);
    const { firstName, lastName, email, phone, password } = this.registerForm.value;

    this.authService.register({
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      password,
    }).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.snackBar.open('Registration successful!', 'OK', { duration: 3000 });
        this.router.navigate(['/customer']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.snackBar.open(err.error?.message || 'Registration failed.', 'OK', { duration: 4000 });
      }
    });
  }

  googleLogin(): void {
    const settings = this.settingsService.settings();
    const clientId = settings.google_oauth_client_id;
    const isEnabled = settings.google_oauth_status === 'enabled';

    if (!clientId || !isEnabled) {
      this.snackBar.open('Google sign-in is temporarily unavailable. Please try again later or register using email.', 'OK', { duration: 4000 });
      return;
    }

    // Redirect to backend OAuth endpoint
    window.location.href = `${environment.apiUrl}/auth/google?action=register`;
  }
}
