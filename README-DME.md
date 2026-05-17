# 🏥 Système DME Hospitalier - Modules Authentification & Patient

## 📋 Description

Application Angular complète pour le Système de Dossier Médical Électronique (DME) conforme aux normes IHM médicales.

## ✨ Fonctionnalités Implémentées

### Module Authentification

#### Page de Connexion (`/login`)
- ✅ Interface responsive (mobile-first)
- ✅ Formulaire réactif avec validation
- ✅ Authentification multi-rôles (Patient, Docteur, Centre d'Analyse)
- ✅ Gestion des erreurs avec messages contextuels
- ✅ Protection contre les attaques par force brute (5 tentatives max)
- ✅ Verrouillage temporaire de 30 secondes après échec
- ✅ Token CSRF pour la sécurité
- ✅ Animations fluides (fadeInUp, shake)
- ✅ Accessibilité WCAG AA complète

#### Page d'Inscription Patient (`/auth/register`)
- ✅ Stepper horizontal à 3 étapes
- ✅ Étape 1 : Informations personnelles (prénom, nom, date naissance, genre, téléphone)
- ✅ Étape 2 : Coordonnées & sécurité (email, adresse, mot de passe)
- ✅ Validation asynchrone de l'unicité de l'email
- ✅ Indicateur de force du mot de passe (faible/moyen/fort)
- ✅ Étape 3 : Récapitulatif et acceptation CGU
- ✅ Sauvegarde automatique en sessionStorage
- ✅ Génération automatique du QR code patient

#### Page de Succès (`/auth/register-success`)
- ✅ Affichage du QR code généré
- ✅ Téléchargement du QR code
- ✅ Confirmation par email
- ✅ Redirection vers la connexion

### Module Patient

#### Layout Shell (`PatientShellComponent`)
- ✅ Sidebar fixe sur desktop, drawer sur mobile
- ✅ Navigation complète :
  - 🏠 Mon Tableau de bord
  - 📋 Mon Dossier Médical
  - 💊 Mes Ordonnances (avec badge)
  - 🔬 Mes Analyses (avec badge)
  - 🖼️ Mes Images Médicales
  - 📅 Historique
  - 👤 Mon Profil
  - 🚪 Se déconnecter
- ✅ Header avec avatar et menu utilisateur
- ✅ Skip link pour l'accessibilité
- ✅ Responsive complet

#### Dashboard Patient (`/patient/dashboard`)
- ✅ Carte de bienvenue avec salutation dynamique
- ✅ Affichage du QR code patient (avec option agrandir)
- ✅ Bouton téléchargement dossier PDF
- ✅ 4 cartes de statistiques :
  - Nombre d'ordonnances
  - Nombre d'analyses
  - Nombre d'images médicales
  - Dernière consultation
- ✅ Liste des 3 dernières ordonnances
- ✅ Tableau des dernières analyses avec statuts colorés
- ✅ Empty states pour données vides
- ✅ Skeleton loading pendant chargement
- ✅ Rafraîchissement automatique toutes les 5 minutes

### Charte Graphique

**Couleurs :**
- Primary: `#1A6FBF` (bleu médical)
- Secondary: `#27AE8F` (vert santé)
- Danger: `#D94F3D` (rouge alerte)
- Warning: `#E8A838` (orange avertissement)

**Typographie :**
- Titres: DM Sans (bold 700)
- Corps: Nunito (regular 400 / semi-bold 600)
- Code: JetBrains Mono

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+ (Note: Angular 16 ne supporte pas officiellement Node 22)
- npm 9+
- Angular CLI 16

### Installation

```bash
cd mon-projet-angular
npm install
```

### Démarrage du serveur de développement

```bash
ng serve
```

L'application sera accessible sur `http://localhost:4200/`

## 📁 Structure du Projet

```
src/app/
├── auth/
│   ├── login/                       # Page de connexion
│   ├── register/                    # Page d'inscription patient
│   └── register-success/            # Page de succès inscription
├── core/
│   └── services/
│       ├── auth.service.ts          # Service d'authentification
│       └── patient.service.ts       # Service patient
├── patient/
│   └── dashboard/                   # Dashboard patient
├── docteur/
│   └── dashboard/                   # Dashboard docteur (placeholder)
├── analyse/
│   └── dashboard/                   # Dashboard centre analyse (placeholder)
├── shared/
│   └── layout/
│       └── patient-shell/           # Layout shell patient
└── app-routing.module.ts            # Configuration des routes
```

## 🔐 Services

### AuthService
- `login(email, password)` - Authentification utilisateur
- `logout()` - Déconnexion
- `redirectByRole(role)` - Redirection selon rôle
- `isLockedOut` - Vérification verrouillage compte
- `isAuthenticated()` - Vérification authentification

### PatientService
- `register(data)` - Inscription nouveau patient
- `checkEmailUnique(email)` - Vérification unicité email
- `getDashboardData()` - Récupération données dashboard

## ♿ Accessibilité

- ✅ Navigation clavier complète (Tab, Enter)
- ✅ Attributs ARIA (aria-label, aria-required, aria-describedby)
- ✅ Messages d'erreur annoncés (aria-live="assertive")
- ✅ Focus visible sur tous les éléments interactifs
- ✅ Contraste WCAG AA (4.5:1 minimum)
- ✅ Labels flottants Material Design

## 🔒 Sécurité

### Mesures Implémentées

1. **Protection CSRF** - Token dans les en-têtes HTTP
2. **Limitation des tentatives** - Max 5 échecs avant verrouillage
3. **Verrouillage temporaire** - 30 secondes après 5 échecs
4. **Messages génériques** - Pas de révélation d'existence de compte
5. **Validation côté client** - Format email, longueur mot de passe
6. **Stockage sécurisé** - JWT dans localStorage (à améliorer avec httpOnly cookies)

### Recommandations Production

- [ ] Implémenter httpOnly cookies pour le JWT
- [ ] Ajouter refresh token
- [ ] Configurer HTTPS obligatoire
- [ ] Implémenter rate limiting côté serveur
- [ ] Ajouter authentification à deux facteurs (2FA)
- [ ] Logger les tentatives de connexion suspectes

## 🧪 Tests (À Implémenter)

```bash
# Tests unitaires
ng test

# Tests e2e
ng e2e
```

## 📱 Responsive Design

### Breakpoints

- **Mobile** : < 768px (1 colonne)
- **Tablette** : 768px - 1023px (1 colonne, formulaire centré)
- **Desktop** : ≥ 1024px (2 colonnes : visuel + formulaire)

## 🎯 Prochaines Étapes

1. Implémenter le backend API REST
2. Ajouter la page "Mot de passe oublié"
3. Créer la page d'inscription patient
4. Implémenter les guards de route (AuthGuard, RoleGuard)
5. Ajouter les intercepteurs HTTP (JWT, erreurs)
6. Créer les dashboards complets pour chaque rôle

## 🐛 Problèmes Connus

- ⚠️ Node.js 22 n'est pas officiellement supporté par Angular 16
  - **Solution** : Utiliser Node.js 18 LTS ou 20 LTS
- ⚠️ Le backend API n'est pas encore implémenté
  - **Solution temporaire** : Mocker les réponses dans le service

## 📚 Documentation Complémentaire

- [Angular Material](https://material.angular.io/)
- [Angular Reactive Forms](https://angular.io/guide/reactive-forms)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

## 🎯 Routes Disponibles

| Route | Composant | Description |
|-------|-----------|-------------|
| `/login` | LoginComponent | Page de connexion |
| `/auth/register` | RegisterComponent | Inscription patient |
| `/auth/register-success` | RegisterSuccessComponent | Confirmation inscription |
| `/patient/dashboard` | PatientDashboardComponent | Dashboard patient |
| `/patient/dme` | (À venir) | Dossier médical |
| `/patient/ordonnances` | (À venir) | Liste ordonnances |
| `/patient/analyses` | (À venir) | Liste analyses |
| `/patient/images` | (À venir) | Images médicales |
| `/patient/historique` | (À venir) | Historique consultations |
| `/patient/profil` | (À venir) | Profil patient |
| `/docteur/dashboard` | (À venir) | Dashboard docteur |
| `/analyse/dashboard` | (À venir) | Dashboard centre analyse |

## 📞 Support

Pour toute question ou problème, contactez l'équipe de développement DME.

---

**Version** : 1.0  
**Date** : Mai 2026  
**Licence** : Propriétaire - Usage Hospitalier Uniquement
