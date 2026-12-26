const biens = [
  { id: 1, adresse: "12 rue des Lilas", loyer: 450 },
  { id: 2, adresse: "5 avenue Victor Hugo", loyer: 380 },
  { id: 3, adresse: "15 rue des Lilas", loyer: 700 },
  { id: 4, adresse: "25 avenue Victor Hugo", loyer: 1500 },
  { id: 5, adresse: "30 avenue Victor Hugo", loyer: 200 },
  { id: 6, adresse: "4 Boulevard Jean Jaures", loyer: 1000 },
];

const locataires = [
  { id: 1, nom: "Jean", bienId: 1 },
  { id: 2, nom: "Paul", bienId: 4 },
  { id: 3, nom: "Jennifer", bienId: 3 },
  { id: 4, nom: "Yvan", bienId: 2 },
  { id: 5, nom: "Pierre", bienId: 6 },
  { id: 6, nom: "Abraham", bienId: 5 },
  { id: 7, nom: "Nicolas", bienId: 99 },
];

const paiements = [
  { id: "paiement_100", locataireId: 1, mois: "2026-11", montant: 700 },
  { id: "paiement_101", locataireId: 2, mois: "2026-12", montant: 700 },
  { id: "paiement_102", locataireId: 3, mois: "2026-09", montant: 200 },
  { id: "paiement_103", locataireId: 4, mois: "2026-11", montant: 350 },
  { id: "paiement_104", locataireId: 5, mois: "2026-11", montant: 400 },
  { id: "paiement_105", locataireId: 6, mois: "2026-05", montant: 1000 },
  { id: "paiement_106", locataireId: 4, mois: "2026-11", montant: 30 },
];

export { locataires, biens, paiements };
