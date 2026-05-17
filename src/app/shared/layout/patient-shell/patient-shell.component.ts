import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-patient-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './patient-shell.component.html',
  styleUrls: ['./patient-shell.component.css']
})
export class PatientShellComponent implements OnInit {
  isHandset$: Observable<boolean>;
  currentUser: any;

  navItems: NavItem[] = [
    { label: 'Mon Tableau de bord', icon: 'dashboard', route: '/patient/dashboard' },
    { label: 'Mon Dossier Médical', icon: 'description', route: '/patient/dme' },
    { label: 'Mes Ordonnances', icon: 'medication', route: '/patient/ordonnances', badge: 3 },
    { label: 'Mes Analyses', icon: 'science', route: '/patient/analyses', badge: 2 },
    { label: 'Mes Images Médicales', icon: 'image', route: '/patient/images' },
    { label: 'Historique', icon: 'history', route: '/patient/historique' },
    { label: 'Mon Profil', icon: 'person', route: '/patient/profil' }
  ];

  constructor(
    private breakpointObserver: BreakpointObserver,
    private authService: AuthService,
    private router: Router
  ) {
    this.isHandset$ = this.breakpointObserver.observe([Breakpoints.Handset])
      .pipe(
        map(result => result.matches),
        shareReplay()
      );
  }

  ngOnInit(): void {
    this.currentUser = this.authService.currentUserValue;
  }

  logout(): void {
    this.authService.logout();
  }

  getInitials(): string {
    if (!this.currentUser?.user) return 'U';
    const prenom = this.currentUser.user.prenom || '';
    const nom = this.currentUser.user.nom || '';
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  }
}
