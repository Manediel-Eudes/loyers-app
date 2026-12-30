import type {
  BilanErreur,
  BilanLocataire,
  BilanValide,
} from "../jour2/types.js";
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
];

const valides = bilans.filter((b) => !("erreur" in b));
// valides est de type BilanLocataire

// Avec prédicat
// A retenir
// un prédicat de type est une fonction qui :
// Reçoit une valeur dont le type peut être incertain.
// Effectue une vérification.
// Retourne true ou false.
// Si elle retourne true, indique à TypeScript que le paramètre vérifié appartient au type annoncé.

function estBilanValide(bilan: BilanLocataire): bilan is BilanValide {
  return !("erreur" in bilan);
}

const valides1 = bilans.filter(estBilanValide); //BilanValides

function estBilanErreur(bilan: BilanLocataire): bilan is BilanErreur {
  return "erreur" in bilan;
}

function afficherUnBilan(bilan: BilanLocataire): void {
  if (estBilanErreur(bilan)) {
    console.log(bilan.nom + ": " + bilan.erreur);
    //BilanErreur
  } else {
    //BilanValide
    console.log(`${bilan.nom} : ${bilan.paye}€ payés , ${bilan.statut}`);
  }
}

bilans.forEach(afficherUnBilan);
