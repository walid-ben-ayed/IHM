import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-analyse-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule
  ],
  templateUrl: './analyse-shell.component.html',
  styleUrls: ['./analyse-shell.component.css']
})
export class AnalyseShellComponent implements OnInit {
  isMobile = false;
  isDrawerOpen = true;

  navItems: NavItem[] = [
    { label: 'Tableau de bord', icon: 'dashboard', route: '/analyse/dashboard' },
    { label: 'Rechercher un patient', icon: 'search', route: '/analyse/patients' },
    { label: 'Ajouter une analyse', icon: 'add_circle', route: '/analyse/ajouter-analyse' },
    { label: 'Ajouter une image médicale', icon: 'add_photo_alternate', route: '/analyse/ajouter-image' },
    { label: 'Analyses en attente', icon: 'pending_actions', route: '/analyse/en-attente', badge: 5 },
    { label: 'Mon Profil', icon: 'account_circle', route: '/analyse/profil' }
  ];

  constructor(
    private breakpointObserver: BreakpointObserver,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.breakpointObserver.observe([Breakpoints.Handset])
      .subscribe(result => {
        this.isMobile = result.matches;
        this.isDrawerOpen = !this.isMobile;
      });
  }

  toggleDrawer(): void {
    this.isDrawerOpen = !this.isDrawerOpen;
  }

  logout(): void {
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }

  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }
}
