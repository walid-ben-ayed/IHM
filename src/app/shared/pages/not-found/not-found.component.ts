import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="error-container">
      <div class="error-content">
        <mat-icon class="error-icon">medical_services</mat-icon>
        <h1>404</h1>
        <h2>Page introuvable</h2>
        <p>La page que vous recherchez n'existe pas ou a été déplacée.</p>
        <div class="actions">
          <button mat-raised-button color="primary" routerLink="/">
            <mat-icon>home</mat-icon>
            Retourner à l'accueil
          </button>
          <button mat-stroked-button routerLink="/login">
            <mat-icon>login</mat-icon>
            Se connecter
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .error-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #F4F6FA 0%, #E2E8F0 100%);
      padding: 2rem;
    }

    .error-content {
      text-align: center;
      max-width: 500px;
    }

    .error-icon {
      font-size: 8rem;
      width: 8rem;
      height: 8rem;
      color: #1A6FBF;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    h1 {
      font-family: 'DM Sans', sans-serif;
      font-size: 6rem;
      font-weight: 700;
      color: #1A202C;
      margin: 0;
    }

    h2 {
      font-family: 'DM Sans', sans-serif;
      font-size: 2rem;
      font-weight: 700;
      color: #1A202C;
      margin: 1rem 0;
    }

    p {
      font-family: 'Nunito', sans-serif;
      font-size: 1.125rem;
      color: #4A5568;
      margin: 0 0 2rem;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    button {
      font-family: 'Nunito', sans-serif;
      font-weight: 600;
    }

    button mat-icon {
      margin-right: 0.5rem;
    }
  `]
})
export class NotFoundComponent {}
