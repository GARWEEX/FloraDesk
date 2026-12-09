# FloraDesk — Gestion d'Inventaire de Pépinière

Application web **100 % Vanilla JavaScript** conçue pour digitaliser la gestion quotidienne des stocks de la pépinière **FloraDesk** (plantes ornementales, aromatiques, fruitières, succulentes et d'intérieur) et suivre les conditions météorologiques locales en temps réel afin d'optimiser l'arrosage.

## Liens du projet

* **Tableau de suivi Agile (Jira) :** [Accéder au tableau Jira KAN](https://mouhammedtahaaouari1-1796034115134.atlassian.net/jira/software/projects/KAN/boards/2?filter=&groupBy=none&atlOrigin=eyJpIjoiODY4MDhiMDcxY2FlNDNjYTk3YTAwZDRlMzczNWMyZGYiLCJwIjoiaiJ9)

## Fonctionnalités principales

* **Tableau de bord & KPIs dynamiques :** Calcul en temps réel via `filter` et `reduce` du nombre total de références en stock, de la quantité globale d'unités et de la valeur financière totale de l'inventaire (en DH).
* **Widget Météo en temps réel (Open-Meteo API) :** Recherche par ville (Safi, Rabat, Marrakech, Agadir, etc.) affichant la température, la vitesse du vent, les précipitations ainsi qu'un conseil d'arrosage adapté, avec gestion des états de chargement et d'erreur (`async/await` & `try/catch`).
* **Gestion complète de l'inventaire (CRUD) :**
  * Chargement initial depuis `data/plants.json`.
  * Ajout et modification de plantes via une fenêtre modale avec validation stricte par **Regex**.
  * Suppression avec confirmation préalable.
  * **Alerte Stock Critique :** Affichage automatique d'un badge visuel dès que la quantité en stock est inférieure ou égale à 5 unités.
* **Recherche, Filtrage & Tri :** Recherche instantanée par nom commun ou scientifique, filtrage par catégorie et tri multi-critères (nom A-Z / Z-A, prix croissant / décroissant, stock croissant).
* **Persistance locale (`localStorage`) :** Sauvegarde automatique des modifications de l'inventaire après rechargement de la page.

## Technologies utilisées

* **HTML5** (structure sémantique et accessible)
* **Tailwind CSS** (CDN — mise en page responsive Mobile, Tablette et Desktop)
* **JavaScript ES6+ (Vanilla JS)** (manipulation du DOM, `fetch` API, Regex, `localStorage`)
* **API Publique :** [Open-Meteo](https://open-meteo.com/) (Geocoding & Forecast API sans clé requise)
* **Gestion de projet :** Jira Software & Git / GitHub

## Architecture du projet

```text
FloraDesk/
├── data/
│   └── plants.json        # Base de données initiale des plantes
├── js/
│   ├── api.js             # Chargement asynchrone du fichier JSON
│   ├── app.js             # Logique principale, CRUD, filtres et localStorage
│   ├── metheo.js          # Consommation de l'API Open-Meteo et conseils d'arrosage
│   ├── modal.js           # Affichage dynamique de la grille de cartes
│   ├── ui.js              # Calcul des KPIs et gestion de la modale
│   └── validation.js      # Validation des champs du formulaire par Regex
├── index.html             # Interface principale de l'application
└── README.md              # Documentation du projet
```

## Installation et lancement en local

1. **Cloner le dépôt :**

```bash
git clone https://github.com/votre-utilisateur/floradesk.git
cd floradesk
```

2. **Lancer l'application :**

* Ouvrez le dossier dans **VS Code**.
* Lancez l'extension **Live Server** sur `index.html` (requis pour autoriser le chargement `fetch` du fichier `data/plants.json`).

## Auteur

Projet développé par **Mouhammed Taha Aouari** dans le cadre d'un sprint Front-End (Décembre 2026).