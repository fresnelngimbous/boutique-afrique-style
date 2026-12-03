const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (nom === "" || email === "" || message === "") {
    feedback.textContent = "Veuillez remplir tous les champs.";
    feedback.className = "form-feedback error";
    return;
  }

  feedback.textContent = "Message envoyé avec succès !";
  feedback.className = "form-feedback success";
  form.reset();
});

document.addEventListener("DOMContentLoaded", () => {
  const formulaire = document.getElementById("form-contact");
  const messageRetour = document.getElementById("message-retour");

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || message === "") {
      messageRetour.textContent = "Erreur : veuillez remplir tous les champs obligatoires.";
      messageRetour.className = "retour-info retour-erreur";
      return;
    }

    messageRetour.textContent = "Merci ! Votre message a bien été envoyé.";
    messageRetour.className = "retour-info retour-succes";
    formulaire.reset();
  });
});