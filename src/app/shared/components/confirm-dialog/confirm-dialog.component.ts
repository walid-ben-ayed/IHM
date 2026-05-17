import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="confirm-dialog">
      <h2 mat-dialog-title>
        <mat-icon>warning</mat-icon>
        {{ data.title }}
      </h2>
      <mat-dialog-content>
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-stroked-button (click)="onCancel()">
          {{ data.cancelText || 'Annuler' }}
        </button>
        <button mat-raised-button color="primary" (click)="onConfirm()">
          {{ data.confirmText || 'Confirmer' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .confirm-dialog h2 {
      font-family: 'DM Sans', sans-serif;
      font-size: 1.25rem;
      font-weight: 700;
      color: #1A202C;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin: 0;
    }

    .confirm-dialog h2 mat-icon {
      color: #E8A838;
      font-size: 1.5rem;
      width: 1.5rem;
      height: 1.5rem;
    }

    .confirm-dialog mat-dialog-content {
      font-family: 'Nunito', sans-serif;
      font-size: 1rem;
      color: #4A5568;
      line-height: 1.6;
      padding: 1.5rem 0;
    }

    .confirm-dialog mat-dialog-content p {
      margin: 0;
    }

    .confirm-dialog mat-dialog-actions {
      padding: 1rem 0 0;
      gap: 0.75rem;
    }

    .confirm-dialog mat-dialog-actions button {
      font-family: 'Nunito', sans-serif;
      font-weight: 600;
    }
  `]
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {}

  onConfirm(): void {
    this.dialogRef.close(true);
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
