import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';
import { PatientService, DashboardData } from '../../core/services/patient.service';
import { Subject, interval, takeUntil } from 'rxjs';
import { switchMap, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatTableModule,
    MatBadgeModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  dashboardData: DashboardData | null = null;
  isLoading = true;
  currentDate = new Date();
  displayedColumns: string[] = ['type', 'date', 'resultat', 'statut'];
  
  private destroy$ = new Subject<void>();

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.setupAutoRefresh();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadDashboardData(): void {
    this.isLoading = true;
    this.patientService.getDashboardData()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.dashboardData = data;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur chargement dashboard:', error);
          this.isLoading = false;
        }
      });
  }

  private setupAutoRefresh(): void {
    interval(300000) // 5 minutes
      .pipe(
        startWith(0),
        switchMap(() => this.patientService.getDashboardData()),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (data) => {
          this.dashboardData = data;
          this.isLoading = false;
        }
      });
  }

  getGreeting(): string {
    const hour = this.currentDate.getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  }

  getStatusClass(statut: string): string {
    switch (statut) {
      case 'Normal': return 'status-normal';
      case 'À surveiller': return 'status-warning';
      case 'Anormal': return 'status-danger';
      default: return '';
    }
  }

  downloadDossier(): void {
    console.log('Téléchargement du dossier médical PDF...');
    // Implémenter le téléchargement PDF
  }

  enlargeQRCode(): void {
    console.log('Agrandir le QR code...');
    // Implémenter modal QR code
  }
}
