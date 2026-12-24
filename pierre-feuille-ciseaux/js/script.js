let scoreJoueur = 0;
let scoreOrdi = 0;

let choix = ["Pierre", "Feuille", "Ciseaux"];

// Jouer une manche
function jouer(joueur) {
    let ordi = choix[Math.floor(Math.random() * 3)];
    let resultat;

    if (joueur === ordi) {
        resultat = "Égalité !";
    }

    else if (
        (joueur === "Pierre" && ordi === "Ciseaux") ||
        (joueur === "Feuille" && ordi === "Pierre") ||
        (joueur === "Ciseaux" && ordi === "Feuille")
    ) {
        resultat = "Vous avez gagné !";
        scoreJoueur++;
    }

    else {
        resultat = "Vous avez perdu !";
        scoreOrdi++;
    }

    document.getElementById("choixJoueur").textContent =
        "Votre choix : " + joueur;

    document.getElementById("choixOrdi").textContent =
        "Choix de l'ordinateur : " + ordi;

    document.getElementById("resultat").textContent = resultat;

    document.getElementById("scoreJoueur").textContent = scoreJoueur;
    document.getElementById("scoreOrdi").textContent = scoreOrdi;
}

// Boutons du jeu
document.getElementById("pierre").addEventListener("click", function() {
    jouer("Pierre");
});

document.getElementById("feuille").addEventListener("click", function() {
    jouer("Feuille");
});

document.getElementById("ciseaux").addEventListener("click", function() {
    jouer("Ciseaux");
});

// Réinitialiser le jeu
document.getElementById("rejouer").addEventListener("click", function() {
    scoreJoueur = 0;
    scoreOrdi = 0;

    document.getElementById("scoreJoueur").textContent = 0;
    document.getElementById("scoreOrdi").textContent = 0;
    document.getElementById("choixJoueur").textContent = "";
    document.getElementById("choixOrdi").textContent = "";
    document.getElementById("resultat").textContent = "À vous de jouer !";
});