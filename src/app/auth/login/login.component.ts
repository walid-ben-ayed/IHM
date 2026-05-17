import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../core/services/auth.service';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  isLoading$ = this.isLoadingSubject.asObservable();
  hidePassword = true;
  shakeAnimation = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });

    if (this.authService.isAuthenticated()) {
      const user = this.authService.currentUserValue;
      if (user) {
        this.authService.redirectByRole(user.role);
      }
    }
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  getEmailErrorMessage(): string {
    if (this.email?.hasError('required')) {
      return 'L\'email est requis';
    }
    return this.email?.hasError('email') ? 'Format d\'email invalide' : '';
  }

  getPasswordErrorMessage(): string {
    if (this.password?.hasError('required')) {
      return 'Le mot de passe est requis';
    }
    return this.password?.hasError('minlength') ? 'Minimum 8 caractères' : '';
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    if (this.authService.isLockedOut) {
      const timeRemaining = this.authService.lockoutTimeRemaining;
      this.snackBar.open(
        `Compte temporairement bloqué. Réessayez dans ${timeRemaining} secondes.`,
        'Fermer',
        {
          duration: 5000,
          panelClass: ['snackbar-warning'],
          horizontalPosition: 'center',
          verticalPosition: 'top'
        }
      );
      return;
    }

    this.isLoadingSubject.next(true);
    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next: (response) => {
        this.isLoadingSubject.next(false);
        this.snackBar.open(
          `Bienvenue ${response.user.prenom} !`,
          '',
          {
            duration: 2000,
            panelClass: ['snackbar-success'],
            horizontalPosition: 'center',
            verticalPosition: 'top'
          }
        );
        this.authService.redirectByRole(response.role);
      },
      error: (error) => {
        this.isLoadingSubject.next(false);
        this.triggerShakeAnimation();

        let errorMessage = 'Identifiants incorrects. Veuillez réessayer.';
        
        if (error.error === 'account_locked') {
          errorMessage = error.message;
          this.snackBar.open(errorMessage, 'Fermer', {
            duration: 5000,
            panelClass: ['snackbar-warning'],
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        } else if (error.status === 423) {
          errorMessage = 'Votre compte est bloqué. Contactez l\'administrateur.';
          this.snackBar.open(errorMessage, 'Fermer', {
            duration: 5000,
            panelClass: ['snackbar-warning'],
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        } else {
          this.snackBar.open(errorMessage, 'Fermer', {
            duration: 4000,
            panelClass: ['snackbar-error'],
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        }
      }
    });
  }

  private triggerShakeAnimation(): void {
    this.shakeAnimation = true;
    setTimeout(() => {
      this.shakeAnimation = false;
    }, 300);
  }
}
