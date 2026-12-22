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

const recherche = document.getElementById("recherche-produit");
const produits = document.querySelectorAll(".carte-produit");

recherche.addEventListener("input", function () {
    const texte = recherche.value.toLowerCase();

    produits.forEach(function (produit) {
        const nom = produit.querySelector("h3").textContent.toLowerCase();

        if (nom.includes(texte)) {
            produit.style.display = "block";
        } else {
            produit.style.display = "none";
        }
    });
});