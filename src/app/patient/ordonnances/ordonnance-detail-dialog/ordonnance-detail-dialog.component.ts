import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { OrdonnanceDetailed, OrdonnanceService } from '../../../core/services/ordonnance.service';

@Component({
  selector: 'app-ordonnance-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    MatSnackBarModule
  ],
  templateUrl: './ordonnance-detail-dialog.component.html',
  styleUrls: ['./ordonnance-detail-dialog.component.css']
})
export class OrdonnanceDetailDialogComponent {
  ordonnance: OrdonnanceDetailed;

  constructor(
    public dialogRef: MatDialogRef<OrdonnanceDetailDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private ordonnanceService: OrdonnanceService,
    private snackBar: MatSnackBar
  ) {
    this.ordonnance = data.ordonnance;
  }

  close(): void {
    this.dialogRef.close();
  }

  print(): void {
    window.print();
  }

  downloadPDF(): void {
    this.ordonnanceService.exportOrdonnancePDF(this.ordonnance.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Ordonnance-${this.ordonnance.numeroOrdonnance}.pdf`;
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

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'Active': return 'statut-active';
      case 'Expirée': return 'statut-expired';
      case 'Annulée': return 'statut-cancelled';
      default: return '';
    }
  }
}
