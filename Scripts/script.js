let champMontant = document.getElementById("montant");
let pourboire = document.getElementById("pourcentage");
let bouton = document.getElementById("btn");
let zoneResultat = document.getElementById("zoneResultat");

bouton.addEventListener("click", function () {
  let montantAddition = parseFloat(champMontant.value);
  // Accède à la valeur tapée par l’utilisateur dans le champ texte, cette valeur est converti en nombre par parsefloat, et stocké dans la variable montantAddition
  let valeurPourcentage = parseFloat(pourboire.value);

  if (isNaN(montantAddition) || isNaN(valeurPourcentage)) {
    zoneResultat.textContent =
      "Veuillez entrer un montant valide et choisir un pourcentage.";
    return; // Sert a interrompre le code. Js ne lit plus la suite du code
  }

  // Calculer le montant du pourboire
  let montantPourboire = (montantAddition * valeurPourcentage) / 100;

  // Calculer le total à payer
  let total = montantAddition + montantPourboire;

  // Afficher le résultat
  zoneResultat.textContent = `Pourboire : ${montantPourboire.toFixed(
    2
  )} € | Total à payer : ${total.toFixed(2)} €`;

  /**  Affiche dans zoneResultat : 
  Pourboire : montant du pourboire fixé a 2 chiffre apres la virgule 
  Total a payer : montant du total fixé a 2 chiffres apres la virgule
  **/
});
