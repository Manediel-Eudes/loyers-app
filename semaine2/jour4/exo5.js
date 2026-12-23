import {
  chargerJson,
  sauvegarderJson,
} from "./fonction_charger_sauvegarder.js";
import * as bilan from "./../bilan.js";

function verificationExistenceDonnes(biens, locataires, paiements) {
  if (
    paiements.length !== 0 &&
    (biens.length === 0 || locataires.length === 0)
  ) {
    throw new Error(
      `Paiements sans ${biens.length === 0 ? "biens" : "locataires"}`,
    );
  }
}

// estUniquementChiffres
// Reçoit : une valeur (normalement une chaîne), et le chemin
// Renvoie : true si c'est une chaîne non vide composée seulement de 0 à 9, sinon false
// Cas limites : "" -> false (une année ou un mois vide n'est pas valide), non-chaîne -> false
// Tests : ("2026") -> true ; ("20e6") -> false ; ("") -> false
function estUniquementChiffres(texte) {
  if (typeof texte !== "string" || texte.length === 0) return false; // séparé du every car every renvoie true sur un tableau vide
  return [...texte].every((caractere) => "0123456789".includes(caractere));
}

async function bilanMensuel(mois, chemin) {
  // validation du mois
  // un mois c'est une chaîne de caractère sous la forme "année-num du mois" avec num du mois compris entre 1 et 12

  if (typeof mois !== "string")
    throw new Error(
      `Le mois doit être sous la forme "année-mois(compris entre 1 et 12)" et année en quatre chiffre `,
    );

  const [annee, numeroMois] = mois.split("-");

  if (
    // on verifie si le format est bon c'est à dire le nombre de chiffre est correcte
    mois.split("-").length !== 2 ||
    annee.length !== 4 ||
    numeroMois.length !== 2 ||
    // on teste chaque caractère pour voir si ce sont des chiffre
    !estUniquementChiffres(annee) ||
    !estUniquementChiffres(numeroMois) ||
    // on verifie que le mois est compris entre 1 et 12
    Number(numeroMois) > 12 ||
    Number(numeroMois) < 1
  ) {
    throw new Error(
      `Le mois n'est pas dans le format adapté. Il doit être sous la forme "année-mois(compris entre 1 et 12)" et année en quatre chiffres`,
    );
  }

  // chargement des données
  // les évenements étant indépendants, le parallèle est préféré au séquentiel
  const contenu = await chargerJson(chemin);
  const { biens, locataires, paiements } = contenu;
  verificationExistenceDonnes(biens, locataires, paiements);

  const bilansLocataire = locataires.map((locataire) =>
    bilan.bilanLocataire(locataire, mois, biens, paiements),
  );

  const bilansValides = bilansLocataire.filter(
    (item) => item.erreur === undefined,
  ); // supprime le bilan qui a d'erreur
  const bilansNonValides = bilansLocataire.filter(
    (item) => item.erreur !== undefined,
  );

  // retourne la liste des impayés du mois ( paiement partiel inclues)
  const impayes = bilansValides.filter(
    (item) => item.statut === "Impayé" || item.statut === "Partiel",
  );

  const locatairesSansBiens = bilansNonValides.map(
    (bilanNonValide) => bilanNonValide.nom,
  );
  const totalEncaisse = bilansValides.reduce((sum, item) => sum + item.paye, 0);
  const totalTropPercu = bilansValides.reduce(
    (sum, item) => sum + item.tropPercu,
    0,
  );
  const totalManquant = bilansValides.reduce(
    (sum, item) => sum + item.reste,
    0,
  );
  return {
    bilans: bilansValides,
    impayes: impayes,
    erreurs: locatairesSansBiens,
    totalEncaisse: totalEncaisse,
    totalTropPercu: totalTropPercu,
    totalManquant: totalManquant,
  };
}

// afficherBilan
// Reçoit : le mois ( une chaîne)
// Renvoie : affiche un bilan lisible du mois, ou l'erreur si il y en a

async function afficherBilan(mois, chemin) {
  try {
    const bilanMois = await bilanMensuel(mois, chemin);
    console.log(`mois: ${mois}`);

    bilanMois.bilans.forEach((item) =>
      console.log(
        `${item.nom}, a payé ${item.paye} €. Le statut du paiement est ${item.statut} et il lui reste à payer ${item.reste} € `,
      ),
    );

    console.log("Liste des impayés du mois : ");
    bilanMois.impayes.forEach((item) =>
      console.log(`${item.nom} reste à payer ${item.reste} € ce mois `),
    );
    if (bilanMois.erreurs.length !== 0) {
      console.log(
        `Les locataires sans biens : ${bilanMois.erreurs.join(", ")}`,
      );
    }

    console.log(`Nous avons encaissé : ${bilanMois.totalEncaisse} € `);
    console.log(`Nous avons trop perçu : ${bilanMois.totalTropPercu} €  `);
    console.log(`Il nous manque donc  ${bilanMois.totalManquant} € `);
  } catch (e) {
    console.log(e.message);
  } finally {
    console.log(`Terminé`);
  }
}

try {
  const chemin = new URL("./loyers.json", import.meta.url);
  await afficherBilan("2026-11", chemin);
} catch (e) {
  console.log(e.message);
  console.log(e.cause?.message);
}
