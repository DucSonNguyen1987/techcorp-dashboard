# TechCorp Dashboard

## 🎯 Objectif
Ce projet met en place un dashboard interne pour la gestion des outils et des dépenses de TechCorp.  
Il couvre l’affichage des KPI, la gestion des outils avec tri/pagination, un menu d’actions, et une page de paramètres.

---

## ✅ Fonctionnalités réalisées

### Dashboard
- Affiche les KPI principaux :
  - Budget mensuel (utilisation vs limite)
  - Active Users (total)
  - Departments (nombre de départements, fetch depuis `/departments`)
  - Cost/User (coût par utilisateur)
- KpiCards pixel‑perfect :
  - Label, icône, valeur principale
  - Barre de progression pour tous les KPI, largeur proportionnelle au “change”
  - Couleurs cohérentes par type de KPI

### Tools
- Données chargées depuis l’API `/tools`
- Tri interactif sur Tool, Department, Users, Monthly Cost
- Pagination fluide et centrée
- ActionDropdown intégré pour chaque ligne (Éditer, Supprimer → `console.log`)

### Settings
- Apparence (thème clair/sombre)
- Pagination (nombre d’items par page)
- Notifications (on/off)
- Compte (logout → `console.log`)

---

## ⚙️ Installation et lancement

### Prérequis
- Node.js (>= 18)
- npm ou yarn

### Étapes
1. Cloner le projet
   ```bash
   git clone https://github.com/<ton-repo>/techcorp-dashboard.git
   cd techcorp-dashboard


2. Installer les dépendances
npm install
# ou
yarn install
- Lancer le projet en développement
npm run dev
# ou
yarn dev


3. Ouvrir http://localhost:5173 dans le navigateur.



Structure du projet
src/
 ├─ assets/
 ├─ components/
 │   ├─ Header.jsx
 │   ├─ KpiCard.jsx
 │   ├─ Layout.jsx
 │   └─ StatusBadge.jsx
 ├─ pages/
 │   ├─ Analytics.jsx
 │   ├─ Dashboard.jsx
 │   ├─ Settings.jsx
 │   └─ Tools.jsx
 ├─ utilities/
 │   ├─ ActionDropdown.jsx
 │   ├─ Pagination.jsx
 │   ├─ SortTools.jsx
 │   ├─ ThemeToggle.jsx
 │   └─ variationPercentage.js
 ├─ App.jsx
 ├─ index.css
 └─ main.jsx


📦 Fichiers de configuration
- .gitignore, eslint.config.js, postcss.config.js, tailwind.config.js, vite.config.js
- package.json, package-lock.json
- index.html

🧩 Description des composants et utilitaires
Composants
- Header.jsx : barre de navigation avec liens, recherche, icônes.
- Layout.jsx : wrapper de page avec structure globale.
- KpiCard.jsx : carte KPI avec barre de progression dynamique.
- StatusBadge.jsx : badge visuel pour le statut d’un outil.
Pages
- Dashboard.jsx : affichage des KPI.
- Tools.jsx : tableau des outils avec tri, pagination, actions.
- Settings.jsx : préférences utilisateur.
Utilitaires
- ActionDropdown.jsx : menu contextuel avec actions (Éditer, Supprimer).
- Pagination.jsx : logique de pagination réutilisable.
- SortTools.jsx : fonctions de tri stables pour les colonnes.
- ThemeToggle.jsx : gestion du thème clair/sombre.
- variationPercentage.js : calcul et formatage des variations KPI.

🧪 Démonstration
- Les actions du menu (Éditer/Supprimer) affichent des console.log.
- Les paramètres de Settings modifient l’état local et démontrent l’interactivité.
- Les KpiCards affichent des barres de progression proportionnelles aux valeurs de changement.

👨‍💻 Auteur
Projet réalisé par Duc‑Son dans le cadre de l’exercice TechCorp Dashboard.
