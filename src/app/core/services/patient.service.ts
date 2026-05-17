import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface PatientRegistration {
  prenom: string;
  nom: string;
  dateNaissance: Date;
  genre: string;
  telephone: string;
  email: string;
  adresse: string;
  ville: string;
  motDePasse: string;
}

export interface RegistrationResponse {
  success: boolean;
  patient: {
    id: string;
    email: string;
    nom: string;
    prenom: string;
    qrCode: string;
  };
  message: string;
}

export interface DashboardData {
  patient: {
    id: string;
    nom: string;
    prenom: string;
    qrCode: string;
  };
  stats: {
    ordonnances: number;
    analyses: number;
    images: number;
    derniereConsultation: string;
  };
  dernieresOrdonnances: Array<{
    id: string;
    date: string;
    medecin: string;
    statut: string;
  }>;
  dernieresAnalyses: Array<{
    id: string;
    type: string;
    date: string;
    resultat: string;
    statut: 'Normal' | 'À surveiller' | 'Anormal';
  }>;
}

export interface PatientProfil {
  id: string;
  prenom: string;
  nom: string;
  dateNaissance: string;
  adresse: string;
  telephone: string;
  email: string;
  qrCode: string;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private readonly API_URL = '/api/patients';
  private registeredEmails = new Set<string>(['test@example.com']);

  constructor(private http: HttpClient) {}

  register(data: PatientRegistration): Observable<RegistrationResponse> {
    // Simulation API - À remplacer par un vrai appel HTTP
    return of({
      success: true,
      patient: {
        id: 'PAT-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        email: data.email,
        nom: data.nom,
        prenom: data.prenom,
        qrCode: this.generateQRCode(data)
      },
      message: 'Inscription réussie'
    }).pipe(delay(1500));
  }

  checkEmailUnique(email: string): Observable<boolean> {
    // Simulation vérification unicité email
    return of(!this.registeredEmails.has(email)).pipe(delay(400));
  }

  getDashboardData(): Observable<DashboardData> {
    // Simulation données dashboard
    return of({
      patient: {
        id: 'PAT-123456',
        nom: 'Dupont',
        prenom: 'Jean',
        qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
      },
      stats: {
        ordonnances: 12,
        analyses: 8,
        images: 5,
        derniereConsultation: '15/05/2026'
      },
      dernieresOrdonnances: [
        { id: 'ORD-001', date: '10/05/2026', medecin: 'Dr. Martin', statut: 'Active' },
        { id: 'ORD-002', date: '05/05/2026', medecin: 'Dr. Dubois', statut: 'Expirée' },
        { id: 'ORD-003', date: '01/05/2026', medecin: 'Dr. Martin', statut: 'Active' }
      ],
      dernieresAnalyses: [
        { id: 'ANA-001', type: 'Analyse sanguine', date: '12/05/2026', resultat: 'Complet', statut: 'Normal' as const },
        { id: 'ANA-002', type: 'Glycémie', date: '08/05/2026', resultat: '1.2 g/L', statut: 'À surveiller' as const },
        { id: 'ANA-003', type: 'Cholestérol', date: '03/05/2026', resultat: '2.5 g/L', statut: 'Normal' as const }
      ]
    }).pipe(delay(800));
  }

  getPatientProfil(patientId: string): Observable<PatientProfil> {
    // Simulation récupération profil patient
    return of({
      id: patientId,
      prenom: 'Jean',
      nom: 'Dupont',
      dateNaissance: '15/03/1985',
      adresse: '123 Rue de la Santé, 75013 Paris',
      telephone: '0612345678',
      email: 'jean.dupont@email.com',
      qrCode: this.generateQRCodeForPatient(patientId)
    }).pipe(delay(600));
  }

  updateProfil(patientId: string, data: Partial<PatientProfil>): Observable<{ success: boolean }> {
    // Simulation mise à jour profil
    console.log('Mise à jour profil:', patientId, data);
    return of({ success: true }).pipe(delay(800));
  }

  updatePassword(patientId: string, currentPassword: string, newPassword: string): Observable<{ success: boolean }> {
    // Simulation mise à jour mot de passe
    // Vérification mot de passe actuel (simulé)
    if (currentPassword === 'wrongpassword') {
      return throwError(() => ({ status: 401, message: 'Mot de passe incorrect' })).pipe(delay(500));
    }
    
    console.log('Mise à jour mot de passe pour:', patientId);
    return of({ success: true }).pipe(delay(800));
  }

  private generateQRCodeForPatient(patientId: string): string {
    // Génération QR code pour un patient existant
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="white"/>
        <rect x="20" y="20" width="160" height="160" fill="none" stroke="black" stroke-width="2"/>
        <text x="100" y="100" text-anchor="middle" font-size="14" font-weight="bold" fill="black">QR CODE</text>
        <text x="100" y="120" text-anchor="middle" font-size="10" fill="gray">${patientId}</text>
      </svg>
    `)}`;
  }

  private generateQRCode(data: PatientRegistration): string {
    // Génération QR code simulée - À remplacer par une vraie bibliothèque QR
    const patientData = `${data.prenom} ${data.nom} - ${data.email}`;
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="white"/>
        <text x="100" y="100" text-anchor="middle" font-size="12" fill="black">QR Code</text>
        <text x="100" y="120" text-anchor="middle" font-size="8" fill="gray">${patientData}</text>
      </svg>
    `)}`;
  }

  searchPatients(query: string): Observable<any[]> {
    // Simulation recherche patients
    const mockPatients = [
      { id: 'PAT-001', prenom: 'Jean', nom: 'Dupont', dateNaissance: '15/03/1985' },
      { id: 'PAT-002', prenom: 'Marie', nom: 'Bernard', dateNaissance: '22/07/1990' },
      { id: 'PAT-003', prenom: 'Pierre', nom: 'Dubois', dateNaissance: '10/11/1978' },
      { id: 'PAT-004', prenom: 'Sophie', nom: 'Laurent', dateNaissance: '05/05/1995' },
      { id: 'PAT-005', prenom: 'Luc', nom: 'Moreau', dateNaissance: '18/09/1982' }
    ];

    const filtered = mockPatients.filter(p => 
      p.nom.toLowerCase().includes(query.toLowerCase()) ||
      p.prenom.toLowerCase().includes(query.toLowerCase()) ||
      p.id.toLowerCase().includes(query.toLowerCase())
    );

    return of(filtered).pipe(delay(300));
  }
}
