import type { Bien, Locataire, Paiement } from "./types.js";

export const biens: Bien[] = [
  {
    id: 1,
    adresse: "12 rue des Lilas",
    loyer: 450,
  },
  {
    id: 2,
    adresse: "5 avenue Victor Hugo",
    loyer: 380,
  },
  {
    id: 3,
    adresse: "15 rue des Lilas",
    loyer: 700,
  },
  {
    id: 4,
    adresse: "25 avenue Victor Hugo",
    loyer: 1500,
  },
  {
    id: 5,
    adresse: "30 avenue Victor Hugo",
    loyer: 200,
  },
  {
    id: 6,
    adresse: "4 Boulevard Jean Jaures",
    loyer: 1000,
  },
];
// un bien sans loyer entraîne une erreur, la propriété loyer est requise
// un loyer écrit en "450" renvoie une erreur car il attend un number

export const locataires: Locataire[] = [
  {
    id: 1,
    nom: "Jean",
    bienId: 1,
  },
  {
    id: 2,
    nom: "Paul",
    bienId: 4,
  },
  {
    id: 3,
    nom: "Jennifer",
    bienId: 3,
  },
  {
    id: 4,
    nom: "Yvan",
    bienId: 2,
  },
  {
    id: 5,
    nom: "Pierre",
    bienId: 6,
  },
  {
    id: 6,
    nom: "Abraham",
    bienId: 5,
  },
  {
    id: 7,
    nom: "Nicolas",
    bienId: 99,
  },
];
// un locataire avec age: 30 en plus entraîne une erreur disant que l'objet littéral dois seulement spécifié les propriétes connu , et comme age n'existe pas comme propriété.
// locataire sans telephone passe car la propriété telephone est optionnel
// si telephone existe , il doit être une string sinon il y a erreur

export const paiements: Paiement[] = [
  {
    id: "paiement_100",
    locataireId: 1,
    mois: "2026-11",
    montant: 700,
  },
  {
    id: "paiement_101",
    locataireId: 2,
    mois: "2026-12",
    montant: 700,
  },
  {
    id: "paiement_102",
    locataireId: 3,
    mois: "2026-09",
    montant: 200,
  },
  {
    id: "paiement_103",
    locataireId: 4,
    mois: "2026-11",
    montant: 350,
  },
  {
    id: "paiement_104",
    locataireId: 5,
    mois: "2026-11",
    montant: 400,
  },
  {
    id: "paiement_105",
    locataireId: 6,
    mois: "2026-05",
    montant: 1000,
  },
  {
    id: "paiement_106",
    locataireId: 4,
    mois: "2026-11",
    montant: 30,
  },
  {
    id: "paiement_107",
    locataireId: 3,
    mois: "2026-12",
    montant: 500,
  },
  {
    id: "paiement_108",
    locataireId: 3,
    mois: "2026-12",
    montant: 500,
  },
];
// un paiement avec locatireId au lieu de locataireId entraîne une ereur disant que l'objet littéral dois seulement spécifié les propriétes connu , et comme lacatireId n'existe pas comme propriété. il propose cependant un suggestion pour corriger l'erreur
// ajouter un paiement avec locataireID:99 ne déclenche aucune erreur côté TypeScript car lui il verifie juste que l'objet et ses propriétes est sous le bon format er rien d'autre Ce qui pourrait régler le problème c'est de lui dire que en réalité un locataireId est un id d'un des locataire. Donc on peut écrire type LocataireId = Locataire["id"]; et le mettre dans paiement

//const locataireEnTrop = { id: 8, nom: "Test", bienId: 1, age: 30 };
//export const locataires2: Locataire[] = [locataireEnTrop];
// age a été accepté car c'est un objet qui a été créé indépendemment de l'assignation de locataires2 qui est de type Locataire
