import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface OrdonnanceFilters {
  search?: string;
  dateDebut?: Date;
  dateFin?: Date;
  medecin?: string;
  page?: number;
  pageSize?: number;
}

export interface OrdonnanceDetailed {
  id: string;
  date: string;
  medecin: {
    nom: string;
    prenom: string;
    specialite: string;
    telephone: string;
    email: string;
  };
  patient: {
    nom: string;
    prenom: string;
    dateNaissance: string;
  };
  medicaments: Array<{
    nom: string;
    dosage: string;
    frequence: string;
    duree: string;
    instructions?: string;
  }>;
  statut: 'Active' | 'Expirée' | 'Annulée';
  validiteJusquau: string;
  notes?: string;
  numeroOrdonnance: string;
  dateCreation: string;
}

export interface OrdonnancesResponse {
  ordonnances: OrdonnanceDetailed[];
  total: number;
  page: number;
  pageSize: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrdonnanceService {
  private readonly API_URL = '/api/ordonnances';

  private mockOrdonnances: OrdonnanceDetailed[] = [
    {
      id: 'ORD-001',
      date: '10/05/2026',
      numeroOrdonnance: '2026-05-10-001',
      dateCreation: '10/05/2026 14:30',
      medecin: {
        nom: 'Martin',
        prenom: 'Sophie',
        specialite: 'Médecine Générale',
        telephone: '+216 71 123 456',
        email: 'dr.martin@hopital.tn'
      },
      patient: {
        nom: 'Dupont',
        prenom: 'Jean',
        dateNaissance: '15/03/1985'
      },
      medicaments: [
        {
          nom: 'Paracétamol 1000mg',
          dosage: '1 comprimé',
          frequence: '3 fois par jour',
          duree: '7 jours',
          instructions: 'À prendre après les repas avec un grand verre d\'eau'
        },
        {
          nom: 'Ibuprofène 400mg',
          dosage: '1 comprimé',
          frequence: 'Si douleur (max 3/jour)',
          duree: '5 jours',
          instructions: 'Ne pas prendre à jeun'
        }
      ],
      statut: 'Active',
      validiteJusquau: '17/05/2026',
      notes: 'Repos recommandé. Consulter si fièvre persiste au-delà de 3 jours.'
    },
    {
      id: 'ORD-002',
      date: '05/05/2026',
      numeroOrdonnance: '2026-05-05-002',
      dateCreation: '05/05/2026 10:15',
      medecin: {
        nom: 'Dubois',
        prenom: 'Pierre',
        specialite: 'Cardiologie',
        telephone: '+216 71 234 567',
        email: 'dr.dubois@hopital.tn'
      },
      patient: {
        nom: 'Dupont',
        prenom: 'Jean',
        dateNaissance: '15/03/1985'
      },
      medicaments: [
        {
          nom: 'Aspirine 100mg',
          dosage: '1 comprimé',
          frequence: '1 fois par jour le matin',
          duree: '30 jours',
          instructions: 'Traitement préventif cardiovasculaire'
        },
        {
          nom: 'Atorvastatine 20mg',
          dosage: '1 comprimé',
          frequence: '1 fois par jour le soir',
          duree: '30 jours',
          instructions: 'Pour contrôle du cholestérol'
        }
      ],
      statut: 'Active',
      validiteJusquau: '04/06/2026',
      notes: 'Contrôle sanguin à prévoir dans 1 mois.'
    },
    {
      id: 'ORD-003',
      date: '28/04/2026',
      numeroOrdonnance: '2026-04-28-003',
      dateCreation: '28/04/2026 16:45',
      medecin: {
        nom: 'Lefebvre',
        prenom: 'Jean',
        specialite: 'Pneumologie',
        telephone: '+216 71 345 678',
        email: 'dr.lefebvre@hopital.tn'
      },
      patient: {
        nom: 'Dupont',
        prenom: 'Jean',
        dateNaissance: '15/03/1985'
      },
      medicaments: [
        {
          nom: 'Amoxicilline 1g',
          dosage: '1 comprimé',
          frequence: '3 fois par jour',
          duree: '7 jours',
          instructions: 'Antibiotique - Terminer le traitement même si amélioration'
        },
        {
          nom: 'Sirop antitussif',
          dosage: '10ml',
          frequence: '3 fois par jour',
          duree: '5 jours'
        }
      ],
      statut: 'Expirée',
      validiteJusquau: '05/05/2026',
      notes: 'Traitement pour bronchite aiguë.'
    },
    {
      id: 'ORD-004',
      date: '15/04/2026',
      numeroOrdonnance: '2026-04-15-004',
      dateCreation: '15/04/2026 11:20',
      medecin: {
        nom: 'Martin',
        prenom: 'Sophie',
        specialite: 'Médecine Générale',
        telephone: '+216 71 123 456',
        email: 'dr.martin@hopital.tn'
      },
      patient: {
        nom: 'Dupont',
        prenom: 'Jean',
        dateNaissance: '15/03/1985'
      },
      medicaments: [
        {
          nom: 'Vitamine D 100000 UI',
          dosage: '1 ampoule',
          frequence: 'Dose unique',
          duree: '1 jour',
          instructions: 'Supplémentation vitaminique'
        }
      ],
      statut: 'Expirée',
      validiteJusquau: '22/04/2026'
    },
    {
      id: 'ORD-005',
      date: '01/04/2026',
      numeroOrdonnance: '2026-04-01-005',
      dateCreation: '01/04/2026 09:30',
      medecin: {
        nom: 'Moreau',
        prenom: 'Claire',
        specialite: 'Rhumatologie',
        telephone: '+216 71 456 789',
        email: 'dr.moreau@hopital.tn'
      },
      patient: {
        nom: 'Dupont',
        prenom: 'Jean',
        dateNaissance: '15/03/1985'
      },
      medicaments: [
        {
          nom: 'Diclofénac 50mg',
          dosage: '1 comprimé',
          frequence: '2 fois par jour',
          duree: '10 jours',
          instructions: 'Anti-inflammatoire pour douleur articulaire'
        }
      ],
      statut: 'Expirée',
      validiteJusquau: '11/04/2026',
      notes: 'Kinésithérapie recommandée.'
    }
  ];

  constructor(private http: HttpClient) {}

  getOrdonnancesPatient(patientId: string, filters: OrdonnanceFilters = {}): Observable<OrdonnancesResponse> {
    // Simulation avec filtres
    let filtered = [...this.mockOrdonnances];

    // Filtre recherche
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(ord =>
        ord.medecin.nom.toLowerCase().includes(search) ||
        ord.medecin.prenom.toLowerCase().includes(search) ||
        ord.medicaments.some(med => med.nom.toLowerCase().includes(search)) ||
        ord.numeroOrdonnance.toLowerCase().includes(search)
      );
    }

    // Filtre médecin
    if (filters.medecin) {
      filtered = filtered.filter(ord =>
        `${ord.medecin.prenom} ${ord.medecin.nom}` === filters.medecin
      );
    }

    // Filtre dates
    if (filters.dateDebut || filters.dateFin) {
      filtered = filtered.filter(ord => {
        const ordDate = this.parseDate(ord.date);
        if (filters.dateDebut && ordDate < filters.dateDebut) return false;
        if (filters.dateFin && ordDate > filters.dateFin) return false;
        return true;
      });
    }

    // Pagination
    const page = filters.page || 0;
    const pageSize = filters.pageSize || 10;
    const start = page * pageSize;
    const paginated = filtered.slice(start, start + pageSize);

    return of({
      ordonnances: paginated,
      total: filtered.length,
      page,
      pageSize
    }).pipe(delay(600));
  }

  getOrdonnanceById(id: string): Observable<OrdonnanceDetailed> {
    const ordonnance = this.mockOrdonnances.find(o => o.id === id);
    return of(ordonnance!).pipe(delay(300));
  }

  exportOrdonnancePDF(id: string): Observable<Blob> {
    // Simulation export PDF
    return of(new Blob(['PDF Ordonnance Content'], { type: 'application/pdf' })).pipe(delay(1000));
  }

  getMedecins(): Observable<string[]> {
    const medecins = [...new Set(this.mockOrdonnances.map(o => `${o.medecin.prenom} ${o.medecin.nom}`))];
    return of(medecins);
  }

  private parseDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split('/');
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  }
}
