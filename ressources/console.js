// Les commandes de la console sont fournies. Le jeu se programme dans jeu.js.
function afficherMode(enDefi) {
  document.querySelector("#libre").setAttribute("aria-pressed", String(!enDefi));
  document.querySelector("#defi").setAttribute("aria-pressed", String(enDefi));
  document.querySelector("#defi").textContent = "Défi 5 frappes";
}

// Effet bref au moment où un échantillon est joué.
function animer(pad) {
  pad.animate([{ transform: "translateY(2px)" }, { transform: "none" }], 145);
}

document.querySelector("#son").addEventListener("click", (event) => {
  const bouton = event.currentTarget;
  const actif = bouton.getAttribute("aria-pressed") === "false";
  bouton.setAttribute("aria-pressed", String(actif));
  document.querySelector("#etat-son").textContent = actif ? "Son activé" : "Son coupé";
  document.querySelectorAll("audio").forEach((audio) => {
    audio.muted = !actif;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  const touche = event.key.toLowerCase();
  if (!["a", "z", "e", "q", "s", "d"].includes(touche)) return;
  document.querySelector('[data-touche="' + touche + '"]').click();
});

document.querySelectorAll("audio").forEach((audio) => {
  audio.addEventListener("error", () => {
    document.querySelector("#erreur-audio").hidden = false;
  });
});
afficherOnde("kick");
