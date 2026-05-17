import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PatientService } from '../../core/services/patient.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent implements OnInit {
  profilForm!: FormGroup;
  passwordForm!: FormGroup;
  isEditingProfil = false;
  isLoadingProfil = false;
  isLoadingPassword = false;
  hideCurrentPassword = true;
  hideNewPassword = true;
  hideConfirmPassword = true;
  passwordStrength: 'weak' | 'medium' | 'strong' = 'weak';
  qrCodeData = '';
  originalProfilData: any;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.loadProfilData();
    this.setupPasswordStrengthCheck();
  }

  private initForms(): void {
    this.profilForm = this.fb.group({
      prenom: [{ value: '', disabled: true }, Validators.required],
      nom: [{ value: '', disabled: true }, Validators.required],
      dateNaissance: [{ value: '', disabled: true }],
      adresse: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]]
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8), this.passwordValidator]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  private passwordValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumeric = /[0-9]/.test(value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);

    const passwordValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar;

    return !passwordValid ? { weakPassword: true } : null;
  }

  private passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const newPassword = group.get('newPassword')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return newPassword === confirmPassword ? null : { passwordMismatch: true };
  }

  private setupPasswordStrengthCheck(): void {
    this.passwordForm.get('newPassword')?.valueChanges.subscribe(password => {
      this.passwordStrength = this.calculatePasswordStrength(password);
    });
  }

  private calculatePasswordStrength(password: string): 'weak' | 'medium' | 'strong' {
    if (!password) return 'weak';

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

    if (strength <= 2) return 'weak';
    if (strength <= 4) return 'medium';
    return 'strong';
  }

  private loadProfilData(): void {
    this.isLoadingProfil = true;
    this.patientService.getPatientProfil('PAT-123456').subscribe({
      next: (data) => {
        this.originalProfilData = { ...data };
        this.profilForm.patchValue({
          prenom: data.prenom,
          nom: data.nom,
          dateNaissance: data.dateNaissance,
          adresse: data.adresse,
          telephone: data.telephone,
          email: data.email
        });
        this.qrCodeData = data.qrCode || '';
        this.isLoadingProfil = false;
      },
      error: () => {
        this.isLoadingProfil = false;
        this.snackBar.open('Erreur lors du chargement du profil', 'Fermer', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  enableEdit(): void {
    this.isEditingProfil = true;
    this.profilForm.get('adresse')?.enable();
    this.profilForm.get('telephone')?.enable();
    this.profilForm.get('email')?.enable();
  }

  cancelEdit(): void {
    this.isEditingProfil = false;
    this.profilForm.patchValue(this.originalProfilData);
    this.profilForm.get('adresse')?.disable();
    this.profilForm.get('telephone')?.disable();
    this.profilForm.get('email')?.disable();
  }

  saveProfil(): void {
    if (this.profilForm.invalid) {
      this.snackBar.open('Veuillez corriger les erreurs', 'Fermer', {
        duration: 3000,
        panelClass: ['snackbar-error']
      });
      return;
    }

    const emailChanged = this.profilForm.get('email')?.value !== this.originalProfilData.email;

    if (emailChanged) {
      const dialogRef = this.dialog.open(ConfirmDialogComponent, {
        width: '400px',
        data: {
          title: 'Confirmer le changement d\'email',
          message: 'Vous êtes sur le point de modifier votre adresse email. Vous devrez vous reconnecter avec la nouvelle adresse.',
          confirmText: 'Confirmer',
          cancelText: 'Annuler'
        }
      });

      dialogRef.afterClosed().subscribe(confirmed => {
        if (confirmed) {
          this.performProfilUpdate();
        }
      });
    } else {
      this.performProfilUpdate();
    }
  }

  private performProfilUpdate(): void {
    this.isLoadingProfil = true;
    const formData = this.profilForm.getRawValue();

    this.patientService.updateProfil('PAT-123456', formData).subscribe({
      next: () => {
        this.isLoadingProfil = false;
        this.isEditingProfil = false;
        this.originalProfilData = { ...formData };
        this.profilForm.get('adresse')?.disable();
        this.profilForm.get('telephone')?.disable();
        this.profilForm.get('email')?.disable();
        this.snackBar.open('✓ Profil mis à jour avec succès', '', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
      },
      error: () => {
        this.isLoadingProfil = false;
        this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  updatePassword(): void {
    if (this.passwordForm.invalid) {
      this.snackBar.open('Veuillez corriger les erreurs', 'Fermer', {
        duration: 3000,
        panelClass: ['snackbar-error']
      });
      return;
    }

    this.isLoadingPassword = true;
    const { currentPassword, newPassword } = this.passwordForm.value;

    this.patientService.updatePassword('PAT-123456', currentPassword, newPassword).subscribe({
      next: () => {
        this.isLoadingPassword = false;
        this.passwordForm.reset();
        this.snackBar.open('✓ Mot de passe mis à jour avec succès', '', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
      },
      error: (error) => {
        this.isLoadingPassword = false;
        const message = error.status === 401 
          ? 'Mot de passe actuel incorrect' 
          : 'Erreur lors de la mise à jour';
        this.snackBar.open(message, 'Fermer', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  downloadQRCode(): void {
    const link = document.createElement('a');
    link.href = this.qrCodeData;
    link.download = `qr-code-patient-${Date.now()}.png`;
    link.click();
    this.snackBar.open('✓ QR Code téléchargé', '', {
      duration: 2000,
      panelClass: ['snackbar-success']
    });
  }

  getPasswordStrengthClass(): string {
    return `strength-${this.passwordStrength}`;
  }

  getPasswordStrengthText(): string {
    const texts = {
      weak: 'Faible',
      medium: 'Moyen',
      strong: 'Fort'
    };
    return texts[this.passwordStrength];
  }
}
