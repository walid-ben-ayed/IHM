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
  selector: 'app-docteur-shell',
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
  templateUrl: './docteur-shell.component.html',
  styleUrls: ['./docteur-shell.component.css']
})
export class DocteurShellComponent implements OnInit {
  isMobile = false;
  isDrawerOpen = true;

  navItems: NavItem[] = [
    { label: 'Tableau de bord', icon: 'dashboard', route: '/docteur/dashboard' },
    { label: 'Mes Patients', icon: 'people', route: '/docteur/patients' },
    { label: 'Consulter un DME', icon: 'folder_open', route: '/docteur/patients' },
    { label: 'Créer un compte patient', icon: 'person_add', route: '/docteur/creer-patient' },
    { label: 'Ajouter une ordonnance', icon: 'medication', route: '/docteur/ordonnance/nouvelle' },
    { label: 'Demander une analyse', icon: 'biotech', route: '/docteur/demande-analyse' },
    { label: 'Demander une radio', icon: 'medical_services', route: '/docteur/demande-image' },
    { label: 'Mon Profil', icon: 'account_circle', route: '/docteur/profil' }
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
    // Logique de déconnexion
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }

  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }
}
