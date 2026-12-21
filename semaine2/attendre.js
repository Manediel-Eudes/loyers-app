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

export { attendre };
