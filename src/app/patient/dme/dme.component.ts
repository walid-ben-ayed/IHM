import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { DossierService, DossierComplet } from '../../core/services/dossier.service';
import { EditInfoDialogComponent } from './edit-info-dialog/edit-info-dialog.component';

@Component({
  selector: 'app-dme',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatListModule,
    MatTableModule,
    MatChipsModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './dme.component.html',
  styleUrls: ['./dme.component.css']
})
export class DmeComponent implements OnInit {
  dossier: DossierComplet | null = null;
  isLoading = true;
  isExporting = false;
  selectedTabIndex = 0;

  analysesColumns: string[] = ['parametre', 'valeur', 'valeurReference', 'statut'];

  constructor(
    private dossierService: DossierService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadDossier();
  }

  private loadDossier(): void {
    this.isLoading = true;
    this.dossierService.getDossierComplet('PAT-123456').subscribe({
      next: (data) => {
        this.dossier = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement dossier:', error);
        this.isLoading = false;
        this.snackBar.open('Erreur lors du chargement du dossier', 'Fermer', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  exportPDF(): void {
    if (!this.dossier) return;

    this.isExporting = true;
    this.dossierService.exportPDF(this.dossier.patient.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Dossier-Medical-${this.dossier?.patient.nom}-${new Date().getTime()}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.isExporting = false;
        this.snackBar.open('Dossier téléchargé avec succès', '', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
      },
      error: () => {
        this.isExporting = false;
        this.snackBar.open('Erreur lors du téléchargement', 'Fermer', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  openEditDialog(): void {
    if (!this.dossier) return;

    const dialogRef = this.dialog.open(EditInfoDialogComponent, {
      width: '600px',
      data: { patient: this.dossier.patient }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadDossier();
        this.snackBar.open('Informations mises à jour', '', {
          duration: 3000,
          panelClass: ['snackbar-success']
        });
      }
    });
  }

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'Active': return 'statut-active';
      case 'Expirée': return 'statut-expired';
      case 'Annulée': return 'statut-cancelled';
      case 'Normal': return 'statut-normal';
      case 'À surveiller': return 'statut-warning';
      case 'Anormal': return 'statut-danger';
      default: return '';
    }
  }

  getConsultationIcon(type: string): string {
    switch (type) {
      case 'consultation': return 'medical_services';
      case 'urgence': return 'emergency';
      case 'suivi': return 'assignment';
      case 'chirurgie': return 'healing';
      default: return 'event';
    }
  }

  getConsultationColor(type: string): string {
    switch (type) {
      case 'consultation': return 'primary';
      case 'urgence': return 'danger';
      case 'suivi': return 'secondary';
      case 'chirurgie': return 'warning';
      default: return 'neutral';
    }
  }

  viewImage(image: any): void {
    window.open(image.url, '_blank');
  }
}
