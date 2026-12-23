import { writeFile, readFile } from "node:fs/promises";
import { biens, locataires, paiements } from "../donnees.js";

//exo 2
//Le but : comprendre que JSON.stringify suivi de JSON.parse ne te rend pas toujours l'objet de départ. Ton Studio sauvegardera l'USR dans un fichier, donc tout ce qui est perdu à l'aller-retour est perdu pour de bon.

const objet = {
  date: new Date(),
  inconnu: undefined,
  fonction: () => 1,
  nombre: NaN,
  ensemble: new Set([1, 2]),
};
console.log(JSON.parse(JSON.stringify(objet)));
//resultat attendu
// { date : , inconnu: undefined, nombre:NaN, ensemble : [1,2]}
//résultat observé
// { date: '2026-12-22T08:21:23.937Z', nombre: null, ensemble: {} }

// date est une string au lieu d'être une date
// inconnu à disparu
// la fonction a disparu
// nombre se transforme en null au lieu de NaN
//ensemble devient un objet vide

// transformer la date en vrai date , on utilise une fonction
console.log(
  JSON.parse(JSON.stringify(objet), function (key, value) {
    if (key === "date") return new Date(value);
    return value;
  }),
);

// A retenir : JSON ne connaît que du texte, des nombres, des booléens, null, des tableaux et des objets, le reste est supprimé, vidé ou converti
// estObject(value)
// retourne true si value est un objet, retourne false si value n'est pas un objet
function estObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
// exo 3
// fonction chargerJson(chemin)
// la fonction reçoit le chemin vers lequel le fichier est situé
// elle lit le fichier, le convertit en Json et renvoie un objet

async function chargerJson(param) {
  let texte;
  try {
    texte = await readFile(param, "utf8");
  } catch (e) {
    if (e.code === "EISDIR")
      throw new Error("le chemin est un dossier et non un fichier json");
    if (e.code === "ENOENT") throw new Error("le fichier est absent");

    throw e;
  }

  if (texte.trim().length === 0) throw new Error("le fichier est vide");
  let contenu;
  try {
    contenu = JSON.parse(texte);
  } catch (e) {
    if (e instanceof SyntaxError)
      throw new Error("Le contenu du fichier n'est pas sous format json", {
        cause: e,
      });

    throw e;
  }

  // test de l'objet

  if (!estObject(contenu)) throw new Error("Il ne s'agit pas d'un objet.");
  return contenu;
}

// exo 4
// la fonction sauvegarderJson(chemin,objet)
// Elle convertit l'objet avec JSON.stringify(objet,null,2) et l'écrit avec writeFile
// cas limite : le dossier cible n'existe pas : cherche le code de l'erreur de writeFile ;
// l'objet contient une référence circulaire (a.b = a) : l'erreur vient de JSON.stringify, pas de writeFile ;
// la valeur reçue n'est pas un objet (undefined, une fonction) : prédis ce que renvoie JSON.stringify(undefined), puis ce que fait writeFile avec ça ;
// le fichier existe déjà : décide si on l'écrase, et écris ton choix dans le commentaire.

async function sauvegarderJson(param, objet) {
  if (!estObject(objet)) throw new Error("Il ne s'agit pas d'un objet");

  let contenu;

  try {
    contenu = JSON.stringify(objet, null, 2);
  } catch (e) {
    if (e.name === "TypeError")
      throw new Error("L'objet contient une valeur impossible à enregistrer", {
        cause: e,
      });
    throw e;
  }

  try {
    await writeFile(param, contenu, "utf8");
  } catch (e) {
    if (e.code === "EISDIR")
      throw new Error("le chemin est un dossier et non un fichier json", {
        cause: e,
      });
    if (e.code === "ENOENT")
      throw new Error("le dossier est absent", { cause: e });

    throw e;
  }
}

const chemin = new URL("./loyers.json", import.meta.url);
try {
  await sauvegarderJson(chemin, { biens, locataires, paiements });
} catch (e) {
  console.log(e.message);
  console.log(e.cause?.message);
}
