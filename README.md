# Algorithm Explorer

## Description

Algorithm Explorer est une application web responsive qui permet de résoudre deux problèmes algorithmiques :

- Calcul de la somme des éléments distincts de deux ensembles.
- Calcul du produit scalaire de deux vecteurs et vérification de leur orthogonalité.

## Fonctionnalités

- Somme des éléments distincts de deux tableaux.
- Calcul du produit scalaire de deux vecteurs.
- Vérification de l'orthogonalité des vecteurs.

## Technologies

- HTML5
- CSS3
- Bootstrap 5
- Bootstrap CSS
- JavaScript

## Installation

1. Ouvrez le dossier du projet dans votre éditeur.
2. Ouvrez le fichier `index.html` dans votre navigateur.
3. Le projet fonctionne sans serveur, seulement en local.

## Utilisation

### Problème 1 : Somme des éléments distincts

- Entrez deux tableaux de nombres séparés par des virgules.
- Exemple : `3, 1, 7, 9` et `2, 4, 1, 9, 3`.
- Cliquez sur `Calculer la somme`.
- Résultat attendu : `13`.

### Problème 2 : Produit scalaire des vecteurs

- Entrez deux vecteurs de même taille séparés par des virgules.
- Exemple : `1, 2, 3` et `4, -2, 0`.
- Cliquez sur `Calculer le produit scalaire`.
- Le résultat affiche la valeur du produit scalaire et si les vecteurs sont orthogonaux.

## Structure du projet

```
Projet/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Notes sur le code

- `index.html` contient l'interface Bootstrap et les sections de saisie.
- `style.css` gère le style personnalisé et les ajustements responsive.
- `script.js` contient les fonctions algorithmiques et la logique d'interaction.

## Exemple de cas

- Entrée tableau 1 : `3, 1, 7, 9`
- Entrée tableau 2 : `2, 4, 1, 9, 3`
- Résultat : `13`

- Entrée vecteur 1 : `1, 2, 3`
- Entrée vecteur 2 : `3, -1, 0`
- Produit scalaire : `0` → vecteurs orthogonaux.
