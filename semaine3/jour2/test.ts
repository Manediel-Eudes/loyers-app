import type { BilanLocataire } from "./types.js";

const bilans: BilanLocataire[] = [
  {
    nom: "Jean",
    loyer: 450,
    paye: 700,
    statut: "Trop-perçu",
    reste: 0,
    tropPercu: 250,
  },
  { nom: "Nicolas", erreur: "Aucun bien attribué" },
  //{ nom: "Test", loyer: 450, erreur: "..." }, // accepté
];
//console.log(bilans[0].nom); // aceepté
//console.log(bilans[0].loyer);
// loyer n'est pas une propriété ni de BilanLocataire ni de BilanErreur
// il n'accepte donc que des propriétés commune

// comment pourrais-je dire à TypeScript "si cet objet a une propriété erreur, c'est un BilanErreur, sinon c'est un BilanValide" ? Il suffit de filter erreur dans BilanLocataire et de verifier si il existe:  ("erreur" in bilan)
