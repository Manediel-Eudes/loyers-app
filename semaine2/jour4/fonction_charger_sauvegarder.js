import { writeFile, readFile } from "node:fs/promises";

// A retenir : JSON ne connaît que du texte, des nombres, des booléens, null, des tableaux et des objets, le reste est supprimé, vidé ou converti
// estObject(value)
// retourne true si value est un objet, retourne false si value n'est pas un objet
function estObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

// fonction chargerJson(chemin)
// la fonction reçoit le chemin vers lequel le fichier est situé
// elle lit le fichier, le convertit en Json et renvoie un objet

async function chargerJson(chemin) {
  let texte;
  try {
    texte = await readFile(chemin, "utf8");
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

async function sauvegarderJson(chemin, objet) {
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
    await writeFile(chemin, contenu, "utf8");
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

export { chargerJson, sauvegarderJson };
