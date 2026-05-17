import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface DossierComplet {
  patient: {
    id: string;
    nom: string;
    prenom: string;
    dateNaissance: string;
    adresse: string;
    telephone: string;
    email: string;
    qrCode: string;
  };
  medecinTraitant: {
    nom: string;
    prenom: string;
    specialite: string;
    telephone: string;
    email: string;
  } | null;
  ordonnances: Ordonnance[];
  analyses: Analyse[];
  images: ImageMedicale[];
  consultations: Consultation[];
  derniereMAJ: string;
}

export interface Ordonnance {
  id: string;
  date: string;
  medecin: {
    nom: string;
    prenom: string;
    specialite: string;
  };
  medicaments: Array<{
    nom: string;
    dosage: string;
    frequence: string;
    duree: string;
  }>;
  statut: 'Active' | 'Expirée' | 'Annulée';
  validiteJusquau: string;
  notes?: string;
}

export interface Analyse {
  id: string;
  type: string;
  date: string;
  laboratoire: string;
  prescripteur: string;
  resultats: Array<{
    parametre: string;
    valeur: string;
    unite: string;
    valeurReference: string;
    statut: 'Normal' | 'À surveiller' | 'Anormal';
  }>;
  commentaire?: string;
  fichierPDF?: string;
}

export interface ImageMedicale {
  id: string;
  type: string;
  date: string;
  partie: string;
  medecin: string;
  centre: string;
  description: string;
  url: string;
  thumbnail: string;
  compteRendu?: string;
}

