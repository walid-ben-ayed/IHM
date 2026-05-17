import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { OrdonnanceService, OrdonnanceDetailed, OrdonnanceFilters } from '../../core/services/ordonnance.service';
import { OrdonnanceDetailDialogComponent } from './ordonnance-detail-dialog/ordonnance-detail-dialog.component';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-ordonnances',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatBadgeModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './ordonnances.component.html',
  styleUrls: ['./ordonnances.component.css']
})
export class OrdonnancesComponent implements OnInit, OnDestroy {
  ordonnances: OrdonnanceDetailed[] = [];
  totalOrdonnances = 0;
  isLoading = true;
  filterForm!: FormGroup;
  medecins: string[] = [];
  pageSize = 10;
  pageIndex = 0;
  expandedCards: Set<string> = new Set();

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private ordonnanceService: OrdonnanceService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMedecins();
    this.loadOrdonnances();
    this.setupFilters();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.filterForm = this.fb.group({
      search: [''],
      dateDebut: [null],
      dateFin: [null],
      medecin: ['']
    });
  }

  private loadMedecins(): void {
    this.ordonnanceService.getMedecins().subscribe({
      next: (medecins) => {
        this.medecins = medecins;
      }
    });
  }

  private setupFilters(): void {
    this.filterForm.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap(() => {
          this.isLoading = true;
          this.pageIndex = 0;
          return this.getOrdonnances();
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (response) => {
          this.ordonnances = response.ordonnances;
          this.totalOrdonnances = response.total;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          this.snackBar.open('Erreur lors du chargement', 'Fermer', {
            duration: 4000,
            panelClass: ['snackbar-error']
          });
        }
      });
  }

  private loadOrdonnances(): void {
    this.isLoading = true;
    this.getOrdonnances().subscribe({
      next: (response) => {
        this.ordonnances = response.ordonnances;
        this.totalOrdonnances = response.total;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  private getOrdonnances() {
    const filters: OrdonnanceFilters = {
      search: this.filterForm.get('search')?.value || undefined,
      dateDebut: this.filterForm.get('dateDebut')?.value || undefined,
      dateFin: this.filterForm.get('dateFin')?.value || undefined,
      medecin: this.filterForm.get('medecin')?.value || undefined,
      page: this.pageIndex,
      pageSize: this.pageSize
    };

    return this.ordonnanceService.getOrdonnancesPatient('PAT-123456', filters);
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadOrdonnances();
  }

  clearFilters(): void {
    this.filterForm.reset({
      search: '',
      dateDebut: null,
      dateFin: null,
      medecin: ''
    });
  }

  toggleExpand(ordonnanceId: string): void {
    if (this.expandedCards.has(ordonnanceId)) {
      this.expandedCards.delete(ordonnanceId);
    } else {
      this.expandedCards.add(ordonnanceId);
    }
  }

  isExpanded(ordonnanceId: string): boolean {
    return this.expandedCards.has(ordonnanceId);
  }

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'Active': return 'statut-active';
      case 'Expirée': return 'statut-expired';
      case 'Annulée': return 'statut-cancelled';
      default: return '';
    }
  }

  viewDetails(ordonnance: OrdonnanceDetailed): void {
    this.dialog.open(OrdonnanceDetailDialogComponent, {
      width: '800px',
      maxWidth: '95vw',
      data: { ordonnance }
    });
  }

  downloadPDF(ordonnance: OrdonnanceDetailed, event: Event): void {
    event.stopPropagation();
    
    this.ordonnanceService.exportOrdonnancePDF(ordonnance.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Ordonnance-${ordonnance.numeroOrdonnance}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        
        this.snackBar.open('Ordonnance téléchargée', '', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
      },
      error: () => {
        this.snackBar.open('Erreur lors du téléchargement', 'Fermer', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  getMedicamentsSummary(ordonnance: OrdonnanceDetailed): string {
    return ordonnance.medicaments.map(m => m.nom).join(', ');
  }
}
