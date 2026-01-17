# Système de Gestion des PFE

Application web pour la gestion des Projets de Fin d'Études (PFE) développée avec React + Vite.

## Technologies Utilisées

- **React** - Bibliothèque JavaScript pour construire l'interface utilisateur
- **Vite** - Outil de build rapide et moderne
- **CSS3** - Styles personnalisés avec variables CSS

## Structure du Projet

```
pffeee/
├── src/
│   ├── components/     # Composants réutilisables
│   ├── pages/          # Pages de l'application
│   ├── services/       # Services API
│   ├── utils/          # Fonctions utilitaires
│   ├── hooks/          # Custom React hooks
│   ├── contexts/       # Contextes React
│   ├── assets/         # Images et ressources statiques
│   ├── styles/         # Fichiers CSS
│   │   └── global.css  # Styles globaux de l'application
│   ├── App.jsx         # Composant principal
│   └── main.jsx        # Point d'entrée
├── public/             # Fichiers publics statiques
└── package.json        # Dépendances du projet
```

## Installation et Démarrage

### Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn

### Installation des dépendances

```bash
npm install
```

### Démarrage du serveur de développement

```bash
npm run dev
```

L'application sera accessible à l'adresse : `http://localhost:5173`

### Build de production

```bash
npm run build
```

### Prévisualisation du build de production

```bash
npm run preview
```

## Styles CSS

Le fichier `src/styles/global.css` contient tous les styles globaux de l'application avec :

### Variables CSS Disponibles

- **Couleurs principales** : `--primary-color`, `--secondary-color`, `--accent-color`
- **Couleurs de fond** : `--bg-primary`, `--bg-secondary`, `--bg-tertiary`
- **Couleurs de texte** : `--text-primary`, `--text-secondary`, `--text-muted`
- **Couleurs d'état** : `--success-color`, `--warning-color`, `--error-color`, `--info-color`
- **Espacements** : `--spacing-xs` à `--spacing-2xl`
- **Ombres** : `--shadow-sm` à `--shadow-xl`

### Classes CSS Utilitaires

#### Composants
- `.card` - Cartes avec ombre et bordures arrondies
- `.btn`, `.btn-primary`, `.btn-secondary` - Boutons stylisés
- `.form-control`, `.form-label` - Éléments de formulaire
- `.table` - Tableaux stylisés
- `.badge` - Badges de statut
- `.alert` - Messages d'alerte

#### Utilitaires de mise en page
- `.container` - Conteneur centré avec largeur maximale
- `.row`, `.col-*` - Système de grille responsive
- `.d-flex`, `.justify-*`, `.align-*` - Utilitaires flexbox

#### Utilitaires d'espacement
- `.mt-*`, `.mb-*`, `.pt-*`, `.pb-*` - Marges et padding (1-5)

#### Utilitaires de texte
- `.text-center`, `.text-left`, `.text-right` - Alignement du texte
- `.text-primary`, `.text-success`, `.text-danger` - Couleurs de texte
- `.font-bold`, `.font-semibold` - Poids de la police

## Fonctionnalités Prévues

### Module Étudiants
- Inscription et gestion des profils étudiants
- Soumission et suivi des PFE
- Consultation des notes et évaluations

### Module Encadrants
- Proposition de sujets de PFE
- Gestion des étudiants encadrés
- Évaluation des projets

### Module Administrateur
- Gestion des utilisateurs
- Configuration du système
- Génération de rapports
- Validation des PFE

### Fonctionnalités Transversales
- Authentification et autorisation
- Notifications en temps réel
- Téléchargement de documents (PDF, DOCX)
- Système de messagerie interne
- Calendrier académique

## Contribution

Ce projet est développé dans le cadre d'un Projet de Fin d'Études au Maroc.

## Licence

Tous droits réservés - Projet de Fin d'Études
