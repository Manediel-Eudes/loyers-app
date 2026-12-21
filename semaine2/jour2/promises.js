import * as donnees from "./../donnees.js";

// exo 1
// Reçoit : le nombre de millisecondes d'attente
// Renvoie : un Promise résolue après l'attente
// Cas limites : si ms <0 || ms n'est pas un nombre, retourne une erreur
// Tests : attendre(1000) donne "fini" après 1 s, attendre(-1) donne une erreur

function attendre(ms) {
  return new Promise(function (resolve, reject) {
    if (typeof ms !== "number" || ms < 0 || Number.isNaN(ms)) {
      reject(new Error("Le temps n'est pas conforme à la norme"));
      return;
    } else {
      setTimeout(() => {
        resolve("fini");
      }, ms);
    }
  });
}

//exo2
// Reçoit : ...Reçoit data
// Renvoie : ... Renvoie tout les biens après 500ms
// Cas limites : biens est vide, retourne une erreur
// Tests : si donnees.biens est vide, retourne erreur, dans le cas contraire, retourne donnees.biens, si le temps n'est pas conforme, retourne une erreur

function chargerBiens(data) {
  return attendre(500).then(() => {
    if (!Array.isArray(data))
      throw new Error("Les données ne sont pas une liste de biens");
    if (data.length === 0) {
      throw new Error("Il n'y a aucun bien");
    }
    return data;
  });
}

chargerBiens(donnees.biens, false)
  .then((result) => console.log(result))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Terminé"));

// exo4
// Reçoit : chargerLocataire , chargerPaiements qui prennent respectivement donnees.locataires et donnees.paiements
// Renvoie : renvoie les données reçus en paramètre
// Cas limites : biens est vide, retourne une erreur
// Tests : si donnees.biens est vide, retourne erreur, dans le cas contraire, retourne donnees.biens, si le temps n'est pas conforme, retourne une erreur

function chargerLocataires(data) {
  return attendre(500).then(() => {
    if (!Array.isArray(data))
      throw new Error("Les données ne sont pas une liste de locataires");
    if (data.length === 0) {
      throw new Error("Il n'y a aucun locataire");
    }
    return data;
  });
}

function chargerPaiements(data) {
  return attendre(500).then(() => {
    if (!Array.isArray(data))
      throw new Error("Les données ne sont pas une liste de paiements");
    if (data.length === 0) {
      throw new Error("Il n'y a aucun paiement");
    }
    return data;
  });
}
const debutSeq = Date.now();
chargerBiens(donnees.biens)
  .then((result) => chargerLocataires(donnees.locataires))
  .then((result) => chargerPaiements(donnees.paiements))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Séquentiel : ", Date.now() - debutSeq, "ms")); // affiche 1524 ms

const debutPar = Date.now();
Promise.all([
  chargerBiens(donnees.biens),
  chargerLocataires(donnees.locataires),
  chargerPaiements(donnees.paiements),
])
  .then((result) => {
    for (let res of result) {
      console.log(res.length);
    }
  })
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Parallèl : ", Date.now() - debutPar, "ms")); // affiche 513 ms

// NB : le séquentiel attends chaque branche avant de passer à l'autre contrairement au promise.all qui les exécute tous en même temps

export { attendre };
