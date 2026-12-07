const lecture = document.querySelector("#lecture");
const consigne = document.querySelector("#consigne");
const pads = document.querySelectorAll(".pad");
lecture.textContent = "Kick";
consigne.textContent = "Joue avec les six pads.";
function jouer(pad) {
const nom = pad.dataset.son;
const audio = document.querySelector("#son-" + nom);
audio.currentTime = 0;
audio.play();
lecture.textContent = pad.querySelector(".nom").textContent;
afficherOnde(nom);
animer(pad);
};

pads.forEach((pad) => {
pad.addEventListener("click", (event) => {
frapper(event.currentTarget);});
});

const defi = document.querySelector("#defi");
const legende = document.querySelector("#legende");
const suite = [1, 2, 3, 3, 1];
let score = 0;
let mode = "libre";
function guider() {
const cible = pads[suite[score]];
cible.classList.add("cible");
lecture.textContent = cible.querySelector(".nom").textContent;
afficherOnde(cible.dataset.son);
legende.textContent = "DÉFI · " + score + " / 5";
consigne.textContent = "Suis le pad orange.";
}

defi.addEventListener("click", () => {
pads.forEach((pad) => pad.classList.remove("cible"));
mode = "defi";
score = 0;
afficherMode(true);
guider();
});

function frapper(pad) {
if (mode === "termine") return;
if (mode === "libre") {
jouer(pad);
return;
}
if (!pad.classList.contains("cible")) {
consigne.textContent = "Essaie encore.";
return;
}
jouer(pad);
pad.classList.remove("cible");
score = score + 1;
if (score === 5) {
mode = "termine";
legende.textContent = "DÉFI · 5 / 5";
lecture.textContent = "Set terminé !";
consigne.textContent = "Cinq frappes réussies !";
defi.textContent = "Rejouer le défi";
return;
}
guider();
}

const libre = document.querySelector("#libre");
libre.addEventListener("click", () => {
mode = "libre";
score = 0;
pads.forEach((pad) => pad.classList.remove("cible"));
afficherMode(false);
legende.textContent = "ÉCHANTILLON";
lecture.textContent = "Kick";
afficherOnde("kick");
consigne.textContent = "Joue avec les six pads.";
});