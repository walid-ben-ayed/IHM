import { Component, Inject, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ImageMedicale, ImageMedicaleService } from '../../../core/services/image-medicale.service';

@Component({
  selector: 'app-image-viewer-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './image-viewer-dialog.component.html',
  styleUrls: ['./image-viewer-dialog.component.css']
})
export class ImageViewerDialogComponent implements OnInit {
  currentImage: ImageMedicale;
  images: ImageMedicale[];
  currentIndex: number;
  zoomLevel = 1;
  rotation = 0;
  showInfo = true;

  constructor(
    public dialogRef: MatDialogRef<ImageViewerDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private imageMedicaleService: ImageMedicaleService
  ) {
    this.currentImage = data.image;
    this.images = data.images;
    this.currentIndex = data.currentIndex;
  }

  ngOnInit(): void {}

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Escape':
        this.close();
        break;
      case 'ArrowLeft':
        this.previousImage();
        break;
      case 'ArrowRight':
        this.nextImage();
        break;
      case '+':
      case '=':
        this.zoomIn();
        break;
      case '-':
        this.zoomOut();
        break;
      case 'r':
      case 'R':
        this.rotate();
        break;
      case 'i':
      case 'I':
        this.toggleInfo();
        break;
    }
  }

  close(): void {
    this.dialogRef.close();
  }

  previousImage(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentImage = this.images[this.currentIndex];
      this.resetView();
    }
  }

  nextImage(): void {
    if (this.currentIndex < this.images.length - 1) {
      this.currentIndex++;
      this.currentImage = this.images[this.currentIndex];
      this.resetView();
    }
  }

  zoomIn(): void {
    if (this.zoomLevel < 3) {
      this.zoomLevel += 0.25;
    }
  }

  zoomOut(): void {
    if (this.zoomLevel > 0.5) {
      this.zoomLevel -= 0.25;
    }
  }

  resetZoom(): void {
    this.zoomLevel = 1;
  }

  rotate(): void {
    this.rotation = (this.rotation + 90) % 360;
  }

  toggleInfo(): void {
    this.showInfo = !this.showInfo;
  }

  resetView(): void {
    this.zoomLevel = 1;
    this.rotation = 0;
  }

  downloadImage(): void {
    this.imageMedicaleService.downloadImage(this.currentImage);
  }

  getImageTransform(): string {
    return `scale(${this.zoomLevel}) rotate(${this.rotation}deg)`;
  }

  hasPrevious(): boolean {
    return this.currentIndex > 0;
  }

  hasNext(): boolean {
    return this.currentIndex < this.images.length - 1;
  }
}
