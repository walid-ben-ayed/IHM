import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface AnalyseFilters {
  type?: string;
  dateDebut?: Date;
  dateFin?: Date;
  statut?: string;
}

export interface ParametreAnalyse {
  parametre: string;
  valeur: string;
  unite: string;
  valeurReference: string;
  valeurMin?: number;
  valeurMax?: number;
  valeurObtenue?: number;
  statut: 'Normal' | 'À surveiller' | 'Anormal';
}

export interface AnalyseMedicale {
  id: string;
  type: string;
  date: string;
  dateAjout: string;
  dateModification?: string;
  centre: string;
  laboratoire: string;
  prescripteur: string;
  resultatGlobal: string;
  statut: 'Normal' | 'À surveiller' | 'Anormal' | 'En cours';
  parametres: ParametreAnalyse[];
  commentaireTechnicien?: string;
  fichierPDF?: string;
}

export interface AnalysesStats {
  total: number;
  normales: number;
  anormales: number;
  enCours: number;
  aSurveiller: number;
}

@Injectable({
  providedIn: 'root'
})
export class AnalyseService {
  private readonly API_URL = '/api/analyses';

  private mockAnalyses: AnalyseMedicale[] = [
    {
      id: 'ANA-001',
      type: 'Bilan sanguin complet (NFS)',
      date: '12/05/2026',
      dateAjout: '12/05/2026 16:30',
      dateModification: '13/05/2026 09:15',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Martin Sophie',
      resultatGlobal: 'Résultats dans les normes',
      statut: 'Normal',
      parametres: [
        {
          parametre: 'Hémoglobine',
          valeur: '14.5',
          unite: 'g/dL',
          valeurReference: '13.0 - 17.0',
          valeurMin: 13.0,
          valeurMax: 17.0,
          valeurObtenue: 14.5,
          statut: 'Normal'
        },
        {
          parametre: 'Globules blancs',
          valeur: '7200',
          unite: '/mm³',
          valeurReference: '4000 - 10000',
          valeurMin: 4000,
          valeurMax: 10000,
          valeurObtenue: 7200,
          statut: 'Normal'
        },
        {
          parametre: 'Plaquettes',
          valeur: '250000',
          unite: '/mm³',
          valeurReference: '150000 - 400000',
          valeurMin: 150000,
          valeurMax: 400000,
          valeurObtenue: 250000,
          statut: 'Normal'
        }
      ],
      commentaireTechnicien: 'Tous les paramètres sont dans les valeurs normales. Aucune anomalie détectée.'
    },
    {
      id: 'ANA-002',
      type: 'Bilan lipidique',
      date: '10/05/2026',
      dateAjout: '10/05/2026 14:20',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Dubois Pierre',
      resultatGlobal: 'Cholestérol légèrement élevé',
      statut: 'À surveiller',
      parametres: [
        {
          parametre: 'Cholestérol total',
          valeur: '2.20',
          unite: 'g/L',
          valeurReference: '< 2.00',
          valeurMin: 0,
          valeurMax: 2.00,
          valeurObtenue: 2.20,
          statut: 'À surveiller'
        },
        {
          parametre: 'HDL Cholestérol',
          valeur: '0.55',
          unite: 'g/L',
          valeurReference: '> 0.40',
          valeurMin: 0.40,
          valeurMax: 2.00,
          valeurObtenue: 0.55,
          statut: 'Normal'
        },
        {
          parametre: 'LDL Cholestérol',
          valeur: '1.45',
          unite: 'g/L',
          valeurReference: '< 1.60',
          valeurMin: 0,
          valeurMax: 1.60,
          valeurObtenue: 1.45,
          statut: 'Normal'
        },
        {
          parametre: 'Triglycérides',
          valeur: '1.10',
          unite: 'g/L',
          valeurReference: '< 1.50',
          valeurMin: 0,
          valeurMax: 1.50,
          valeurObtenue: 1.10,
          statut: 'Normal'
        }
      ],
      commentaireTechnicien: 'Légère élévation du cholestérol total. Surveillance et adaptation du régime alimentaire recommandées.'
    },
    {
      id: 'ANA-003',
      type: 'Glycémie à jeun',
      date: '08/05/2026',
      dateAjout: '08/05/2026 10:45',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Martin Sophie',
      resultatGlobal: 'Glycémie normale',
      statut: 'Normal',
      parametres: [
        {
          parametre: 'Glucose',
          valeur: '0.95',
          unite: 'g/L',
          valeurReference: '0.70 - 1.10',
          valeurMin: 0.70,
          valeurMax: 1.10,
          valeurObtenue: 0.95,
          statut: 'Normal'
        }
      ],
      commentaireTechnicien: 'Glycémie dans les normes. Pas de signe de diabète.'
    },
    {
      id: 'ANA-004',
      type: 'Fonction rénale',
      date: '05/05/2026',
      dateAjout: '05/05/2026 11:30',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Dubois Pierre',
      resultatGlobal: 'Fonction rénale normale',
      statut: 'Normal',
      parametres: [
        {
          parametre: 'Créatinine',
          valeur: '10',
          unite: 'mg/L',
          valeurReference: '7 - 13',
          valeurMin: 7,
          valeurMax: 13,
          valeurObtenue: 10,
          statut: 'Normal'
        },
        {
          parametre: 'Urée',
          valeur: '0.35',
          unite: 'g/L',
          valeurReference: '0.15 - 0.45',
          valeurMin: 0.15,
          valeurMax: 0.45,
          valeurObtenue: 0.35,
          statut: 'Normal'
        },
        {
          parametre: 'Acide urique',
          valeur: '55',
          unite: 'mg/L',
          valeurReference: '35 - 70',
          valeurMin: 35,
          valeurMax: 70,
          valeurObtenue: 55,
          statut: 'Normal'
        }
      ]
    },
    {
      id: 'ANA-005',
      type: 'Fonction hépatique',
      date: '28/04/2026',
      dateAjout: '28/04/2026 15:00',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Martin Sophie',
      resultatGlobal: 'Transaminases légèrement élevées',
      statut: 'À surveiller',
      parametres: [
        {
          parametre: 'ALAT (TGP)',
          valeur: '48',
          unite: 'UI/L',
          valeurReference: '< 45',
          valeurMin: 0,
          valeurMax: 45,
          valeurObtenue: 48,
          statut: 'À surveiller'
        },
        {
          parametre: 'ASAT (TGO)',
          valeur: '42',
          unite: 'UI/L',
          valeurReference: '< 40',
          valeurMin: 0,
          valeurMax: 40,
          valeurObtenue: 42,
          statut: 'À surveiller'
        },
        {
          parametre: 'Gamma GT',
          valeur: '35',
          unite: 'UI/L',
          valeurReference: '< 55',
          valeurMin: 0,
          valeurMax: 55,
          valeurObtenue: 35,
          statut: 'Normal'
        }
      ],
      commentaireTechnicien: 'Légère élévation des transaminases. Contrôle recommandé dans 1 mois.'
    },
    {
      id: 'ANA-006',
      type: 'Analyse d\'urine',
      date: '20/04/2026',
      dateAjout: '20/04/2026 09:15',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Martin Sophie',
      resultatGlobal: 'Analyse normale',
      statut: 'Normal',
      parametres: [
        {
          parametre: 'pH',
          valeur: '6.5',
          unite: '',
          valeurReference: '5.0 - 8.0',
          statut: 'Normal'
        },
        {
          parametre: 'Protéines',
          valeur: 'Négatif',
          unite: '',
          valeurReference: 'Négatif',
          statut: 'Normal'
        },
        {
          parametre: 'Glucose',
          valeur: 'Négatif',
          unite: '',
          valeurReference: 'Négatif',
          statut: 'Normal'
        },
        {
          parametre: 'Leucocytes',
          valeur: 'Négatif',
          unite: '',
          valeurReference: 'Négatif',
          statut: 'Normal'
        }
      ]
    },
    {
      id: 'ANA-007',
      type: 'Vitamine D',
      date: '15/04/2026',
      dateAjout: '15/04/2026 14:00',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Martin Sophie',
      resultatGlobal: 'Carence en vitamine D',
      statut: 'Anormal',
      parametres: [
        {
          parametre: '25-OH Vitamine D',
          valeur: '18',
          unite: 'ng/mL',
          valeurReference: '30 - 100',
          valeurMin: 30,
          valeurMax: 100,
          valeurObtenue: 18,
          statut: 'Anormal'
        }
      ],
      commentaireTechnicien: 'Carence en vitamine D détectée. Supplémentation recommandée.'
    },
    {
      id: 'ANA-008',
      type: 'Thyroïde (TSH)',
      date: '10/04/2026',
      dateAjout: '10/04/2026 11:00',
      centre: 'Laboratoire Central',
      laboratoire: 'BioLab Tunis',
      prescripteur: 'Dr. Dubois Pierre',
      resultatGlobal: 'En attente de validation',
      statut: 'En cours',
      parametres: [
        {
          parametre: 'TSH',
          valeur: 'En cours',
          unite: 'mUI/L',
          valeurReference: '0.4 - 4.0',
          statut: 'Normal'
        }
      ],
      commentaireTechnicien: 'Analyse en cours de traitement. Résultats disponibles sous 24h.'
    }
  ];

