import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AnalyseService, AnalyseMedicale, AnalysesStats, AnalyseFilters } from '../../core/services/analyse.service';

@Component({
  selector: 'app-analyses',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    MatBadgeModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  templateUrl: './analyses.component.html',
  styleUrls: ['./analyses.component.css']
})
export class AnalysesComponent implements OnInit {
  displayedColumns: string[] = ['type', 'date', 'centre', 'resultat', 'statut', 'actions'];
  dataSource!: MatTableDataSource<AnalyseMedicale>;
  
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  filterForm!: FormGroup;
  typesAnalyses: string[] = [];
  stats: AnalysesStats | null = null;
  isLoading = true;
  selectedAnalyse: AnalyseMedicale | null = null;

  constructor(
    private fb: FormBuilder,
    private analyseService: AnalyseService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadTypesAnalyses();
    this.loadStats();
    this.loadAnalyses();
  }

  private initForm(): void {
    this.filterForm = this.fb.group({
      type: [''],
      dateDebut: [null],
      dateFin: [null],
      statut: ['']
    });

    this.filterForm.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  private loadTypesAnalyses(): void {
    this.analyseService.getTypesAnalyses().subscribe({
      next: (types) => {
        this.typesAnalyses = types;
      }
    });
  }

  private loadStats(): void {
    this.analyseService.getAnalysesStats('PAT-123456').subscribe({
      next: (stats) => {
        this.stats = stats;
      }
    });
  }

  private loadAnalyses(): void {
    this.isLoading = true;
    this.analyseService.getAnalysesPatient('PAT-123456').subscribe({
      next: (analyses) => {
        this.dataSource = new MatTableDataSource(analyses);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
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

  private applyFilters(): void {
    const filters: AnalyseFilters = {
      type: this.filterForm.get('type')?.value || undefined,
      dateDebut: this.filterForm.get('dateDebut')?.value || undefined,
      dateFin: this.filterForm.get('dateFin')?.value || undefined,
      statut: this.filterForm.get('statut')?.value || undefined
    };

    this.isLoading = true;
    this.analyseService.getAnalysesPatient('PAT-123456', filters).subscribe({
      next: (analyses) => {
        this.dataSource.data = analyses;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  clearFilters(): void {
    this.filterForm.reset({
      type: '',
      dateDebut: null,
      dateFin: null,
      statut: ''
    });
  }

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'Normal': return 'statut-normal';
      case 'À surveiller': return 'statut-warning';
      case 'Anormal': return 'statut-danger';
      case 'En cours': return 'statut-pending';
      default: return '';
    }
  }

  getRowClass(analyse: AnalyseMedicale): string {
    return analyse.statut === 'Anormal' ? 'row-anormal' : '';
  }

  viewDetails(analyse: AnalyseMedicale): void {
    this.selectedAnalyse = this.selectedAnalyse?.id === analyse.id ? null : analyse;
  }

  getProgressValue(parametre: any): number {
    if (!parametre.valeurObtenue || !parametre.valeurMin || !parametre.valeurMax) {
      return 0;
    }
    const range = parametre.valeurMax - parametre.valeurMin;
    const position = parametre.valeurObtenue - parametre.valeurMin;
    return Math.min(100, Math.max(0, (position / range) * 100));
  }

  getProgressColor(statut: string): string {
    switch (statut) {
      case 'Normal': return 'primary';
      case 'À surveiller': return 'accent';
      case 'Anormal': return 'warn';
      default: return 'primary';
    }
  }

  exportToCSV(): void {
    this.analyseService.exportCSV(this.dataSource.data);
    this.snackBar.open('Export CSV réussi', '', {
      duration: 3000,
      panelClass: ['snackbar-success']
    });
  }
}
