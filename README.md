# ECO SHIFT — Le numérique plus léger

ECO SHIFT est un site web de sensibilisation à l'éco-conception numérique, développé dans le cadre de la Nuit de l'Info 2026, pour répondre au défi EROOM.

Notre objectif est de montrer qu'un site web peut être plus sobre, plus rapide et plus respectueux des ressources numériques grâce à l'optimisation progressive de ses pages.

## Le défi EROOM

La méthodologie EROOM repose sur une optimisation régulière des logiciels afin de réduire les ressources nécessaires à leur fonctionnement.

Dans notre projet, cette approche est appliquée à la navigation entre les pages :

- La première page constitue la référence initiale.
- Chaque nouvelle page doit peser au maximum les deux tiers de la précédente, soit une réduction d'au moins 33,33 %.
- Une alternative est autorisée : atteindre un seuil de poids défini par l'équipe.

**Notre seuil choisi : 3 KB maximum par page.**

## Fonctionnalités

- Accueil : présentation du projet et de ses objectifs.
- Comprendre : découverte de l'empreinte environnementale du numérique.
- Conseils : six bonnes pratiques pour alléger les sites web.
- Notre impact : suivi des résultats de la navigation.
- Moniteur EROOM : affichage du poids de la page, du total de la session, du nombre de pages visitées et du taux de réduction.
- Suivi de session : conservation des mesures grâce à `sessionStorage`.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- Web Performance API
- Session Storage

Aucun framework ni backend n'est nécessaire.

## Structure du projet

```text
eco-shift/
│
├── index.html
├── learn.html
├── tips.html
├── impact.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    └── monitor.js
```

## Installation et lancement

### 1. Cloner le projet

```bash
git clone URL_DU_DEPOT
```

### 2. Accéder au dossier

```bash
cd eco-shift
```

### 3. Lancer le serveur local

Avec Python :

```bash
python -m http.server 8000
```

### 4. Ouvrir le site

Accéder à :

http://localhost:8000/

## Mesure des performances

Le moniteur utilise la Web Performance API pour mesurer les données transférées lors du chargement des pages.

Les principales informations affichées sont :

- Le poids transféré pour la page courante.
- Le cumul des poids transférés pendant la session.
- Le nombre de pages visitées.
- Le taux de réduction par rapport à la page précédente.
- Le statut de conformité EROOM.

**Remarque :** les mesures basées sur `transferSize` dépendent notamment du cache du navigateur. Une ressource déjà mise en cache peut ne pas être retransférée.

## Notre vision

Nous croyons qu'un web plus responsable commence par des choix de conception simples : réduire les ressources inutiles, optimiser les fichiers et concevoir des expériences numériques accessibles et légères.

**ECO SHIFT — Chaque octet compte.**

