import {
  chargerJson,
  sauvegarderJson,
} from "./jour4/fonction_charger_sauvegarder.js";

import {
  moisCourant,
  creerGenerateurId,
  estUniquementChiffres,
} from "./jour5/date_closure.js";
import { afficherBilan } from "./jour4/exo5.js";

// maximum(tab)
// Reçoit un tableau de nombre
// renvoie le plus grand nombre de ce tableau
function maximum(tab) {
  if (tab.length === 0) return 0;

  return Math.max(...tab);
}

function plusGrandNum(tab) {
  if (!Array.isArray(tab))
    throw new Error(
      "Il n'y a aucune liste correspondant au registe de paiements",
    );

  const listId = tab.map((item) => item.id);

  // verifie si tout les id sont des string
  const position = listId.findIndex((item) => typeof item !== "string");
  if (position !== -1)
    throw new Error(`${listId[position]} n'est pas un texte`);
  const listIdSuffixe = listId.map((item) =>
    item.slice(item.lastIndexOf("_") + 1),
  );
  // verifie si tout les suffixe sont des nombres
  const position1 = listIdSuffixe.findIndex(
    (item) => estUniquementChiffres(item) === false,
  );
  if (position1 !== -1)
    throw new Error(`${listId[position1]} n'est pas au bon format`);

  const listNombreID = listIdSuffixe.map((item) => Number(item));
  return maximum(listNombreID);
}

const chemin = new URL("./jour4/loyers.json", import.meta.url);

try {
  const contenuLu = await chargerJson(chemin);
  await afficherBilan(moisCourant(), chemin);
  const { biens, locataires, paiements } = contenuLu;
  const prochainPaiement = creerGenerateurId(
    "paiement",
    plusGrandNum(paiements),
  );

  // ajouter un nouveau paiement pour mois courant
  paiements.push({
    id: prochainPaiement(),
    locataireId: 3,
    mois: moisCourant(),
    montant: 500,
  });
  await sauvegarderJson(chemin, { biens, locataires, paiements });
  await afficherBilan(moisCourant(), chemin);
} catch (e) {
  console.log(e.message);
  console.log(e.cause?.message);
}
