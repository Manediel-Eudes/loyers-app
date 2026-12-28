export type Bien = {
  id: number;
  adresse: string;
  loyer: number;
};

const bien: Bien = { id: 1, adresse: "12 rue des Lilas", loyer: 500 };

// ineterface est utilisé pour décrire un objet
// type est utilisé pour tout le reste(unions, alias, combinaisons)
