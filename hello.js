const a = {};
a.moi = a;
console.log(a.moi === a); // même objet ? true
a.nom = "Test";
console.log(a.moi.nom); // la propriété ajoutée après coup apparaît-elle ? Test
console.log(a); // comment Node affiche-t-il la boucle ?
