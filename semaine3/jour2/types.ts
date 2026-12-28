export type Statut = "Payé" | "Partiel" | "Impayé" | "Trop-perçu";
export type Mois = `${number}-${number}`;
export type LocataireId = Locataire["id"];

export interface Bien {
  id: number;
  adresse: string;
  loyer: number;
}

export interface Locataire {
  id: number;
  nom: string;
  bienId?: number;
  telephone?: string;
}
// oui un locataire sans bien à un sens cela peut nous permettre de voir l'historique ou de voir tout les locataire que nous avons

export interface Paiement {
  id: string;
  locataireId: LocataireId;
  mois: Mois;
  montant: number;
}

// ineterface est utilisé pour décrire un objet
// type est utilisé pour tout le reste(unions, alias, combinaisons)

export interface BilanValide {
  nom: string;
  loyer: number;
  paye: number;
  statut: Statut;
  reste: number;
  tropPercu: number;
}

export interface BilanErreur {
  nom: string;
  erreur: string;
}

export type BilanLocataire = BilanValide | BilanErreur;
