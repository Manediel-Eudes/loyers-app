function estUniquementChiffres(texte) {
  if (typeof texte !== "string" || texte.length === 0) return false; // séparé du every car every renvoie true sur un tableau vide
  return [...texte].every((caractere) => "0123456789".includes(caractere));
}
// Function qui permet de valider un mois sous un format définit
function estMoisValide(mois) {
  // un mois c'est une chaîne de caractère sous la forme "année-num du mois" avec num du mois compris entre 1 et 12
  if (typeof mois !== "string")
    throw new Error(
      `Le mois doit être sous la forme "année-mois(compris entre 1 et 12)" et année en quatre chiffre `,
    );

  const [annee, numeroMois] = mois.split("-");

  if (
    // on verifie si le format est bon c'est à dire le nombre de chiffre est correcte
    mois.split("-").length !== 2 ||
    annee.length !== 4 ||
    numeroMois.length !== 2 ||
    // on teste chaque caractère pour voir si ce sont des chiffre
    !estUniquementChiffres(annee) ||
    !estUniquementChiffres(numeroMois) ||
    // on verifie que le mois est compris entre 1 et 12
    Number(numeroMois) > 12 ||
    Number(numeroMois) < 1
  ) {
    throw new Error(
      `Le mois n'est pas dans le format adapté. Il doit être sous la forme "année-mois(compris entre 1 et 12)" et année en quatre chiffres`,
    );
  }

  // on n'accepte que les années >=2000
  if (annee < 2000)
    throw new Error(
      "Les années en dessous de 2000 ne sont pas prises en compte",
    );
}
// formaterMois(annee,mois)
// Reçoit l'année et le mois et les transforme en chaîne de caractère "AAAA-mm"
// cas limites: on accepte pas les années en dessous de 2000
function formaterMois(annee, mois) {
  const nouveauMois = `${annee}-${mois.toString().padStart(2, "0")}`;
  estMoisValide(nouveauMois);
  return nouveauMois;
}

// decouperMois(mois)
// Reçoit : le mois en chaîne de caractère
// decoupe la chaine en deux membre annee et mois dans un tableau. Les convertit en chiffre et les retourne sous forme de tableau
function decouperMois(mois) {
  const decoupage = mois.split("-");

  const [annee, moisLu] = decoupage.map((item) => Number(item));
  return [annee, moisLu];
}

// exo 1
// moisCourant()
// Reçoit : rien
// Renvoie : le mois du jour
// Tests :"2026-6"->"2026-06"

function moisCourant(date = new Date()) {
  const mois = date.getMonth();
  const annee = date.getFullYear();

  const formatMois = (mois + 1).toString().padStart(2, "0");
  return `${annee}-${formatMois}`;
}

// moisPrecedent()
// Reçoit : mois
// Renvoie : le mois precedent

// Tests :"2026-03" -> "2026-02","2026-10"->"2026-09"
function moisPrecedent(mois) {
  estMoisValide(mois);
  let [annee, moisLu] = decouperMois(mois);

  moisLu--;
  if (moisLu === 0) {
    moisLu = 12;
    annee--;
  }

  return formaterMois(annee, moisLu);
}

// moisSuivant()
// Reçoit : mois
// Renvoie : le mois suivant
function moisSuivant(mois) {
  estMoisValide(mois);

  let [annee, moisLu] = decouperMois(mois);
  moisLu++;
  if (moisLu === 13) {
    moisLu = 1;
    annee++;
  }

  return formaterMois(annee, moisLu);
}

//exo 2
const a = new Date("2026-11-01"); // à partir d'une chaîne
const b = new Date(2026, 10, 1); // à partir de nombres

// new Date("2026-01") crée minuit UTC le 1er janvier. À Paris, en avance d'une heure sur l'UTC, il est alors 1 h du matin le 1er janvier : le mois local est bien janvier. À New York, en retard de 5 h, il est 19 h le 31 décembre : le mois local est décembre, et moisPrecedent recule d'un mois de trop.
// Si tu as l'année, le mois et le jour, utilise des nombres : new Date(2026, 0, 1). C'est minuit chez toi, et le jour local est toujours le bon. N'oublie pas le - 1 sur le mois.
// Dans les données, garde les mois en texte : "2026-11". Un texte ne dépend d'aucun fuseau, et JSON l'enregistre sans rien perdre.

// exo 3

// creerCompteur(depart)
// Reçoit :  un nombre
// Renvoie :  une fonction qui incrémente (1, ensuite 2,..... ) à chaque appel
function creerCompteur(depart = 0) {
  return function () {
    return ++depart;
  };
}

// creerGenerateurId(prefixe)
// Reçoit une chaîne de caractère, et le dernier numéro utilisé
// Renvoie :  un fonction
// Cas limites: prefixe vide => erreur, n'est pas une chaîne de caractère => erreur ou contient un _ à la fin => erreur,
// Remarque, on doit pouvoir garder en mémoire, le compteur comme ça on peut y accéder et l'incrémentation marche normalement. si non on créé deux éléments identique à chaque run
// Test "noeud"=> "noeaud_1", paiement_=> erreur

function creerGenerateurId(prefixe, depart = 0) {
  if (typeof prefixe !== "string" || prefixe.length === 0) {
    throw new Error(
      prefixe.length === 0
        ? "Le prefixe est vide"
        : "Le prefixe n'est pas un texte",
    );
  }
  if (prefixe.endsWith("_")) {
    throw new Error("Le préfixe ne doit pas finir par \_ ");
  }
  const compteur = creerCompteur(depart);
  return function () {
    return `${prefixe}_${compteur()}`;
  };
}

export { moisCourant, creerCompteur, creerGenerateurId, estUniquementChiffres };
