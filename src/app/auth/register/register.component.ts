import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { PatientService } from '../../core/services/patient.service';
import { debounceTime, distinctUntilChanged, map, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatCardModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit, OnDestroy {
  step1Form!: FormGroup;
  step2Form!: FormGroup;
  step3Form!: FormGroup;
  
  isLoading = false;
  passwordStrength = 0;
  passwordStrengthLabel = '';
  maxDate = new Date();
  
  private destroy$ = new Subject<void>();

  genres = [
    { value: 'homme', label: 'Homme' },
    { value: 'femme', label: 'Femme' },
    { value: 'autre', label: 'Autre' },
    { value: 'non-precise', label: 'Non précisé' }
  ];

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.loadSavedData();
    this.setupPasswordStrengthCheck();
    this.setupEmailUniqueCheck();
    this.setupAutoSave();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForms(): void {
    this.step1Form = this.fb.group({
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      nom: ['', [Validators.required, Validators.minLength(2)]],
      dateNaissance: ['', [Validators.required, this.maxDateValidator()]],
      genre: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^\+216\s?\d{2}\s?\d{3}\s?\d{3}$/)]]
    });

    this.step2Form = this.fb.group({
      email: ['', [Validators.required, Validators.email], [this.emailUniqueValidator.bind(this)]],
      adresse: ['', Validators.required],
      ville: ['', Validators.required],
      motDePasse: ['', [Validators.required, this.passwordStrengthValidator()]],
      confirmerMotDePasse: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });

    this.step3Form = this.fb.group({
      acceptCGU: [false, Validators.requiredTrue]
    });
  }

  private maxDateValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const selectedDate = new Date(control.value);
      return selectedDate > this.maxDate ? { maxDate: true } : null;
    };
  }

  private passwordStrengthValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const password = control.value;
      const hasMinLength = password.length >= 8;
      const hasUpperCase = /[A-Z]/.test(password);
      const hasNumber = /\d/.test(password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
      
      const isValid = hasMinLength && hasUpperCase && hasNumber && hasSpecialChar;
      
      return isValid ? null : { weakPassword: true };
    };
  }

  private passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('motDePasse')?.value;
    const confirm = group.get('confirmerMotDePasse')?.value;
    return password === confirm ? null : { passwordMismatch: true };
  }

  private emailUniqueValidator(control: AbstractControl) {
    if (!control.value) return null;
    
    return this.patientService.checkEmailUnique(control.value).pipe(
      map(isUnique => isUnique ? null : { emailTaken: true })
    );
  }

  private setupPasswordStrengthCheck(): void {
    this.step2Form.get('motDePasse')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(password => {
        this.calculatePasswordStrength(password);
      });
  }

  private calculatePasswordStrength(password: string): void {
    if (!password) {
      this.passwordStrength = 0;
      this.passwordStrengthLabel = '';
      return;
    }

    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 10;
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/\d/.test(password)) strength += 15;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 15;

    this.passwordStrength = Math.min(strength, 100);

    if (this.passwordStrength < 40) {
      this.passwordStrengthLabel = 'Faible';
    } else if (this.passwordStrength < 70) {
      this.passwordStrengthLabel = 'Moyen';
    } else {
      this.passwordStrengthLabel = 'Fort';
    }
  }

  private setupEmailUniqueCheck(): void {
    this.step2Form.get('email')?.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe();
  }

  private setupAutoSave(): void {
    this.step1Form.valueChanges
      .pipe(debounceTime(1000), takeUntil(this.destroy$))
      .subscribe(() => this.saveToSession());

    this.step2Form.valueChanges
      .pipe(debounceTime(1000), takeUntil(this.destroy$))
      .subscribe(() => this.saveToSession());
  }

  private saveToSession(): void {
    const formData = {
      step1: this.step1Form.value,
      step2: { ...this.step2Form.value, motDePasse: '', confirmerMotDePasse: '' }
    };
    sessionStorage.setItem('registerForm', JSON.stringify(formData));
  }

  private loadSavedData(): void {
    const saved = sessionStorage.getItem('registerForm');
    if (saved) {
      const data = JSON.parse(saved);
      if (data.step1) this.step1Form.patchValue(data.step1);
      if (data.step2) this.step2Form.patchValue(data.step2);
    }
  }

  getPasswordStrengthColor(): string {
    if (this.passwordStrength < 40) return 'warn';
    if (this.passwordStrength < 70) return 'accent';
    return 'primary';
  }

  getSummaryData() {
    return {
      ...this.step1Form.value,
      ...this.step2Form.value
    };
  }

  onSubmit(): void {
    if (this.step1Form.invalid || this.step2Form.invalid || this.step3Form.invalid) {
      this.snackBar.open('Veuillez remplir tous les champs requis', 'Fermer', {
        duration: 4000,
        panelClass: ['snackbar-error']
      });
      return;
    }

    this.isLoading = true;
    const registrationData = {
      ...this.step1Form.value,
      ...this.step2Form.value
    };

    this.patientService.register(registrationData).subscribe({
      next: (response) => {
        this.isLoading = false;
        sessionStorage.removeItem('registerForm');
        sessionStorage.setItem('registrationResponse', JSON.stringify(response));
        this.router.navigate(['/auth/register-success']);
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open(
          error.message || 'Une erreur est survenue lors de l\'inscription',
          'Fermer',
          {
            duration: 5000,
            panelClass: ['snackbar-error']
          }
        );
      }
    });
  }
}
