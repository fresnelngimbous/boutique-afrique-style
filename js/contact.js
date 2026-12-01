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
