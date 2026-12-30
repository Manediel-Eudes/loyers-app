import type { Bien } from "../jour2/types.js";
import { biens } from "../jour2/donnees.js";

// afficherProprietes
// Reçoit : un bien (Bien)
// Renvoie : rien (void). Affiche une ligne "nom : valeur" par propriété, dans l'ordre de l'objet
// Cas limites : propriété facultative absente -> elle n'apparaît pas ; propriété en plus du type -> elle s'affiche aussi ;
//               valeur objet ou tableau -> s'affiche mal ("[object Object]"), non traité pour l'instant
// Tests : (biens[0]) -> "id : 1", "adresse : 12 rue des Lilas", "loyer : 450" ;
//         ({ id: 8, adresse: "X", loyer: 300, surface: 40 } via une variable) -> 4 lignes, dont "surface : 40"
// Erreur : aucune levée ; TypeScript refuse à la compilation tout argument qui n'est pas un Bien
function afficherProprietes(bien: Bien): void {
  Object.entries(bien).forEach(([cle, valeur]) =>
    console.log(`${cle} : ${valeur}`),
  );
}

afficherProprietes(biens[0]);