export interface Consultation {
  id: string;
  date: string;
  medecin: {
    nom: string;
    prenom: string;
    specialite: string;
  };
  motif: string;
  diagnostic?: string;
  notes: string;
  type: 'consultation' | 'urgence' | 'suivi' | 'chirurgie';
  prescriptions?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class DossierService {
  private readonly API_URL = '/api/dossier';

  constructor(private http: HttpClient) {}

  getDossierComplet(patientId: string): Observable<DossierComplet> {
    // Simulation données - À remplacer par un vrai appel HTTP
    return of({
      patient: {
        id: 'PAT-123456',
        nom: 'Dupont',
        prenom: 'Jean',
        dateNaissance: '15/03/1985',
        adresse: '123 Rue de la Santé, 75013 Paris',
        telephone: '+216 20 123 456',
        email: 'jean.dupont@email.com',
        qrCode: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0id2hpdGUiLz48dGV4dCB4PSIxMDAiIHk9IjEwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxMiIgZmlsbD0iYmxhY2siPlFSIENvZGU8L3RleHQ+PC9zdmc+'
      },
      medecinTraitant: {
        nom: 'Martin',
        prenom: 'Sophie',
        specialite: 'Médecine Générale',
        telephone: '+216 71 123 456',
        email: 'dr.martin@hopital.tn'
      },
      ordonnances: [
        {
          id: 'ORD-001',
          date: '10/05/2026',
          medecin: {
            nom: 'Martin',
            prenom: 'Sophie',
            specialite: 'Médecine Générale'
          },
          medicaments: [
            {
              nom: 'Paracétamol',
              dosage: '1000mg',
              frequence: '3 fois par jour',
              duree: '7 jours'
            },
            {
              nom: 'Ibuprofène',
              dosage: '400mg',
              frequence: 'Si douleur',
              duree: '5 jours'
            }
          ],
          statut: 'Active' as const,
          validiteJusquau: '17/05/2026',
          notes: 'À prendre après les repas'
        },
        {
          id: 'ORD-002',
          date: '05/05/2026',
          medecin: {
            nom: 'Dubois',
            prenom: 'Pierre',
            specialite: 'Cardiologie'
          },
          medicaments: [
            {
              nom: 'Aspirine',
              dosage: '100mg',
              frequence: '1 fois par jour',
              duree: '30 jours'
            }
          ],
          statut: 'Active' as const,
          validiteJusquau: '04/06/2026'
        }
      ],
      analyses: [
        {
          id: 'ANA-001',
          type: 'Bilan sanguin complet',
          date: '12/05/2026',
          laboratoire: 'Laboratoire Central',
          prescripteur: 'Dr. Martin Sophie',
          resultats: [
            {
              parametre: 'Glycémie',
              valeur: '1.05',
              unite: 'g/L',
              valeurReference: '0.70 - 1.10',
              statut: 'Normal' as const
            },
            {
              parametre: 'Cholestérol total',
              valeur: '2.20',
              unite: 'g/L',
              valeurReference: '< 2.00',
              statut: 'À surveiller' as const
            },
            {
              parametre: 'Hémoglobine',
              valeur: '14.5',
              unite: 'g/dL',
              valeurReference: '13.0 - 17.0',
              statut: 'Normal' as const
            }
          ],
          commentaire: 'Légère élévation du cholestérol, surveillance recommandée'
        },
        {
          id: 'ANA-002',
          type: 'Analyse d\'urine',
          date: '08/05/2026',
          laboratoire: 'Laboratoire Central',
          prescripteur: 'Dr. Martin Sophie',
          resultats: [
            {
              parametre: 'pH',
              valeur: '6.5',
              unite: '',
              valeurReference: '5.0 - 8.0',
              statut: 'Normal' as const
            },
            {
              parametre: 'Protéines',
              valeur: 'Négatif',
              unite: '',
              valeurReference: 'Négatif',
              statut: 'Normal' as const
            }
          ]
        }
      ],
      images: [
        {
          id: 'IMG-001',
          type: 'Radiographie',
          date: '15/04/2026',
          partie: 'Thorax',
          medecin: 'Dr. Lefebvre Jean',
          centre: 'Centre d\'Imagerie Médicale',
          description: 'Radiographie pulmonaire de contrôle',
          url: 'https://via.placeholder.com/800x600/1A6FBF/FFFFFF?text=Radio+Thorax',
          thumbnail: 'https://via.placeholder.com/200x150/1A6FBF/FFFFFF?text=Radio',
          compteRendu: 'Poumons clairs, pas d\'anomalie détectée'
        },
        {
          id: 'IMG-002',
          type: 'IRM',
          date: '10/03/2026',
          partie: 'Genou droit',
          medecin: 'Dr. Moreau Claire',
          centre: 'Centre d\'Imagerie Médicale',
          description: 'IRM suite à douleur persistante',
          url: 'https://via.placeholder.com/800x600/27AE8F/FFFFFF?text=IRM+Genou',
          thumbnail: 'https://via.placeholder.com/200x150/27AE8F/FFFFFF?text=IRM',
          compteRendu: 'Légère inflammation du ménisque interne'
        }
      ],
      consultations: [
        {
          id: 'CONS-001',
          date: '10/05/2026',
          medecin: {
            nom: 'Martin',
            prenom: 'Sophie',
            specialite: 'Médecine Générale'
          },
          motif: 'Consultation de suivi',
          diagnostic: 'État général satisfaisant',
          notes: 'Patient en bonne santé. Contrôle du cholestérol recommandé dans 3 mois.',
          type: 'suivi' as const,
          prescriptions: ['ORD-001']
        },
        {
          id: 'CONS-002',
          date: '05/05/2026',
          medecin: {
            nom: 'Dubois',
            prenom: 'Pierre',
            specialite: 'Cardiologie'
          },
          motif: 'Bilan cardiologique',
          diagnostic: 'Fonction cardiaque normale',
          notes: 'ECG normal. Tension artérielle stable. Poursuite du traitement préventif.',
          type: 'consultation' as const,
          prescriptions: ['ORD-002']
        },
        {
          id: 'CONS-003',
          date: '15/04/2026',
          medecin: {
            nom: 'Lefebvre',
            prenom: 'Jean',
            specialite: 'Pneumologie'
          },
          motif: 'Toux persistante',
          diagnostic: 'Bronchite aiguë',
          notes: 'Radiographie pulmonaire normale. Traitement symptomatique prescrit.',
          type: 'consultation' as const
        }
      ],
      derniereMAJ: '17/05/2026 14:30'
    }).pipe(delay(1000));
  }

  exportPDF(patientId: string): Observable<Blob> {
    // Simulation export PDF
    return of(new Blob(['PDF Content'], { type: 'application/pdf' })).pipe(delay(1500));
  }

  updatePatientInfo(patientId: string, data: any): Observable<any> {
    // Simulation mise à jour
    return of({ success: true, message: 'Informations mises à jour' }).pipe(delay(800));
  }
}
