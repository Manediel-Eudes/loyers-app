import type { Statut } from "../jour2/types.js";
function statutPaiement(loyer: number, paye: number): Statut {
  if (loyer === paye) {
    return "Payé";
  } else if (loyer > paye) {
    return paye === 0 ? "Impayé" : "Partiel";
  } else {
    return "Trop-perçu";
  }
}
function calculerReste(loyer: number, paye: number): number {
  if (paye >= loyer) return 0;
  return loyer - paye;
}

// 1. un texte au lieu d'un nombre
//calculerReste("450", 300);
// il y a une erreur car il n'attend que des paramètre de type number
// quand je lance npx tsx , le code passe . Le code run malgré l'erreur
//code erreur TS2345

// 2. un argument manquant
//calculerReste(450);
// il y a une erreur car la fonction attend deux paramètre au lieu d'un seul
//code erreur TS2554

// 3. un argument en trop
//calculerReste(450, 300, 100);
// il y aune erreur car il n'attend que deux paramètre

// 4. mauvais type pour la variable qui reçoit le résultat
//const s: number = statutPaiement(450, 300);
// s est de type number donc il attend une valeur de type number pas une string

// 5. une méthode qui n'existe pas sur un nombre
const reste = calculerReste(450, 300);
//reste.toUpperCase();
// toUpperCase() est une fonction qui marche que sur le string hors reste est un number

// 6. une faute de nom (ton "convertir" de la semaine 2)
//console.log(resté);
// resté n'existe pas dans le code
// il met Did you mean reste, il propose une solution pour corrigé le problème en se basant sur le code écrit
//code erreur TS2552

// 7. une propriété mal écrite (ton "locatireId" de la semaine 2)
const paiement = { id: "paiement_1", locataireId: 3, montant: 500 };
//console.log(paiement.locatireId);
// la propriété paiement.locatireId n'existe pas dans paiement d'où l'erreur
// il met Did you mean locataireId, donc il analyse l'objet , il propose une solution

// npx tsx s'exécute malgré les erreur de typage

const loyer = 450;
// loyer est affiché 450 car c'est une constante , on a pas besoins de connaître son type car il ne change pas
let total = 0;
const nom = "Jean";
const loyers = [450, 380, 700];
// loyers est de type number[], donc c'est un tableau qui n'attend que des numbers
// loyers.push("abc") va lancer une erreur car le tableau n'attend que des number
const bien = { id: 1, loyer: 450 };

// Règle :  *toujours annoter les paramètres des fonctions, puisque TypeScript ne peut pas les deviner
// *souvent annoter le type de retour, pour dire ce que tu veux renvoyer, et être prévenu si le code s'en écarte
// *rarement annoter une variable, seulement quand TypeScript ne peut pas deviner.

//const a: any = "texte";
//a.toFixed(2);
// a.toFixed(2) : tsc accepte, mais lance tsx. Le programme plante (toFixed is not a function), parce qu'une chaîne n'a pas cette méthode. any a fait taire TypeScript, et l'erreur arrive à l'exécution.

const u: unknown = "texte";
//u.toFixed(2);
// le type de u est unknown
// u.toFixed(2) : tsc refuse. unknown t'oblige à prouver le type avant de t'en servir.

if (typeof u === "number") {
  u.toFixed(2);
}
// Dans le if (typeof u === "number"), c'est accepté : c'est le narrowing.

//  le type de JSON.parse("{}") est any

export { statutPaiement, calculerReste };
