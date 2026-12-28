import { biens } from "../jour2/donnees.js";
import { Bien } from "../jour2/types.js";
// formaterMontant(valeur)
// Reçoit : number | string
// Retourne : une string
// Cas limites :
// Tests : value = 450 => "450 €"; value = "380"=>"380 €"; value = "abc" => une erreur claire; value = ""=>"0 €"

function formaterMontant(value: number | string): string {
  if (typeof value === "number") {
    return `${value} €`;
  } else {
    const convertionEnNombre = Number(value);
    if (Number.isNaN(convertionEnNombre)) {
      throw new Error(`${value} n'est pas sous le bon format`);
    }
    if (convertionEnNombre === 0) {
      throw new Error(`${value} est une chaîne vide`);
    }
    return `${convertionEnNombre} €`;
  }
}

try {
  console.log(formaterMontant(450));
  console.log(formaterMontant("380"));
  // console.log(formaterMontant("abc"));
  console.log(formaterMontant(Infinity));
} catch (e) {
  if (e instanceof Error) console.log(e.message);
  else console.log("Erreur inconnue", e);
}

// nomDuBien(bien,id)
// Reçoit : un tableau de bien de type Bien[] et un id : number
// Retourne : uns string
// Cas limites:
// Tests :nomDuBien(biens, 1)=> "12 rue des Lilas"; nomDuBien(biens, 99)=>une erreur claire, qui cite l'id 99

function nomDuBien(biens: Bien[], id: number): string {
  const bien = biens.find((b) => b.id === id);
  if (bien === undefined) {
    throw new Error(`Le bien d'id: ${id}, n'existe pas`);
  }
  return bien.adresse; // bien est de type return car TypeScript à éliminé la possibilité qu'il soit un undefined grâce au if précédent
}

try {
  console.log(nomDuBien(biens, 1));
  console.log(nomDuBien(biens, 99));
} catch (e) {
  if (e instanceof Error) console.log(e.message);
  else console.log("Erreur inconnue", e);
}
