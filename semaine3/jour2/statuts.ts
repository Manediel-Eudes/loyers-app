import type { Statut } from "./types.js";

function statutPaiement(loyer: number, paye: number): Statut {
  if (loyer === paye) {
    return "Payé";
    // Dans statutPaiement, change return "Payé" en return "Payer".
    // Conséquence : "Payer" n'est pas assignable au type Statut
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

//const s1: Statut = "impayé";
// écris const s1: Statut = "impayé";, avec une minuscule.
// Conséquence : '"impayé"' n'est pas assignable à Statut. Et il me propose la correction

//const s2 = statutPaiement(450, 300);
// affiche Statut comme type

//const s3: string = statutPaiement(450, 300);
// oui TypeScript accepte car un Statut rentre dans une boîte string (petite chose dans grande boîte), mais une string ne rentre pas dans une boîte Statut (grande chose dans petite boîte).
// Un Statut peut être une string mais pas l'inverse

//const s4: Statut = "Payé" + "";
// il refuse car s4 est de type Statut et ne peut donc pas recevoir une string

// bilans.filter((item) => item.statut === "Impayé" || item.statut === "Partiel");
// si tu écris item.statut === "Impayer",
// conséquence : tsc renvoie une erreur malgré l'opération || hors javascript renvoyait un tableau vide
