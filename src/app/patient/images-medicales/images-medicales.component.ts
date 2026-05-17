import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ImageMedicaleService, ImageMedicale, ImageFilters } from '../../core/services/image-medicale.service';
import { ImageViewerDialogComponent } from './image-viewer-dialog/image-viewer-dialog.component';

@Component({
  selector: 'app-images-medicales',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './images-medicales.component.html',
  styleUrls: ['./images-medicales.component.css']
})
export class ImagesMedicalesComponent implements OnInit {
  images: ImageMedicale[] = [];
  filteredImages: ImageMedicale[] = [];
  isLoading = true;
  filterForm!: FormGroup;
  typesImages: string[] = [];
  activeFilters: string[] = [];

  constructor(
    private fb: FormBuilder,
    private imageMedicaleService: ImageMedicaleService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadTypesImages();
    this.loadImages();
  }

  private initForm(): void {
    this.filterForm = this.fb.group({
      type: ['']
    });

    this.filterForm.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  private loadTypesImages(): void {
    this.typesImages = this.imageMedicaleService.getTypesImages();
  }

  private loadImages(): void {
    this.isLoading = true;
    this.imageMedicaleService.getImages('PAT-123456').subscribe({
      next: (images) => {
        this.images = images;
        this.filteredImages = images;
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
    const filters: ImageFilters = {
      type: this.filterForm.get('type')?.value || undefined
    };

    this.updateActiveFilters();

    this.isLoading = true;
    this.imageMedicaleService.getImages('PAT-123456', filters).subscribe({
      next: (images) => {
        this.filteredImages = images;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  private updateActiveFilters(): void {
    this.activeFilters = [];
    const type = this.filterForm.get('type')?.value;
    if (type) {
      this.activeFilters.push(type);
    }
  }

  removeFilter(filter: string): void {
    this.filterForm.patchValue({ type: '' });
  }

  clearFilters(): void {
    this.filterForm.reset({ type: '' });
  }

  getTypeClass(type: string): string {
    switch (type) {
      case 'Radio': return 'type-radio';
      case 'IRM': return 'type-irm';
      case 'Scanner': return 'type-scanner';
      case 'Échographie': return 'type-echo';
      default: return '';
    }
  }

  viewImage(image: ImageMedicale, index: number): void {
    this.dialog.open(ImageViewerDialogComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      maxHeight: '100vh',
      panelClass: 'fullscreen-dialog',
      data: {
        image,
        images: this.filteredImages,
        currentIndex: index
      }
    });
  }

  downloadImage(image: ImageMedicale, event: Event): void {
    event.stopPropagation();
    this.imageMedicaleService.downloadImage(image);
    this.snackBar.open('Téléchargement en cours...', '', {
      duration: 2000,
      panelClass: ['snackbar-success']
    });
  }
}
