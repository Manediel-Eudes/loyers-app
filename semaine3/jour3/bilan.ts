import { statutPaiement, calculerReste } from "../jour1/statuts.js";
import { biens, locataires, paiements } from "../jour2/donnees.js";
import type {
  Bien,
  Locataire,
  Paiement,
  Mois,
  BilanLocataire,
  BilanValide,
} from "../jour2/types.js";

interface Totaux {
  totalEncaisse: number;
  totalTropPercu: number;
  totalManquant: number;
}

// bienLocataire(biens,locataire)
// Reçoit biens:Bien[],locataire:Locataire
// Retourne Bien | undefined

function bienLocataire(biens: Bien[], locataire: Locataire): Bien | undefined {
  return biens.find((item) => item.id === locataire.bienId);
}

// paiementsLocataire(paiements,mois,locataire)
// Reçoit : paiement:Paiement[],mois:Mois,locataire:Locataire
// Renvoie : Paiement[]

function paiementsLocataire(
  paiements: Paiement[],
  mois: Mois,
  locataire: Locataire,
): Paiement[] {
  return paiements.filter(
    (item) => item.locataireId === locataire.id && item.mois === mois,
  );
}

// bilanLocataire(locataire,mois,biens,paiements)
//Reçoit: locataire:Locataire,mois:Mois,biens:Bien[],paiements:Paiement[]
// Renvoie BilanLocataire

function bilanLocataire(
  locataire: Locataire,
  mois: Mois,
  biens: Bien[],
  paiements: Paiement[],
): BilanLocataire {
  const bien = bienLocataire(biens, locataire);
  const paye = paiementsLocataire(paiements, mois, locataire).reduce(
    (sum, item) => sum + item.montant,
    0,
  );
  if (bien === undefined) {
    return {
      nom: locataire.nom,
      erreur: "Aucun bien Attribué",
    };
  } else {
    return {
      nom: locataire.nom,
      loyer: bien.loyer,
      paye: paye,
      statut: statutPaiement(bien.loyer, paye),
      reste: calculerReste(bien.loyer, paye),
      tropPercu: Math.max(0, paye - bien.loyer),
    };
  }
}

// calculerToTaux(bilans:BilanLocataire[])
// Reçoit : bilans:BilanLocataire[]
// Retourne : Totaux

function estBilanValide(bilan: BilanLocataire): bilan is BilanValide {
  return !("erreur" in bilan);
}
function calculerTotaux(bilans: BilanLocataire[]): Totaux {
  const bilanValide = bilans.filter(estBilanValide);
  const totalEncaisse = bilanValide.reduce((sum, item) => sum + item.paye, 0);
  const totalPercu = bilanValide.reduce((sum, item) => sum + item.tropPercu, 0);
  const totalManquant = bilanValide.reduce((sum, item) => sum + item.reste, 0);
  return {
    totalEncaisse: totalEncaisse,
    totalManquant: totalManquant,
    totalTropPercu: totalPercu,
  };
}

const bilans = locataires.map((item) =>
  bilanLocataire(item, "2026-11", biens, paiements),
);

console.log(calculerTotaux(bilans));
