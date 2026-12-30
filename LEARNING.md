- les paiements existe si elle sont relié à un locataire. actuellement , le code ne le prends pas en charge. A régler dans la semaine 4
- 5 questions avant chaque fonction

Garde-les dans ton LEARNING.md et parcours-les à chaque commentaire de 4 lignes :

Le type : que se passe-t-il si je reçois undefined, null, un nombre au lieu d'un texte ?
Le vide : tableau vide, chaîne vide, objet sans la propriété attendue ?
Le format et les limites : valeur hors bornes (mois 13), mal formée ("2026-1"), trop grande ?
L'extérieur : si ce que j'appelle échoue (fichier, réseau, autre fonction), qui reçoit l'erreur ?
La sortie : ma fonction renvoie-t-elle toujours la même forme, et peut-elle produire une valeur qu'elle refuserait en entrée ?

- J3 : - TypeScript marche avant l'exécution du code - le type any force le mode strict de TypeScript - Le type unknow de TypScripte dit que le type de la variable doit être préciser - interface est mieux utiliser pour les objets et les alias pour tout le reste(unions, combinaisons) - dans un catch en typeScript, il faut toujours mettre le bloc if(e instanceOf Error) console.log(e.message) , sinon on ne pourra pas accéder à e.

- // un prédicat de type est une fonction qui :
  // Reçoit une valeur dont le type peut être incertain.
  // Effectue une vérification.
  // Retourne true ou false.
  // Si elle retourne true, indique à TypeScript que le paramètre vérifié appartient au type annoncé.
