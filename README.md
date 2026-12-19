# Lab 4 — Intégration continue avec GitHub Actions

[![CI Pipeline](https://github.com/oumaymabelgharib-a11y/Lab4-DevOps/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/oumaymabelgharib-a11y/Lab4-DevOps/actions/workflows/ci.yml)

Le module [index.js](index.js) expose deux fonctions, `add` et `multiply`. Les tests vérifient notamment que 2 + 3 donne 5 et que 4 × 5 donne 20.

## Reproduire les tests

Avec Node.js 18 ou supérieur et npm, lancer ces commandes à la racine du projet.

```sh
npm ci
npm test
```

Le projet utilise le module de test intégré à Node.js. Il ne nécessite aucune bibliothèque externe ni étape de compilation.

## Fonctionnement du pipeline

Le [workflow](.github/workflows/ci.yml) démarre à chaque push sur `main` et à chaque ouverture ou mise à jour d’une Pull Request vers `main`. Le job `build` récupère le code sur Ubuntu, configure Node.js 18 et le cache npm, affiche les versions, installe les dépendances avec `npm ci` à partir de `package-lock.json`, puis lance `npm test`.

## Diagnostiquer un échec

Dans [Actions](https://github.com/oumaymabelgharib-a11y/Lab4-DevOps/actions), ouvrir une exécution puis le job `build`. Si une assertion échoue, lire la valeur attendue et la valeur obtenue dans **Exécuter les tests**. Corriger la fonction concernée, relancer `npm test` localement puis pousser la correction pour déclencher une nouvelle vérification.

## Vérification locale

Les cinq tests couvrent les opérations du sujet, deux nombres opposés, la multiplication par zéro et le produit de deux nombres négatifs. Sur une copie temporaire, le remplacement de `a + b` par `a - b` a fait échouer les deux tests d’addition. Pour `add(2, 3)`, le résultat obtenu était −1 au lieu de 5. Le processus a renvoyé le code 1, ce qui ferait échouer le job. Avec la bonne implémentation, les cinq tests passent.
