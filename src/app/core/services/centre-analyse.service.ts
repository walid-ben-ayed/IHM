import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface AnalyseDashboardData {
  personnel: {
    id: string;
    nom: string;
    prenom: string;
    centreName: string;
  };
  stats: {
    analysesAujourdhui: number;
    imagesCeMois: number;
    demandesEnAttente: number;
    totalAnalyses: number;
  };
  demandesEnAttente: Array<{
    id: string;
    patient: string;
    type: string;
    medecin: string;
    urgence: 'Normal' | 'Urgent' | 'Très urgent';
    date: string;
  }>;
  dernieresAnalyses: Array<{
    id: string;
    patient: string;
    type: string;
    date: string;
    statut: 'Normal' | 'À surveiller' | 'Anormal';
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class CentreAnalyseService {
  constructor() {}

  getDashboardData(centreId: string): Observable<AnalyseDashboardData> {
    // Simulation données dashboard centre d'analyse
    return of({
      personnel: {
        id: 'TECH-001',
        nom: 'Benali',
        prenom: 'Fatima',
        centreName: 'Centre d\'Analyse Médical de Tunis'
      },
      stats: {
        analysesAujourdhui: 23,
        imagesCeMois: 147,
        demandesEnAttente: 5,
        totalAnalyses: 3456
      },
      demandesEnAttente: [
        {
          id: 'DEM-001',
          patient: 'Jean Dupont',
          type: 'NFS (Numération Formule Sanguine)',
          medecin: 'Dr. Martin',
          urgence: 'Très urgent' as const,
          date: '17/05/2026'
        },
        {
          id: 'DEM-002',
          patient: 'Marie Bernard',
          type: 'IRM Cérébrale',
          medecin: 'Dr. Dubois',
          urgence: 'Urgent' as const,
          date: '16/05/2026'
        },
        {
          id: 'DEM-003',
          patient: 'Pierre Laurent',
          type: 'Bilan hépatique',
          medecin: 'Dr. Martin',
          urgence: 'Normal' as const,
          date: '15/05/2026'
        },
        {
          id: 'DEM-004',
          patient: 'Sophie Moreau',
          type: 'Radio thorax',
          medecin: 'Dr. Petit',
          urgence: 'Urgent' as const,
          date: '15/05/2026'
        },
        {
          id: 'DEM-005',
          patient: 'Luc Dubois',
          type: 'Glycémie à jeun',
          medecin: 'Dr. Martin',
          urgence: 'Normal' as const,
          date: '14/05/2026'
        }
      ],
      dernieresAnalyses: [
        {
          id: 'ANA-201',
          patient: 'Ahmed Ben Ali',
          type: 'NFS',
          date: '17/05/2026',
          statut: 'Normal' as const
        },
        {
          id: 'ANA-202',
          patient: 'Leila Trabelsi',
          type: 'Glycémie',
          date: '17/05/2026',
          statut: 'À surveiller' as const
        },
        {
          id: 'ANA-203',
          patient: 'Mohamed Gharbi',
          type: 'Bilan lipidique',
          date: '16/05/2026',
          statut: 'Anormal' as const
        },
        {
          id: 'ANA-204',
          patient: 'Samira Kacem',
          type: 'TSH',
          date: '16/05/2026',
          statut: 'Normal' as const
        }
      ]
    }).pipe(delay(800));
  }
}
