# OrgaPro — Gestion simplifiée d'évènements

# Vue d'ensemble

OrgaPro est une application web front-end développée en TypeScript permettant la gestion complète d'événements. Cette solution fonctionnant entièrement côté client offre une interface intuitive pour organiser, visualiser et administrer des événements sans nécessiter de backend, idéale pour des démonstrations pédagogiques.


## Fonctionnalités

Création d'événements avec titre, description, date, lieu, catégorie et capacité

Visualisation en cartes organisées avec informations essentielles

Modification des événements futurs

Filtrage par catégorie et plage de dates

Statut visuel (complet, terminé, disponible)


## Structure du projet
orgapro/
├── index.html                    # Page d'entrée principale
├── styles/
│   └── main.css                 # Styles CSS complets
├── src/
│   ├── main.ts                  # Logique applicative principale
│   └── models/
│       ├── Event.ts             # Modèle et règles métier des événements
│       ├── User.ts              # Modèle utilisateur avec validation email
│       └── Registration.ts      # Modèle d'inscription
├── dist/                        # Fichiers JavaScript compilés
│── tsconfig.json 
│── package.json 
│── .gitignore 
└── README.md 

## Installation & lancement 


npm install     // Installe les dépendances 
npm run build   // compile TypeScript en JS dans dist/
npm run start   // lance un serveur local et ouvre l'app
npm run watch   // mode dev : recompile automatiquement


##  Mode d’utilisation de l’application 

* Ajouter un évènement : remplir le formulaire <Evenement> puis valider.
* Pour voir la liste des évènements cliquer sur <Liste> sur la navbar
* Détails & inscriptions : cliquer sur <Détail> pour voir la description complète de l'evenement et y participer
* Filtrer : Filtrer les évenement par catégorie ou par date
* Modifier : Cliquer sur <Modifier> pour modifier les information si l'evenement n'est pas passé

## Captures d'ecran

* section Acceuil
  ![alt text](<screenshot/Capture d'écran 2025-12-31 195242.png>)

* section création d'évenement et utilisateur
    ![alt text](<screenshot/Capture d'écran 2025-12-31 201442.png>)

* section Liste des évenements
    ![alt text](<screenshot/Capture d'écran 2025-12-31 202529.png>)

## Informations auteur 

- Nom : NJAYOU FEWOU SOULEMANE
- Matricule : 2425L054
- Email : soulemane.fewou@saintjeaningenieur.org

