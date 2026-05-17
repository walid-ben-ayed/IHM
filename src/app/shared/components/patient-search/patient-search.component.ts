import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { debounceTime, distinctUntilChanged, switchMap, startWith } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { PatientService } from '../../../core/services/patient.service';

export interface PatientModel {
  id: string;
  prenom: string;
  nom: string;
  dateNaissance: string;
  age?: number;
  avatar?: string;
}

@Component({
  selector: 'app-patient-search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  templateUrl: './patient-search.component.html',
  styleUrls: ['./patient-search.component.css']
})
export class PatientSearchComponent implements OnInit {
  @Input() placeholder = 'Rechercher un patient...';
  @Input() showQRScanner = true;
  @Output() patientSelected = new EventEmitter<PatientModel>();
  @Output() cleared = new EventEmitter<void>();

  searchControl = new FormControl('');
  filteredPatients$!: Observable<PatientModel[]>;
  isLoading = false;
  selectedPatient: PatientModel | null = null;

  constructor(
    private patientService: PatientService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.filteredPatients$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(value => {
        if (typeof value === 'string' && value.length >= 2) {
          this.isLoading = true;
          return this.patientService.searchPatients(value);
        }
        this.isLoading = false;
        return of([]);
      })
    );

    this.filteredPatients$.subscribe(() => {
      this.isLoading = false;
    });
  }

  displayFn(patient: PatientModel | null): string {
    return patient ? `${patient.prenom} ${patient.nom}` : '';
  }

  onPatientSelect(patient: PatientModel): void {
    this.selectedPatient = patient;
    this.patientSelected.emit(patient);
  }

  clearSelection(): void {
    this.selectedPatient = null;
    this.searchControl.setValue('');
    this.cleared.emit();
  }

  openQRScanner(): void {
    // TODO: Implémenter le scanner QR
    console.log('QR Scanner à implémenter');
  }

  getInitials(patient: PatientModel): string {
    return `${patient.prenom.charAt(0)}${patient.nom.charAt(0)}`.toUpperCase();
  }

  calculateAge(dateNaissance: string): number {
    const today = new Date();
    const birthDate = new Date(dateNaissance);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }
}
