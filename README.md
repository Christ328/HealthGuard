# 🏥 HealthGuard AI
> Le dossier médical intelligent pour l'Afrique — Africa Digital ID Hackathon 2026

## 🚀 Installation et démarrage

### Prérequis
- Node.js 18+ installé
- npm ou yarn

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer l'application
npm start

# L'application s'ouvre sur http://localhost:3000
```

## 🔐 Comptes de démonstration

| Rôle | Téléphone | Mot de passe |
|------|-----------|--------------|
| 👤 Patient (Aïcha SORO) | +229 97 45 62 11 | Patient2026! |
| 👨‍⚕️ Médecin (Dr. Akpé) | +229 96 11 22 33 | Medecin2026! |
| ⚙️ Administrateur | +229 95 00 11 22 | Admin2026! |

## 📁 Structure du projet

```
healthguard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── UI.jsx          # Composants réutilisables (Button, Card, Input, Modal...)
│   │   └── Layout.jsx      # Sidebar, Topbar, Layout principal
│   ├── context/
│   │   └── AuthContext.jsx # État global auth, données utilisateurs
│   ├── pages/
│   │   ├── Landing.jsx     # Page d'accueil marketing
│   │   ├── Auth.jsx        # Connexion + Inscription multi-étapes
│   │   ├── Dashboard.jsx   # Tableau de bord (patient & médecin)
│   │   └── Pages.jsx       # Profile, Patients, Scan, Alertes, Reco, Rappels, Historique, Settings
│   ├── styles/
│   │   └── globals.css     # Variables CSS, animations globales
│   ├── App.js              # Routing React Router v6
│   └── index.js            # Point d'entrée
└── package.json
```

## ✨ Fonctionnalités complètes

### 🔐 Authentification
- Inscription multi-étapes (infos perso → profil médical → confirmation)
- 3 rôles : Patient, Médecin, Administrateur
- Connexion par numéro de téléphone + mot de passe
- Vérification OTP simulée
- Persistance de session (localStorage)

### 🏠 Tableau de bord
- **Patient** : alertes IA, graphiques de constantes vitales, médicaments, rappels, observance (PieChart)
- **Médecin** : stats patients, alertes urgentes, consultations du jour, liste patients

### 👤 Dossier médical (Patient)
- Profil complet avec QR Code d'urgence
- Onglets : Infos médicales / Médicaments / Historique / Documents
- Ajout de médicaments via Modal
- Modification du profil

### 📸 Scanner de documents (OCR simulé)
- 8 types de documents (groupe sanguin, électrophorèse, NFS, IST, CA 15-3, imagerie, vaccins, biologie)
- Extraction automatique des données par IA
- Enregistrement direct dans le dossier patient

### 🧠 Recommandations ML
- 5 maladies : Cancer du sein, Drépanocytose, Diabète, VIH/IST, Hypertension
- 4 catégories : Nutrition / À éviter / Alertes critiques / Mode de vie
- Module spécial Cancer du sein (soutien psycho + alerte familiale BRCA)

### 🔔 Alertes
- Filtres : Toutes / Urgentes / Attention / Infos
- Alertes en temps réel avec niveau de gravité
- Détection d'interactions médicamenteuses

### ⏰ Rappels
- Ajout de rappels personnalisés (médicament, RDV, examen, conseil)
- Graphique d'observance thérapeutique
- Messages d'encouragement quotidiens

### 📋 Historique médical
- Timeline visuelle avec codes couleur
- Filtrage par type d'événement

### ⚙️ Paramètres
- Modification du profil
- Toggles notifications
- Déconnexion / Suppression compte

## 🎨 Design
- Palette : Vert menthe, Corail, Or, Blanc crème (zéro noir, zéro bleu)
- Polices : Playfair Display (titres) + DM Sans (corps)
- Animations CSS : fadeUp, slideRight, spin
- Graphiques : Recharts (AreaChart, PieChart)
- Responsive avec sidebar collapsible

## 🛠️ Stack technologique
- **React 18** + React Router v6
- **Recharts** — Graphiques interactifs
- **CSS Variables** — Design system cohérent
- **Context API** — État global
- **localStorage** — Persistance de session

## 🌍 Impact
> Conçu pour l'Africa Digital ID Hackathon 2026
> Cotonou, Bénin — Votre santé, votre identité, votre avenir.
