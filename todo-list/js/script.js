let taches = JSON.parse(localStorage.getItem("taches")) || [];

let formulaire = document.getElementById("formulaire");
let champ = document.getElementById("tache");
let liste = document.getElementById("liste");

// Ajouter une tâche
formulaire.addEventListener("submit", function(e) {
    e.preventDefault();

    if (champ.value.trim() !== "") {
        taches.push({
            texte: champ.value.trim(),
            terminee: false
        });

        champ.value = "";
        afficher();
    }
});

// Afficher les tâches
function afficher() {
    liste.innerHTML = "";
    let restantes = 0;

    taches.forEach(function(tache, index) {
        let li = document.createElement("li");
        let texte = document.createElement("span");
        let terminer = document.createElement("button");
        let supprimer = document.createElement("button");

        texte.textContent = tache.texte;
        terminer.textContent = "Terminer";
        supprimer.textContent = "Supprimer";
        supprimer.className = "supprimer";

        if (tache.terminee) {
            texte.className = "terminee";
            terminer.textContent = "Rétablir";
        } else {
            restantes++;
        }

        terminer.addEventListener("click", function() {
            tache.terminee = !tache.terminee;
            afficher();
        });

        supprimer.addEventListener("click", function() {
            taches.splice(index, 1);
            afficher();
        });

        li.append(texte, terminer, supprimer);
        liste.appendChild(li);
    });

    document.getElementById("compteur").textContent =
        restantes + " tâche(s) restante(s)";

    localStorage.setItem("taches", JSON.stringify(taches));
}

afficher();