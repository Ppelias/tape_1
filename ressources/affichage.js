// Les deux dessins utilisent les amplitudes mesurées dans les six fichiers WAV.
function afficherOnde(nom) {
  const canvas = document.querySelector("#oscillo");
  const dessin = canvas.getContext("2d");
  const { width, height } = canvas;
  const points = formes[nom].scope;
  dessin.clearRect(0, 0, width, height);
  dessin.strokeStyle = "#a2b186";
  dessin.lineWidth = 1;
  dessin.beginPath();
  dessin.moveTo(0, height / 2);
  dessin.lineTo(width, height / 2);
  dessin.stroke();
  dessin.fillStyle = "#c2d59a";
  points.forEach(([minimum, maximum], index) => {
    const x = width * index / points.length;
    const y = height * (0.5 - 0.46 * maximum);
    dessin.fillRect(x, y, width / points.length + 0.4, Math.max(1, height * 0.46 * (maximum - minimum)));
  });
}

document.querySelectorAll(".pad").forEach((pad) => {
  const barres = formes[pad.dataset.son].bars;
  const canvas = pad.querySelector("canvas");
  const dessin = canvas.getContext("2d");
  dessin.fillStyle = "#a2a998";
  barres.forEach((amplitude, index) => {
    const hauteur = Math.max(1.8, amplitude * (canvas.height - 4));
    dessin.fillRect(index * 4, (canvas.height - hauteur) / 2, 2.4, hauteur);
  });
});
