// Menu hamburger
const bouton = document.getElementById("hamburger");
const menu = document.getElementById("menu");

bouton.addEventListener("click", function() {
    menu.classList.toggle("ouvert");
    bouton.setAttribute("aria-expanded",
        menu.classList.contains("ouvert"));
});

// Validation de la réservation
document.getElementById("formulaire").addEventListener("submit", function(e) {
    e.preventDefault();

    let nom = document.getElementById("nom").value.trim();
    let date = document.getElementById("date").value;
    let personnes = Number(document.getElementById("personnes").value);
    let confirmation = document.getElementById("confirmation");

    let aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    if (nom === "" || date === "" || personnes < 1 ||
        !Number.isInteger(personnes)) {
        confirmation.textContent = "Veuillez vérifier les champs.";
    } else if (new Date(date + "T00:00:00") < aujourdHui) {
        confirmation.textContent = "Choisissez une date valide.";
    } else {
        confirmation.textContent = "Réservation validée (simulation) !";
        this.reset();
    }
});