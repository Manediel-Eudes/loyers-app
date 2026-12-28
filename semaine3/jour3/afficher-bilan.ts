import type { BilanLocataire } from "../jour2/types.js";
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

// afficherUnBilan(bilan:BilanLocataire)
// Reçoit un bilan de type BilanLOcataire
// affiche Nicolas si c'est un BilanErreur , sinon affiche les détails du bilan

function afficherUnBilan(bilan: BilanLocataire): void {
  if ("erreur" in bilan) {
    // en remplaçant erreur par ereur, on accède seulement au propriété commune. Si ereur n'existe nul part donc on prend les propriétés commune
    // bilan dans chaque branche devient, BilanLocataire
    console.log(bilan.nom + ": Aucun bien attribué");
    //console.log(bilan.loyer);
    // loyer n'existe pas comme propriété de BilanErreur
  } else {
    console.log(`${bilan.nom} : ${bilan.paye}€ payés , ${bilan.statut}`);
  }
}
bilans.forEach(afficherUnBilan);
