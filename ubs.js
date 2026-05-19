document.addEventListener("DOMContentLoaded", () => {
const descriptions = {
"droit.jpg": "Le batiment est joli",
///….(à compléter)///
"iae.jpeg": "Regardez cette photo"
};
const zone = document.getElementById("description-text");
document.addEventListener("click", (e) => {
const nom = e.target.getAttribute("src");
zone.textContent = descriptions[nom] || "Aucune description disponible.";
});
});