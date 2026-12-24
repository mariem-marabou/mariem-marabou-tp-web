let categorie = document.getElementById("categorie");
let valeur = document.getElementById("valeur");
let depart = document.getElementById("depart");
let arrivee = document.getElementById("arrivee");
let resultat = document.getElementById("resultat");

let unites = {
    longueur: ["m", "km", "cm"],
    masse: ["kg", "g", "t"],
    temperature: ["°C", "°F", "K"]
};

// Afficher les unités selon la catégorie
function chargerUnites() {
    depart.innerHTML = "";
    arrivee.innerHTML = "";

    unites[categorie.value].forEach(function(unite) {
        depart.add(new Option(unite, unite));
        arrivee.add(new Option(unite, unite));
    });

    arrivee.selectedIndex = 1;
    convertir();
}

// Conversion
function convertir() {
    let nombre = Number(valeur.value);
    let de = depart.value;
    let vers = arrivee.value;
    let total;

    if (valeur.value === "" || !Number.isFinite(nombre)) {
        resultat.textContent = "Entrez une valeur valide.";
        return;
    }

    if (categorie.value === "longueur") {
        let taux = {m: 1, km: 1000, cm: 0.01};
        total = nombre * taux[de] / taux[vers];
    }

    else if (categorie.value === "masse") {
        let taux = {kg: 1, g: 0.001, t: 1000};
        total = nombre * taux[de] / taux[vers];
    }

    else {
        let celsius = nombre;

        if (de === "°F") {
            celsius = (nombre - 32) * 5 / 9;
        }

        if (de === "K") {
            celsius = nombre - 273.15;
        }

        total = celsius;

        if (vers === "°F") {
            total = celsius * 9 / 5 + 32;
        }

        if (vers === "K") {
            total = celsius + 273.15;
        }
    }

    resultat.textContent =
        Math.round(total * 1000000) / 1000000 + " " + vers;
}

// Inverser les unités
document.getElementById("inverser").addEventListener("click", function() {
    let ancienne = depart.value;
    depart.value = arrivee.value;
    arrivee.value = ancienne;
    convertir();
});

categorie.addEventListener("change", chargerUnites);
valeur.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);

chargerUnites();