import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  role: 'patient' | 'docteur' | 'analyse';
  user: {
    id: string;
    email: string;
    nom: string;
    prenom: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = '/api/auth';
  private currentUserSubject: BehaviorSubject<AuthResponse | null>;
  public currentUser$: Observable<AuthResponse | null>;
  private failedAttempts = 0;
  private lockoutTime: number | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<AuthResponse | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): AuthResponse | null {
    return this.currentUserSubject.value;
  }

  public get isLockedOut(): boolean {
    if (this.lockoutTime && Date.now() < this.lockoutTime) {
      return true;
    }
    if (this.lockoutTime && Date.now() >= this.lockoutTime) {
      this.lockoutTime = null;
      this.failedAttempts = 0;
    }
    return false;
  }

  public get lockoutTimeRemaining(): number {
    if (!this.lockoutTime) return 0;
    return Math.max(0, Math.ceil((this.lockoutTime - Date.now()) / 1000));
  }

  // Comptes de test prédéfinis
  private testAccounts = [
    {
      email: 'patient@dme.com',
      password: 'patient123',
      role: 'patient' as const,
      user: { id: 'PAT-123456', email: 'patient@dme.com', nom: 'Dupont', prenom: 'Jean' }
    },
    {
      email: 'docteur@dme.com',
      password: 'docteur123',
      role: 'docteur' as const,
      user: { id: 'DOC-123456', email: 'docteur@dme.com', nom: 'Martin', prenom: 'Sophie' }
    },
    {
      email: 'analyse@dme.com',
      password: 'analyse123',
      role: 'analyse' as const,
      user: { id: 'TECH-001', email: 'analyse@dme.com', nom: 'Benali', prenom: 'Fatima' }
    }
  ];

  login(email: string, password: string): Observable<AuthResponse> {
    if (this.isLockedOut) {
      return throwError(() => ({
        error: 'account_locked',
        message: `Trop de tentatives. Réessayez dans ${this.lockoutTimeRemaining} secondes.`
      }));
    }

    // Simulation de validation avec comptes de test
    return new Observable(observer => {
      setTimeout(() => {
        const account = this.testAccounts.find(
          acc => acc.email === email && acc.password === password
        );

        if (account) {
          const response: AuthResponse = {
            token: 'fake-jwt-token-' + Math.random().toString(36).substr(2, 9),
            role: account.role,
            user: account.user
          };

          localStorage.setItem('currentUser', JSON.stringify(response));
          localStorage.setItem('token', response.token);
          this.currentUserSubject.next(response);
          this.failedAttempts = 0;
          this.lockoutTime = null;

          observer.next(response);
          observer.complete();
        } else {
          this.failedAttempts++;
          if (this.failedAttempts >= 5) {
            this.lockoutTime = Date.now() + 30000;
          }

          observer.error({
            error: 'invalid_credentials',
            message: 'Email ou mot de passe incorrect'
          });
        }
      }, 1000);
    });
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  redirectByRole(role: string): void {
    const routes: { [key: string]: string } = {
      'patient': '/patient/dashboard',
      'docteur': '/docteur/dashboard',
      'analyse': '/analyse/dashboard'
    };
    this.router.navigate([routes[role] || '/login']);
  }

  private getCsrfToken(): string {
    return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
  }

  isAuthenticated(): boolean {
    return !!this.currentUserValue?.token;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserRole(): string {
    return this.currentUserValue?.role || '';
  }

  getUserId(): string | null {
    return this.currentUserValue?.user.id || null;
  }

  public redirectUrl: string = '/';
}
