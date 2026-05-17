import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface ImageMedicale {
  id: string;
  type: 'Radio' | 'IRM' | 'Scanner' | 'Échographie';
  nom: string;
  description: string;
  date: string;
  dateAjout: string;
  partie: string;
  centre: string;
  medecin: string;
  url: string;
  thumbnail: string;
  compteRendu?: string;
  taille?: string;
}

export interface ImageFilters {
  type?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ImageMedicaleService {
  private readonly API_URL = '/api/images';

  private mockImages: ImageMedicale[] = [
    {
      id: 'IMG-001',
      type: 'Radio',
      nom: 'Radiographie thorax',
      description: 'Radiographie pulmonaire de contrôle',
      date: '15/05/2026',
      dateAjout: '15/05/2026 16:30',
      partie: 'Thorax',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Lefebvre Jean',
      url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop',
      compteRendu: 'Poumons clairs, pas d\'anomalie détectée. Cœur de taille normale.',
      taille: '2.4 MB'
    },
    {
      id: 'IMG-002',
      type: 'IRM',
      nom: 'IRM genou droit',
      description: 'IRM suite à douleur persistante',
      date: '10/05/2026',
      dateAjout: '10/05/2026 14:20',
      partie: 'Genou droit',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Moreau Claire',
      url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=300&fit=crop',
      compteRendu: 'Légère inflammation du ménisque interne. Pas de rupture ligamentaire.',
      taille: '5.8 MB'
    },
    {
      id: 'IMG-003',
      type: 'Scanner',
      nom: 'Scanner cérébral',
      description: 'Scanner de contrôle post-traumatique',
      date: '05/05/2026',
      dateAjout: '05/05/2026 11:00',
      partie: 'Crâne',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Bernard Thomas',
      url: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=300&fit=crop',
      compteRendu: 'Aucune anomalie détectée. Structures cérébrales normales.',
      taille: '8.2 MB'
    },
    {
      id: 'IMG-004',
      type: 'Échographie',
      nom: 'Échographie abdominale',
      description: 'Échographie de contrôle',
      date: '28/04/2026',
      dateAjout: '28/04/2026 09:30',
      partie: 'Abdomen',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Petit Marie',
      url: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop',
      compteRendu: 'Organes abdominaux sans particularité. Foie, rate, reins normaux.',
      taille: '1.9 MB'
    },
    {
      id: 'IMG-005',
      type: 'Radio',
      nom: 'Radiographie colonne vertébrale',
      description: 'Radiographie lombaire',
      date: '20/04/2026',
      dateAjout: '20/04/2026 15:45',
      partie: 'Colonne lombaire',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Lefebvre Jean',
      url: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=400&h=300&fit=crop',
      compteRendu: 'Légère arthrose L4-L5. Pas de tassement vertébral.',
      taille: '3.1 MB'
    },
    {
      id: 'IMG-006',
      type: 'IRM',
      nom: 'IRM cervicale',
      description: 'IRM rachis cervical',
      date: '15/04/2026',
      dateAjout: '15/04/2026 10:20',
      partie: 'Rachis cervical',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Moreau Claire',
      url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
      compteRendu: 'Discopathie C5-C6 sans conflit radiculaire.',
      taille: '6.5 MB'
    },
    {
      id: 'IMG-007',
      type: 'Scanner',
      nom: 'Scanner thoracique',
      description: 'Scanner thorax haute résolution',
      date: '10/04/2026',
      dateAjout: '10/04/2026 14:00',
      partie: 'Thorax',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Bernard Thomas',
      url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400&h=300&fit=crop',
      compteRendu: 'Parenchyme pulmonaire normal. Pas de nodule suspect.',
      taille: '9.7 MB'
    },
    {
      id: 'IMG-008',
      type: 'Échographie',
      nom: 'Échographie cardiaque',
      description: 'Échocardiographie doppler',
      date: '05/04/2026',
      dateAjout: '05/04/2026 11:30',
      partie: 'Cœur',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Dubois Pierre',
      url: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=400&h=300&fit=crop',
      compteRendu: 'Fonction cardiaque normale. Fraction d\'éjection à 60%.',
      taille: '2.2 MB'
    },
    {
      id: 'IMG-009',
      type: 'Radio',
      nom: 'Radiographie main droite',
      description: 'Radiographie suite à traumatisme',
      date: '01/04/2026',
      dateAjout: '01/04/2026 16:15',
      partie: 'Main droite',
      centre: 'Centre d\'Imagerie Médicale',
      medecin: 'Dr. Lefebvre Jean',
      url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop',
      compteRendu: 'Pas de fracture visible. Structures osseuses normales.',
      taille: '1.8 MB'
    }
  ];

  constructor(private http: HttpClient) {}

  getImages(patientId: string, filters: ImageFilters = {}): Observable<ImageMedicale[]> {
    let filtered = [...this.mockImages];

    if (filters.type) {
      filtered = filtered.filter(img => img.type === filters.type);
    }

    return of(filtered).pipe(delay(600));
  }

  getImageById(id: string): Observable<ImageMedicale> {
    const image = this.mockImages.find(img => img.id === id);
    return of(image!).pipe(delay(300));
  }

  downloadImage(image: ImageMedicale): void {
    // Simulation téléchargement
    fetch(image.url)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${image.nom.replace(/\s+/g, '-')}.jpg`;
        link.click();
        window.URL.revokeObjectURL(url);
      });
  }

  getTypesImages(): string[] {
    return ['Radio', 'IRM', 'Scanner', 'Échographie'];
  }
}
