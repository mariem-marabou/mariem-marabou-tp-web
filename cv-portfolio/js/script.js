// Mode sombre
document.getElementById("mode").addEventListener("click", function() {
    document.body.classList.toggle("sombre");
});

// Retour en haut
document.getElementById("retour").addEventListener("click", function() {
    window.scrollTo(0, 0);
});

// Formulaire de contact
document.getElementById("formulaire").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("confirmation").textContent =
        "Formulaire validé ! Envoi simulé.";

    this.reset();
});