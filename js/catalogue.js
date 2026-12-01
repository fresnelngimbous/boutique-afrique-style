document.addEventListener("DOMContentLoaded", () => {
  let compteur = 0;
  const affichageCompteur = document.getElementById("compteur-panier");
  const boutonsAjouter = document.querySelectorAll(".btn-ajouter");

  boutonsAjouter.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      compteur++;
      affichageCompteur.textContent = compteur;
    });
  });
});