  constructor(private http: HttpClient) {}

  getAnalysesPatient(patientId: string, filters: AnalyseFilters = {}): Observable<AnalyseMedicale[]> {
    let filtered = [...this.mockAnalyses];

    // Filtre par type
    if (filters.type) {
      filtered = filtered.filter(a => a.type === filters.type);
    }

    // Filtre par statut
    if (filters.statut) {
      filtered = filtered.filter(a => a.statut === filters.statut);
    }

    // Filtre par dates
    if (filters.dateDebut || filters.dateFin) {
      filtered = filtered.filter(a => {
        const analyseDate = this.parseDate(a.date);
        if (filters.dateDebut && analyseDate < filters.dateDebut) return false;
        if (filters.dateFin && analyseDate > filters.dateFin) return false;
        return true;
      });
    }

    return of(filtered).pipe(delay(600));
  }

  getAnalyseById(id: string): Observable<AnalyseMedicale> {
    const analyse = this.mockAnalyses.find(a => a.id === id);
    return of(analyse!).pipe(delay(300));
  }

  getAnalysesStats(patientId: string): Observable<AnalysesStats> {
    const stats: AnalysesStats = {
      total: this.mockAnalyses.length,
      normales: this.mockAnalyses.filter(a => a.statut === 'Normal').length,
      anormales: this.mockAnalyses.filter(a => a.statut === 'Anormal').length,
      enCours: this.mockAnalyses.filter(a => a.statut === 'En cours').length,
      aSurveiller: this.mockAnalyses.filter(a => a.statut === 'À surveiller').length
    };
    return of(stats).pipe(delay(400));
  }

  getTypesAnalyses(): Observable<string[]> {
    const types = [...new Set(this.mockAnalyses.map(a => a.type))];
    return of(types);
  }

  exportCSV(analyses: AnalyseMedicale[]): void {
    const headers = ['Type', 'Date', 'Centre', 'Résultat', 'Statut'];
    const rows = analyses.map(a => [
      a.type,
      a.date,
      a.centre,
      a.resultatGlobal,
      a.statut
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `analyses-medicales-${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private parseDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split('/');
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  }
}
