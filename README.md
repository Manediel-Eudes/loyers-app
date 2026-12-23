# Plateforme de création logicielle : plan d'apprentissage (branche B1, 12 semaines)

Projet : un Studio desktop (Electron + React + TypeScript) qui décrit des applications dans un fichier structuré, l'**USR**, puis les affiche et les génère.
Première application à construire avec l'outil : **l'app de gestion de loyers** (biens, locataires, paiements).

Rythme : 5 jours de 4 h par semaine, soit 20 h. 1 h de lecture maximum par jour, le reste en code.

## Ce qui change par rapport à l'ancien plan

- **Sort du plan :** React Native, Expo, Expo Router, EAS Build, TanStack Query, Supabase, PDF et notifications mobiles.
- **Entre dans le plan :** lecture et écriture de fichiers avec Node, validation avec Zod, tests avec Vitest, fonctions pures sur un arbre, undo/redo, Electron.
- **Reporté après la semaine 12 :** canvas avec glisser-déposer (dnd kit), bibliothèque de composants, modèles de données avancés, workflows (React Flow), backend NestJS + PostgreSQL, IA.
- **Réutilisé :** tes fonctions de la semaine 1 (`statutPaiement`, `calculerReste`, `bilanLocataire`) deviennent les premiers blocs de code de l'app loyers.

## Règles

