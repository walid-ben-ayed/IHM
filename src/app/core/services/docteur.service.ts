import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface DocteurDashboardData {
  docteur: {
    id: string;
    nom: string;
    prenom: string;
    specialite: string;
    numeroLicence: string;
  };
  stats: {
    totalPatients: number;
    ordonnancesCeMois: number;
    analysesDemandees: number;
    patientsAujourdhui: number;
  };
  derniersPatients: Array<{
    id: string;
    prenom: string;
    nom: string;
    derniereConsultation: string;
  }>;
  ordonnancesRecentes: Array<{
    id: string;
    patient: string;
    date: string;
    medicaments: string[];
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class DocteurService {
  constructor() {}

  getDashboardData(docteurId: string): Observable<DocteurDashboardData> {
    // Simulation données dashboard docteur
    return of({
      docteur: {
        id: docteurId,
        nom: 'Martin',
        prenom: 'Sophie',
        specialite: 'Médecine Générale',
        numeroLicence: 'LIC-2024-789456'
      },
      stats: {
        totalPatients: 247,
        ordonnancesCeMois: 89,
        analysesDemandees: 34,
        patientsAujourdhui: 12
      },
      derniersPatients: [
        { id: 'PAT-001', prenom: 'Jean', nom: 'Dupont', derniereConsultation: '16/05/2026' },
        { id: 'PAT-002', prenom: 'Marie', nom: 'Bernard', derniereConsultation: '15/05/2026' },
        { id: 'PAT-003', prenom: 'Pierre', nom: 'Dubois', derniereConsultation: '14/05/2026' },
        { id: 'PAT-004', prenom: 'Sophie', nom: 'Laurent', derniereConsultation: '13/05/2026' },
        { id: 'PAT-005', prenom: 'Luc', nom: 'Moreau', derniereConsultation: '12/05/2026' }
      ],
      ordonnancesRecentes: [
        {
          id: 'ORD-101',
          patient: 'Jean Dupont',
          date: '16/05/2026',
          medicaments: ['Doliprane 1000mg', 'Amoxicilline 500mg', 'Ibuprofène 400mg']
        },
        {
          id: 'ORD-102',
          patient: 'Marie Bernard',
          date: '15/05/2026',
          medicaments: ['Paracétamol 500mg', 'Vitamine D']
        },
        {
          id: 'ORD-103',
          patient: 'Pierre Dubois',
          date: '14/05/2026',
          medicaments: ['Aspirine 100mg', 'Atorvastatine 20mg']
        }
      ]
    }).pipe(delay(800));
  }
}
