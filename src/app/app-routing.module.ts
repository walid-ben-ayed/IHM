import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { RegisterSuccessComponent } from './auth/register-success/register-success.component';
import { PatientShellComponent } from './shared/layout/patient-shell/patient-shell.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'auth/login', redirectTo: '/login', pathMatch: 'full' },
  { path: 'auth/register', component: RegisterComponent },
  { path: 'auth/register-success', component: RegisterSuccessComponent },
  { 
    path: 'patient',
    component: PatientShellComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['patient'] },
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('./patient/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      { 
        path: 'dme', 
        loadComponent: () => import('./patient/dme/dme.component').then(m => m.DmeComponent)
      },
      { 
        path: 'ordonnances', 
        loadComponent: () => import('./patient/ordonnances/ordonnances.component').then(m => m.OrdonnancesComponent)
      },
      { 
        path: 'analyses', 
        loadComponent: () => import('./patient/analyses/analyses.component').then(m => m.AnalysesComponent)
      },
      { 
        path: 'images', 
        loadComponent: () => import('./patient/images-medicales/images-medicales.component').then(m => m.ImagesMedicalesComponent)
      },
      { 
        path: 'profil', 
        loadComponent: () => import('./patient/profil/profil.component').then(m => m.ProfilComponent)
      },
      { path: 'historique', redirectTo: 'dashboard' },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { 
    path: 'docteur', 
    canActivate: [authGuard, roleGuard],
    data: { roles: ['docteur'] },
    loadComponent: () => import('./shared/layout/docteur-shell/docteur-shell.component').then(m => m.DocteurShellComponent),
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('./docteur/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { 
    path: 'analyse', 
    canActivate: [authGuard, roleGuard],
    data: { roles: ['analyse'] },
    loadComponent: () => import('./shared/layout/analyse-shell/analyse-shell.component').then(m => m.AnalyseShellComponent),
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('./analyse/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { 
    path: '403', 
    loadComponent: () => import('./shared/pages/forbidden/forbidden.component').then(m => m.ForbiddenComponent)
  },
  { path: '**', loadComponent: () => import('./shared/pages/not-found/not-found.component').then(m => m.NotFoundComponent) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