1. Un commit et un push à chaque fin de séance, et la case du jour cochée dans ce fichier.
2. Chaque semaine finit par un livrable qui tourne, avant de passer à la suivante.
3. Avant chaque fonction, un commentaire de 4 lignes : ce qu'elle reçoit, ce qu'elle renvoie, les cas limites (entrée vide, élément introuvable, valeur extrême, échec : qui reçoit l'erreur ?), deux tests avec leur résultat.
4. Prédiction écrite avant de lancer, comparaison avec le terminal après.
5. Tu écris le code toi-même. L'IA sert à relire et à débloquer, pas à écrire à ta place. Tu dois pouvoir expliquer chaque ligne.
6. Un blocage de plus d'une heure : tu écris ce que tu attends, ce que tu obtiens, ce que tu as essayé, puis tu demandes.
7. Une nouvelle idée va dans `idees.md`, pas dans le plan.
8. Un retard rallonge le calendrier, on ne saute pas de semaine.
9. Un fichier `LEARNING.md` : par notion, 3 lignes (ce que tu as compris, ce qui t'a bloqué, ce qui reste flou).
10. Aucune vraie donnée personnelle dans les exemples.

## Phase 1 : JavaScript et TypeScript

### Semaine 1 : JavaScript, partie 1 _(terminée)_

- [x] J1 : setup, variables, types, conversions
- [x] J2 : conditions, boucles, fonctions
- [x] J3 : objets, tableaux, `map` / `filter` / `find`
- [x] J4 : `reduce`, destructuring, spread, `sort`
- [x] J5 : livrable `loyers.js`

### Semaine 2 : JavaScript, partie 2 _(en cours)_

Ressources : javascript.info (Modules, Promises et async/await, Error handling, Date and time, JSON methods, Strings, Variable scope et closure, Class basic syntax en survol), documentation Node : `fs/promises`.

- [x] J1 : modules (`import` / `export`)
- [x] J2 : callbacks, Promises, `Promise.all`
- [x] J3 : `async` / `await`, `try` / `catch` / `finally`. Reste : `bilanMensuel(mois)`, échec provoqué, piège de `map(async ...)`. Survol des classes (20 min : `class`, `constructor`, `extends`, sans exercice)
- [ ] J4 : lire et écrire un fichier JSON avec `fs/promises`, `JSON.parse` / `JSON.stringify`, gestion des erreurs. `fetch` en survol (30 min)
- [ ] J5 : dates en JavaScript (mois sur deux chiffres, `moisPrecedent`), méthodes de chaînes (`slice`, `split`, `padStart`, `includes`), closures ("Variable scope, closure", 30 min, avec un compteur et une fonction qui en fabrique d'autres), et livrable

**Livrable :** un script qui charge `loyers.usr.json` (fichier absent, JSON invalide, champ manquant : un message clair pour chaque cas), le modifie et le sauvegarde.

### Semaine 3 : TypeScript

Ressources : typescriptlang.org/docs/handbook (The Basics, Everyday Types, Narrowing, Object Types, Generics).

- [ ] J1 : `tsx`, `tsconfig` strict, types de base, lire les erreurs du compilateur
- [ ] J2 : `interface` et `type`, unions, propriétés optionnelles, `statuts.ts` typé
- [ ] J3 : tableaux et objets typés, narrowing, `bilan.ts` typé (`Bien`, `Locataire`, `Paiement`), `Object.keys` / `values` / `entries`, chaînage optionnel `?.` (javascript.info : "Object.keys, values, entries" et "Optional chaining", à passer si déjà lus)
- [ ] J4 : unions discriminées (`type: "Text" | "Button"`), génériques de base, `readonly`, `Partial`, `Pick`
- [ ] J5 : livrable

**Livrable :** les types de l'USR v0 (projet, pages, nœuds de composants, modèles de données, événements, bloc `CustomCode`) et `loyers.usr.json` écrit à la main, qui compile en mode strict.

## Phase 2 : Le cœur, sans interface

### Semaine 4 : validation et tests

Ressources : vitest.dev (Getting Started), zod.dev (Basic usage).

- [ ] J1 : Vitest, tests de `statutPaiement` et `calculerReste` (les 4 statuts et les cas limites)
- [ ] J2 : tests de `bilanLocataire` et `bilanMensuel` avec des jeux de données minuscules
- [ ] J3 : Zod : schémas, `parse` / `safeParse`, messages d'erreur. Erreurs personnalisées (`class ErreurValidation extends Error`, javascript.info : "Custom errors, extending Error")
- [ ] J4 : schéma Zod de l'USR v0, types déduits, une seule source de vérité pour les types
- [ ] J5 : livrable

**Livrable :** un validateur en ligne de commande. Un fichier valide, et trois fichiers invalides (id dupliqué, type de composant inconnu, référence vers une page qui n'existe pas), avec des messages lisibles.

### Semaine 5 : opérations sur l'arbre

- [ ] J1 : immutabilité (`spread`, `structuredClone`), récursion sur un arbre, `Map` et `Set` (javascript.info : "Map and Set", 45 min : un index id vers nœud, un contrôle d'unicité des ids)
- [ ] J2 : `trouverNoeud(usr, id)` et un parcours
- [ ] J3 : `ajouterNoeud` et `supprimerNoeud`, sans modifier l'original
- [ ] J4 : `deplacerNoeud` et `modifierProps`, avec les invariants (ids uniques, interdit de déplacer un nœud dans son propre descendant)
- [ ] J5 : livrable

**Livrable :** un module d'opérations entièrement testé, et un affichage de l'arbre en texte dans la console.

### Semaine 6 : historique et versions

- [ ] J1 : modèle d'undo/redo (passé, présent, futur)
- [ ] J2 : historique pur et ses tests
- [ ] J3 : `usrVersion` et migrations (de 0.1 vers 0.2)
- [ ] J4 : chargement et sauvegarde avec validation et migration
- [ ] J5 : livrable et rétrospective dans `LEARNING.md`

**Livrable :** un script scénario : charger un projet, appliquer 5 opérations, annuler 3 fois, refaire 1 fois, sauvegarder, recharger, vérifier que l'état est identique.

## Phase 3 : Interface

### Semaine 7 : React, les bases

Ressources : react.dev/learn, dans l'ordre.

- [ ] J1 : Vite + TypeScript, JSX, composants, props
- [ ] J2 : `useState`, événements
- [ ] J3 : listes et `key`, rendu conditionnel
- [ ] J4 : formulaires contrôlés, découper en composants
- [ ] J5 : livrable

**Livrable :** une page qui affiche l'arbre de `loyers.usr.json` en liste indentée. Un clic sur un nœud affiche ses propriétés dans un panneau en lecture seule.

### Semaine 8 : React, aller plus loin, et le renderer

- [ ] J1 : `useEffect`, et "You Might Not Need an Effect"
- [ ] J2 : hooks personnalisés, remonter l'état
- [ ] J3 : `useReducer` branché sur ton historique, boutons annuler et refaire
- [ ] J4 : renderer : un registre qui associe chaque type de nœud à un composant React (`Container`, `Text`, `Button`)
- [ ] J5 : livrable

**Livrable :** la page "liste des biens" de l'app loyers rendue à partir de l'USR, avec un inspecteur qui modifie les propriétés, annuler et refaire.

## Phase 4 : Desktop

### Semaine 9 : Electron, partie 1

Ressources : electronjs.org/docs (tutoriel, "Process Model", "Context Isolation", "Security"). Vérifie dans la doc actuelle quel gabarit Electron + Vite utiliser.

- [ ] J1 : processus main, renderer, preload ; une première fenêtre
- [ ] J2 : intégrer l'app React de la semaine 8 dans la fenêtre
- [ ] J3 : sécurité : `contextIsolation` activé, `nodeIntegration` désactivé, preload minimal
- [ ] J4 : IPC : `contextBridge`, `ipcRenderer.invoke`, `ipcMain.handle`, validation des messages
- [ ] J5 : livrable

**Livrable :** un message aller-retour entre la fenêtre et le processus principal, et un bouton qui lit un fichier via le processus principal.

### Semaine 10 : Electron, partie 2 : ouvrir et sauvegarder

- [ ] J1 : dialogues Ouvrir et Enregistrer
- [ ] J2 : chargement avec validation Zod et migration, erreurs affichées à l'écran
- [ ] J3 : sauvegarde sûre (écrire dans un fichier temporaire, puis renommer), indicateur "modifié non enregistré"
- [ ] J4 : menu et raccourcis (Ctrl+S, Ctrl+Z, Ctrl+Y)
- [ ] J5 : livrable

**Livrable :** un Studio minimal qui ouvre, modifie et sauvegarde un fichier `.usr`.

## Phase 5 : L'app loyers dans le Studio

### Semaine 11 : assemblage

- [ ] J1 : les trois modèles de données (Bien, Locataire, Paiement), leurs champs et leurs relations, décrits dans l'USR
- [ ] J2 : pages de l'app loyers : fiche locataire, saisie d'un paiement, vue mensuelle, rendues depuis l'USR
- [ ] J3 : `statutPaiement` stocké comme bloc `CustomCode` et affiché dans un panneau (son exécution isolée est reportée à la branche suivante)
- [ ] J4 : tests de bout en bout, corrections
- [ ] J5 : stabilisation

### Semaine 12 : démo et rétrospective

- [ ] J1 et J2 : corrections
- [ ] J3 : démo à un ami développeur, avec ses retours notés
- [ ] J4 : rétrospective écrite (durée prévue contre durée réelle de chaque semaine, ce qui a coûté trop cher, ce qui a marché)
- [ ] J5 : plan de la branche suivante (canvas avec glisser-déposer), avec des estimations révisées

## Critère de réussite de la branche B1

Un fichier `.usr` décrit l'app loyers. Le Studio l'ouvre, l'affiche, permet de modifier les propriétés avec annuler et refaire, le valide, le migre si le format a changé, et le sauvegarde. Tout est couvert par des tests.
