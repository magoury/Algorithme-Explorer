// script.js
// Contient la logique des algorithmes et les interactions avec l'interface utilisateur.

/**
 * Parse une chaîne d'entrée en un tableau de nombres.
 * Exemple d'entrée : "3, 1, 7, 9"
 * @param {string} input
 * @returns {number[]}
 */
function parseArrayInput(input) {
  return input
    .split(',')
    .map(item => item.trim())
    .filter(item => item !== '')
    .map(Number)
    .filter(value => !Number.isNaN(value));
}

/**
 * Vérifie si une valeur existe dans un tableau à l'aide d'une boucle.
 * @param {number} value
 * @param {number[]} array
 * @returns {boolean}
 */
function existsInArray(value, array) {
  for (let i = 0; i < array.length; i += 1) {
    if (array[i] === value) {
      return true;
    }
  }
  return false;
}

/**
 * Calcule la somme des éléments qui sont uniques à chaque tableau.
 * Les éléments présents dans les deux tableaux sont exclus.
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @returns {number}
 */
function sumDistinctElements(arr1, arr2) {
  let somme = 0;
  const processed = [];

  // Parcourt le premier tableau et ajoute uniquement les éléments absents du second.
  for (let i = 0; i < arr1.length; i += 1) {
    const value = arr1[i];
    if (!existsInArray(value, arr2) && !existsInArray(value, processed)) {
      somme += value;
      processed.push(value);
    }
  }

  // Parcourt le deuxième tableau et ajoute uniquement les éléments absents du premier.
  for (let j = 0; j < arr2.length; j += 1) {
    const value = arr2[j];
    if (!existsInArray(value, arr1) && !existsInArray(value, processed)) {
      somme += value;
      processed.push(value);
    }
  }

  return somme;
}

/**
 * Calcule le produit scalaire de deux vecteurs de même longueur.
 * @param {number[]} v1
 * @param {number[]} v2
 * @returns {number}
 */
function dotProduct(v1, v2) {
  let produit = 0;

  for (let i = 0; i < v1.length; i += 1) {
    produit += v1[i] * v2[i];
  }

  return produit;
}

/**
 * Procédure qui calcule le produit scalaire et stocke le résultat dans un objet.
 * Cet objet agit comme un paramètre passé par référence.
 * @param {number[]} v1
 * @param {number[]} v2
 * @param {{ value: number }} resultObj
 */
function computeDotProductProcedure(v1, v2, resultObj) {
  let produit = 0;

  for (let i = 0; i < v1.length; i += 1) {
    produit += v1[i] * v2[i];
  }

  resultObj.value = produit;
}

/**
 * Affiche un message d'alerte dans la carte du problème 1.
 * @param {string} message
 */
function displaySumResult(message) {
  const resultElement = document.getElementById('sumResult');
  resultElement.textContent = message;
  resultElement.classList.remove('d-none');
}

/**
 * Affiche le résultat du produit scalaire et l'état d'orthogonalité.
 * @param {number} produit
 */
function displayDotProductResult(produit) {
  const scalarResult = document.getElementById('dotProductResult');
  const orthogonalMessage = document.getElementById('orthogonalMessage');

  scalarResult.textContent = `Produit scalaire : ${produit}`;

  if (produit === 0) {
    orthogonalMessage.textContent = 'Les vecteurs sont orthogonaux.';
    orthogonalMessage.classList.remove('text-danger');
    orthogonalMessage.classList.add('text-success');
  } else {
    orthogonalMessage.textContent = 'Les vecteurs ne sont pas orthogonaux.';
    orthogonalMessage.classList.remove('text-success');
    orthogonalMessage.classList.add('text-danger');
  }
}

/**
 * Gère le clic du bouton de somme des éléments distincts.
 */
function handleSumCalculation() {
  const array1Input = document.getElementById('array1').value;
  const array2Input = document.getElementById('array2').value;

  const arr1 = parseArrayInput(array1Input);
  const arr2 = parseArrayInput(array2Input);

  if (arr1.length === 0 || arr2.length === 0) {
    displaySumResult('Veuillez saisir deux tableaux valides séparés par des virgules.');
    return;
  }

  const result = sumDistinctElements(arr1, arr2);
  displaySumResult(`Résultat attendu : ${result}`);
}

/**
 * Gère le clic du bouton de produit scalaire.
 */
function handleDotProductCalculation() {
  const vector1Input = document.getElementById('vector1').value;
  const vector2Input = document.getElementById('vector2').value;

  const v1 = parseArrayInput(vector1Input);
  const v2 = parseArrayInput(vector2Input);

  if (v1.length === 0 || v2.length === 0 || v1.length !== v2.length) {
    const scalarResult = document.getElementById('dotProductResult');
    const orthogonalMessage = document.getElementById('orthogonalMessage');
    scalarResult.textContent = 'Veuillez saisir deux vecteurs valides de même taille.';
    orthogonalMessage.textContent = '';
    return;
  }

  // Version fonction
  const produitFonction = dotProduct(v1, v2);

  // Version procédure (passage par référence via un objet)
  const procedureResult = { value: 0 };
  computeDotProductProcedure(v1, v2, procedureResult);

  if (produitFonction !== procedureResult.value) {
    console.warn('Incohérence entre fonction et procédure', produitFonction, procedureResult.value);
  }

  displayDotProductResult(produitFonction);
}

/**
 * Configure les événements après le chargement du DOM.
 */
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('calculateSumBtn').addEventListener('click', handleSumCalculation);
  document.getElementById('calculateDotProductBtn').addEventListener('click', handleDotProductCalculation);
});
