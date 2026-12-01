const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (nom === "" || email === "" || message === "") {
    feedback.textContent = "Veuillez remplir tous les champs avant d'envoyer.";
    feedback.className = "form-feedback error";
    return;
  }

  feedback.textContent = "Merci pour votre message ! Nous vous répondrons bientôt.";
  feedback.className = "form-feedback success";
  form.reset();
});
