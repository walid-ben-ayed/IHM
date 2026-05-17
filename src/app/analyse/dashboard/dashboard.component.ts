import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatBadgeModule } from '@angular/material/badge';
import { CentreAnalyseService, AnalyseDashboardData } from '../../core/services/centre-analyse.service';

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
    MatChipsModule,
    MatProgressSpinnerModule,
    MatBadgeModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  dashboardData?: AnalyseDashboardData;
  isLoading = true;
  currentDate = new Date();
  displayedColumns = ['patient', 'type', 'date', 'resultat', 'actions'];

  constructor(private centreAnalyseService: CentreAnalyseService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.isLoading = true;
    this.centreAnalyseService.getDashboardData('CENTRE-001').subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  getUrgenceClass(urgence: string): string {
    switch (urgence) {
      case 'Très urgent': return 'urgence-tres-urgent';
      case 'Urgent': return 'urgence-urgent';
      default: return 'urgence-normal';
    }
  }

  getUrgenceIcon(urgence: string): string {
    switch (urgence) {
      case 'Très urgent': return 'priority_high';
      case 'Urgent': return 'warning';
      default: return 'schedule';
    }
  }
}
